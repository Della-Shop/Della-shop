'use client'

import type { FC, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type ChoiceCardProps = {
  name: string
  value: string
  title: string
  description: string
  isSelected: boolean
  onSelect: (value: string) => void
  trailing?: ReactNode
}

/** Opción de radio con forma de tarjeta, para zona de entrega y medio de pago. */
export const ChoiceCard: FC<ChoiceCardProps> = ({
  name,
  value,
  title,
  description,
  isSelected,
  onSelect,
  trailing,
}) => {
  return (
    <label
      className={cn(
        'has-focus-visible:outline-brand flex cursor-pointer items-center gap-4 rounded-2xl border-2 px-4 py-3.5 transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2',
        isSelected ? 'border-brand bg-surface-tint' : 'border-surface-tint hover:bg-surface-soft',
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={isSelected}
        onChange={() => onSelect(value)}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={cn(
          'grid size-6 shrink-0 place-items-center rounded-full border-2',
          isSelected ? 'border-brand' : 'border-ink',
        )}
      >
        {isSelected && <span className="bg-brand size-3 rounded-full" />}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="font-semibold">{title}</span>
        <span className="text-ink-soft text-sm text-pretty">{description}</span>
      </span>
      {trailing && <span className="text-brand shrink-0 font-bold tabular-nums">{trailing}</span>}
    </label>
  )
}
