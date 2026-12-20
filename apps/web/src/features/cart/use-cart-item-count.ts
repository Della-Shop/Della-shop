'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { selectItemCount, useCartStore } from './cart-store'

const subscribeToHydration = (onChange: () => void) => {
  return useCartStore.persist.onFinishHydration(onChange)
}

const getIsHydrated = () => {
  return useCartStore.persist.hasHydrated()
}

// En el servidor no hay almacenamiento del navegador: el carrito aún no se ha leído.
const getServerIsHydrated = () => {
  return false
}

/**
 * Cantidad de productos en el carrito. Devuelve null hasta leer el
 * almacenamiento del navegador, para no mostrar un 0 falso al cargar.
 */
export const useCartItemCount = () => {
  const count = useCartStore(selectItemCount)
  const isHydrated = useSyncExternalStore(subscribeToHydration, getIsHydrated, getServerIsHydrated)

  useEffect(() => {
    if (!useCartStore.persist.hasHydrated()) {
      void useCartStore.persist.rehydrate()
    }
  }, [])

  return isHydrated ? count : null
}
