import type { FC } from 'react'
import Link from 'next/link'
import type { AdminCategory } from '@della/contracts'
import { EditIcon } from '@/components/ui/icons'
import { CategoryStarImage } from '@/features/catalog/category-star-image'
import { cn } from '@/lib/cn'
import { routes } from '@/lib/routes'
import { CategoryOrderButtons } from './category-order-buttons'
import { productCountLabel } from './product-count-label'

type AdminCategoryRowProps = {
  category: AdminCategory
  productCount: number
  isOrdering: boolean
  isFirst: boolean
  isLast: boolean
  /** -1 sube un puesto y 1 lo baja. */
  onMove: (offset: -1 | 1) => void
}

export const AdminCategoryRow: FC<AdminCategoryRowProps> = ({
  category,
  productCount,
  isOrdering,
  isFirst,
  isLast,
  onMove,
}) => {
  return (
    <li className="md:border-surface-tint hover:bg-surface-soft relative flex items-center gap-3 py-3 transition-colors md:gap-4 md:border-t">
      <CategoryStarImage
        imageUrl={category.imageUrl}
        className={cn('size-15 shrink-0', !category.isVisible && 'opacity-50')}
      />
      <div className="min-w-0 flex-1">
        <h2 className="font-semibold wrap-break-word md:text-lg">
          {isOrdering ? (
            category.name
          ) : (
            // El área del enlace cubre toda la fila.
            <Link
              href={routes.adminCategory(category.id)}
              className="after:absolute after:inset-0 after:rounded-2xl"
            >
              <span className="sr-only">Editar </span>
              {category.name}
            </Link>
          )}
        </h2>
        <p className="text-ink-soft text-sm">
          {category.isVisible ? 'Visible en la tienda' : 'Oculta'}
          {!isOrdering && ` · ${productCountLabel(productCount)}`}
        </p>
      </div>
      {isOrdering ? (
        <CategoryOrderButtons
          categoryName={category.name}
          isFirst={isFirst}
          isLast={isLast}
          onMove={onMove}
        />
      ) : (
        <EditIcon className="text-brand mx-2.75 size-5.5 shrink-0" />
      )}
    </li>
  )
}
