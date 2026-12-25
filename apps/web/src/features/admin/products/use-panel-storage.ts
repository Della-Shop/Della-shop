'use client'

import { createStorageHook } from '@/features/admin/storage/create-storage-hook'
import { useAvailabilityStore } from './availability-store'
import { useCategoryStore } from './category-store'
import { useProductStore } from './product-store'

/** Lee los cambios de productos guardados en este navegador y dice si ya están listos. */
export const usePanelStorage = createStorageHook([
  useAvailabilityStore,
  useCategoryStore,
  useProductStore,
])
