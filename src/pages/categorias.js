import Catalog from '../../components/global/Catalog/Catalog'
import { mongooseConnect } from '../../lib/mongoose'
import { Category } from '../../models/Category.js'
import { Product } from '../../models/Product'

export default function CategoriasPage({ categories, products }) {
  return <Catalog title="Categorías" categories={categories} products={products} />
}

export async function getServerSideProps() {
  await mongooseConnect();
  const [categories, products] = await Promise.all([
    Category.find({}, { name: 1 }),
    Product.find({}),
  ]);
  return {
    props: {
      categories: JSON.parse(JSON.stringify(categories)),
      products: JSON.parse(JSON.stringify(products)),
    },
  }
}
