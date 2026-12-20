import type { FC } from 'react'
import type { Cop } from '@della/contracts'
import { cn } from '@/lib/cn'
import { formatPrice } from '@/lib/format-price'

type PriceTagProps = {
  price: Cop
  salePrice: Cop | null
  size?: 'md' | 'lg'
}

export const PriceTag: FC<PriceTagProps> = ({ price, salePrice, size = 'md' }) => {
  const currentPrice = salePrice ?? price
  return (
    <p className="flex flex-wrap items-baseline gap-x-3">
      <span
        className={cn('text-brand font-bold', size === 'lg' ? 'text-3xl md:text-4xl' : 'text-lg')}
      >
        {formatPrice(currentPrice)}
      </span>
      {salePrice !== null && (
        <span className={cn('text-ink-soft line-through', size === 'lg' ? 'text-xl' : 'text-sm')}>
          <span className="sr-only">Antes </span>
          {formatPrice(price)}
        </span>
      )}
    </p>
  )
}
