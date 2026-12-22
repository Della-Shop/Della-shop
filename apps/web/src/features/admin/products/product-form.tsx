'use client'

import { useRef, type FC } from 'react'
import type { Category, ProductDetail } from '@della/contracts'
import { buttonStyles } from '@/components/ui/button-styles'
import { AvailabilitySwitch } from './availability-switch'
import { fieldErrorProps, fieldStyles, FormField } from './form-field'
import { PhotoPicker } from './photo-picker'
import {
  formatPriceInput,
  MAX_DESCRIPTION_LENGTH,
  MAX_PRODUCT_NAME_LENGTH,
} from './product-form-values'
import { ToneList } from './tone-list'
import { useProductForm } from './use-product-form'

type ProductFormProps = {
  product: ProductDetail | null
  categories: Category[]
  brandNames: string[]
}

export const ProductForm: FC<ProductFormProps> = ({ product, categories, brandNames }) => {
  const formRef = useRef<HTMLFormElement>(null)
  const form = useProductForm({ product, categories, formRef })
  const { values, errors, update } = form

  return (
    <form ref={formRef} noValidate onSubmit={form.handleSubmit} className="flex flex-col gap-6">
      <PhotoPicker
        photos={values.photos}
        error={errors.photos}
        onAdd={form.addPhotos}
        onRemove={form.removePhoto}
        onMakeMain={form.makeMainPhoto}
      />

      <FormField id="nombre" label="Nombre" error={errors.name}>
        <input
          id="nombre"
          type="text"
          value={values.name}
          maxLength={MAX_PRODUCT_NAME_LENGTH}
          placeholder="Labial mate"
          autoComplete="off"
          onChange={(event) => update({ name: event.target.value })}
          className={fieldStyles({ invalid: Boolean(errors.name) })}
          {...fieldErrorProps('nombre', errors.name)}
        />
      </FormField>

      <div className="flex gap-3">
        <FormField id="precio" label="Precio" error={errors.price}>
          <input
            id="precio"
            type="text"
            inputMode="numeric"
            value={values.price}
            placeholder="$25.000"
            autoComplete="off"
            onChange={(event) => update({ price: formatPriceInput(event.target.value) })}
            className={fieldStyles({ invalid: Boolean(errors.price) })}
            {...fieldErrorProps('precio', errors.price)}
          />
        </FormField>
        <FormField id="precio-oferta" label="Precio de oferta" error={errors.salePrice}>
          <input
            id="precio-oferta"
            type="text"
            inputMode="numeric"
            value={values.salePrice}
            placeholder="Opcional"
            autoComplete="off"
            onChange={(event) => update({ salePrice: formatPriceInput(event.target.value) })}
            className={fieldStyles({ invalid: Boolean(errors.salePrice) })}
            {...fieldErrorProps('precio-oferta', errors.salePrice)}
          />
        </FormField>
      </div>

      <FormField id="categoria" label="Categoría" error={errors.categoryId}>
        <select
          id="categoria"
          value={values.categoryId}
          onChange={(event) => update({ categoryId: event.target.value })}
          className={fieldStyles({ invalid: Boolean(errors.categoryId) })}
          {...fieldErrorProps('categoria', errors.categoryId)}
        >
          <option value="" disabled>
            Escoge una
          </option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id="marca" label="Marca">
        <input
          id="marca"
          type="text"
          list="marcas"
          value={values.brandName}
          placeholder="Escribe o escoge una"
          autoComplete="off"
          onChange={(event) => update({ brandName: event.target.value })}
          className={fieldStyles()}
        />
        <datalist id="marcas">
          {brandNames.map((brandName) => (
            <option key={brandName} value={brandName} />
          ))}
        </datalist>
      </FormField>

      <ToneList
        tones={values.tones}
        openToneId={form.openToneId}
        error={errors.tones}
        onOpen={form.setOpenToneId}
        onChange={(tones) => update({ tones })}
      />

      <FormField id="descripcion" label="Descripción">
        <textarea
          id="descripcion"
          rows={4}
          value={values.description}
          maxLength={MAX_DESCRIPTION_LENGTH}
          placeholder="Color intenso con acabado mate."
          onChange={(event) => update({ description: event.target.value })}
          className={fieldStyles({ multiline: true })}
        />
      </FormField>

      <div className="flex items-center justify-between gap-3">
        <span className="font-semibold">Disponible para la venta</span>
        <AvailabilitySwitch
          productName={values.name || 'Producto sin nombre'}
          isAvailable={values.isAvailable}
          isDisabled={false}
          onChange={(isAvailable) => update({ isAvailable })}
        />
      </div>

      {form.saveError && (
        <p role="alert" className="bg-surface-soft text-brand rounded-2xl px-4 py-3 font-medium">
          {form.saveError}
        </p>
      )}

      <button
        type="submit"
        disabled={form.isSaving}
        className={buttonStyles({
          full: true,
          class: 'disabled:cursor-wait disabled:opacity-70 disabled:active:scale-100',
        })}
      >
        {form.isSaving ? 'Guardando…' : 'Guardar producto'}
      </button>
    </form>
  )
}
