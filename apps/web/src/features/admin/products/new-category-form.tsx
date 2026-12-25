'use client'

import { useState, type FC, type KeyboardEvent } from 'react'
import type { AdminCategory } from '@della/contracts'
import { MAX_CATEGORY_NAME_LENGTH, saveCategory } from '@/features/admin/categories/save-category'
import { fieldErrorProps, fieldStyles, FormField } from '@/features/admin/form/form-field'

const NAME_FIELD_ID = 'categoria-nueva'

type NewCategoryFormProps = {
  categories: AdminCategory[]
  onCreated: (category: AdminCategory) => void
  onCancel: () => void
}

/** Va dentro del formulario de producto, por eso no es un <form>: HTML no permite anidarlos. */
export const NewCategoryForm: FC<NewCategoryFormProps> = ({ categories, onCreated, onCancel }) => {
  const [name, setName] = useState('')
  const [error, setError] = useState<string>()

  const handleCreate = async () => {
    const result = await saveCategory({
      request: { name, imageUrl: null, isVisible: true },
      categories,
      existing: null,
    })
    if (!result.isOk) {
      setError(result.error.message)
      return
    }
    onCreated(result.category)
  }

  // Sin esto, Enter guardaría el producto completo.
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      void handleCreate()
    }
  }

  return (
    <div className="bg-surface-soft flex flex-col gap-3 rounded-3xl p-4">
      <FormField id={NAME_FIELD_ID} label="Nombre de la categoría" error={error}>
        <input
          id={NAME_FIELD_ID}
          type="text"
          value={name}
          maxLength={MAX_CATEGORY_NAME_LENGTH}
          placeholder="Cuidado de la piel"
          autoComplete="off"
          autoFocus
          onChange={(event) => setName(event.target.value)}
          onKeyDown={handleKeyDown}
          className={fieldStyles({ invalid: Boolean(error) })}
          {...fieldErrorProps(NAME_FIELD_ID, error)}
        />
      </FormField>
      <div className="flex justify-between gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="text-brand h-11 cursor-pointer font-semibold"
        >
          Cancelar
        </button>
        <button
          type="button"
          onClick={handleCreate}
          className="bg-brand text-on-brand hover:bg-brand/90 h-11 cursor-pointer rounded-full px-5 font-semibold transition-colors"
        >
          Crear categoría
        </button>
      </div>
    </div>
  )
}
