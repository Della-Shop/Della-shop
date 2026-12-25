import type { Cop, PaymentMethod } from '@della/contracts'
import { formatPrice } from './format-price'
import { formatShipping, totalLabel } from './format-shipping'
import type { PricedLine } from './order-lines'

export const paymentLabels: Record<PaymentMethod, string> = {
  CASH_ON_DELIVERY: 'Contraentrega',
  NEQUI: 'Nequi',
}

type OrderMessageInput = {
  number: string | null
  lines: PricedLine[]
  subtotal: Cop
  shippingPrice: Cop | null
  total: Cop
  customerName: string
  city: string
  zoneName: string
  paymentMethod: PaymentMethod
}

const greeting = (number: string | null) => {
  if (number) {
    return `Hola Della Shop 💄 Quiero confirmar mi pedido ${number}`
  }
  return 'Hola Della Shop 💄 Quiero hacer este pedido'
}

const describeLine = (line: PricedLine) => {
  const name = line.variant ? `${line.product.name} (${line.variant.name})` : line.product.name
  return `• ${line.quantity} x ${name}: ${formatPrice(line.lineTotal)}`
}

/** Texto que llega a WhatsApp. La vendedora lo compara con el pedido guardado. */
export const buildOrderMessage = (order: OrderMessageInput) => {
  return [
    greeting(order.number),
    '',
    ...order.lines.map(describeLine),
    '',
    `Productos: ${formatPrice(order.subtotal)}`,
    `Envío: ${formatShipping(order.shippingPrice)}`,
    `${totalLabel(order.shippingPrice)}: ${formatPrice(order.total)}`,
    '',
    `Nombre: ${order.customerName}`,
    `Ciudad: ${order.city}`,
    `Entrega: ${order.zoneName}`,
    `Pago: ${paymentLabels[order.paymentMethod]}`,
  ].join('\n')
}
