import type { FC } from 'react'
import { ConfirmDialog } from '@/features/admin/layout/confirm-dialog'

type CancelOrderDialogProps = {
  orderNumber: string
  onConfirm: () => void
}

export const CancelOrderDialog: FC<CancelOrderDialogProps> = ({ orderNumber, onConfirm }) => {
  return (
    <ConfirmDialog
      triggerLabel="Cancelar pedido"
      title={`¿Cancelar el pedido ${orderNumber}?`}
      description="Un pedido cancelado no se puede volver a activar."
      confirmLabel="Sí, cancelar"
      onConfirm={onConfirm}
    />
  )
}
