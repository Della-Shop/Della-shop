'use client'

import { createContext, useContext, useMemo, useState, type FC, type ReactNode } from 'react'
import type { ProductVariant } from '@della/contracts'

type VariantSelection = {
  selectedVariant: ProductVariant | null
  selectVariant: (variantId: string) => void
}

const VariantSelectionContext = createContext<VariantSelection | null>(null)

type VariantSelectionProviderProps = {
  variants: ProductVariant[]
  children: ReactNode
}

/** Comparte el tono escogido entre la galería y la compra. Empieza en el primero disponible. */
export const VariantSelectionProvider: FC<VariantSelectionProviderProps> = ({
  variants,
  children,
}) => {
  const [selectedId, setSelectedId] = useState(
    () => variants.find((variant) => variant.isAvailable)?.id ?? null,
  )
  const selection = useMemo(
    () => ({
      selectedVariant: variants.find((variant) => variant.id === selectedId) ?? null,
      selectVariant: setSelectedId,
    }),
    [variants, selectedId],
  )
  return <VariantSelectionContext value={selection}>{children}</VariantSelectionContext>
}

export const useVariantSelection = () => {
  const selection = useContext(VariantSelectionContext)
  if (!selection) {
    throw new Error('useVariantSelection debe usarse dentro de VariantSelectionProvider.')
  }
  return selection
}
