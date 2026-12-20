import type { FC } from 'react'
import Link from 'next/link'
import type { CatalogQuery } from '@della/contracts'
import { buttonStyles } from '@/components/ui/button-styles'
import { catalogHref } from './catalog-params'

type CatalogPaginationProps = {
  query: CatalogQuery
  page: number
  pageCount: number
}

export const CatalogPagination: FC<CatalogPaginationProps> = ({ query, page, pageCount }) => {
  if (pageCount <= 1) {
    return null
  }
  const linkClass = buttonStyles({ intent: 'secondary', class: 'h-11 px-5 text-sm' })
  return (
    <nav aria-label="Páginas del catálogo" className="flex items-center justify-between gap-4">
      {page > 1 ? (
        <Link href={catalogHref(query, { page: page - 1 })} className={linkClass}>
          Anterior
        </Link>
      ) : (
        <span />
      )}
      <p className="text-ink-soft text-sm">
        Página {page} de {pageCount}
      </p>
      {page < pageCount ? (
        <Link href={catalogHref(query, { page: page + 1 })} className={linkClass}>
          Siguiente
        </Link>
      ) : (
        <span />
      )}
    </nav>
  )
}
