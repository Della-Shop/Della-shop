'use client'

import type { FC } from 'react'
import type { ProductVariant } from '@della/contracts'
import { cn } from '@/lib/cn'

type VariantSwatchProps = {
  variant: ProductVariant
  isSelected: boolean
  onSelect: (variantId: string) => void
}

const VariantSwatch: FC<VariantSwatchProps> = ({ variant, isSelected, onSelect }) => {
  const label = variant.isAvailable ? variant.name : `${variant.name}, agotado`
  return (
    <label
      title={label}
      className={cn(
        'has-focus-visible:outline-brand relative grid size-12 place-items-center rounded-full border-2 transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2',
        isSelected ? 'border-brand' : 'border-transparent',
        variant.isAvailable ? 'cursor-pointer' : 'cursor-not-allowed opacity-40',
      )}
    >
      <input
        type="radio"
        name="tono"
        value={variant.id}
        checked={isSelected}
        disabled={!variant.isAvailable}
        onChange={() => onSelect(variant.id)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className="border-star-line/30 size-9 rounded-full border"
        style={{ backgroundColor: variant.colorHex ?? undefined }}
      />
      {!variant.isAvailable && (
        <span aria-hidden="true" className="bg-ink absolute h-0.5 w-11 rotate-45 rounded-full" />
      )}
      <span className="sr-only">{label}</span>
    </label>
  )
}

type VariantPickerProps = {
  variants: ProductVariant[]
  selectedId: string | null
  onSelect: (variantId: string) => void
}

export const VariantPicker: FC<VariantPickerProps> = ({ variants, selectedId, onSelect }) => {
  const selected = variants.find((variant) => variant.id === selectedId)
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 font-semibold">
        Tono: <span className="font-normal">{selected?.name ?? 'escoge uno'}</span>
      </legend>
      <div className="flex flex-wrap gap-1.5">
        {variants.map((variant) => (
          <VariantSwatch
            key={variant.id}
            variant={variant}
            isSelected={variant.id === selectedId}
            onSelect={onSelect}
          />
        ))}
      </div>
    </fieldset>
  )
}
