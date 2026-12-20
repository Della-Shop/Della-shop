import type { FC } from 'react'

type ProductGridSkeletonProps = {
  count: number
}

export const ProductGridSkeleton: FC<ProductGridSkeletonProps> = ({ count }) => {
  return (
    <div
      className="grid grid-cols-2 gap-3.5 md:grid-cols-5 md:gap-6"
      aria-busy="true"
      aria-label="Cargando productos"
    >
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="flex flex-col gap-2">
          <div className="bg-surface-soft aspect-[9/10] animate-pulse rounded-3xl" />
          <div className="bg-surface-soft h-4 w-3/4 animate-pulse rounded-full" />
          <div className="bg-surface-soft h-5 w-1/3 animate-pulse rounded-full" />
        </div>
      ))}
    </div>
  )
}
