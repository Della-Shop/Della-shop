import type { FC, ReactNode } from 'react'
import { tv } from 'tailwind-variants'

export const fieldStyles = tv({
  base: 'bg-surface placeholder:text-ink-soft/70 focus-visible:border-brand w-full min-w-0 rounded-2xl border-2 px-4 text-base outline-offset-0',
  variants: {
    multiline: { true: 'py-3', false: 'h-13' },
    invalid: { true: 'border-brand', false: 'border-star-line/60' },
  },
  defaultVariants: { multiline: false, invalid: false },
})

/** Id del mensaje de error, para enlazarlo con el campo por aria-describedby. */
export const fieldErrorId = (fieldId: string) => {
  return `${fieldId}-error`
}

/** Atributos que marcan un campo con error para los lectores de pantalla. */
export const fieldErrorProps = (fieldId: string, error: string | undefined) => {
  return {
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? fieldErrorId(fieldId) : undefined,
  }
}

type FieldErrorProps = {
  fieldId: string
  message: string | undefined
}

export const FieldError: FC<FieldErrorProps> = ({ fieldId, message }) => {
  if (!message) {
    return null
  }
  return (
    <p id={fieldErrorId(fieldId)} className="text-brand text-sm font-medium">
      {message}
    </p>
  )
}

type FormFieldProps = {
  id: string
  label: string
  error?: string
  children: ReactNode
}

/** Etiqueta, campo y mensaje de error. */
export const FormField: FC<FormFieldProps> = ({ id, label, error, children }) => {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {children}
      <FieldError fieldId={id} message={error} />
    </div>
  )
}
