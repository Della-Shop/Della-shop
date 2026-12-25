import type { FC } from 'react'
import Link from 'next/link'
import type { OrderSummary } from '@della/contracts'
import { formatDateTime } from '@/lib/format-date'
import { formatPrice } from '@/lib/format-price'
import { paymentLabels } from '@/lib/order-message'
import { routes } from '@/lib/routes'
import { OrderStatusTag } from './order-status-tag'

type AdminOrderCardProps = {
  order: OrderSummary
}

export const AdminOrderCard: FC<AdminOrderCardProps> = ({ order }) => {
  return (
    <li className="border-surface-tint hover:bg-surface-soft relative flex flex-col gap-2.5 rounded-2xl border p-4 transition-colors">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold tabular-nums">
          {/* El área del enlace cubre toda la tarjeta. */}
          <Link
            href={routes.adminOrder(order.id)}
            className="after:absolute after:inset-0 after:rounded-2xl"
          >
            <span className="sr-only">Ver pedido </span>
            {order.number}
          </Link>
        </h2>
        <OrderStatusTag status={order.status} />
      </div>
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="font-medium">{order.customerName}</p>
          <p className="text-ink-soft text-sm">
            {order.city}, {paymentLabels[order.paymentMethod]}
          </p>
          <p className="text-ink-soft text-sm">{formatDateTime(order.createdAt)}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-brand text-lg font-bold tabular-nums">{formatPrice(order.total)}</p>
          <p
            className={order.paidAt ? 'text-success text-sm font-medium' : 'text-ink-soft text-sm'}
          >
            {order.paidAt ? 'Pagado' : 'Sin pagar'}
          </p>
        </div>
      </div>
    </li>
  )
}
