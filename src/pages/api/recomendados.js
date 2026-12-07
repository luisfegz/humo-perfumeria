import { mongooseConnect } from "../../../lib/mongoose.js";
import { Product } from "../../../models/Product.js";
import { withCurrentPricesAll } from "../../../lib/pricing.js";

const LIMIT = 4;
const FIELDS = { title: 1, images: 1, price: 1, priceCOL: 1, weightAndPrices: 1, properties: 1 };

// Recomendados del popup: primero lo que la persona vio hace poco, luego lo más nuevo
export default async function handle(req, res) {
  try {
    await mongooseConnect();
    const ids = String(req.query.ids || "")
      .split(",")
      .filter((id) => /^[a-f0-9]{24}$/i.test(id))
      .slice(0, LIMIT);

    const viewed = ids.length ? await Product.find({ _id: { $in: ids } }, FIELDS).lean() : [];
    viewed.sort((a, b) => ids.indexOf(String(a._id)) - ids.indexOf(String(b._id)));

    // Ojo: limit 0 en Mongo significa "sin límite", por eso se evita la consulta
    const missing = LIMIT - viewed.length;
    const newest = missing > 0
      ? await Product.find({ _id: { $nin: ids } }, FIELDS, { sort: { _id: -1 }, limit: missing }).lean()
      : [];

    res.setHeader("Cache-Control", "no-store");
    res.json(withCurrentPricesAll([...viewed, ...newest]));
  } catch (error) {
    console.error("Error en la API /recomendados:", error);
    res.status(500).json({ error: "No se pudieron cargar las recomendaciones" });
  }
}
