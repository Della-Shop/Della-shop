import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { Category } from '@della/contracts'

// Reemplazo temporal de `POST /admin/categories`: guarda las categorías nuevas solo en este
// navegador. Con la API, este archivo se elimina.

type CategoryState = {
  savedCategories: Category[]
  addCategory: (category: Category) => void
}

export const useCategoryStore = create<CategoryState>()(
  persist(
    (set) => ({
      savedCategories: [],
      addCategory: (category) => {
        set((state) => ({ savedCategories: [...state.savedCategories, category] }))
      },
    }),
    {
      name: 'della-panel-categorias',
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
)
