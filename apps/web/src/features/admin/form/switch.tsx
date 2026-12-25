import type { FC } from 'react'
import { cn } from '@/lib/cn'

type SwitchProps = {
  /** Qué se activa, para los lectores de pantalla. */
  label: string
  isOn: boolean
  onText: string
  offText: string
  isDisabled?: boolean
  onChange: (isOn: boolean) => void
}

export const Switch: FC<SwitchProps> = ({
  label,
  isOn,
  onText,
  offText,
  isDisabled = false,
  onChange,
}) => {
  const handleClick = () => {
    onChange(!isOn)
  }
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      aria-label={label}
      disabled={isDisabled}
      onClick={handleClick}
      className="flex min-h-11 shrink-0 cursor-pointer flex-col items-end justify-center gap-1 disabled:cursor-wait disabled:opacity-60 xl:flex-row xl:items-center xl:justify-start xl:gap-2.5"
    >
      <span
        className={cn(
          'flex h-7 w-12 items-center rounded-full p-0.75 transition-colors',
          isOn ? 'bg-success' : 'bg-ink-soft',
        )}
      >
        <span
          className={cn(
            'bg-surface size-5.5 rounded-full motion-safe:transition-transform',
            isOn && 'translate-x-5',
          )}
        />
      </span>
      <span className="text-ink-soft xl:text-ink text-sm xl:text-base">
        {isOn ? onText : offText}
      </span>
    </button>
  )
}
