'use client'

import { startTransition, useActionState, useState, type FormEvent } from 'react'
import type { ApiError, CreateOrderRequest, PaymentMethod, ShippingZone } from '@della/contracts'
import { useCartStore } from '@/features/cart/cart-store'
import { usePricedCart } from '@/features/cart/use-priced-cart'
import { buildOrderMessage } from '@/lib/order-message'
import type { PricedLine } from '@/lib/order-lines'
import { whatsappUrl } from '@/lib/routes'
import { createOrder } from './order-actions'

const readText = (formData: FormData, name: string) => {
  const value = formData.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

type FallbackInput = {
  request: CreateOrderRequest
  lines: PricedLine[]
  subtotal: number
  zone: ShippingZone
  whatsappNumber: string
}

/** Plan de respaldo (RF-18): si la tienda no responde, el mensaje se arma aquí, sin número. */
const fallbackWhatsappUrl = ({ request, lines, subtotal, zone, whatsappNumber }: FallbackInput) => {
  const message = buildOrderMessage({
    number: null,
    lines,
    subtotal,
    shippingPrice: zone.price,
    total: subtotal + (zone.price ?? 0),
    customerName: request.customerName,
    city: request.city,
    zoneName: zone.name,
    paymentMethod: request.paymentMethod,
  })
  return whatsappUrl(whatsappNumber, message)
}

/** Estado del formulario de pedido: zona, medio de pago, totales y envío a WhatsApp. */
export const useOrderForm = (zones: ShippingZone[], whatsappNumber: string) => {
  const cart = usePricedCart()
  const [zoneId, setZoneId] = useState(zones[0]?.id ?? '')
  const [chosenPayment, setChosenPayment] = useState<PaymentMethod>('CASH_ON_DELIVERY')

  const zone = zones.find((candidate) => candidate.id === zoneId) ?? null
  // Si la zona no permite contraentrega, el pago pasa a Nequi sin que el cliente tenga que hacer nada.
  const paymentMethod: PaymentMethod = zone?.allowsCashOnDelivery ? chosenPayment : 'NEQUI'
  const subtotal = cart.status === 'ready' ? cart.subtotal : 0
  const shippingPrice = zone?.price ?? null
  const total = subtotal + (shippingPrice ?? 0)

  const submitOrder = async (_previous: ApiError | null, formData: FormData) => {
    if (cart.status !== 'ready' || !zone) {
      return null
    }
    const request: CreateOrderRequest = {
      customerName: readText(formData, 'customerName'),
      city: readText(formData, 'city'),
      shippingZoneId: zone.id,
      paymentMethod,
      dataConsent: formData.get('dataConsent') === 'on',
      expectedTotal: total,
      items: useCartStore.getState().lines,
    }
    try {
      const result = await createOrder(request)
      if (!result.isOk) {
        return result.error
      }
      // Sin número el pedido no quedó guardado: se conserva el carrito por si vuelve.
      if (result.order.number) {
        useCartStore.getState().clear()
      }
      // Misma pestaña: abrir una nueva después de esperar suele quedar bloqueado.
      window.location.assign(result.order.whatsappUrl)
    } catch {
      window.location.assign(
        fallbackWhatsappUrl({ request, lines: cart.lines, subtotal, zone, whatsappNumber }),
      )
    }
    return null
  }

  const [error, dispatchOrder, isPending] = useActionState(submitOrder, null)

  // Con onSubmit (y no con action) React no vacía los campos si el pedido vuelve con un error.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    startTransition(() => dispatchOrder(formData))
  }

  return {
    cart,
    zone,
    selectZone: setZoneId,
    paymentMethod,
    selectPayment: setChosenPayment,
    subtotal,
    shippingPrice,
    total,
    error,
    handleSubmit,
    isPending,
  }
}
