import type { FC } from 'react'

export const OrderDetailSkeleton: FC = () => {
  return (
    <div
      role="status"
      aria-label="Cargando pedido"
      className="flex flex-col gap-6 motion-safe:animate-pulse"
    >
      <div className="bg-surface-soft h-12 w-56 rounded-2xl" />
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
        <div className="bg-surface-soft h-64 rounded-2xl" />
        <div className="bg-surface-soft h-64 rounded-2xl" />
      </div>
    </div>
  )
}
