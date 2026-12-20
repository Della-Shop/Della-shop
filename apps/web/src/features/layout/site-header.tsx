import type { FC } from 'react'
import Link from 'next/link'
import { Logo } from '@/components/brand/logo'
import { Container } from '@/components/ui/container'
import { SearchIcon } from '@/components/ui/icons'
import { CartLink } from '@/features/cart/cart-link'
import { routes } from '@/lib/routes'
import { shopNavLinks } from './nav-links'

const SearchForm: FC = () => {
  return (
    <form action={routes.catalog} role="search" className="relative">
      <label htmlFor="buscar-productos" className="sr-only">
        Buscar productos
      </label>
      <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2" />
      <input
        id="buscar-productos"
        name="q"
        type="search"
        placeholder="Buscar productos"
        className="bg-surface-soft placeholder:text-ink-soft h-12 w-64 rounded-full pr-4 pl-11 text-sm"
      />
    </form>
  )
}

export const SiteHeader: FC = () => {
  return (
    <header className="border-surface-tint bg-surface/95 sticky top-0 z-30 border-b backdrop-blur">
      <Container className="flex h-16 items-center justify-between md:h-22">
        <Logo />
        <nav aria-label="Categorías" className="hidden xl:block">
          <ul className="flex gap-9">
            {shopNavLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-brand font-medium transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <SearchForm />
          <CartLink />
        </div>
        <Link
          href={routes.catalog}
          aria-label="Buscar productos"
          className="grid size-11 place-items-center rounded-full md:hidden"
        >
          <SearchIcon />
        </Link>
      </Container>
    </header>
  )
}
