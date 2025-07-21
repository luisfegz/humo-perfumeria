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
                    href='/todo'>
                    Todos los productos
                  </Link>
                </li>
                <li className='my-3 h-px w-full bg-zinc-700' />
                <li>
                  <Link
                    onClick={() =>
                      closeOnCurrent('/categories/67aaade4aee07ae0fb2f3b94')
                    }
                    className='flex items-center w-full font-medium text-xl text-white'
                    href='/categories/67aaade4aee07ae0fb2f3b94'>
                    Proteínas
                  </Link>
                </li>
                <li className='my-3 h-px w-full bg-zinc-700' />
                <li>
                  <Link
                    onClick={() =>
                      closeOnCurrent('/categories/66999dc1a73ac48ade00b6d5')
                    }
                    className='flex items-center w-full font-medium text-xl text-white'
                    href='/categories/66999dc1a73ac48ade00b6d5'>
                    Creatinas
                  </Link>
                </li>
                <li className='my-3 h-px w-full bg-zinc-700' />
                <li>
                  <Link
                    onClick={() =>
                      closeOnCurrent('/categories/6699a08537341e64c70a8ec0')
                    }
                    className='flex items-center w-full font-medium text-xl text-white'
                    href='/categories/6699a08537341e64c70a8ec0'>
                    Boost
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
