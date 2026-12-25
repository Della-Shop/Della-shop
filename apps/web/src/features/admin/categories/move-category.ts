import type { AdminCategory } from '@della/contracts'
import { useCategoryStore } from './category-store'
import { persistCategories } from './persist-categories'

/**
 * Pone una categoría en otro puesto y dice si quedó guardado. Con la API será
 * `PATCH /admin/categories/:id` con `position`.
 */
export const moveCategory = (categories: AdminCategory[], categoryId: string, position: number) => {
  const otherIds = categories.map(({ id }) => id).filter((id) => id !== categoryId)
  const orderedIds = otherIds.toSpliced(position, 0, categoryId)
  return persistCategories(() => useCategoryStore.getState().setOrder(orderedIds))
}
