import type { FC } from 'react'
import type { OrderDetail } from '@della/contracts'
import { formatPrice } from '@/lib/format-price'

type OrderItemsProps = {
  order: OrderDetail
}

export const OrderItems: FC<OrderItemsProps> = ({ order }) => {
  return (
    <section aria-labelledby="productos-del-pedido" className="flex flex-col gap-2">
      <h2 id="productos-del-pedido" className="text-lg font-bold">
        Productos
      </h2>
      <ul>
        {order.items.map((item) => (
          <li
            key={item.id}
            className="border-surface-tint flex items-start justify-between gap-4 border-b py-3"
          >
            <div className="min-w-0">
              <p className="font-semibold">
                {item.quantity} x {item.productName}
              </p>
              <p className="text-ink-soft text-sm">
                {item.variantName && `${item.variantName}, `}
                {formatPrice(item.unitPrice)} c/u
              </p>
            </div>
            <p className="shrink-0 font-medium tabular-nums">
              {formatPrice(item.unitPrice * item.quantity)}
            </p>
          </li>
        ))}
      </ul>
      <dl className="flex flex-col gap-1.5 pt-1 tabular-nums">
        <div className="flex justify-between gap-4">
          <dt>Productos</dt>
          <dd>{formatPrice(order.subtotal)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>Envío</dt>
          <dd>{formatPrice(order.shippingPrice)}</dd>
        </div>
        <div className="flex justify-between gap-4 text-xl font-bold">
          <dt>Total</dt>
          <dd className="text-brand">{formatPrice(order.total)}</dd>
        </div>
      </dl>
    </section>
  )
}
