import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { AdminCategory, Category } from '@della/contracts'

// Reemplazo temporal de `/admin/categories`: guarda las categorías creadas y editadas, las
// eliminadas y el orden solo en este navegador. Con la API, este archivo se elimina.

/** Las guardadas antes de poder ocultar no traen `isVisible`: cuentan como visibles. */
type SavedCategory = Category & Partial<Pick<AdminCategory, 'isVisible'>>

export type CategoryChanges = {
  savedCategories: SavedCategory[]
  deletedIds: string[]
  /** Ids en el orden escogido. Vacío mientras no se cambie. */
  orderedIds: string[]
}

type CategoryState = CategoryChanges & {
  /** Aviso para la lista después de guardar. No se conserva al recargar. */
  notice: string | null
  putCategory: (category: AdminCategory) => void
  removeCategory: (categoryId: string) => void
  setOrder: (categoryIds: string[]) => void
  setNotice: (notice: string | null) => void
}

const putInList = (categories: SavedCategory[], category: AdminCategory) => {
  const exists = categories.some((candidate) => candidate.id === category.id)
  if (!exists) {
    return [...categories, category]
  }
  return categories.map((candidate) => (candidate.id === category.id ? category : candidate))
}

export const useCategoryStore = create<CategoryState>()(
  persist(
    (set) => ({
      savedCategories: [],
      deletedIds: [],
      orderedIds: [],
      notice: null,
      putCategory: (category) => {
        set((state) => ({ savedCategories: putInList(state.savedCategories, category) }))
      },
      removeCategory: (categoryId) => {
        set((state) => ({
          savedCategories: state.savedCategories.filter(({ id }) => id !== categoryId),
          deletedIds: [...state.deletedIds, categoryId],
        }))
      },
      setOrder: (categoryIds) => {
        set({ orderedIds: categoryIds })
      },
      setNotice: (notice) => {
        set({ notice })
      },
    }),
    {
      name: 'della-panel-categorias',
      storage: createJSONStorage(() => localStorage),
      partialize: ({ savedCategories, deletedIds, orderedIds }) => ({
        savedCategories,
        deletedIds,
        orderedIds,
      }),
      skipHydration: true,
    },
  ),
)
