'use server'

import type { ApiError, CreateOrderRequest, CreateOrderResponse } from '@della/contracts'
import { getCartProducts, getShippingZones, getStoreSettings } from '@/lib/catalog'
import { buildOrderMessage } from '@/lib/order-message'
import { priceLines, sumLines } from '@/lib/order-lines'
import { whatsappUrl } from '@/lib/routes'
import { findRequestProblem } from './order-request'

export type CreateOrderResult =
  { isOk: true; order: CreateOrderResponse } | { isOk: false; error: ApiError }

const fail = (code: ApiError['code'], message: string): CreateOrderResult => {
  return { isOk: false, error: { code, message } }
}

/**
 * Revisa el pedido con los precios y la disponibilidad actuales y arma el enlace de WhatsApp.
 * Sigue el contrato de `POST /orders`: cuando exista la API, esta función solo la llamará.
 * Mientras tanto el pedido no se guarda, así que el número viene vacío.
 */
export const createOrder = async (request: CreateOrderRequest): Promise<CreateOrderResult> => {
  const problem = findRequestProblem(request)
  if (problem) {
    return { isOk: false, error: problem }
  }

  const zones = await getShippingZones()
  const zone = zones.find((candidate) => candidate.id === request.shippingZoneId)
  if (!zone) {
    return fail('VALIDATION_ERROR', 'Escoge una zona de entrega.')
  }
  if (request.paymentMethod === 'CASH_ON_DELIVERY' && !zone.allowsCashOnDelivery) {
    return fail('PAYMENT_NOT_ALLOWED', `Contraentrega no está disponible para ${zone.name}.`)
  }

  const products = await getCartProducts(request.items.map((item) => item.productId))
  const lines = priceLines(request.items, products)
  if (lines.length !== request.items.length) {
    return fail(
      'PRODUCT_UNAVAILABLE',
      'Un producto de tu carrito ya no está en la tienda. Vuelve al carrito para revisarlo.',
    )
  }
  const soldOut = lines.find((line) => !line.isAvailable)
  if (soldOut) {
    return fail(
      'PRODUCT_UNAVAILABLE',
      `${soldOut.product.name} se agotó. Quítalo del carrito para continuar.`,
    )
  }

  const subtotal = sumLines(lines)
  const total = subtotal + (zone.price ?? 0)
  if (total !== request.expectedTotal) {
    return fail('PRICE_CHANGED', 'Los precios cambiaron. Revisa el total antes de pedir.')
  }

  const settings = await getStoreSettings()
  const message = buildOrderMessage({
    number: null,
    lines,
    subtotal,
    shippingPrice: zone.price,
    total,
    customerName: request.customerName.trim(),
    city: request.city.trim(),
    zoneName: zone.name,
    paymentMethod: request.paymentMethod,
  })

  return {
    isOk: true,
    order: {
      number: null,
      subtotal,
      shippingPrice: zone.price,
      total,
      whatsappUrl: whatsappUrl(settings.whatsappNumber, message),
    },
  }
}
