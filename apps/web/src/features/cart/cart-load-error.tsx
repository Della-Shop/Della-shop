'use client'

import type { FC } from 'react'
import { buttonStyles } from '@/components/ui/button-styles'

export const CartLoadError: FC = () => {
  return (
    <div
      role="alert"
      className="bg-surface-soft flex flex-col items-center gap-4 rounded-3xl px-6 py-12 text-center"
    >
      <p className="text-xl font-semibold">No pudimos cargar tu carrito</p>
      <p className="text-ink-soft max-w-xs text-pretty">
        Tus productos siguen guardados. Revisa tu conexión e inténtalo de nuevo.
      </p>
      <button type="button" onClick={() => window.location.reload()} className={buttonStyles()}>
        Reintentar
      </button>
    </div>
  )
}
