'use client'

import type { FC } from 'react'
import Link from 'next/link'
import { BagIcon } from '@/components/ui/icons'
import { buttonStyles } from '@/components/ui/button-styles'
import { routes } from '@/lib/routes'
import { useCartItemCount } from './use-cart-item-count'

export const CartLink: FC = () => {
  const count = useCartItemCount()
  return (
    <Link href={routes.cart} className={buttonStyles({ class: 'h-12 px-5 text-sm' })}>
      <BagIcon className="size-5" />
      <span>
        Carrito <span className="tabular-nums">({count ?? 0})</span>
      </span>
    </Link>
  )
}
