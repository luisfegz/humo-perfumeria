import { mongooseConnect } from "../../../lib/mongoose";
import { Product } from "../../../models/Product";
import mongoose from "mongoose";

export default async function handle(req, res) {
    await mongooseConnect();
    
    const { categories, ...filters } = req.query;
    const productsQuery = {
        category:categories.split(','),
    };
    
    if (Object.keys(filters).length > 0) {
        Object.keys(filters).forEach(filterName => {
            productsQuery['properties.'+filterName] = filters[filterName];
        });
    }

    try {
        const products = await Product.find(productsQuery);
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: "Error fetching products", details: error.message });
    }
}
