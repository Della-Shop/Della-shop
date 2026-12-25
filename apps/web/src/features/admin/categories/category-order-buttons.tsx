import type { FC, MouseEvent, ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { ChevronDownIcon, ChevronUpIcon } from '@/components/ui/icons'

type OrderButtonProps = {
  label: string
  isDisabled: boolean
  onClick: () => void
  children: ReactNode
}

const OrderButton: FC<OrderButtonProps> = ({ label, isDisabled, onClick, children }) => {
  // Al cambiar de puesto la fila se mueve en la página y el botón pierde el foco: se devuelve
  // para poder seguir con el teclado.
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (isDisabled) {
      return
    }
    const button = event.currentTarget
    flushSync(onClick)
    button.focus()
  }
  return (
    <button
      type="button"
      aria-label={label}
      // Con aria-disabled en vez de disabled, el botón no pierde el foco al llegar al borde.
      aria-disabled={isDisabled}
      onClick={handleClick}
      className="text-brand hover:bg-surface-tint grid size-11 cursor-pointer place-items-center rounded-full transition-colors aria-disabled:cursor-default aria-disabled:opacity-30 aria-disabled:hover:bg-transparent"
    >
      {children}
    </button>
  )
}

type CategoryOrderButtonsProps = {
  categoryName: string
  isFirst: boolean
  isLast: boolean
  onMove: (offset: -1 | 1) => void
}

export const CategoryOrderButtons: FC<CategoryOrderButtonsProps> = ({
  categoryName,
  isFirst,
  isLast,
  onMove,
}) => {
  return (
    <div className="flex shrink-0">
      <OrderButton label={`Subir ${categoryName}`} isDisabled={isFirst} onClick={() => onMove(-1)}>
        <ChevronUpIcon className="size-5.5" />
      </OrderButton>
      <OrderButton label={`Bajar ${categoryName}`} isDisabled={isLast} onClick={() => onMove(1)}>
        <ChevronDownIcon className="size-5.5" />
      </OrderButton>
    </div>
  )
}
