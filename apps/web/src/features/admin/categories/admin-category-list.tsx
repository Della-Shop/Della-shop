'use client'

import { useState, type FC } from 'react'
import type { AdminCategory, ProductSummary } from '@della/contracts'
import { usePanelStorage } from '@/features/admin/storage/use-panel-storage'
import { AdminCategoryRow } from './admin-category-row'
import { moveCategory } from './move-category'
import { useAdminCategories } from './use-admin-categories'
import { useProductCounts } from './use-product-counts'

const categoryCountLabel = (count: number) => {
  return count === 1 ? '1 categoría' : `${count} categorías`
}

type AdminCategoryListProps = {
  categories: AdminCategory[]
  products: ProductSummary[]
}

export const AdminCategoryList: FC<AdminCategoryListProps> = ({
  categories: serverCategories,
  products,
}) => {
  const isReady = usePanelStorage()
  const categories = useAdminCategories(serverCategories)
  const productCounts = useProductCounts(products)
  const [isOrdering, setIsOrdering] = useState(false)
  const [orderMessage, setOrderMessage] = useState('')

  const handleOrderingToggle = () => {
    setIsOrdering(!isOrdering)
    setOrderMessage('')
  }
  const handleMove = (category: AdminCategory, position: number) => {
    const isSaved = moveCategory(categories, category.id, position)
    setOrderMessage(
      isSaved
        ? `${category.name} quedó en el puesto ${position + 1} de ${categories.length}.`
        : 'No se pudo guardar el orden en este navegador. Intenta otra vez.',
    )
  }

  if (categories.length === 0) {
    return (
      <div className="bg-surface-soft flex flex-col items-center gap-2 rounded-3xl px-6 py-12 text-center">
        <p className="font-display text-2xl">Aún no hay categorías</p>
        <p className="text-ink-soft">Crea la primera para organizar los productos.</p>
      </div>
    )
  }
  return (
    <>
      <div className="flex min-h-11 items-center justify-between gap-3">
        <p className="text-ink-soft text-sm">{categoryCountLabel(categories.length)}</p>
        {categories.length > 1 && (
          <button
            type="button"
            disabled={!isReady}
            onClick={handleOrderingToggle}
            className="text-brand h-11 cursor-pointer font-semibold disabled:cursor-wait disabled:opacity-60"
          >
            {isOrdering ? 'Terminar' : 'Cambiar orden'}
          </button>
        )}
      </div>
      <ul>
        {categories.map((category, index) => (
          <AdminCategoryRow
            key={category.id}
            category={category}
            productCount={productCounts.get(category.slug) ?? 0}
            isOrdering={isOrdering}
            isFirst={index === 0}
            isLast={index === categories.length - 1}
            onMove={(offset) => handleMove(category, index + offset)}
          />
        ))}
      </ul>
      <p role="status" className="text-ink-soft text-sm">
        {orderMessage}
      </p>
    </>
  )
}
