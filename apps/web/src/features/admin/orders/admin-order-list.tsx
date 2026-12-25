'use client'

import type { FC } from 'react'
import type { OrderSummary } from '@della/contracts'
import { AdminOrderCard } from './admin-order-card'
import { OrderStatusFilter } from './order-status-filter'
import { useAdminOrders } from './use-admin-orders'

const orderCountLabel = (count: number) => {
  return count === 1 ? '1 pedido' : `${count} pedidos`
}

type AdminOrderListProps = {
  /** Del más reciente al más antiguo. */
  orders: OrderSummary[]
}

export const AdminOrderList: FC<AdminOrderListProps> = ({ orders }) => {
  const { filter, setFilter, visibleOrders } = useAdminOrders(orders)
  return (
    <>
      <OrderStatusFilter selected={filter} onSelect={setFilter} />
      <p role="status" className="text-ink-soft text-sm">
        {orderCountLabel(visibleOrders.length)}
      </p>
      {visibleOrders.length === 0 ? (
        <div className="bg-surface-soft flex flex-col items-center gap-2 rounded-3xl px-6 py-12 text-center">
          <p className="font-display text-2xl">No hay pedidos aquí</p>
          <p className="text-ink-soft">
            {filter === 'ALL'
              ? 'Cuando alguien haga un pedido, aparecerá en esta lista.'
              : 'Escoge otro estado para ver más pedidos.'}
          </p>
        </div>
      ) : (
        <ul className="grid gap-3.5 xl:grid-cols-2">
          {visibleOrders.map((order) => (
            <AdminOrderCard key={order.id} order={order} />
          ))}
        </ul>
      )}
    </>
  )
}
