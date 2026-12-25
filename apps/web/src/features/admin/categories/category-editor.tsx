'use client'

import { useState, type FC } from 'react'
import type { AdminCategory, ProductSummary } from '@della/contracts'
import { ButtonLink } from '@/components/ui/button-link'
import { usePanelStorage } from '@/features/admin/storage/use-panel-storage'
import { routes } from '@/lib/routes'
import { CategoryForm } from './category-form'
import { CategoryFormSkeleton } from './category-form-skeleton'
import { useAdminCategories } from './use-admin-categories'
import { useProductCounts } from './use-product-counts'

type CategoryEditorProps = {
  /** Es null al crear una nueva. */
  categoryId: string | null
  categories: AdminCategory[]
  products: ProductSummary[]
}

type LoadedEditorProps = Omit<CategoryEditorProps, 'products'> & {
  productCounts: Map<string, number>
}

const LoadedEditor: FC<LoadedEditorProps> = ({ categoryId, categories, productCounts }) => {
  // Se conserva la categoría con la que se abrió: al eliminarla sale de la lista un momento
  // antes de cambiar de página, y no debe verse el aviso de que no existe.
  const [category] = useState(() => categories.find(({ id }) => id === categoryId) ?? null)
  if (categoryId && !category) {
    return (
      <div className="bg-surface-soft flex flex-col items-center gap-4 rounded-3xl px-6 py-12 text-center">
        <p className="font-display text-2xl">No encontramos esta categoría</p>
        <ButtonLink href={routes.adminCategories}>Ver categorías</ButtonLink>
      </div>
    )
  }
  return (
    <CategoryForm
      category={category}
      categories={categories}
      productCount={category ? (productCounts.get(category.slug) ?? 0) : 0}
    />
  )
}

/** Espera a leer lo guardado en este navegador y abre el formulario con la última versión. */
export const CategoryEditor: FC<CategoryEditorProps> = ({
  categoryId,
  categories: serverCategories,
  products,
}) => {
  const isReady = usePanelStorage()
  const categories = useAdminCategories(serverCategories)
  const productCounts = useProductCounts(products)
  if (!isReady) {
    return <CategoryFormSkeleton />
  }
  return (
    <LoadedEditor categoryId={categoryId} categories={categories} productCounts={productCounts} />
  )
}
