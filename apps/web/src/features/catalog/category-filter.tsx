import type { FC } from 'react'
import Link from 'next/link'
import type { CatalogQuery, Category } from '@della/contracts'
import { cn } from '@/lib/cn'
import { catalogHref } from './catalog-params'

type FilterPillProps = {
  href: string
  label: string
  isActive: boolean
}

const FilterPill: FC<FilterPillProps> = ({ href, label, isActive }) => {
  return (
    <li className="shrink-0">
      <Link
        href={href}
        scroll={false}
        aria-current={isActive ? 'page' : undefined}
        className={cn(
          'flex h-11 items-center rounded-full px-5 font-medium whitespace-nowrap transition-colors lg:w-full',
          isActive ? 'bg-brand text-on-brand' : 'bg-surface-soft hover:bg-surface-tint',
        )}
      >
        {label}
      </Link>
    </li>
  )
}

type CategoryFilterProps = {
  categories: Category[]
  query: CatalogQuery
}

export const CategoryFilter: FC<CategoryFilterProps> = ({ categories, query }) => {
  return (
    <nav aria-label="Filtrar por categoría">
      <h2 className="sr-only">Categorías</h2>
      <ul className="-mx-4 flex scrollbar-none gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:px-0">
        <FilterPill
          href={catalogHref(query, { categorySlug: null })}
          label="Todo"
          isActive={query.categorySlug === null}
        />
        {categories.map((category) => (
          <FilterPill
            key={category.id}
            href={catalogHref(query, { categorySlug: category.slug })}
            label={category.name}
            isActive={query.categorySlug === category.slug}
          />
        ))}
      </ul>
    </nav>
  )
}
