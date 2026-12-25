'use client'

import { useState } from 'react'
import type { OrderDetail, OrderStatus, UpdateOrderRequest } from '@della/contracts'
import { orderStatusLabels } from './order-status'
import { updateOrder } from './update-order'

type Feedback = { isError: boolean; message: string }

/** Acciones del detalle: cambian el pedido y dejan un aviso de lo que pasó. */
export const useOrderActions = (order: OrderDetail) => {
  const [feedback, setFeedback] = useState<Feedback | null>(null)

  const applyUpdate = async (request: UpdateOrderRequest, successMessage: string) => {
    const result = await updateOrder(order, request)
    setFeedback(
      result.isOk
        ? { isError: false, message: successMessage }
        : { isError: true, message: result.error.message },
    )
  }

  const changeStatus = (status: OrderStatus) => {
    const label = orderStatusLabels[status].toLowerCase()
    return applyUpdate({ status }, `El pedido quedó ${label}.`)
  }

  const togglePaid = () => {
    const isPaid = !order.paidAt
    return applyUpdate(
      { isPaid },
      isPaid ? 'El pedido quedó pagado.' : 'El pedido quedó sin pagar.',
    )
  }

  return { feedback, changeStatus, togglePaid }
}
