import React from 'react'
import Navbar from '../../components/global/Navbar'
import { LineShadowText } from '../../components/global/LineShadowText'
import { Category } from "../../models/Category.js"
import { Product } from '../../models/Product'
import ProductBox from '../../components/global/NewProducts/ProductBox'
import Link from 'next/link'
import { BackgroundGradient } from '../../components/ui/background-gradient'
import Center from '../../components/global/Center'
import ProductsGrid from '../../components/global/NewProducts/ProductsGrid'
import { RetroGrid } from '../../components/ui/retro-grid'
import Footer from '../../components/global/Footer'

export default function categoriasPage({mainCategories,categoriesProducts}) {
  return (
    <>
      <main className="flex bg-[#0a0a0a] justify-center flex-col">
        <Navbar />
        <section className="w-full mt-[-65px] md:mt-[-75px] inset-0 flex flex-col items-center justify-center text-white text-center">
          <div className="relative flex h-[450px] w-full flex-col items-center justify-center overflow-hidden rounded-lg bg-[#0a0a0a] ">
            <span className="pointer-events-none z-10 whitespace-pre-wrap bg-gradient-to-b from-[#00ccb1] via-[#7b61ff] to-[#1ca0fb] bg-clip-text text-center text-6xl md:text-7xl font-bold leading-none tracking-tighter text-transparent">
              Categorias
            </span>
            <RetroGrid />
          </div>
        </section>

        <section className="lg:mx-[120px] md:mx-[50px] mx-0 text-white">
          <div className="mt-[10px] md:mt-[20px] lg:mt-[30px] mb-[32px] md:mb-[40px] lg:mb-[110px]"> 
            {mainCategories.map(cat => (
              <div className='mb-10'>
                <div className='text-slate-400 flex md:px-10 px-5 md:text-5xl text-3xl py-5'>
                  {cat.name}
                  <div>
                    <Link className='ml-5 md:text-3xl text-xl underline underline-offset-4 ' href={'/categories/'+cat._id}>
                      Ver todo
                    </Link>
                  </div>  
                </div>
                <ProductsGrid>
                  {categoriesProducts[cat._id].map(p => (
                    <ProductBox {...p} />
                  ))}
                  <Link href={'/categories/'+cat._id}>
                    <Center>
                      <BackgroundGradient className="rounded-[22px] max-w-sm p-4 sm:p-10 bg-zinc-900">
                        <div className="grid place-items-center lg:text-5xl md:text-3xl text-2xl lg:mb-4 lg:h-[445px] md:mb-6 md:h-[395px] sm:h-[395px] h-[280px]">
                          Ver +
                        </div>
                      </BackgroundGradient>
                    </Center>
                  </Link>
                </ProductsGrid>
              </div>
            ))}
          </div>
        </section>
      </main>
      <section className="flex bg-[#0a0a0a] justify-center w-full inset-0 h-[180px] md:h-[580px] lg:h-[950px]">
        <Footer />
      </section>
    </>
  )
}

export async function getServerSideProps() {
  const categories = await Category.find();
  const mainCategories = categories.filter(c => !c.parent);
  const categoriesProducts = {};
  for (const mainCat of mainCategories) {
    const mainCatId = mainCat._id.toString();
    const childCatIds = categories
      .filter(c => c?.parent?.toString() === mainCatId)
      .map(c => c._id.toString());
    const categoriesIds = [mainCatId, ...childCatIds];
    const products = await Product.find(
      {category: categoriesIds}, 
      null, 
      {
        limit: 3,
        sort: {'_id': -1}
      }, 
    ); 
    categoriesProducts[mainCat._id] = products;
  }
  return {
    props: {
      mainCategories: JSON.parse(
        JSON.stringify(mainCategories)
      ),
      categoriesProducts: JSON.parse(
        JSON.stringify(categoriesProducts)
      ),
    },
  }
}