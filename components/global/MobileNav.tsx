'use client'

import { ArrowRight, Menu } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const MobileNav = () => {
  const [isOpen, setOpen] = useState<boolean>(false)

  const toggleOpen = () => setOpen((prev) => !prev)

  const pathname = usePathname()

  useEffect(() => {
    if (isOpen) toggleOpen()
  }, [pathname])

  const closeOnCurrent = (href: string) => {
    if (pathname === href) {
    }
  }

  return (
    <div className='sm:hidden'>
      <Menu
        onClick={toggleOpen}
        className='relative z-50 h-8 w-8 text-zinc-700'
      />

      {isOpen ? (
        <div className='fixed animate-in slide-in-from-top-5 fade-in-20 inset-0 z-0 w-full'>
          <ul className='absolute border-b border-zinc-700 shadow-xl grid w-full gap-3 px-10 pt-20 pb-8 bg-black'>
              <>
                <li className='absolute border-b border-zinc-700 shadow-xl grid w-full mt-[106px] bg-black' />
                <li className='mt-12'>
                  <Link
                    onClick={() =>
                      closeOnCurrent('/todo')
                    }
                    className='flex items-center w-full font-medium text-xl text-white'
                    href='/politicas'>
                    Políticas
                  </Link>
                </li>
                <li className='my-3 h-px w-full bg-zinc-700' />
                <li>
                  <Link
                    onClick={() =>
                      closeOnCurrent('/todo')
                    }
                    className='flex items-center w-full font-medium text-xl text-white'
                    href='/todo'>
                    Todos los productos
                  </Link>
                </li>
                <li className='my-3 h-px w-full bg-zinc-700' />
                <li>
                  <Link
                    onClick={() =>
                      closeOnCurrent('/categories/69027883ee2d9afadf00b3ed')
                    }
                    className='flex items-center w-full font-medium text-xl text-white'
                    href='/categories/69027883ee2d9afadf00b3ed'>
                    Proteínas
                  </Link>
                </li>
                <li className='my-3 h-px w-full bg-zinc-700' />
                <li>
                  <Link
                    onClick={() =>
                      closeOnCurrent('/categories/69024bb3a9c8c1bd51846e06')
                    }
                    className='flex items-center w-full font-medium text-xl text-white'
                    href='/categories/69024bb3a9c8c1bd51846e06'>
                    Creatinas
                  </Link>
                </li>
                <li className='my-3 h-px w-full bg-zinc-700' />
                <li>
                  <Link
                    onClick={() =>
                      closeOnCurrent('/categories/69027804ee2d9afadf00b3de')
                    }
                    className='flex items-center w-full font-medium text-xl text-white'
                    href='/categories/69027804ee2d9afadf00b3de'>
                    Prentrenos
                  </Link>
                </li>
                <li className='my-3 h-px w-full bg-zinc-700' />
                <li>
                  <Link
                    onClick={() =>
                      closeOnCurrent('/categories/69027decee2d9afadf00b483')
                    }
                    className='flex items-center w-full font-medium text-xl text-white'
                    href='/categories/69027decee2d9afadf00b483'>
                    Quemadores
                  </Link>
                </li>
              </>
          </ul>
        </div>
      ) : null}
    </div>
  )
}

export default MobileNav
