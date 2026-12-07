import { mongooseConnect } from "../../../lib/mongoose.js";
import { Product } from "../../../models/Product.js";
import { withCurrentPrices } from "../../../lib/pricing.js";

export default async function handle(req, res) {
  try {
    await mongooseConnect();

    // Extraer solo los IDs de los productos desde el carrito
    const ids = req.body.ids.map((item) => item.id);
    const products = await Product.find({ _id: { $in: ids } });

    // Procesar los productos para añadir datos específicos
    const enhancedProducts = products.map((product) => {
      const cartItem = req.body.ids.find((item) => item.id === product._id.toString());

      // Validar que el peso exista en weightAndPrices
      const current = withCurrentPrices(product.toObject());
      const weightPrice = current.weightAndPrices.find(
        (wp) => wp.weight === cartItem.weight
      );

      // Validar que el sabor exista en el arreglo de sabores del producto
      const validFlavor = product.flavors.includes(cartItem.flavor)
        ? cartItem.flavor
        : null;

      return {
        ...current,
        selectedWeight: weightPrice ? weightPrice.weight : null,
        selectedPrice: weightPrice ? weightPrice.priceUnit : null,
        selectedFlavor: validFlavor,
      };
    });

    res.json(enhancedProducts);
  } catch (error) {
    console.error("Error en la API /cart:", error);
    res.status(500).json({ error: "Ocurrió un error al procesar el carrito" });
  }
}
