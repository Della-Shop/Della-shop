import type { CatalogQuery, CatalogSort } from '@della/contracts'
import { routes } from '@/lib/routes'

// Traduce la URL del catálogo (?categoria=&q=&orden=&pagina=) a una consulta y viceversa.

export type RawSearchParams = Record<string, string | string[] | undefined>

type SortOption = {
  value: CatalogSort
  label: string
}

export const SORT_OPTIONS: SortOption[] = [
  { value: 'recientes', label: 'Más recientes' },
  { value: 'precio-menor', label: 'Menor precio' },
  { value: 'precio-mayor', label: 'Mayor precio' },
]

const DEFAULT_QUERY: CatalogQuery = { categorySlug: null, search: '', sort: 'recientes', page: 1 }
const MAX_SEARCH_LENGTH = 80

const firstValue = (value: string | string[] | undefined) => {
  return Array.isArray(value) ? value[0] : value
}

const isCatalogSort = (value: string | undefined): value is CatalogSort => {
  return SORT_OPTIONS.some((option) => option.value === value)
}

const parsePage = (value: string | undefined) => {
  const page = Number.parseInt(value ?? '', 10)
  return Number.isInteger(page) && page > 0 ? page : DEFAULT_QUERY.page
}

export const parseCatalogQuery = (params: RawSearchParams): CatalogQuery => {
  const sort = firstValue(params.orden)
  return {
    categorySlug: firstValue(params.categoria) || null,
    search: (firstValue(params.q) ?? '').trim().slice(0, MAX_SEARCH_LENGTH),
    sort: isCatalogSort(sort) ? sort : DEFAULT_QUERY.sort,
    page: parsePage(firstValue(params.pagina)),
  }
}

/** Arma el enlace del catálogo con cambios. Cambiar un filtro vuelve a la primera página. */
export const catalogHref = (current: CatalogQuery, changes: Partial<CatalogQuery>) => {
  const next = { ...current, page: DEFAULT_QUERY.page, ...changes }
  const params = new URLSearchParams()
  if (next.categorySlug) {
    params.set('categoria', next.categorySlug)
  }
  if (next.search) {
    params.set('q', next.search)
  }
  if (next.sort !== DEFAULT_QUERY.sort) {
    params.set('orden', next.sort)
  }
  if (next.page !== DEFAULT_QUERY.page) {
    params.set('pagina', String(next.page))
  }
  const queryString = params.toString()
  return queryString ? `${routes.catalog}?${queryString}` : routes.catalog
}
