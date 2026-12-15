import mongoose, { Schema, model, models } from "mongoose";

// Pedido que se guarda cuando el cliente da "Realizar pedido por WhatsApp".
// El admin (ecommerce-admin-lociones) lee esta misma colección.
const orderItemSchema = new Schema(
  {
    product: { type: mongoose.Types.ObjectId, ref: "Product" },
    title: String,
    weight: String,
    quantity: Number,
    unitPrice: Number, // precio cobrado por unidad (con oferta si estaba vigente)
    regularPrice: Number, // precio sin oferta, para referencia
    subtotal: Number,
  },
  { _id: false }
);

const orderSchema = new Schema(
  {
    number: { type: String, required: true, unique: true },
    items: [orderItemSchema],
    units: Number,
    subtotal: Number,
    saleSavings: Number,
    couponCode: String,
    discount: Number,
    total: Number,
    customer: {
      nombre: String,
      apellidos: String,
      cedula: String,
      telefono: String,
      email: String,
      direccion: String,
      apartamento: String,
      ciudad: String,
      departamento: String,
      codigoPostal: String,
    },
    shipping: String,
    payment: String,
    status: {
      type: String,
      enum: ["pendiente", "pagado", "enviado", "cancelado"],
      default: "pendiente",
    },
  },
  { timestamps: true }
);

export const Order = models?.Order || model("Order", orderSchema);
