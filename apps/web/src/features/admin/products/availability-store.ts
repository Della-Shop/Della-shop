import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

// Reemplazo temporal de `PATCH /admin/products/:id`: guarda los cambios solo en este
// navegador, así que la tienda no los muestra todavía. Con la API, este archivo se elimina.

type AvailabilityState = {
  changes: Record<string, boolean>
  setAvailability: (productId: string, isAvailable: boolean) => void
}

export const useAvailabilityStore = create<AvailabilityState>()(
  persist(
    (set) => ({
      changes: {},
      setAvailability: (productId, isAvailable) => {
        set((state) => ({ changes: { ...state.changes, [productId]: isAvailable } }))
      },
    }),
    {
      name: 'della-panel-disponibilidad',
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
)
