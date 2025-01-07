import React from 'react'
import Navbar from '../../components/global/Navbar'
import { LampComponentCategorias } from '../../components/global/lampCategorias'
import { Category } from "../../models/Category.js"
import { Product } from '../../models/Product'
import ProductBox from '../../components/global/NewProducts/ProductBox'
import styled from 'styled-components'
import Link from 'next/link'
import { BackgroundGradient } from '../../components/ui/background-gradient'
import Center from '../../components/global/Center'
import ProductsGrid from '../../components/global/NewProducts/ProductsGrid'

const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  @media screen and (min-width: 768px) {
    grid-template-columns: 1fr 1fr 1fr 1fr;
    gap: 5px;
  }
`;
const CategoryTitle = styled.h2`
  color: #C0C0C0;
  display: flex; 
  margin-top: 40px;
  margin-bottom: 0;
  align-items: center;
  gap: 20px;
  h2{
    margin-bottom: 10px;
    margin-top: 10px;
  }
  a{
    color: #808080;
    margin-bottom: 10px;
    margin-top: 10px;
  }
`;
const CategoryWrapper = styled.div`
  margin-bottom: 40px;
`;

export default function categoriasPage({mainCategories,categoriesProducts}) {
  return (
    <>
      <main className="flex bg-[#0a0a0a]  justify-center flex-col">
        <Navbar />
        <section className="w-full mt-0 items-center justify-center top-0 text-white">
          <LampComponentCategorias />
        </section>
        <section className="lg:mt-[-410px] md:mt-[-450px] mt-[-480px] lg:px-[120px] md:px-20 px-10 z-10 text-white">
          <div className="mb-[32px] md:mb-[40px] lg:mb-[110px]"> 
            {mainCategories.map(cat => (
              <CategoryWrapper>
                <CategoryTitle className='text-3xl py-5'>
                  {cat.name}
                  <div>
                    <Link className='text-xl underline underline-offset-8 ' href={'/categorias/'+cat._id}>
                      Ver todo
                    </Link>
                  </div>  
                </CategoryTitle>
                <ProductsGrid>
                  {categoriesProducts[cat._id].map(p => (
                    <ProductBox {...p} />
                  ))}
                  <Link href={'/categorias/'+cat._id}>
                    <Center>
                      <BackgroundGradient className="rounded-[22px] max-w-sm p-4 sm:p-10 bg-zinc-900">
                        <div className="grid place-items-center lg:text-5xl md:text-3xl text-2xl lg:mb-4 lg:h-[445px] md:mb-6 md:h-[395px] sm:h-[395px] h-[280px]">
                          Ver +
                        </div>
                      </BackgroundGradient>
                    </Center>
                  </Link>
                </ProductsGrid>
              </CategoryWrapper>
            ))}
          </div>
        </section>
        {/* It is suppose to modify description text size to change h value above */}
        <div className='h-[250px] bg-[#0a0a0a] '/>
      </main>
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