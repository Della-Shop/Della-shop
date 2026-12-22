'use client'

import type { FC } from 'react'
import Link from 'next/link'
import { TrashIcon } from '@/components/ui/icons'
import { StarFrame } from '@/features/catalog/star-frame'
import { formatPrice } from '@/lib/format-price'
import type { PricedLine } from '@/lib/order-lines'
import { routes } from '@/lib/routes'
import { useCartStore } from './cart-store'
import { QuantityStepper } from './quantity-stepper'

type CartLineItemProps = {
  line: PricedLine
}

export const CartLineItem: FC<CartLineItemProps> = ({ line }) => {
  const setQuantity = useCartStore((state) => state.setQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const productId = line.product.id
  const variantId = line.variant?.id ?? null
  const itemName = line.variant ? `${line.product.name} ${line.variant.name}` : line.product.name

  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)_auto] gap-x-4 gap-y-3">
      <Link href={routes.product(line.product.slug)} className="row-span-2" tabIndex={-1}>
        <StarFrame
          imageUrl={line.variant?.imageUrl ?? line.product.imageUrl}
          alt=""
          sizes="108px"
          className="size-27 rounded-3xl"
        />
      </Link>
      <div className="flex min-w-0 flex-col gap-1">
        <Link
          href={routes.product(line.product.slug)}
          className="hover:text-brand text-lg leading-tight font-semibold transition-colors"
        >
          {line.product.name}
        </Link>
        {line.variant && <p className="text-ink-soft text-sm">{line.variant.name}</p>}
        {!line.isAvailable && (
          <p className="bg-ink text-on-brand self-start rounded-full px-3 py-1 text-xs font-semibold">
            Agotado
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={() => removeItem(productId, variantId)}
        aria-label={`Quitar ${itemName} del carrito`}
        className="hover:bg-surface-soft hover:text-brand -mt-2 -mr-2 grid size-11 place-items-center rounded-full transition-[transform,background-color,color] duration-150 active:scale-90"
      >
        <TrashIcon className="size-5" />
      </button>
      <div className="col-span-2 flex items-center justify-between gap-3 self-end">
        <QuantityStepper
          quantity={line.quantity}
          itemName={itemName}
          onChange={(quantity) => setQuantity(productId, variantId, quantity)}
        />
        <p className="text-brand text-lg font-bold tabular-nums">{formatPrice(line.lineTotal)}</p>
      </div>
    </li>
  )
}
