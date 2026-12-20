import type { ApiError, CreateOrderRequest, PaymentMethod } from '@della/contracts'
import { MAX_QUANTITY, MIN_QUANTITY } from '@/features/cart/cart-limits'

export const MAX_NAME_LENGTH = 80
const MAX_ITEMS = 50
const PAYMENT_METHODS: PaymentMethod[] = ['NEQUI', 'CASH_ON_DELIVERY']

const isFilledText = (value: unknown) => {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= MAX_NAME_LENGTH
}

const isValidQuantity = (quantity: unknown) => {
  return (
    Number.isInteger(quantity) &&
    Number(quantity) >= MIN_QUANTITY &&
    Number(quantity) <= MAX_QUANTITY
  )
}

const invalid = (message: string): ApiError => {
  return { code: 'VALIDATION_ERROR', message }
}

/** Revisa la forma del pedido antes de consultar precios. Devuelve el primer problema o null. */
export const findRequestProblem = (request: CreateOrderRequest): ApiError | null => {
  if (!isFilledText(request.customerName)) {
    return invalid('Escribe tu nombre.')
  }
  if (!isFilledText(request.city)) {
    return invalid('Escribe tu ciudad o municipio.')
  }
  if (!PAYMENT_METHODS.includes(request.paymentMethod)) {
    return invalid('Escoge cómo vas a pagar.')
  }
  if (request.dataConsent !== true) {
    return invalid('Debes autorizar el uso de tus datos para continuar.')
  }
  if (
    !Array.isArray(request.items) ||
    request.items.length === 0 ||
    request.items.length > MAX_ITEMS
  ) {
    return invalid('Tu carrito está vacío.')
  }
  if (!request.items.every((item) => isValidQuantity(item.quantity))) {
    return invalid(`Cada producto puede pedirse de ${MIN_QUANTITY} a ${MAX_QUANTITY} unidades.`)
  }
  return null
}
