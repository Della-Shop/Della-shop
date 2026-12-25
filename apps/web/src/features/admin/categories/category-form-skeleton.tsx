import type { FC } from 'react'

export const CategoryFormSkeleton: FC = () => {
  return (
    <div
      role="status"
      aria-label="Cargando formulario"
      className="flex flex-col gap-6 motion-safe:animate-pulse"
    >
      <div className="bg-surface-soft mt-8 h-13 rounded-2xl" />
      <div className="bg-surface-soft mt-8 h-80 rounded-2xl sm:h-52" />
      <div className="bg-surface-soft h-13 rounded-2xl" />
      <div className="bg-surface-soft h-13 rounded-full" />
    </div>
  )
}
