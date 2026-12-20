import type { FC } from 'react'

export const ProductSkeleton: FC = () => {
  return (
    <div className="flex flex-col gap-5 md:gap-8" aria-busy="true" aria-label="Cargando producto">
      <div className="bg-surface-soft h-5 w-56 animate-pulse rounded-full" />
      <div className="grid gap-6 md:grid-cols-2 md:gap-14">
        <div className="bg-surface-soft aspect-square animate-pulse rounded-4xl" />
        <div className="flex flex-col gap-6">
          <div className="bg-surface-soft h-12 w-3/4 animate-pulse rounded-full" />
          <div className="bg-surface-soft h-9 w-1/3 animate-pulse rounded-full" />
          <div className="bg-surface-soft h-13 animate-pulse rounded-full" />
          <div className="bg-surface-soft h-13 animate-pulse rounded-full" />
          <div className="bg-surface-soft h-24 animate-pulse rounded-3xl" />
        </div>
      </div>
    </div>
  )
}
