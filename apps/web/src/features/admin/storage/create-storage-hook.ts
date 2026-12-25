import { useEffect, useSyncExternalStore } from 'react'

type PersistedStore = {
  persist: {
    hasHydrated: () => boolean
    onFinishHydration: (onFinish: () => void) => () => void
    rehydrate: () => Promise<void> | void
  }
}

// En el servidor no hay almacenamiento del navegador: los cambios aún no se han leído.
const getServerIsReady = () => {
  return false
}

/** Crea un hook que lee los stores guardados en este navegador y dice si ya están listos. */
export const createStorageHook = (stores: PersistedStore[]) => {
  const subscribe = (onChange: () => void) => {
    const unsubscribes = stores.map((store) => store.persist.onFinishHydration(onChange))
    return () => {
      unsubscribes.forEach((unsubscribe) => unsubscribe())
    }
  }

  const getIsReady = () => {
    return stores.every((store) => store.persist.hasHydrated())
  }

  const useStorage = () => {
    const isReady = useSyncExternalStore(subscribe, getIsReady, getServerIsReady)

    useEffect(() => {
      stores
        .filter((store) => !store.persist.hasHydrated())
        .forEach((store) => {
          void store.persist.rehydrate()
        })
    }, [])

    return isReady
  }

  return useStorage
}
