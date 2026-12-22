'use client'

import { useMemo } from 'react'
import type { Category } from '@della/contracts'
import { useCategoryStore } from './category-store'

/** Categorías del servidor más las creadas en este navegador. */
export const useAdminCategories = (categories: Category[]) => {
  const savedCategories = useCategoryStore((state) => state.savedCategories)
  return useMemo(() => [...categories, ...savedCategories], [categories, savedCategories])
}
