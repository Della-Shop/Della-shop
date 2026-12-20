import type { FC } from 'react'
import { ButtonLink } from '@/components/ui/button-link'
import { routes } from '@/lib/routes'

export const EmptyResults: FC = () => {
  return (
    <div className="bg-surface-soft flex flex-col items-center gap-4 rounded-3xl px-6 py-14 text-center">
      <p className="font-display text-2xl">No encontramos productos</p>
      <p className="text-ink-soft max-w-sm">
        Prueba con otra palabra o quita el filtro de categoría. También puedes preguntarnos por
        WhatsApp.
      </p>
      <ButtonLink href={routes.catalog} intent="secondary">
        Ver todo el catálogo
      </ButtonLink>
    </div>
  )
}
