import type { FC } from 'react'
import type { ProductSummary } from '@della/contracts'
import { cn } from '@/lib/cn'
import { ProductCard } from './product-card'

type ProductGridProps = {
  products: ProductSummary[]
  className?: string
}

export const ProductGrid: FC<ProductGridProps> = ({ products, className }) => {
  return (
    <ul className={cn('grid grid-cols-2 gap-x-3.5 gap-y-6 md:grid-cols-3 md:gap-6', className)}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  )
}
