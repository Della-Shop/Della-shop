import type { OrderDetail, OrderSummary } from '@della/contracts'
import { mockOrders } from '@/data/mock-orders'

// Pedidos del panel. Hoy son los de prueba; con la API será `GET /admin/orders`,
// sin caché, porque el panel siempre debe mostrar lo último.

const toOrderSummary = (order: OrderDetail): OrderSummary => {
  return {
    id: order.id,
    number: order.number,
    createdAt: order.createdAt,
    customerName: order.customerName,
    city: order.city,
    zoneName: order.zoneName,
    paymentMethod: order.paymentMethod,
    status: order.status,
    paidAt: order.paidAt,
    total: order.total,
  }
}

export const getAdminOrders = async () => {
  return mockOrders.map(toOrderSummary)
}

/** Con la API será `GET /admin/orders/:id`. */
export const getAdminOrder = async (id: string) => {
  return mockOrders.find((order) => order.id === id) ?? null
}
