import type { FC } from 'react'
import Link from 'next/link'
import type { CatalogPage, CatalogQuery, Category } from '@della/contracts'
import { getCatalogPage, getCategories } from '@/lib/catalog'
import { CatalogPagination } from './catalog-pagination'
import {
  catalogHref,
  parseCatalogQuery,
  SORT_OPTIONS,
  type RawSearchParams,
} from './catalog-params'
import { CatalogSearchForm } from './catalog-search-form'
import { CategoryFilter } from './category-filter'
import { EmptyResults } from './empty-results'
import { ProductGrid } from './product-grid'
import { SortSelect } from './sort-select'

const pageTitle = (query: CatalogQuery, categories: Category[]) => {
  const category = categories.find((candidate) => candidate.slug === query.categorySlug)
  return category?.name ?? 'Catálogo'
}

const resultCountLabel = (total: number) => {
  return total === 1 ? '1 producto' : `${total} productos`
}

type CatalogToolbarProps = {
  query: CatalogQuery
  result: CatalogPage
}

const CatalogToolbar: FC<CatalogToolbarProps> = ({ query, result }) => {
  const sortOptions = SORT_OPTIONS.map((option) => ({
    ...option,
    href: catalogHref(query, { sort: option.value }),
  }))
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-ink-soft" role="status">
        {resultCountLabel(result.total)}
        {query.search && (
          <>
            {' '}
            para <span className="text-ink font-semibold">“{query.search}”</span>.{' '}
            <Link
              href={catalogHref(query, { search: '' })}
              className="text-brand font-semibold underline"
            >
              Quitar búsqueda
            </Link>
          </>
        )}
      </p>
      <SortSelect options={sortOptions} value={query.sort} />
    </div>
  )
}

type CatalogContentProps = {
  searchParams: Promise<RawSearchParams>
}

export const CatalogContent = async ({ searchParams }: CatalogContentProps) => {
  const query = parseCatalogQuery(await searchParams)
  const [result, categories] = await Promise.all([getCatalogPage(query), getCategories()])

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h1 className="font-display text-4xl md:text-6xl">{pageTitle(query, categories)}</h1>
        <CatalogSearchForm query={query} />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-10">
        <aside className="min-w-0 lg:col-span-1">
          <CategoryFilter categories={categories} query={query} />
        </aside>
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-3">
          <CatalogToolbar query={query} result={result} />
          {result.products.length > 0 ? (
            <ProductGrid products={result.products} />
          ) : (
            <EmptyResults />
          )}
          <CatalogPagination query={query} page={result.page} pageCount={result.pageCount} />
        </div>
      </div>
    </>
  )
}
