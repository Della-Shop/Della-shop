import type { ApiError, OrderDetail, UpdateOrderRequest } from '@della/contracts'
import { canChangeStatus, orderStatusLabels } from './order-status'
import { useOrderStore } from './order-store'

export type UpdateOrderResult = { isOk: true } | { isOk: false; error: ApiError }

const fail = (message: string): UpdateOrderResult => {
  return { isOk: false, error: { code: 'VALIDATION_ERROR', message } }
}

const resolvePaidAt = (order: OrderDetail, isPaid: boolean | undefined) => {
  if (isPaid === undefined) {
    return order.paidAt
  }
  return isPaid ? new Date().toISOString() : null
}

/**
 * Cambia el estado o el pago de un pedido. Sigue el contrato de `PATCH /admin/orders/:id`:
 * cuando exista la API, esta función solo la llamará. Mientras tanto queda en este navegador.
 */
export const updateOrder = async (
  order: OrderDetail,
  request: UpdateOrderRequest,
): Promise<UpdateOrderResult> => {
  const status = request.status ?? order.status
  if (status !== order.status && !canChangeStatus(order.status, status)) {
    const from = orderStatusLabels[order.status].toLowerCase()
    const to = orderStatusLabels[status].toLowerCase()
    return fail(`Un pedido ${from} no puede pasar a ${to}.`)
  }

  const previousChanges = useOrderStore.getState().changes
  try {
    useOrderStore
      .getState()
      .putChange(order.id, { status, paidAt: resolvePaidAt(order, request.isPaid) })
  } catch {
    useOrderStore.setState({ changes: previousChanges })
    return fail('No se pudo guardar en este navegador. Intenta otra vez.')
  }
  return { isOk: true }
}
