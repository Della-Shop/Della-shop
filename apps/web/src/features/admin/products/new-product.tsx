'use client'

import type { FC } from 'react'
import type { AdminCategory } from '@della/contracts'
import { usePanelStorage } from '@/features/admin/storage/use-panel-storage'
import { ProductForm } from './product-form'
import { ProductFormSkeleton } from './product-form-skeleton'

type NewProductProps = {
  categories: AdminCategory[]
  brandNames: string[]
}

/** Espera a leer lo guardado antes de abrir el formulario: guardar antes borraría lo anterior. */
export const NewProduct: FC<NewProductProps> = ({ categories, brandNames }) => {
  const isReady = usePanelStorage()
  if (!isReady) {
    return <ProductFormSkeleton />
  }
  return <ProductForm product={null} categories={categories} brandNames={brandNames} />
}
