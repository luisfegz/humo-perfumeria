import Catalog from '../../../components/global/Catalog/Catalog';
import { mongooseConnect } from '../../../lib/mongoose';
import { Category } from '../../../models/Category';
import { Product } from '../../../models/Product';
import { withCurrentPricesAll } from '../../../lib/pricing.js';

export default function CategoryPage({ category, categories, products }) {
  // key: al cambiar de categoría se reinician búsqueda y filtros
  return <Catalog key={category._id} title={category.name} activeId={category._id} categories={categories} products={products} />;
}

export async function getServerSideProps(context) {
  await mongooseConnect();
  const categories = await Category.find({}, { name: 1, parent: 1 });
  const category = categories.find((c) => c._id.toString() === context.query.id);
  if (!category) {
    return { notFound: true };
  }

  // Incluye los productos de las subcategorías
  const catIds = categories
    .filter((c) => c === category || c.parent?.toString() === context.query.id)
    .map((c) => c._id);
  const products = await Product.find({ category: { $in: catIds } });

  return {
    props: {
      category: JSON.parse(JSON.stringify(category)),
      categories: JSON.parse(JSON.stringify(categories)),
      products: withCurrentPricesAll(JSON.parse(JSON.stringify(products))),
    },
  };
}
