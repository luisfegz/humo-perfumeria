import React, { useContext, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import { CartContext } from './CartContext';

// Menú principal (rutas existentes del proyecto)
export const NAV_LINKS = [
  { name: 'Inicio', href: '/' },
  { name: 'Ver todos', href: '/todo' },
  { name: 'Categorías', href: '/categorias' },
  { name: 'Buscar', href: '/search' },
  { name: 'Políticas', href: '/politicas' },
];

// Logo provisional en texto: se reemplaza por la imagen cuando llegue el logo nuevo
export function HumoLogo({ className = '' }) {
  return (
    <span className={`flex flex-col items-center leading-none ${className}`}>
      <span className='font-heading text-[28px] md:text-[34px] font-semibold tracking-[0.25em] text-humo-black'>
        HUMO
      </span>
      <span className='mt-1 text-[9px] md:text-[10px] tracking-[0.45em] text-humo-muted uppercase'>
        Perfumería
      </span>
    </span>
  );
}

function AnnouncementBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className='relative bg-humo-ink text-white text-[11px] md:text-xs tracking-wide'>
      <p className='px-10 py-2 text-center'>
        Envíos a todo Colombia · Fragancias 100% originales
      </p>
      <button
        onClick={() => setOpen(false)}
        aria-label='Cerrar anuncio'
        className='absolute right-3 top-1/2 -translate-y-1/2 opacity-70 hover:opacity-100'
      >
        <X className='h-3.5 w-3.5' />
      </button>
    </div>
  );
}

const Navbar = () => {
  const { cartProducts } = useContext(CartContext);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useRouter();

  // Cantidad total de productos en el carrito
  const totalProductCount = cartProducts.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className='sticky inset-x-0 top-0 z-30 w-full bg-white'>
      <AnnouncementBar />

      <div className='border-b border-humo-line'>
        {/* Fila superior: buscar | logo centrado | carrito */}
        <div className='mx-auto grid h-[76px] md:h-[92px] max-w-[1400px] grid-cols-3 items-center px-4 md:px-10'>
          <div className='flex items-center gap-4'>
            <button
              className='md:hidden'
              aria-label='Abrir menú'
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X className='h-6 w-6' /> : <Menu className='h-6 w-6' />}
            </button>
            <Link href='/search' aria-label='Buscar' className='hidden md:inline-flex text-humo-ink hover:opacity-70'>
              <Search className='h-5 w-5' strokeWidth={1.5} />
            </Link>
          </div>

          <Link href='/' className='justify-self-center' aria-label='HUMO Perfumería - inicio'>
            <HumoLogo />
          </Link>

          <div className='flex items-center justify-end gap-4'>
            <Link href='/search' aria-label='Buscar' className='md:hidden text-humo-ink'>
              <Search className='h-5 w-5' strokeWidth={1.5} />
            </Link>
            <Link href='/cart' aria-label='Carrito' className='relative inline-flex text-humo-ink hover:opacity-70'>
              <ShoppingBag className='h-6 w-6' strokeWidth={1.5} />
              <span className='absolute -right-2 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-humo-ink px-1 text-[10px] text-white'>
                {totalProductCount}
              </span>
            </Link>
          </div>
        </div>

        {/* Fila de menú (escritorio) */}
        <nav className='hidden md:block border-t border-humo-line'>
          <ul className='mx-auto flex max-w-[1400px] items-center justify-center gap-10 py-3'>
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`text-[13px] uppercase tracking-[0.12em] transition-colors hover:text-humo-black ${
                    pathname === l.href ? 'text-humo-black font-medium' : 'text-humo-grey'
                  }`}
                >
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Menú móvil */}
      {mobileOpen && (
        <nav className='md:hidden border-b border-humo-line bg-white shadow-sm'>
          <ul className='flex flex-col px-6 py-2'>
            {NAV_LINKS.map((l) => (
              <li key={l.href} className='border-b border-humo-line last:border-0'>
                <Link
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className='block py-3.5 text-sm uppercase tracking-[0.12em] text-humo-ink'
                >
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
