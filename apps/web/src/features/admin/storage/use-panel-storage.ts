'use client'

import { useCategoryStore } from '@/features/admin/categories/category-store'
import { useAvailabilityStore } from '@/features/admin/products/availability-store'
import { useProductStore } from '@/features/admin/products/product-store'
import { createStorageHook } from './create-storage-hook'

/** Lee los productos y categorías guardados en este navegador y dice si ya están listos. */
export const usePanelStorage = createStorageHook([
  useAvailabilityStore,
  useCategoryStore,
  useProductStore,
])
