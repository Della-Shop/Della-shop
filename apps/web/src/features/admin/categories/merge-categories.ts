import type { AdminCategory } from '@della/contracts'
import type { CategoryChanges } from './category-store'

/** Aplica a las categorías del servidor lo creado, editado, eliminado y ordenado en el panel. */
export const mergeCategories = (
  categories: AdminCategory[],
  { savedCategories, deletedIds, orderedIds }: CategoryChanges,
): AdminCategory[] => {
  const saved = savedCategories.map((category) => ({
    ...category,
    isVisible: category.isVisible ?? true,
  }))
  const savedById = new Map(saved.map((category) => [category.id, category]))
  const knownIds = new Set(categories.map((category) => category.id))
  const merged = [
    ...categories.map((category) => savedById.get(category.id) ?? category),
    ...saved.filter((category) => !knownIds.has(category.id)),
  ]

  // Las que no están en el orden guardado son nuevas y van al final.
  const positionOf = ({ id }: AdminCategory) => {
    const position = orderedIds.indexOf(id)
    return position === -1 ? orderedIds.length : position
  }
  return merged
    .filter((category) => !deletedIds.includes(category.id))
    .toSorted((a, b) => positionOf(a) - positionOf(b))
}
