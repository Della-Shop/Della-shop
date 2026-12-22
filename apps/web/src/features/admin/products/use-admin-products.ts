'use client'

import { useMemo, useState } from 'react'
import type { ProductSummary } from '@della/contracts'
import { normalizeText } from '@/lib/normalize-text'
import { useAvailabilityStore } from './availability-store'
import { useProductStore } from './product-store'
import { usePanelStorage } from './use-panel-storage'

const matchesSearch = (product: ProductSummary, search: string) => {
  const haystack = normalizeText(
    `${product.name} ${product.category.name} ${product.brand?.name ?? ''}`,
  )
  return haystack.includes(search)
}

/** Pone primero los productos nuevos y cambia los editados por su versión guardada. */
const mergeProducts = (products: ProductSummary[], savedProducts: ProductSummary[]) => {
  const savedById = new Map(savedProducts.map((product) => [product.id, product]))
  const knownIds = new Set(products.map((product) => product.id))
  const newProducts = savedProducts.filter((product) => !knownIds.has(product.id))
  return [...newProducts, ...products.map((product) => savedById.get(product.id) ?? product)]
}

/** Lista del panel: aplica la búsqueda, los productos guardados y los cambios de disponibilidad. */
export const useAdminProducts = (products: ProductSummary[]) => {
  const [search, setSearch] = useState('')
  const isReady = usePanelStorage()
  const savedProducts = useProductStore((state) => state.savedProducts)
  const changes = useAvailabilityStore((state) => state.changes)
  const setAvailability = useAvailabilityStore((state) => state.setAvailability)

  const visibleProducts = useMemo(() => {
    const normalizedSearch = normalizeText(search)
    return mergeProducts(products, savedProducts)
      .filter((product) => matchesSearch(product, normalizedSearch))
      .map((product) => ({
        ...product,
        isAvailable: changes[product.id] ?? product.isAvailable,
      }))
  }, [products, savedProducts, search, changes])

  return { search, setSearch, visibleProducts, setAvailability, isReady }
}
