'use client'

import type { FC } from 'react'
import { MinusIcon, PlusIcon } from '@/components/ui/icons'
import { MAX_QUANTITY, MIN_QUANTITY } from './cart-limits'

type QuantityStepperProps = {
  quantity: number
  itemName: string
  onChange: (quantity: number) => void
}

const stepButtonClass =
  'grid size-11 place-items-center rounded-full transition-[transform,background-color] duration-150 hover:bg-surface-tint active:scale-90 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:active:scale-100'

export const QuantityStepper: FC<QuantityStepperProps> = ({ quantity, itemName, onChange }) => {
  return (
    <div
      role="group"
      aria-label={`Cantidad de ${itemName}`}
      className="bg-surface-soft inline-flex items-center rounded-full"
    >
      <button
        type="button"
        onClick={() => onChange(quantity - 1)}
        disabled={quantity <= MIN_QUANTITY}
        aria-label="Quitar una unidad"
        className={stepButtonClass}
      >
        <MinusIcon className="size-4" />
      </button>
      <output aria-live="polite" className="min-w-6 text-center font-semibold tabular-nums">
        {quantity}
      </output>
      <button
        type="button"
        onClick={() => onChange(quantity + 1)}
        disabled={quantity >= MAX_QUANTITY}
        aria-label="Agregar una unidad"
        className={stepButtonClass}
      >
        <PlusIcon className="size-4" />
      </button>
    </div>
  )
}
