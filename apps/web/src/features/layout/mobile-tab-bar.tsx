'use client'

import type { FC, ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BagIcon, ChatIcon, GridIcon, HomeIcon } from '@/components/ui/icons'
import { useCartItemCount } from '@/features/cart/use-cart-item-count'
import { cn } from '@/lib/cn'
import { routes } from '@/lib/routes'

type TabProps = {
  href: string
  label: string
  icon: ReactNode
  isActive?: boolean
  isExternal?: boolean
}

const Tab: FC<TabProps> = ({ href, label, icon, isActive = false, isExternal = false }) => {
  const classes = cn(
    'flex min-w-16 flex-col items-center gap-0.5 rounded-2xl px-2 py-1.5 text-xs font-medium transition-colors',
    isActive ? 'text-brand' : 'text-ink',
  )
  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {icon}
        {label}
      </a>
    )
  }
  return (
    <Link href={href} className={classes} aria-current={isActive ? 'page' : undefined}>
      {icon}
      {label}
    </Link>
  )
}

type MobileTabBarProps = {
  whatsappHref: string
}

export const MobileTabBar: FC<MobileTabBarProps> = ({ whatsappHref }) => {
  const pathname = usePathname()
  const count = useCartItemCount()
  return (
    <nav
      aria-label="Navegación principal"
      className="border-surface-tint bg-surface fixed inset-x-0 bottom-0 z-30 border-t pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="flex justify-around px-2 py-2">
        <Tab
          href={routes.home}
          label="Inicio"
          icon={<HomeIcon />}
          isActive={pathname === routes.home}
        />
        <Tab
          href={routes.catalog}
          label="Catálogo"
          icon={<GridIcon />}
          isActive={pathname === routes.catalog}
        />
        <Tab
          href={routes.cart}
          label={`Carrito (${count ?? 0})`}
          icon={<BagIcon />}
          isActive={pathname === routes.cart}
        />
        <Tab href={whatsappHref} label="WhatsApp" icon={<ChatIcon />} isExternal />
      </div>
    </nav>
  )
}
