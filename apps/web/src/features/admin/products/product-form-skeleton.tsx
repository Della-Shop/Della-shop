import type { FC } from 'react'

export const ProductFormSkeleton: FC = () => {
  return (
    <div
      role="status"
      aria-label="Cargando formulario"
      className="flex flex-col gap-6 motion-safe:animate-pulse"
    >
      <div className="bg-surface-soft mt-9 h-28 w-24 rounded-2xl" />
      <div className="bg-surface-soft mt-8 h-13 rounded-2xl" />
      <div className="bg-surface-soft mt-8 h-13 rounded-2xl" />
      <div className="bg-surface-soft mt-8 h-13 rounded-2xl" />
      <div className="bg-surface-soft mt-8 h-28 rounded-2xl" />
    </div>
  )
}
