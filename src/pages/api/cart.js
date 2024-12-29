import {mongooseConnect} from '../../../lib/mongoose.js'
import {Product} from '../../../models/Product.js'

export default async function handle(req, res) {
  await mongooseConnect();
  const ids = req.body.ids.map((item) => item.id); // Extraer solo los IDs
  const products = await Product.find({ _id: { $in: ids } });

  // Añadir los datos del peso y precio correspondiente a cada producto
  const enhancedProducts = products.map((product) => {
    const cartItem = req.body.ids.find((item) => item.id === product._id.toString());
    const weightPrice = product.weightAndPrices.find(
      (wp) => wp.weight === cartItem.weight
    );
    return {
      ...product.toObject(),
      selectedWeight: cartItem.weight,
      selectedPrice: weightPrice ? weightPrice.priceUnit : product.price,
      selectedFlavor: cartItem.flavor,
    };
  });

  res.json(enhancedProducts);
}
