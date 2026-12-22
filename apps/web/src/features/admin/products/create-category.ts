import type { ApiError, Category, SaveCategoryRequest } from '@della/contracts'
import { slugify } from '@/lib/slugify'
import { useCategoryStore } from './category-store'
import { createLocalId } from './create-local-id'

export const MAX_CATEGORY_NAME_LENGTH = 40

export type CreateCategoryResult =
  { isOk: true; category: Category } | { isOk: false; error: ApiError }

const fail = (message: string): CreateCategoryResult => {
  return { isOk: false, error: { code: 'VALIDATION_ERROR', message } }
}

/**
 * Crea una categoría. Sigue el contrato de `POST /admin/categories`: cuando exista la API,
 * esta función solo la llamará. Mientras tanto queda en este navegador.
 */
export const createCategory = async (
  request: SaveCategoryRequest,
  categories: Category[],
): Promise<CreateCategoryResult> => {
  const name = request.name.trim()
  const slug = slugify(name)
  if (!slug) {
    return fail('Escribe el nombre de la categoría.')
  }
  const repeated = categories.find((category) => category.slug === slug)
  if (repeated) {
    return fail(`Ya existe la categoría ${repeated.name}. Escógela en la lista.`)
  }

  const category: Category = { id: createLocalId('cat'), name, slug, imageUrl: null }
  const previousCategories = useCategoryStore.getState().savedCategories
  try {
    useCategoryStore.getState().addCategory(category)
  } catch {
    useCategoryStore.setState({ savedCategories: previousCategories })
    return fail('No hay espacio en este navegador para guardar la categoría.')
  }
  return { isOk: true, category }
}
