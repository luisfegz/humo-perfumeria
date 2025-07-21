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
    <nav className='sticky h-[106px] md:h-[156px] inset-x-0 top-0 z-30 w-full border-b border-zinc-700 bg-black transition-all'>
      <section className="bg-[#ff2929] my-[-2px] w-full text-white">
        <VelocityScroll>
          20% OFF + ¡Envio gratis! +
        </VelocityScroll>
      </section>
      <MaxWidthWrapper>
        <div className='flex h-[80px] items-center justify-between '>
          <Link href='/' className='flex items-center z-40 '>
            <Image
              src="/favicon.png"
              alt="Beast Supply"
              width={64}
              height={64}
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
                  href='/categories/67aaade4aee07ae0fb2f3b94'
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
                  href='/categories/66999dc1a73ac48ade00b6d5'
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
                  href='/categories/6699a08537341e64c70a8ec0'
                  className={buttonVariants({
                    variant: 'ghost',
                    size: 'sm',
                  })}
                >
                  Prentrenos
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
