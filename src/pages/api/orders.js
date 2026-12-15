import crypto from "crypto";
import { mongooseConnect } from "../../../lib/mongoose.js";
import { Product } from "../../../models/Product.js";
import { Order } from "../../../models/Order.js";
import { withCurrentPrices, firstPurchaseDiscount, isFirstPurchaseCode, FIRST_PURCHASE } from "../../../lib/pricing.js";

// Guarda el pedido del carrito. Solo permite CREAR: listar, editar y borrar
// pedidos se hace únicamente desde el admin.
// Los precios se recalculan aquí con la base de datos (no se confía en el navegador).

const CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // sin 0/O ni 1/I/L para que no se confundan
const newOrderNumber = () =>
  Array.from(crypto.randomBytes(6), (b) => CODE_CHARS[b % CODE_CHARS.length]).join("");

const REQUIRED = ["nombre", "apellidos", "cedula", "telefono", "email", "direccion", "ciudad", "departamento"];
const OPTIONAL = ["apartamento", "codigoPostal"];
const text = (v, max = 200) => String(v ?? "").trim().slice(0, max);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Método no permitido" });
  }

  try {
    const { items, customer = {}, shipping, payment, coupon } = req.body || {};

    // Validación básica
    if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
      return res.status(400).json({ error: "El carrito está vacío o no es válido" });
    }
    const cleanCustomer = {};
    for (const key of REQUIRED) {
      cleanCustomer[key] = text(customer[key]);
      if (!cleanCustomer[key]) return res.status(400).json({ error: `Falta el dato: ${key}` });
    }
    for (const key of OPTIONAL) cleanCustomer[key] = text(customer[key]);

    await mongooseConnect();

    const ids = [...new Set(items.map((i) => String(i?.id || "")))].filter((id) => /^[a-f0-9]{24}$/i.test(id));
    const products = await Product.find({ _id: { $in: ids } }).lean();

    // Precios actuales (aumento, oferta) igual que en la tienda
    const lines = [];
    for (const item of items) {
      const quantity = Math.floor(Number(item?.quantity));
      if (!Number.isFinite(quantity) || quantity < 1 || quantity > 50) continue;
      const raw = products.find((p) => p._id.toString() === String(item?.id));
      if (!raw) continue;
      const product = withCurrentPrices(JSON.parse(JSON.stringify(raw)));
      const size = product.weightAndPrices.find((w) => w.weight === item?.weight);
      if (!size || !(size.priceUnit > 0)) continue;
      lines.push({
        product: raw._id,
        title: product.title,
        weight: size.weight,
        quantity,
        unitPrice: size.priceUnit,
        regularPrice: size.compareAt || size.priceUnit,
        subtotal: size.priceUnit * quantity,
      });
    }
    if (lines.length === 0) {
      return res.status(400).json({ error: "Ningún producto del carrito está disponible" });
    }

    const subtotal = lines.reduce((s, l) => s + l.subtotal, 0);
    const units = lines.reduce((s, l) => s + l.quantity, 0);
    const saleSavings = lines.reduce((s, l) => s + (l.regularPrice - l.unitPrice) * l.quantity, 0);
    const onSale = saleSavings > 0;
    const couponActive = isFirstPurchaseCode(coupon) && !onSale; // no se acumula con la oferta
    const discount = couponActive ? firstPurchaseDiscount(subtotal) : 0;

    const data = {
      items: lines,
      units,
      subtotal,
      saleSavings,
      couponCode: couponActive ? FIRST_PURCHASE.code : undefined,
      discount,
      total: subtotal - discount,
      customer: cleanCustomer,
      shipping: text(shipping, 80),
      payment: text(payment, 80),
      status: "pendiente",
    };

    // Número de pedido único (reintenta si por casualidad ya existe)
    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        const order = await Order.create({ ...data, number: newOrderNumber() });
        return res.status(201).json({ number: order.number, total: order.total });
      } catch (err) {
        if (err?.code !== 11000) throw err;
      }
    }
    return res.status(500).json({ error: "No se pudo generar el número de pedido" });
  } catch (err) {
    console.error("Error guardando pedido:", err);
    return res.status(500).json({ error: "No se pudo guardar el pedido" });
  }
}
