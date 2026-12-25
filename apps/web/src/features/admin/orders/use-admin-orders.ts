'use client'

import { useMemo, useState } from 'react'
import type { OrderStatus, OrderSummary } from '@della/contracts'
import { useOrderStore } from './order-store'
import { useOrderStorage } from './use-order-storage'

export type OrderFilter = OrderStatus | 'ALL'

/** Lista del panel: aplica los cambios guardados y el filtro por estado. */
export const useAdminOrders = (orders: OrderSummary[]) => {
  const [filter, setFilter] = useState<OrderFilter>('ALL')
  useOrderStorage()
  const changes = useOrderStore((state) => state.changes)

  const visibleOrders = useMemo(() => {
    return orders
      .map((order) => ({ ...order, ...changes[order.id] }))
      .filter((order) => filter === 'ALL' || order.status === filter)
  }, [orders, changes, filter])

  return { filter, setFilter, visibleOrders }
}
