'use client'

import type { FC } from 'react'
import { CheckIcon, PlusIcon } from '@/components/ui/icons'
import { useTemporaryFlag } from '@/hooks/use-temporary-flag'
import { cn } from '@/lib/cn'
import { CONFIRMATION_MS } from './cart-feedback'
import { useCartStore } from './cart-store'

type AddToCartButtonProps = {
  productId: string
  productName: string
  className?: string
}

export const AddToCartButton: FC<AddToCartButtonProps> = ({
  productId,
  productName,
  className,
}) => {
  const addItem = useCartStore((state) => state.addItem)
  const [justAdded, showAdded] = useTemporaryFlag(CONFIRMATION_MS)

  const handleClick = () => {
    addItem(productId)
    showAdded()
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label={`Agregar ${productName} al carrito`}
        className={cn(
          'text-on-brand grid size-11 place-items-center rounded-full transition-[transform,background-color] duration-150 active:scale-90',
          justAdded ? 'bg-whatsapp' : 'bg-brand hover:bg-brand/90',
          className,
        )}
      >
        {justAdded ? <CheckIcon className="size-5" /> : <PlusIcon className="size-5" />}
      </button>
      <span role="status" className="sr-only">
        {justAdded ? `${productName} agregado al carrito` : ''}
      </span>
    </>
  )
}
