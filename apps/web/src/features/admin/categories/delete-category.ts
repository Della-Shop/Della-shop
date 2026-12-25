import type { AdminCategory, ApiError } from '@della/contracts'
import { useCategoryStore } from './category-store'
import { persistCategories } from './persist-categories'

export type DeleteCategoryResult = { isOk: true } | { isOk: false; error: ApiError }

/**
 * Elimina una categoría sin productos (RN-10). Sigue el contrato de `DELETE /admin/categories/:id`:
 * con la API, la cuenta de productos la hará el servidor.
 */
export const deleteCategory = async (
  category: AdminCategory,
  productCount: number,
): Promise<DeleteCategoryResult> => {
  if (productCount > 0) {
    const message = `${category.name} tiene productos. Puedes ocultarla.`
    return { isOk: false, error: { code: 'CATEGORY_IN_USE', message } }
  }
  const isDeleted = persistCategories(() => useCategoryStore.getState().removeCategory(category.id))
  if (!isDeleted) {
    const message = 'No se pudo eliminar en este navegador. Intenta otra vez.'
    return { isOk: false, error: { code: 'VALIDATION_ERROR', message } }
  }
  return { isOk: true }
}
