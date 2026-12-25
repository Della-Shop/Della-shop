import type { Cop } from '@della/contracts'
import { formatPrice } from './format-price'

/** Costo de envío para mostrar. Es null cuando depende del peso y volumen del paquete. */
export const formatShipping = (price: Cop | null) => {
  return price === null ? 'Por confirmar' : formatPrice(price)
}

/** Sin el costo de envío, el total todavía no es el final y hay que decirlo. */
export const totalLabel = (shippingPrice: Cop | null) => {
  return shippingPrice === null ? 'Total sin envío' : 'Total'
}
