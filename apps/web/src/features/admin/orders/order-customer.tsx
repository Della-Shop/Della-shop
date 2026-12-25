import type { FC } from 'react'
import type { OrderDetail } from '@della/contracts'
import { paymentLabels } from '@/lib/order-message'

type OrderCustomerProps = {
  order: OrderDetail
}

export const OrderCustomer: FC<OrderCustomerProps> = ({ order }) => {
  const rows = [
    { label: 'Nombre', value: order.customerName },
    { label: 'Ciudad', value: order.city },
    { label: 'Entrega', value: order.zoneName },
    { label: 'Pago', value: paymentLabels[order.paymentMethod] },
  ]
  return (
    <section
      aria-labelledby="datos-de-entrega"
      className="bg-surface-soft flex flex-col gap-3 rounded-2xl p-4"
    >
      <h2 id="datos-de-entrega" className="text-lg font-bold">
        Datos de entrega
      </h2>
      <dl className="flex flex-col gap-2">
        {rows.map((row) => (
          <div key={row.label} className="flex justify-between gap-4">
            <dt className="text-ink-soft">{row.label}</dt>
            <dd className="min-w-0 text-right font-medium wrap-break-word">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
