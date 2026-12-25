'use client'

import type { FC } from 'react'
import type { OrderDetail } from '@della/contracts'
import { buttonStyles } from '@/components/ui/button-styles'
import { cn } from '@/lib/cn'
import { formatDateTime } from '@/lib/format-date'
import { CancelOrderDialog } from './cancel-order-dialog'
import { canCancelOrder, nextOrderStatus, orderStatusLabels } from './order-status'
import { useOrderActions } from './use-order-actions'

type OrderActionsPanelProps = {
  order: OrderDetail
}

export const OrderActionsPanel: FC<OrderActionsPanelProps> = ({ order }) => {
  const { feedback, changeStatus, togglePaid } = useOrderActions(order)
  const nextStatus = nextOrderStatus(order.status)

  return (
    <section aria-label="Acciones del pedido" className="flex flex-col gap-3">
      <p className={cn('font-medium', order.paidAt ? 'text-success' : 'text-ink-soft')}>
        {order.paidAt ? `Pagado el ${formatDateTime(order.paidAt)}` : 'Sin pagar'}
      </p>
      {nextStatus && (
        <button
          type="button"
          onClick={() => changeStatus(nextStatus)}
          className={buttonStyles({ full: true, class: 'cursor-pointer' })}
        >
          Marcar como {orderStatusLabels[nextStatus].toLowerCase()}
        </button>
      )}
      <button
        type="button"
        onClick={togglePaid}
        className={buttonStyles({ intent: 'secondary', full: true, class: 'cursor-pointer' })}
      >
        {order.paidAt ? 'Quitar el pago' : 'Marcar como pagado'}
      </button>
      {canCancelOrder(order.status) && (
        <CancelOrderDialog orderNumber={order.number} onConfirm={() => changeStatus('CANCELLED')} />
      )}
      <div role="status">
        {feedback && (
          <p
            className={cn(
              'bg-surface-soft rounded-2xl px-4 py-3 font-medium',
              feedback.isError ? 'text-brand' : 'text-success',
            )}
          >
            {feedback.message}
          </p>
        )}
      </div>
    </section>
  )
}
