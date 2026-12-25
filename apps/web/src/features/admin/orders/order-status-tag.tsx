import type { FC } from 'react'
import type { OrderStatus } from '@della/contracts'
import { tv } from 'tailwind-variants'
import { orderStatusLabels } from './order-status'

const tagStyles = tv({
  base: 'inline-flex shrink-0 items-center rounded-full px-3 py-1 text-sm font-semibold whitespace-nowrap',
  variants: {
    status: {
      PENDING: 'bg-star',
      CONFIRMED: 'bg-surface-tint',
      SHIPPED: 'bg-success-soft text-success',
      DELIVERED: 'bg-surface-soft',
      CANCELLED: 'text-ink-soft ring-surface-tint ring-1 ring-inset',
    },
  },
})

type OrderStatusTagProps = {
  status: OrderStatus
}

export const OrderStatusTag: FC<OrderStatusTagProps> = ({ status }) => {
  return <span className={tagStyles({ status })}>{orderStatusLabels[status]}</span>
}
