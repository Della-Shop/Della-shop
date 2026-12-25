import type { Metadata } from 'next'
import { AdminOrderList } from '@/features/admin/orders/admin-order-list'
import { getAdminOrders } from '@/lib/admin-orders'

export const metadata: Metadata = {
  title: 'Pedidos | Panel',
}

const AdminOrdersPage = async () => {
  const orders = await getAdminOrders()
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-4">
      <h1 className="font-display text-3xl leading-tight md:text-5xl">Pedidos</h1>
      <AdminOrderList orders={orders} />
    </div>
  )
}

export default AdminOrdersPage
