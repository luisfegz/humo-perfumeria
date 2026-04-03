import React, { useContext } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import MobileNav from './MobileNav';
import { buttonVariants } from '../ui/button';
import MaxWidthWrapper from './MaxWidthWrapper';
import CartShop from '../icons/CarShop';
import SearchIcon from '../icons/SearchIcon';
import { CartContext } from './CartContext';
import { VelocityScroll } from './scroll-based-velocity';

const Navbar = () => {
  const { cartProducts } = useContext(CartContext);

  // Calcular la cantidad total de productos en el carrito
  const totalProductCount = cartProducts.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className='sticky  inset-x-0 top-0 z-30 w-full border-b border-zinc-700 bg-black transition-all'>
      {/*<section className="bg-[#ff2929] my-[-2px] w-full text-white"  h-[106px] md:h-[156px]>
        <VelocityScroll>
          20% OFF + ¡Envio gratis! +
        </VelocityScroll>
      </section>*/}
      <MaxWidthWrapper>
        <div className='flex h-[80px] items-center justify-between '>
          <Link href='/' className='flex items-center z-40  '>
            <Image
              src="/favicon.png"
              alt="Beast Supply"
              width={70}
              height={70}
              className="shadow-sm"
            />
          </Link>
          <div className='hidden items-center space-x-4 sm:flex'>
            <ul
              className='
                    flex
                    md:flex-row
                    items-center
                    gap-4
                    list-none
                '
            >
              <li>
                <Link
                  href='/politicas'
                  className={buttonVariants({
                    variant: 'ghost',
                    size: 'sm',
                  })}
                >
                  Politicas
                </Link>
              </li>
              <li>
                <Link
                  href='/todo'
                  className={buttonVariants({
                    variant: 'ghost',
                    size: 'sm',
                  })}
                >
                  Todo
                </Link>
              </li>
              <li>
                <Link
                  href='/categories/69027883ee2d9afadf00b3ed'
                  className={buttonVariants({
                    variant: 'ghost',
                    size: 'sm',
                  })}
                >
                  Proteínas
                </Link>
              </li>
              <li>
                <Link
                  href='/categories/69024bb3a9c8c1bd51846e06'
                  className={buttonVariants({
                    variant: 'ghost',
                    size: 'sm',
                  })}
                >
                  Creatinas
                </Link>
              </li>
              <li>
                <Link
                  href='/categories/69027804ee2d9afadf00b3de'
                  className={buttonVariants({
                    variant: 'ghost',
                    size: 'sm',
                  })}
                >
                  Prentrenos
                </Link>
              </li>
              <li>
                <Link
                  href='/categories/69027decee2d9afadf00b483'
                  className={buttonVariants({
                    variant: 'ghost',
                    size: 'sm',
                  })}
                >
                  Quemadores
                </Link>
              </li>
            </ul>
          </div>
          <aside
            className='
                  flex
                  items-center
                  gap-[8px]
              '
          >
            {/* Offer button (Link) */}
            <Link
              href='/search'
              className="
                inline-flex h-12 text-xl items-center justify-center z-40 
                 px-2 font-normal md:font-medium text-slate-100 
              "
            >
              <SearchIcon />
            </Link>
            <Link
              href='/categorias'
              className="
                inline-flex h-12 text-base md:text-xl items-center justify-center z-40 
                 px-3.5 font-normal md:font-medium text-slate-100 
              "
            >
              Categorias
            </Link>
            <Link
              href='/cart'
              className="
                inline-flex h-12 text-xl items-center justify-center z-40 
                 px-3.5 font-normal md:font-medium text-slate-100 
              "
            >
              <CartShop />({totalProductCount})
            </Link>
            {/* End Offer button */}
          </aside>
          <MobileNav />
        </div>
      </MaxWidthWrapper>
    </nav>
  );
};

export default Navbar;
