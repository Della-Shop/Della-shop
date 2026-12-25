import type { FC } from 'react'
import { PlusIcon } from '@/components/ui/icons'
import { FieldError } from '@/features/admin/form/form-field'
import { cn } from '@/lib/cn'
import type { ToneValues } from './product-form-values'
import { createTone, ToneEditor } from './tone-editor'

const TONES_FIELD_ID = 'tonos'

type ToneChipProps = {
  tone: ToneValues
  isOpen: boolean
  onToggle: () => void
}

const ToneChip: FC<ToneChipProps> = ({ tone, isOpen, onToggle }) => {
  return (
    <button
      type="button"
      aria-expanded={isOpen}
      onClick={onToggle}
      className={cn(
        'flex h-11 cursor-pointer items-center gap-2 rounded-full border-2 pr-3.5 pl-2.5 font-medium transition-colors',
        isOpen
          ? 'border-brand bg-surface'
          : 'bg-surface-soft hover:bg-surface-tint border-transparent',
      )}
    >
      <span
        aria-hidden="true"
        className="border-star-line/30 size-6 rounded-full border"
        style={{ backgroundColor: tone.colorHex ?? undefined }}
      />
      {tone.name || 'Sin nombre'}
      {!tone.isAvailable && <span className="text-ink-soft text-sm">Agotado</span>}
    </button>
  )
}

type ToneListProps = {
  tones: ToneValues[]
  openToneId: string | null
  error: string | undefined
  onOpen: (toneId: string | null) => void
  onAdd: (tone: ToneValues) => void
  onToneChange: (toneId: string, changes: Partial<ToneValues>) => void
  onRemove: (toneId: string) => void
}

export const ToneList: FC<ToneListProps> = ({
  tones,
  openToneId,
  error,
  onOpen,
  onAdd,
  onToneChange,
  onRemove,
}) => {
  const openTone = tones.find((tone) => tone.id === openToneId)

  return (
    <fieldset className="flex min-w-0 flex-col gap-3">
      <legend className="mb-2 font-semibold">
        Tonos <span className="text-ink-soft font-normal">(si tiene)</span>
      </legend>
      {tones.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tones.map((tone) => (
            <ToneChip
              key={tone.id}
              tone={tone}
              isOpen={tone.id === openToneId}
              onToggle={() => onOpen(tone.id === openToneId ? null : tone.id)}
            />
          ))}
        </div>
      )}
      {openTone && (
        <ToneEditor
          key={openTone.id}
          tone={openTone}
          showProblems={Boolean(error)}
          onChange={(changes) => onToneChange(openTone.id, changes)}
          onRemove={onRemove}
          onClose={() => onOpen(null)}
        />
      )}
      <FieldError fieldId={TONES_FIELD_ID} message={error} />
      <button
        type="button"
        onClick={() => onAdd(createTone())}
        className="text-brand flex h-11 cursor-pointer items-center gap-1.5 self-start font-semibold"
      >
        <PlusIcon className="size-4.5" />
        Agregar tono
      </button>
    </fieldset>
  )
}
