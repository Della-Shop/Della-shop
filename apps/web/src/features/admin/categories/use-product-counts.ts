'use client'

import { useMemo } from 'react'
import type { ProductSummary } from '@della/contracts'
import { mergeProducts } from '@/features/admin/products/merge-products'
import { useProductStore } from '@/features/admin/products/product-store'

/** Cuántos productos tiene cada categoría, por slug. Las que no tienen no aparecen. */
export const useProductCounts = (products: ProductSummary[]) => {
  const savedProducts = useProductStore((state) => state.savedProducts)
  return useMemo(() => {
    const counts = new Map<string, number>()
    mergeProducts(products, savedProducts).forEach(({ category }) => {
      counts.set(category.slug, (counts.get(category.slug) ?? 0) + 1)
    })
    return counts
  }, [products, savedProducts])
}
