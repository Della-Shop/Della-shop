'use client'

import { useState, type ChangeEvent, type FC } from 'react'
import type { AdminCategory } from '@della/contracts'
import { fieldErrorProps, fieldStyles, FormField } from '@/features/admin/form/form-field'
import { NewCategoryForm } from './new-category-form'

const CATEGORY_FIELD_ID = 'categoria'
const NEW_CATEGORY_OPTION = 'crear-categoria'

type CategoryFieldProps = {
  categories: AdminCategory[]
  value: string
  error: string | undefined
  onChange: (categoryId: string) => void
}

/** Lista de categorías con una última opción para crear una nueva sin salir del formulario. */
export const CategoryField: FC<CategoryFieldProps> = ({ categories, value, error, onChange }) => {
  const [isCreating, setIsCreating] = useState(false)
  const [previousId, setPreviousId] = useState(value)

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    if (event.target.value !== NEW_CATEGORY_OPTION) {
      setIsCreating(false)
      onChange(event.target.value)
      return
    }
    // Queda sin categoría mientras se crea: así no se guarda el producto con la anterior.
    setPreviousId(value)
    setIsCreating(true)
    onChange('')
  }
  const handleCancel = () => {
    onChange(previousId)
    setIsCreating(false)
  }
  const handleCreated = (category: AdminCategory) => {
    onChange(category.id)
    setIsCreating(false)
  }

  return (
    <div className="flex flex-col gap-3">
      <FormField id={CATEGORY_FIELD_ID} label="Categoría" error={error}>
        <select
          id={CATEGORY_FIELD_ID}
          value={isCreating ? NEW_CATEGORY_OPTION : value}
          onChange={handleChange}
          className={fieldStyles({ invalid: Boolean(error) })}
          {...fieldErrorProps(CATEGORY_FIELD_ID, error)}
        >
          <option value="" disabled>
            Escoge una
          </option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
              {!category.isVisible && ' (oculta)'}
            </option>
          ))}
          <option value={NEW_CATEGORY_OPTION}>+ Crear categoría</option>
        </select>
      </FormField>
      {isCreating && (
        <NewCategoryForm
          categories={categories}
          onCreated={handleCreated}
          onCancel={handleCancel}
        />
      )}
    </div>
  )
}
