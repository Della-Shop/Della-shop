import type { AdminCategory, ApiError, SaveCategoryRequest } from '@della/contracts'
import { createLocalId } from '@/features/admin/storage/create-local-id'
import { slugify } from '@/lib/slugify'
import { useCategoryStore } from './category-store'
import { persistCategories } from './persist-categories'

export const MAX_CATEGORY_NAME_LENGTH = 40

export type SaveCategoryResult =
  { isOk: true; category: AdminCategory } | { isOk: false; error: ApiError }

type SaveCategoryInput = {
  request: SaveCategoryRequest
  categories: AdminCategory[]
  /** Categoría que se edita, o null si es nueva. */
  existing: AdminCategory | null
}

const fail = (message: string): SaveCategoryResult => {
  return { isOk: false, error: { code: 'VALIDATION_ERROR', message } }
}

/** Una categoría renombrada conserva su dirección, así que otra nueva puede chocar con ella. */
const createSlug = (name: string, categories: AdminCategory[]) => {
  const base = slugify(name)
  const usedSlugs = new Set(categories.map((category) => category.slug))
  let slug = base
  for (let suffix = 2; usedSlugs.has(slug); suffix += 1) {
    slug = `${base}-${suffix}`
  }
  return slug
}

/**
 * Guarda una categoría nueva o editada. Sigue el contrato de `POST` y `PATCH /admin/categories`:
 * cuando exista la API, esta función solo la llamará. Mientras tanto queda en este navegador.
 */
export const saveCategory = async ({
  request,
  categories,
  existing,
}: SaveCategoryInput): Promise<SaveCategoryResult> => {
  const name = request.name.trim()
  const nameKey = slugify(name)
  if (!nameKey) {
    return fail('Escribe el nombre de la categoría.')
  }
  const repeated = categories.find(
    (category) => category.id !== existing?.id && slugify(category.name) === nameKey,
  )
  if (repeated) {
    return fail(`Ya existe la categoría ${repeated.name}.`)
  }

  const category: AdminCategory = {
    id: existing?.id ?? createLocalId('cat'),
    // La dirección no cambia al editar, para no dañar los enlaces ya compartidos.
    slug: existing?.slug ?? createSlug(name, categories),
    name,
    imageUrl: request.imageUrl,
    isVisible: request.isVisible,
  }
  const isSaved = persistCategories(() => useCategoryStore.getState().putCategory(category))
  return isSaved
    ? { isOk: true, category }
    : fail('No hay espacio en este navegador para guardar la categoría.')
}
