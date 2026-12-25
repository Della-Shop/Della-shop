import type { Metadata } from 'next'
import { Suspense } from 'react'
import { BackLink } from '@/components/ui/back-link'
import { AdminOrderDetail } from '@/features/admin/orders/admin-order-detail'
import { OrderDetailSkeleton } from '@/features/admin/orders/order-detail-skeleton'
import { getAdminOrder } from '@/lib/admin-orders'
import { routes } from '@/lib/routes'

export const metadata: Metadata = {
  title: 'Pedido | Panel',
}

type OrderContentProps = Pick<PageProps<'/admin/pedidos/[id]'>, 'params'>

const OrderContent = async ({ params }: OrderContentProps) => {
  const { id } = await params
  const order = await getAdminOrder(id)
  return <AdminOrderDetail key={id} order={order} />
}

const AdminOrderPage = ({ params }: PageProps<'/admin/pedidos/[id]'>) => {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-4">
      <BackLink href={routes.adminOrders}>Pedidos</BackLink>
      <Suspense fallback={<OrderDetailSkeleton />}>
        <OrderContent params={params} />
      </Suspense>
    </div>
  )
}

export default AdminOrderPage
