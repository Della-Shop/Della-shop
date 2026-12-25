'use client'

import { useRef, type FC } from 'react'
import { buttonStyles } from '@/components/ui/button-styles'

type CancelOrderDialogProps = {
  orderNumber: string
  onConfirm: () => void
}

/** Botón para cancelar que pide confirmar, porque un pedido cancelado no se puede reactivar. */
export const CancelOrderDialog: FC<CancelOrderDialogProps> = ({ orderNumber, onConfirm }) => {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const handleOpen = () => {
    dialogRef.current?.showModal()
  }

  const handleClose = () => {
    dialogRef.current?.close()
  }

  const handleConfirm = () => {
    handleClose()
    onConfirm()
  }

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        className="text-brand hover:bg-surface-soft h-11 cursor-pointer rounded-full px-5 font-semibold transition-colors"
      >
        Cancelar pedido
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby="titulo-cancelar"
        aria-describedby="texto-cancelar"
        className="bg-surface text-ink backdrop:bg-ink/60 m-auto w-11/12 max-w-sm rounded-3xl p-6"
      >
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h2 id="titulo-cancelar" className="font-display text-2xl">
              ¿Cancelar el pedido {orderNumber}?
            </h2>
            <p id="texto-cancelar" className="text-ink-soft">
              Un pedido cancelado no se puede volver a activar.
            </p>
          </div>
          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleClose}
              className={buttonStyles({ intent: 'secondary', full: true, class: 'cursor-pointer' })}
            >
              No, volver
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className={buttonStyles({ full: true, class: 'cursor-pointer' })}
            >
              Sí, cancelar
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}
