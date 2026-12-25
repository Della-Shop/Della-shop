'use client'

import { useMemo, useState } from 'react'
import type { Category, ProductSummary } from '@della/contracts'
import { useCategoryStore } from '@/features/admin/categories/category-store'
import { usePanelStorage } from '@/features/admin/storage/use-panel-storage'
import { normalizeText } from '@/lib/normalize-text'
import { useAvailabilityStore } from './availability-store'
import { mergeProducts } from './merge-products'
import { useProductStore } from './product-store'

const matchesSearch = (product: ProductSummary, search: string) => {
  const haystack = normalizeText(
    `${product.name} ${product.category.name} ${product.brand?.name ?? ''}`,
  )
  return haystack.includes(search)
}

/** Muestra el nombre actual de la categoría, por si se cambió en el panel. */
const withCurrentCategory = (product: ProductSummary, savedCategories: Category[]) => {
  const category = savedCategories.find((candidate) => candidate.slug === product.category.slug)
  return category ? { ...product, category: { name: category.name, slug: category.slug } } : product
}

/** Lista del panel: aplica la búsqueda, los productos guardados y los cambios de disponibilidad. */
export const useAdminProducts = (products: ProductSummary[]) => {
  const [search, setSearch] = useState('')
  const isReady = usePanelStorage()
  const savedProducts = useProductStore((state) => state.savedProducts)
  const savedCategories = useCategoryStore((state) => state.savedCategories)
  const changes = useAvailabilityStore((state) => state.changes)
  const setAvailability = useAvailabilityStore((state) => state.setAvailability)

  const visibleProducts = useMemo(() => {
    const normalizedSearch = normalizeText(search)
    return mergeProducts(products, savedProducts)
      .map((product) => withCurrentCategory(product, savedCategories))
      .filter((product) => matchesSearch(product, normalizedSearch))
      .map((product) => ({
        ...product,
        isAvailable: changes[product.id] ?? product.isAvailable,
      }))
  }, [products, savedProducts, savedCategories, search, changes])

  return { search, setSearch, visibleProducts, setAvailability, isReady }
}
