'use client'

import { useMemo } from 'react'
import type { AdminCategory } from '@della/contracts'
import { useCategoryStore } from './category-store'
import { mergeCategories } from './merge-categories'

/** Categorías del servidor con los cambios hechos en este navegador. */
export const useAdminCategories = (categories: AdminCategory[]) => {
  const savedCategories = useCategoryStore((state) => state.savedCategories)
  const deletedIds = useCategoryStore((state) => state.deletedIds)
  const orderedIds = useCategoryStore((state) => state.orderedIds)
  return useMemo(
    () => mergeCategories(categories, { savedCategories, deletedIds, orderedIds }),
    [categories, savedCategories, deletedIds, orderedIds],
  )
}
