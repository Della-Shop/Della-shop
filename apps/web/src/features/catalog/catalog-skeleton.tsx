import type { FC } from 'react'
import { ProductGridSkeleton } from './product-grid-skeleton'

export const CatalogSkeleton: FC = () => {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-label="Cargando catálogo">
      <div className="bg-surface-soft h-12 w-48 animate-pulse rounded-full" />
      <div className="flex gap-2">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="bg-surface-soft h-11 w-28 animate-pulse rounded-full" />
        ))}
      </div>
      <ProductGridSkeleton count={6} />
    </div>
  )
}
