'use client'

import { useEffect, useState, type FC } from 'react'
import { CheckIcon, PlusIcon } from '@/components/ui/icons'
import { cn } from '@/lib/cn'
import { useCartStore } from './cart-store'

type AddToCartButtonProps = {
  productId: string
  productName: string
  className?: string
}

const CONFIRMATION_MS = 1600

export const AddToCartButton: FC<AddToCartButtonProps> = ({
  productId,
  productName,
  className,
}) => {
  const addItem = useCartStore((state) => state.addItem)
  const [justAdded, setJustAdded] = useState(false)

  useEffect(() => {
    if (!justAdded) {
      return
    }
    const timer = setTimeout(() => setJustAdded(false), CONFIRMATION_MS)
    return () => clearTimeout(timer)
  }, [justAdded])

  const handleClick = () => {
    addItem(productId)
    setJustAdded(true)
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
