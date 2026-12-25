import { useCategoryStore } from './category-store'

/** Hace un cambio en las categorías y lo deshace si el navegador no lo pudo guardar. */
export const persistCategories = (change: () => void) => {
  const { savedCategories, deletedIds, orderedIds } = useCategoryStore.getState()
  try {
    change()
    return true
  } catch {
    try {
      useCategoryStore.setState({ savedCategories, deletedIds, orderedIds })
    } catch {
      // El estado ya volvió a como estaba; solo falló escribirlo otra vez.
    }
    return false
  }
}
