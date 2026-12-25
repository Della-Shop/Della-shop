import type { OrderStatus } from '@della/contracts'

export const orderStatusLabels: Record<OrderStatus, string> = {
  PENDING: 'Pendiente',
  CONFIRMED: 'Confirmado',
  SHIPPED: 'Enviado',
  DELIVERED: 'Entregado',
  CANCELLED: 'Cancelado',
}

/** En el orden en que avanza un pedido. */
export const ORDER_STATUSES: OrderStatus[] = [
  'PENDING',
  'CONFIRMED',
  'SHIPPED',
  'DELIVERED',
  'CANCELLED',
]

const nextStatuses: Record<OrderStatus, OrderStatus | null> = {
  PENDING: 'CONFIRMED',
  CONFIRMED: 'SHIPPED',
  SHIPPED: 'DELIVERED',
  DELIVERED: null,
  CANCELLED: null,
}

export const nextOrderStatus = (status: OrderStatus) => {
  return nextStatuses[status]
}

/** Un pedido que ya salió no se cancela (docs/03-requerimientos.md, estados del pedido). */
export const canCancelOrder = (status: OrderStatus) => {
  return status === 'PENDING' || status === 'CONFIRMED'
}

export const canChangeStatus = (from: OrderStatus, to: OrderStatus) => {
  return to === 'CANCELLED' ? canCancelOrder(from) : nextOrderStatus(from) === to
}
