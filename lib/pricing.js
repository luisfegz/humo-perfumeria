// ─────────────────────────────────────────────────────────────────────────────
// PRECIOS DE LA TIENDA
//
// PRICE_INCREASE: el proveedor subió sus precios (aranceles), así que el precio
// de venta es el guardado en la base + este porcentaje. Se aplica en el servidor,
// una sola vez, al cargar los productos: tarjetas, ficha, búsqueda, carrito y
// pedido por WhatsApp usan todos el mismo precio. Para volver a los precios de la
// base, poner 0. Cuando el admin ya tenga los precios nuevos, también poner 0.
//
// FIRST_PURCHASE: descuento real de primera compra sobre ese precio de venta.
// ─────────────────────────────────────────────────────────────────────────────
export const PRICE_INCREASE = 0.1;

export const FIRST_PURCHASE = {
  code: 'BIENVENIDA10',
  rate: 0.1,
};

// Redondea hacia arriba a la centena. Se calcula en enteros (milésimas) porque
// 230000 * 1.1 da 253000.00000000003 en JavaScript y subiría a $253.100.
const PER_MILLE = Math.round(PRICE_INCREASE * 1000);
export const adjustPrice = (n) =>
  typeof n === 'number' && n > 0 ? Math.ceil(Math.round((n * (1000 + PER_MILLE)) / 1000) / 100) * 100 : n;

// Recibe un producto ya convertido a objeto plano (JSON.parse/toObject)
export function withCurrentPrices(product) {
  if (!product) return product;
  return {
    ...product,
    price: adjustPrice(product.price),
    priceCOL: adjustPrice(product.priceCOL),
    weightAndPrices: (product.weightAndPrices || []).map((wp) => ({ ...wp, priceUnit: adjustPrice(wp.priceUnit) })),
  };
}

export const withCurrentPricesAll = (products) => (products || []).map(withCurrentPrices);

export const firstPurchaseDiscount = (amount) => Math.round(amount * FIRST_PURCHASE.rate);
export const withFirstPurchase = (amount) => amount - firstPurchaseDiscount(amount);
export const isFirstPurchaseCode = (code) =>
  String(code || '').trim().toUpperCase() === FIRST_PURCHASE.code;
