import type { FC } from 'react'
import Link from 'next/link'
import type { ProductSummary } from '@della/contracts'
import { EditIcon } from '@/components/ui/icons'
import { PriceTag } from '@/features/catalog/price-tag'
import { StarFrame } from '@/features/catalog/star-frame'
import { routes } from '@/lib/routes'
import { AvailabilitySwitch } from './availability-switch'

type AdminProductRowProps = {
  product: ProductSummary
  isDisabled: boolean
  onAvailabilityChange: (productId: string, isAvailable: boolean) => void
}

export const AdminProductRow: FC<AdminProductRowProps> = ({
  product,
  isDisabled,
  onAvailabilityChange,
}) => {
  const handleChange = (isAvailable: boolean) => {
    onAvailabilityChange(product.id, isAvailable)
  }
  return (
    <li className="xl:border-surface-tint hover:bg-surface-soft relative flex items-center gap-3 py-2.5 transition-colors xl:gap-4 xl:border-t xl:py-3">
      <StarFrame imageUrl={product.imageUrl} alt="" className="size-16 shrink-0 rounded-2xl" />
      <div className="min-w-0 flex-1 xl:flex xl:items-center xl:gap-4">
        <h2 className="font-semibold xl:flex-1 xl:text-lg">
          {/* El área del enlace cubre toda la fila; el interruptor queda por encima. */}
          <Link
            href={routes.adminProduct(product.id)}
            className="after:absolute after:inset-0 after:rounded-2xl"
          >
            <span className="sr-only">Editar </span>
            {product.name}
          </Link>
        </h2>
        <p className="hidden w-40 shrink-0 xl:block">{product.category.name}</p>
        <div className="shrink-0 xl:w-36">
          <PriceTag price={product.price} salePrice={product.salePrice} />
        </div>
      </div>
      <EditIcon className="text-brand size-5.5 shrink-0 xl:order-last" />
      <div className="relative z-10 flex w-20 shrink-0 justify-end xl:w-40 xl:justify-start">
        <AvailabilitySwitch
          productName={product.name}
          isAvailable={product.isAvailable}
          isDisabled={isDisabled}
          onChange={handleChange}
        />
      </div>
    </li>
  )
}
