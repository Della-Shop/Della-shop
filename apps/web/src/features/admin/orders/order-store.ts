import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { OrderDetail } from '@della/contracts'

// Reemplazo temporal de `PATCH /admin/orders/:id`: guarda el estado y el pago solo en este
// navegador. Con la API, este archivo se elimina.

export type OrderChange = Pick<OrderDetail, 'status' | 'paidAt'>

type OrderState = {
  changes: Record<string, OrderChange>
  putChange: (orderId: string, change: OrderChange) => void
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      changes: {},
      putChange: (orderId, change) => {
        set((state) => ({ changes: { ...state.changes, [orderId]: change } }))
      },
    }),
    {
      name: 'della-panel-pedidos',
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
)
