import type { FC } from 'react'

type TextFieldProps = {
  name: string
  label: string
  autoComplete: string
  maxLength: number
  placeholder?: string
}

export const TextField: FC<TextFieldProps> = ({
  name,
  label,
  autoComplete,
  maxLength,
  placeholder,
}) => {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-semibold">{label}</span>
      <input
        type="text"
        name={name}
        autoComplete={autoComplete}
        maxLength={maxLength}
        placeholder={placeholder}
        required
        className="border-star-line/60 focus-visible:border-brand bg-surface placeholder:text-ink-soft/70 h-13 rounded-2xl border-2 px-4 text-base outline-offset-0"
      />
    </label>
  )
}
