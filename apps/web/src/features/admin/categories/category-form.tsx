'use client'

import { useRef, type FC } from 'react'
import type { AdminCategory } from '@della/contracts'
import { buttonStyles } from '@/components/ui/button-styles'
import { fieldErrorProps, fieldStyles, FormField } from '@/features/admin/form/form-field'
import { Switch } from '@/features/admin/form/switch'
import { DeleteCategorySection } from './delete-category-section'
import { DrawingPicker } from './drawing-picker'
import { MAX_CATEGORY_NAME_LENGTH } from './save-category'
import { useCategoryForm } from './use-category-form'

const NAME_FIELD_ID = 'nombre'

type CategoryFormProps = {
  /** Es null al crear una nueva. */
  category: AdminCategory | null
  categories: AdminCategory[]
  productCount: number
}

export const CategoryForm: FC<CategoryFormProps> = ({ category, categories, productCount }) => {
  const nameRef = useRef<HTMLInputElement>(null)
  const form = useCategoryForm({ category, categories, productCount, nameRef })
  const { values, update, nameError } = form
  return (
    <div className="flex flex-col gap-6">
      <form noValidate onSubmit={form.handleSubmit} className="flex flex-col gap-6">
        <FormField id={NAME_FIELD_ID} label="Nombre" error={nameError}>
          <input
            ref={nameRef}
            id={NAME_FIELD_ID}
            type="text"
            value={values.name}
            maxLength={MAX_CATEGORY_NAME_LENGTH}
            placeholder="Cuidado de la piel"
            autoComplete="off"
            onChange={(event) => update({ name: event.target.value })}
            className={fieldStyles({ invalid: Boolean(nameError) })}
            {...fieldErrorProps(NAME_FIELD_ID, nameError)}
          />
        </FormField>
        <DrawingPicker value={values.imageUrl} onChange={(imageUrl) => update({ imageUrl })} />
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-semibold">Mostrar en la tienda</p>
            <p className="text-ink-soft text-sm">Ocúltala si todavía no la quieres publicar.</p>
          </div>
          <Switch
            label="Mostrar en la tienda"
            isOn={values.isVisible}
            onText="Visible"
            offText="Oculta"
            onChange={(isVisible) => update({ isVisible })}
          />
        </div>
        <button
          type="submit"
          disabled={form.isSaving}
          className={buttonStyles({
            full: true,
            class:
              'cursor-pointer disabled:cursor-wait disabled:opacity-70 disabled:active:scale-100',
          })}
        >
          {form.isSaving ? 'Guardando…' : 'Guardar categoría'}
        </button>
      </form>
      {category && (
        <DeleteCategorySection
          categoryName={category.name}
          productCount={productCount}
          error={form.deleteError}
          onDelete={form.handleDelete}
        />
      )}
    </div>
  )
}
