import type { FC } from 'react'
import Form from 'next/form'
import type { CatalogQuery } from '@della/contracts'
import { SearchIcon } from '@/components/ui/icons'
import { routes } from '@/lib/routes'

type CatalogSearchFormProps = {
  query: CatalogQuery
}

export const CatalogSearchForm: FC<CatalogSearchFormProps> = ({ query }) => {
  return (
    <Form action={routes.catalog} role="search" className="relative w-full md:max-w-sm">
      <label htmlFor="buscar-catalogo" className="sr-only">
        Buscar en el catálogo
      </label>
      <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2" />
      <input
        id="buscar-catalogo"
        name="q"
        type="search"
        defaultValue={query.search}
        placeholder="Buscar labial, bolso, rubor…"
        className="bg-surface-soft placeholder:text-ink-soft h-12 w-full rounded-full pr-4 pl-11"
      />
      {query.categorySlug && <input type="hidden" name="categoria" value={query.categorySlug} />}
    </Form>
  )
}
