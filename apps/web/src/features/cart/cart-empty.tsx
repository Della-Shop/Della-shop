import type { FC } from 'react'
import { ButtonLink } from '@/components/ui/button-link'
import { BagIcon } from '@/components/ui/icons'
import { routes } from '@/lib/routes'

export const CartEmpty: FC = () => {
  return (
    <div className="bg-surface-soft flex flex-col items-center gap-4 rounded-3xl px-6 py-12 text-center">
      <span className="bg-surface-tint text-brand grid size-16 place-items-center rounded-full">
        <BagIcon className="size-8" />
      </span>
      <p className="text-xl font-semibold">Tu carrito está vacío</p>
      <p className="text-ink-soft max-w-xs text-pretty">
        Mira el catálogo y agrega lo que te guste. Aquí te esperamos.
      </p>
      <ButtonLink href={routes.catalog}>Ver catálogo</ButtonLink>
    </div>
  )
}
