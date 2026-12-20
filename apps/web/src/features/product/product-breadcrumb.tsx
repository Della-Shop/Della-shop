import type { FC } from 'react'
import Link from 'next/link'
import type { ProductSummary } from '@della/contracts'
import { routes } from '@/lib/routes'

type ProductBreadcrumbProps = {
  product: Pick<ProductSummary, 'name' | 'category'>
}

export const ProductBreadcrumb: FC<ProductBreadcrumbProps> = ({ product }) => {
  return (
    <nav aria-label="Ruta de navegación" className="text-ink-soft text-sm">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li>
          <Link href={routes.catalog} className="hover:text-brand">
            Catálogo
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link href={routes.category(product.category.slug)} className="hover:text-brand">
            {product.category.name}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-ink font-medium">
          {product.name}
        </li>
      </ol>
    </nav>
  )
}
