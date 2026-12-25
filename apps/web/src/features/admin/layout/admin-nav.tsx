'use client'

import { Suspense, type FC, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BoxIcon, HomeIcon, ListIcon, TagIcon } from '@/components/ui/icons'
import { cn } from '@/lib/cn'
import { routes } from '@/lib/routes'

type AdminLink = {
  label: string
  href: string
  icon: ReactNode
}

// Tienda se agrega aquí cuando exista la vista.
const ADMIN_LINKS: AdminLink[] = [
  { label: 'Productos', href: routes.adminProducts, icon: <BoxIcon className="size-5.5" /> },
  { label: 'Pedidos', href: routes.adminOrders, icon: <ListIcon className="size-5.5" /> },
  { label: 'Categorías', href: routes.adminCategories, icon: <TagIcon className="size-5.5" /> },
  { label: 'Ver tienda', href: routes.home, icon: <HomeIcon className="size-5.5" /> },
]

type AdminNavListProps = {
  /** Vacía mientras no se conoce la dirección: ningún enlace queda marcado. */
  pathname: string
}

const AdminNavList: FC<AdminNavListProps> = ({ pathname }) => {
  return (
    <nav aria-label="Panel de administración">
      <ul className="flex gap-1 md:flex-col md:gap-2">
        {ADMIN_LINKS.map((link) => {
          const isCurrent = link.href !== routes.home && pathname.startsWith(link.href)
          return (
            <li key={link.href} className="min-w-0 flex-1 md:flex-none">
              <Link
                href={link.href}
                aria-current={isCurrent ? 'page' : undefined}
                className={cn(
                  'focus-visible:outline-surface flex flex-col items-center gap-0.5 rounded-2xl px-1 py-1.5 text-xs font-medium transition-colors md:flex-row md:gap-3 md:px-4 md:py-3.5 md:text-base',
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

const CurrentAdminNav: FC = () => {
  return <AdminNavList pathname={usePathname()} />
}

/**
 * Menú del panel: barra inferior en celular y columna lateral en computador.
 * En rutas con parámetros la dirección solo se conoce al abrir la página, por eso el Suspense.
 */
export const AdminNav: FC = () => {
  return (
    <Suspense fallback={<AdminNavList pathname="" />}>
      <CurrentAdminNav />
    </Suspense>
  )
}
