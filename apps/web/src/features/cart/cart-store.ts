import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export type CartLine = {
  productId: string
  variantId: string | null
  quantity: number
}

type CartState = {
  lines: CartLine[]
  addItem: (productId: string, variantId?: string | null) => void
}

const MAX_QUANTITY = 20

const isSameLine = (line: CartLine, productId: string, variantId: string | null) => {
  return line.productId === productId && line.variantId === variantId
}

const addToLines = (lines: CartLine[], productId: string, variantId: string | null) => {
  const existing = lines.find((line) => isSameLine(line, productId, variantId))
  if (!existing) {
    return [...lines, { productId, variantId, quantity: 1 }]
  }
  return lines.map((line) => {
    if (line !== existing) {
      return line
    }
    return { ...line, quantity: Math.min(line.quantity + 1, MAX_QUANTITY) }
  })
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      addItem: (productId, variantId = null) => {
        set((state) => ({ lines: addToLines(state.lines, productId, variantId) }))
      },
    }),
    { name: 'della-carrito', storage: createJSONStorage(() => localStorage), skipHydration: true },
  ),
)

export const selectItemCount = (state: CartState) => {
  return state.lines.reduce((total, line) => total + line.quantity, 0)
}
