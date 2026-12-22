'use client'

import type { FC, ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BoxIcon, HomeIcon } from '@/components/ui/icons'
import { cn } from '@/lib/cn'
import { routes } from '@/lib/routes'

type AdminLink = {
  label: string
  href: string
  icon: ReactNode
}

// Pedidos, Categorías y Tienda se agregan aquí cuando exista cada vista.
const ADMIN_LINKS: AdminLink[] = [
  { label: 'Productos', href: routes.adminProducts, icon: <BoxIcon className="size-5.5" /> },
  { label: 'Ver tienda', href: routes.home, icon: <HomeIcon className="size-5.5" /> },
]

/** Menú del panel: barra inferior en celular y columna lateral en computador. */
export const AdminNav: FC = () => {
  const pathname = usePathname()
  return (
    <nav aria-label="Panel de administración">
      <ul className="flex justify-around gap-2 md:flex-col md:justify-start">
        {ADMIN_LINKS.map((link) => {
          const isCurrent = link.href !== routes.home && pathname.startsWith(link.href)
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isCurrent ? 'page' : undefined}
                className={cn(
                  'focus-visible:outline-surface flex min-w-20 flex-col items-center gap-0.5 rounded-2xl px-2 py-1.5 text-xs font-medium transition-colors md:flex-row md:gap-3 md:px-4 md:py-3.5 md:text-base',
                  isCurrent ? 'bg-brand' : 'hover:bg-surface/10',
                )}
              >
                {link.icon}
                {link.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
