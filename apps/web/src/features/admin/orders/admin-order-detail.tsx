'use client'

import type { FC } from 'react'
import type { OrderDetail } from '@della/contracts'
import { ButtonLink } from '@/components/ui/button-link'
import { formatDateTime } from '@/lib/format-date'
import { routes } from '@/lib/routes'
import { OrderActionsPanel } from './order-actions-panel'
import { OrderCustomer } from './order-customer'
import { OrderDetailSkeleton } from './order-detail-skeleton'
import { OrderItems } from './order-items'
import { OrderStatusTag } from './order-status-tag'
import { useOrderStore } from './order-store'
import { useOrderStorage } from './use-order-storage'

type AdminOrderDetailProps = {
  /** Es null si no existe un pedido con esa dirección. */
  order: OrderDetail | null
}

export const AdminOrderDetail: FC<AdminOrderDetailProps> = ({ order }) => {
  const isReady = useOrderStorage()
  const change = useOrderStore((state) => (order ? state.changes[order.id] : undefined))

  if (!order) {
    return (
      <div className="bg-surface-soft flex flex-col items-center gap-4 rounded-3xl px-6 py-12 text-center">
        <h1 className="font-display text-2xl">No encontramos este pedido</h1>
        <ButtonLink href={routes.adminOrders}>Ver pedidos</ButtonLink>
      </div>
    )
  }
  if (!isReady) {
    return <OrderDetailSkeleton />
  }

  const current = { ...order, ...change }
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h1 className="font-display text-3xl leading-tight md:text-5xl">{current.number}</h1>
          <OrderStatusTag status={current.status} />
        </div>
        <p className="text-ink-soft">{formatDateTime(current.createdAt)}</p>
      </header>
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
        <OrderItems order={current} />
        <div className="flex flex-col gap-6">
          <OrderCustomer order={current} />
          <OrderActionsPanel order={current} />
        </div>
      </div>
    </div>
  )
}
