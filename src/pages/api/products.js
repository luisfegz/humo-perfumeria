import { mongooseConnect } from "../../../lib/mongoose";
import { Product } from "../../../models/Product";
import mongoose from "mongoose";

export default async function handle(req, res) {
    await mongooseConnect();
    
    const { categories, ...filters } = req.query;
    
    // Convertimos las categorías en ObjectId, asegurándonos de que sean válidas
    const categoryIds = categories 
        ? categories.split(',').filter(id => mongoose.isValidObjectId(id)).map(id => new mongoose.Types.ObjectId(id)) 
        : [];

    // Construimos la consulta
    const productsQuery = {};
    if (categoryIds.length > 0) {
        productsQuery.category = { $in: categoryIds };
    }

    // Filtrar por propiedades (sin inicializar `properties` como objeto vacío)
    if (Object.keys(filters).length > 0) {
        for (const key in filters) {
            productsQuery[`properties.${key}`] = filters[key];
        }
    }

    try {
        const products = await Product.find(productsQuery);
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: "Error fetching products", details: error.message });
    }
}
