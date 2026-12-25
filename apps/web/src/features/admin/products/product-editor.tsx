'use client'

import type { FC } from 'react'
import type { AdminCategory, ProductDetail } from '@della/contracts'
import { ButtonLink } from '@/components/ui/button-link'
import { usePanelStorage } from '@/features/admin/storage/use-panel-storage'
import { routes } from '@/lib/routes'
import { useAvailabilityStore } from './availability-store'
import { ProductForm } from './product-form'
import { ProductFormSkeleton } from './product-form-skeleton'
import { useProductStore } from './product-store'

type ProductEditorProps = {
  productId: string
  /** Producto del servidor. Es null si solo existe en este navegador. */
  product: ProductDetail | null
  categories: AdminCategory[]
  brandNames: string[]
}

/** Busca la versión más reciente del producto y abre el formulario con sus datos. */
export const ProductEditor: FC<ProductEditorProps> = ({
  productId,
  product,
  categories,
  brandNames,
}) => {
  const isReady = usePanelStorage()
  const savedProduct = useProductStore((state) =>
    state.savedProducts.find((candidate) => candidate.id === productId),
  )
  const changedAvailability = useAvailabilityStore((state) => state.changes[productId])

  if (!isReady) {
    return <ProductFormSkeleton />
  }
  const current = savedProduct ?? product
  if (!current) {
    return (
      <div className="bg-surface-soft flex flex-col items-center gap-4 rounded-3xl px-6 py-12 text-center">
        <p className="font-display text-2xl">No encontramos este producto</p>
        <ButtonLink href={routes.adminProducts}>Ver productos</ButtonLink>
      </div>
    )
  }
  return (
    <ProductForm
      product={{ ...current, isAvailable: changedAvailability ?? current.isAvailable }}
      categories={categories}
      brandNames={brandNames}
    />
  )
}
