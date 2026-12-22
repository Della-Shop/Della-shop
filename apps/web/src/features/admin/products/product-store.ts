import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { ProductDetail } from '@della/contracts'

// Reemplazo temporal de `POST` y `PATCH /admin/products`: guarda los productos creados y
// editados solo en este navegador. Con la API, este archivo se elimina.

type ProductState = {
  /** Del más reciente al más antiguo. */
  savedProducts: ProductDetail[]
  /** Aviso para la lista después de guardar. No se conserva al recargar. */
  notice: string | null
  putProduct: (product: ProductDetail) => void
  setNotice: (notice: string | null) => void
}

const putInList = (products: ProductDetail[], product: ProductDetail) => {
  const exists = products.some((candidate) => candidate.id === product.id)
  if (!exists) {
    return [product, ...products]
  }
  return products.map((candidate) => (candidate.id === product.id ? product : candidate))
}

export const useProductStore = create<ProductState>()(
  persist(
    (set) => ({
      savedProducts: [],
      notice: null,
      putProduct: (product) => {
        set((state) => ({ savedProducts: putInList(state.savedProducts, product) }))
      },
      setNotice: (notice) => {
        set({ notice })
      },
    }),
    {
      name: 'della-panel-productos',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ savedProducts: state.savedProducts }),
      skipHydration: true,
    },
  ),
)
