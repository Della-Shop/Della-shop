import type { FC } from 'react'
import type { ProductSummary } from '@della/contracts'
import { PriceTag } from '@/features/catalog/price-tag'
import { StarFrame } from '@/features/catalog/star-frame'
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
    <li className="xl:border-surface-tint flex items-center gap-3 py-2.5 xl:gap-4 xl:border-t xl:py-3">
      <StarFrame imageUrl={product.imageUrl} alt="" className="size-16 shrink-0 rounded-2xl" />
      <div className="min-w-0 flex-1 xl:flex xl:items-center xl:gap-4">
        <h2 className="font-semibold xl:flex-1 xl:text-lg">{product.name}</h2>
        <p className="hidden w-40 shrink-0 xl:block">{product.category.name}</p>
        <div className="shrink-0 xl:w-36">
          <PriceTag price={product.price} salePrice={product.salePrice} />
        </div>
      </div>
      <div className="shrink-0 xl:w-40">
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
