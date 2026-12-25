import type { ChangeEvent, FC } from 'react'
import { TrashIcon } from '@/components/ui/icons'
import { fieldStyles, FormField } from '@/features/admin/form/form-field'
import { createLocalId } from '@/features/admin/storage/create-local-id'
import { AvailabilitySwitch } from './availability-switch'
import {
  formatPriceInput,
  MAX_TONE_NAME_LENGTH,
  parsePrice,
  type ToneValues,
} from './product-form-values'
import { TonePhoto } from './tone-photo'

const DEFAULT_TONE_COLOR = '#e994ba'

type ToneEditorProps = {
  tone: ToneValues
  /** Marca los campos con problemas después de intentar guardar. */
  showProblems: boolean
  onChange: (changes: Partial<ToneValues>) => void
  onRemove: (toneId: string) => void
  onClose: () => void
}

/** Datos de un tono: nombre, color, foto, precio propio y disponibilidad. */
export const ToneEditor: FC<ToneEditorProps> = ({
  tone,
  showProblems,
  onChange,
  onRemove,
  onClose,
}) => {
  const isNameInvalid = showProblems && !tone.name.trim()
  const isPriceInvalid = showProblems && parsePrice(tone.price) === 0

  const handleNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange({ name: event.target.value })
  }
  const handleColorChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange({ colorHex: event.target.value })
  }
  const handlePriceChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange({ price: formatPriceInput(event.target.value) })
  }
  const handleAvailabilityChange = (isAvailable: boolean) => {
    onChange({ isAvailable })
  }

  return (
    <div className="bg-surface-soft flex flex-col gap-4 rounded-3xl p-4">
      <div className="flex items-end gap-3">
        <FormField id="tono-nombre" label="Nombre del tono">
          <input
            id="tono-nombre"
            type="text"
            value={tone.name}
            maxLength={MAX_TONE_NAME_LENGTH}
            placeholder="Rosa nude"
            autoFocus
            aria-invalid={isNameInvalid || undefined}
            onChange={handleNameChange}
            className={fieldStyles({ invalid: isNameInvalid })}
          />
        </FormField>
        <label className="flex shrink-0 flex-col gap-2 font-semibold">
          Color
          <input
            type="color"
            value={tone.colorHex ?? DEFAULT_TONE_COLOR}
            onChange={handleColorChange}
            className="border-star-line/60 bg-surface h-13 w-16 cursor-pointer rounded-2xl border-2 p-1.5"
          />
        </label>
      </div>
      <TonePhoto imageUrl={tone.imageUrl} onChange={(imageUrl) => onChange({ imageUrl })} />
      <FormField id="tono-precio" label="Precio de este tono">
        <input
          id="tono-precio"
          type="text"
          inputMode="numeric"
          value={tone.price}
          placeholder="El mismo del producto"
          aria-invalid={isPriceInvalid || undefined}
          onChange={handlePriceChange}
          className={fieldStyles({ invalid: isPriceInvalid })}
        />
      </FormField>
      <div className="flex items-center justify-between gap-3">
        <span className="font-semibold">Hay de este tono</span>
        <AvailabilitySwitch
          productName={tone.name || 'Tono sin nombre'}
          isAvailable={tone.isAvailable}
          isDisabled={false}
          onChange={handleAvailabilityChange}
        />
      </div>
      <div className="flex justify-between gap-3">
        <button
          type="button"
          onClick={() => onRemove(tone.id)}
          className="text-brand flex h-11 cursor-pointer items-center gap-2 font-semibold"
        >
          <TrashIcon className="size-5" />
          Quitar tono
        </button>
        <button
          type="button"
          onClick={onClose}
          className="text-brand h-11 cursor-pointer px-3 font-semibold"
        >
          Listo
        </button>
      </div>
    </div>
  )
}

export const createTone = (): ToneValues => {
  return {
    id: createLocalId('v'),
    name: '',
    colorHex: DEFAULT_TONE_COLOR,
    imageUrl: null,
    price: '',
    isAvailable: true,
  }
}
