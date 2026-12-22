import type { FC } from 'react'
import Link from 'next/link'
import { ChevronRightIcon } from '@/components/ui/icons'
import { helpNavLinks } from '@/features/layout/nav-links'
import { cn } from '@/lib/cn'

type HelpNavProps = {
  currentHref: string
}

/** Menú lateral de las páginas de ayuda, solo en pantallas grandes. */
export const HelpSideNav: FC<HelpNavProps> = ({ currentHref }) => {
  return (
    <nav aria-label="Páginas de ayuda" className="hidden w-64 shrink-0 lg:block">
      <ul className="sticky top-28 flex flex-col gap-1">
        {helpNavLinks.map((link) => {
          const isCurrent = link.href === currentHref
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isCurrent ? 'page' : undefined}
                className={cn(
                  'block rounded-full px-5 py-3 text-lg transition-colors',
                  isCurrent ? 'bg-surface-tint font-semibold' : 'hover:bg-surface-soft font-medium',
                )}
              >
                {link.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/** Las demás páginas de ayuda, al final del contenido en celular. */
export const MoreHelp: FC<HelpNavProps> = ({ currentHref }) => {
  const otherLinks = helpNavLinks.filter((link) => link.href !== currentHref)
  return (
    <nav aria-labelledby="mas-ayuda" className="lg:hidden">
      <h2 id="mas-ayuda" className="font-display text-2xl">
        Más ayuda
      </h2>
      <ul>
        {otherLinks.map((link) => (
          <li key={link.href} className="border-surface-tint border-b">
            <Link
              href={link.href}
              className="hover:text-brand flex items-center justify-between gap-3 py-4 text-lg font-medium transition-colors"
            >
              {link.label}
              <ChevronRightIcon className="text-brand size-6 shrink-0" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
