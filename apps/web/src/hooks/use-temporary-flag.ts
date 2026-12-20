'use client'

import { useEffect, useState } from 'react'

/** Bandera que vuelve sola a false después de `durationMs`. Sirve para confirmaciones breves. */
export const useTemporaryFlag = (durationMs: number) => {
  const [isOn, setIsOn] = useState(false)

  useEffect(() => {
    if (!isOn) {
      return
    }
    const timer = setTimeout(() => setIsOn(false), durationMs)
    return () => clearTimeout(timer)
  }, [isOn, durationMs])

  const turnOn = () => {
    setIsOn(true)
  }

  return [isOn, turnOn] as const
}
