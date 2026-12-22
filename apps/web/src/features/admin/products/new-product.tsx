'use client'

import type { FC } from 'react'
import type { Category } from '@della/contracts'
import { ProductForm } from './product-form'
import { ProductFormSkeleton } from './product-form-skeleton'
import { usePanelStorage } from './use-panel-storage'

type NewProductProps = {
  categories: Category[]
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
