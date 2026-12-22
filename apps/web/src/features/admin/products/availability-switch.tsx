import type { FC } from 'react'
import { cn } from '@/lib/cn'

type AvailabilitySwitchProps = {
  productName: string
  isAvailable: boolean
  isDisabled: boolean
  onChange: (isAvailable: boolean) => void
}

export const AvailabilitySwitch: FC<AvailabilitySwitchProps> = ({
  productName,
  isAvailable,
  isDisabled,
  onChange,
}) => {
  const handleClick = () => {
    onChange(!isAvailable)
  }
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isAvailable}
      aria-label={`${productName}: disponible para la venta`}
      disabled={isDisabled}
      onClick={handleClick}
      className="flex min-h-11 shrink-0 cursor-pointer flex-col items-end justify-center gap-1 disabled:cursor-wait disabled:opacity-60 xl:flex-row xl:items-center xl:justify-start xl:gap-2.5"
    >
      <span
        className={cn(
          'flex h-7 w-12 items-center rounded-full p-0.75 transition-colors',
          isAvailable ? 'bg-success' : 'bg-ink-soft',
        )}
      >
        <span
          className={cn(
            'bg-surface size-5.5 rounded-full motion-safe:transition-transform',
            isAvailable && 'translate-x-5',
          )}
        />
      </span>
      <span className="text-ink-soft xl:text-ink text-sm xl:text-base">
        {isAvailable ? 'Disponible' : 'Agotado'}
      </span>
    </button>
  )
}
