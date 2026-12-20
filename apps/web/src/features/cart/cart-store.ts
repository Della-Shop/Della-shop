import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { MAX_QUANTITY, MIN_QUANTITY } from './cart-limits'

export type CartLine = {
  productId: string
  variantId: string | null
  quantity: number
}

type CartState = {
  lines: CartLine[]
  addItem: (productId: string, variantId?: string | null) => void
  setQuantity: (productId: string, variantId: string | null, quantity: number) => void
  removeItem: (productId: string, variantId: string | null) => void
  clear: () => void
}

const isSameLine = (line: CartLine, productId: string, variantId: string | null) => {
  return line.productId === productId && line.variantId === variantId
}

const clampQuantity = (quantity: number) => {
  return Math.min(Math.max(quantity, MIN_QUANTITY), MAX_QUANTITY)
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
    return { ...line, quantity: clampQuantity(line.quantity + 1) }
  })
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      addItem: (productId, variantId = null) => {
        set((state) => ({ lines: addToLines(state.lines, productId, variantId) }))
      },
      setQuantity: (productId, variantId, quantity) => {
        set((state) => ({
          lines: state.lines.map((line) =>
            isSameLine(line, productId, variantId)
              ? { ...line, quantity: clampQuantity(quantity) }
              : line,
          ),
        }))
      },
      removeItem: (productId, variantId) => {
        set((state) => ({
          lines: state.lines.filter((line) => !isSameLine(line, productId, variantId)),
        }))
      },
      clear: () => {
        set({ lines: [] })
      },
    }),
    { name: 'della-carrito', storage: createJSONStorage(() => localStorage), skipHydration: true },
  ),
)

export const selectItemCount = (state: CartState) => {
  return state.lines.reduce((total, line) => total + line.quantity, 0)
}
