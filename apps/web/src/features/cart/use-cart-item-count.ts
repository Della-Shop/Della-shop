'use client'

import { selectItemCount, useCartStore } from './cart-store'
import { useCartHydration } from './use-cart-hydration'

/**
 * Cantidad de productos en el carrito. Devuelve null hasta leer el
 * almacenamiento del navegador, para no mostrar un 0 falso al cargar.
 */
export const useCartItemCount = () => {
  const count = useCartStore(selectItemCount)
  const isHydrated = useCartHydration()
  return isHydrated ? count : null
}
