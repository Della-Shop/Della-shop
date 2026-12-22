'use client'

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import type { ProductSummary } from '@della/contracts'
import { normalizeText } from '@/lib/normalize-text'
import { useAvailabilityStore } from './availability-store'

const subscribeToHydration = (onChange: () => void) => {
  return useAvailabilityStore.persist.onFinishHydration(onChange)
}

const getIsReady = () => {
  return useAvailabilityStore.persist.hasHydrated()
}

const getServerIsReady = () => {
  return false
}

const matchesSearch = (product: ProductSummary, search: string) => {
  const haystack = normalizeText(
    `${product.name} ${product.category.name} ${product.brand?.name ?? ''}`,
  )
  return haystack.includes(search)
}

/** Lista del panel: aplica la búsqueda y los cambios de disponibilidad. */
export const useAdminProducts = (products: ProductSummary[]) => {
  const [search, setSearch] = useState('')
  const changes = useAvailabilityStore((state) => state.changes)
  const setAvailability = useAvailabilityStore((state) => state.setAvailability)
  const isReady = useSyncExternalStore(subscribeToHydration, getIsReady, getServerIsReady)

  useEffect(() => {
    if (!useAvailabilityStore.persist.hasHydrated()) {
      void useAvailabilityStore.persist.rehydrate()
    }
  }, [])

  const visibleProducts = useMemo(() => {
    const normalizedSearch = normalizeText(search)
    return products
      .filter((product) => matchesSearch(product, normalizedSearch))
      .map((product) => ({
        ...product,
        isAvailable: changes[product.id] ?? product.isAvailable,
      }))
  }, [products, search, changes])

  return { search, setSearch, visibleProducts, setAvailability, isReady }
}
