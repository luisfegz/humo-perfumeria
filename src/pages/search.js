import React, { useEffect, useRef, useState } from 'react'
import Navbar from '../../components/global/Navbar'
import styled from 'styled-components'
import { Input } from "../../components/ui/input";
import { cn } from '../../lib/utils';
import axios from 'axios';
import ProductsGrid from '../../components/global/NewProducts/ProductsGrid';
import ProductBox from '../../components/global/NewProducts/ProductBox';
import Footer from "../../components/global/Footer.jsx";

export default function SearchPage(){
  const [phrase,setPhrase] = useState('');
  const [products,setProducts] = useState([]);
  useEffect(() => {
    if (phrase.length > 0) {
      axios.get('/api/products?phrase=' + encodeURIComponent(phrase))
        .then(response => {
          setProducts(response.data);
        });
    } else {
      setProducts([]); // Si la frase está vacía, limpiamos la lista de productos
    }
  }, [phrase]);
  return (
    <>
      <main className="flex bg-[#0a0a0a] items-center justify-center flex-col">
        <Navbar />
        <section className="inset-0 lg:mx-[120px] md:mx-[50px] mx-0 md:mt-[85px] mt-8 justify-center top-0 z-10 text-white">
          <h1 className="text-slate-300 md:text-5xl text-3xl py-12">Búsqueda</h1>
        </section>
        <section>
         
            <LabelInputContainer>
              <Input 
                autoFocus
                value={phrase}
                onChange={ev => setPhrase(ev.target.value)}
                className='text-base md:text-2xl lg:text-3xl' 
                placeholder="Busca tus suplementos..." 
                type="text" 
              />
            </LabelInputContainer>
        </section>
        <section>
          <div className="mt-[32px] md:mt-[40px] lg:mt-[110px] mb-[32px] md:mb-[40px] lg:mb-[110px]">
            {phrase.length > 0 ? (
              products.length === 0 ? (
                <p className="text-white py-[40px] text-lg md:text-xl lg:text-2xl text-center">
                  😔 Ups, no hemos podido encontrar ese suplemento.
                </p>
              ) : (
                <ProductsGrid>
                  {products.map(product => (
                    <ProductBox key={product.id} {...product} />
                  ))}
                </ProductsGrid>
              )
            ) : null}
          </div>
        </section>
        
        <section className="w-full mt-1 inset-0 h-[480px] md:h-[580px] lg:h-[950px]"/>
        {/* <Footer /> */}
      </main>
    </>
  )
}

const LabelInputContainer = ({ children, className }) => {
  return (
    <div className={cn("flex flex-col space-y-2 lg:w-[380px] lg:py-[40px] md:w-[320px] md:py-[36px] sm:w-[280px] sm:py-[28px] ", className)}>
      {children}
    </div>
  );
};
