'use client'

import { useCartStore, type CartLine } from './cart-store'
import { useCartHydration } from './use-cart-hydration'

/** Líneas del carrito, o null mientras no se ha leído el almacenamiento del navegador. */
export const useCartLines = (): CartLine[] | null => {
  const lines = useCartStore((state) => state.lines)
  const isHydrated = useCartHydration()
  return isHydrated ? lines : null
}
