'use client'

import { useId, useRef, type FC } from 'react'
import { buttonStyles } from '@/components/ui/button-styles'

type ConfirmDialogProps = {
  triggerLabel: string
  title: string
  description: string
  confirmLabel: string
  onConfirm: () => void
}

/** Botón para algo que no se puede deshacer: pide confirmar antes de hacerlo. */
export const ConfirmDialog: FC<ConfirmDialogProps> = ({
  triggerLabel,
  title,
  description,
  confirmLabel,
  onConfirm,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const id = useId()
  const titleId = `${id}-titulo`
  const descriptionId = `${id}-texto`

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
        {triggerLabel}
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="bg-surface text-ink backdrop:bg-ink/60 m-auto w-11/12 max-w-sm rounded-3xl p-6"
      >
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h2 id={titleId} className="font-display text-2xl">
              {title}
            </h2>
            <p id={descriptionId} className="text-ink-soft">
              {description}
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
              {confirmLabel}
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}
