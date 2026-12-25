import type { FC } from 'react'
import { CategoryStarImage } from '@/features/catalog/category-star-image'
import { CATEGORY_DRAWINGS } from './category-drawings'

const DRAWING_OPTIONS = [...CATEGORY_DRAWINGS, { label: 'Sin dibujo', imageUrl: null }]

type DrawingPickerProps = {
  value: string | null
  onChange: (imageUrl: string | null) => void
}

export const DrawingPicker: FC<DrawingPickerProps> = ({ value, onChange }) => {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 font-semibold">Dibujo</legend>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
        {DRAWING_OPTIONS.map((option) => (
          <label
            key={option.label}
            className="has-checked:border-brand has-checked:bg-surface-soft has-focus-visible:outline-brand hover:bg-surface-soft flex cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 border-transparent p-2 text-sm font-medium transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2"
          >
            <input
              type="radio"
              name="dibujo"
              checked={option.imageUrl === value}
              onChange={() => onChange(option.imageUrl)}
              className="sr-only"
            />
            <CategoryStarImage imageUrl={option.imageUrl} className="size-16" />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
