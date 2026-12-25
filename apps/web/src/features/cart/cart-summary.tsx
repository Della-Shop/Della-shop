import type { FC } from 'react'
import { formatPrice } from '@/lib/format-price'

type CartSummaryProps = {
  units: number
  subtotal: number
  shippingLabel: string
  totalLabel?: string
  total: number
}

export const CartSummary: FC<CartSummaryProps> = ({
  units,
  subtotal,
  shippingLabel,
  totalLabel = 'Total',
  total,
}) => {
  return (
    <dl className="bg-surface-soft grid grid-cols-[1fr_auto] gap-x-4 gap-y-3 rounded-3xl p-5 md:p-6">
      <dt>Productos ({units})</dt>
      <dd className="text-right tabular-nums">{formatPrice(subtotal)}</dd>
      <dt>Envío</dt>
      <dd className="text-right">{shippingLabel}</dd>
      <dt className="self-center pt-1 text-lg font-bold">{totalLabel}</dt>
      <dd className="text-brand text-right text-2xl font-bold tabular-nums">
        {formatPrice(total)}
      </dd>
    </dl>
  )
}
