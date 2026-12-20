'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { useCartStore } from './cart-store'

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

/** Lee el carrito guardado en el navegador la primera vez y dice si ya está listo. */
export const useCartHydration = () => {
  const isHydrated = useSyncExternalStore(subscribeToHydration, getIsHydrated, getServerIsHydrated)

  useEffect(() => {
    if (!useCartStore.persist.hasHydrated()) {
      void useCartStore.persist.rehydrate()
    }
  }, [])

  return isHydrated
}
