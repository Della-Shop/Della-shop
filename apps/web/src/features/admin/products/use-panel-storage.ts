'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { useAvailabilityStore } from './availability-store'
import { useCategoryStore } from './category-store'
import { useProductStore } from './product-store'

const PANEL_STORES = [useAvailabilityStore, useCategoryStore, useProductStore]

const subscribeToHydration = (onChange: () => void) => {
  const unsubscribes = PANEL_STORES.map((store) => store.persist.onFinishHydration(onChange))
  return () => {
    unsubscribes.forEach((unsubscribe) => unsubscribe())
  }
}

const getIsReady = () => {
  return PANEL_STORES.every((store) => store.persist.hasHydrated())
}

// En el servidor no hay almacenamiento del navegador: los cambios aún no se han leído.
const getServerIsReady = () => {
  return false
}

/** Lee los cambios del panel guardados en este navegador y dice si ya están listos. */
export const usePanelStorage = () => {
  const isReady = useSyncExternalStore(subscribeToHydration, getIsReady, getServerIsReady)

  useEffect(() => {
    PANEL_STORES.filter((store) => !store.persist.hasHydrated()).forEach((store) => {
      void store.persist.rehydrate()
    })
  }, [])

  return isReady
}
