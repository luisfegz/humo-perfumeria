import React from 'react'
import Link from 'next/link'
import Navbar from '../../components/global/Navbar.js'
import { mongooseConnect } from '../../lib/mongoose'
import { Product } from '../../models/Product'
import { withCurrentPricesAll } from '../../lib/pricing.js';
import ProductsGrid from '../../components/global/NewProducts/ProductsGrid'
import ProductBox from "../../components/global/NewProducts/ProductBox.js"
import Footer, { TrustRow } from '../../components/global/Footer.jsx'


export default function ProductsPage({ products }) {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Encabezado simple (reemplaza la animación "lamp" de Beast Supply) */}
      <section className="border-b border-humo-line bg-humo-soft">
        <div className="mx-auto max-w-[1400px] px-4 py-10 text-center md:py-14">
          <nav className="mb-3 text-xs text-humo-muted">
            <Link href="/" className="hover:text-humo-black">Inicio</Link>
            <span className="mx-2">/</span>
            <span className="text-humo-ink">Todos los productos</span>
          </nav>
          <h1 className="humo-title md:text-[32px]">Todos los productos</h1>
          <p className="mt-2 text-xs text-humo-muted">{products?.length || 0} productos</p>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <ProductsGrid>
          {products?.length > 0 && products.map(product => (
            <ProductBox key={product._id} {...product} />
          ))}
        </ProductsGrid>
      </section>

      <TrustRow />
      <Footer />
    </main>
  )
}


export async function getServerSideProps() {
  await mongooseConnect();
  const products = await Product.find({}, null, { sort: { '_id': -1 } });
  return {
    props: {
      products: withCurrentPricesAll(JSON.parse(JSON.stringify(products))),
    },
  }
}
