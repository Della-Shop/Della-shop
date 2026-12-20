'use client'

import type { FC } from 'react'
import { ButtonLink } from '@/components/ui/button-link'
import { routes } from '@/lib/routes'
import { CartEmpty } from './cart-empty'
import { CartLineItem } from './cart-line-item'
import { CartLoadError } from './cart-load-error'
import { CartSkeleton } from './cart-skeleton'
import { CartSummary } from './cart-summary'
import { usePricedCart } from './use-priced-cart'

export const CartView: FC = () => {
  const cart = usePricedCart()

  if (cart.status === 'loading') {
    return <CartSkeleton />
  }
  if (cart.status === 'error') {
    return <CartLoadError />
  }
  if (cart.lines.length === 0) {
    return <CartEmpty />
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start lg:gap-16">
      <ul className="flex flex-col gap-6" aria-label="Productos en tu carrito">
        {cart.lines.map((line) => (
          <CartLineItem key={`${line.product.id}-${line.variant?.id ?? ''}`} line={line} />
        ))}
      </ul>
      <div className="flex flex-col gap-4 lg:sticky lg:top-28">
        <CartSummary
          units={cart.units}
          subtotal={cart.subtotal}
          shippingLabel="Lo eliges al pedir"
          total={cart.subtotal}
        />
        {cart.hasUnavailable && (
          <p role="alert" className="text-brand text-sm font-medium">
            Quita los productos agotados para continuar.
          </p>
        )}
        {cart.hasUnavailable ? (
          <span
            aria-disabled="true"
            className="bg-surface-tint text-ink-soft inline-flex h-13 w-full cursor-not-allowed items-center justify-center rounded-full font-semibold"
          >
            Continuar
          </span>
        ) : (
          <ButtonLink href={routes.order} full>
            Continuar
          </ButtonLink>
        )}
        <ButtonLink href={routes.catalog} intent="secondary" full>
          Agregar más productos
        </ButtonLink>
      </div>
    </div>
  )
}
