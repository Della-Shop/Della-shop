'use client'

import { useEffect, useState, useTransition, type FormEvent, type RefObject } from 'react'
import { useRouter } from 'next/navigation'
import type { Category, ProductDetail } from '@della/contracts'
import { routes } from '@/lib/routes'
import {
  emptyProductValues,
  findProductErrors,
  hasToneProblem,
  toFormValues,
  toSaveRequest,
  type ProductFormErrors,
  type ProductFormValues,
} from './product-form-values'
import { useProductStore } from './product-store'
import { saveProduct } from './save-product'

type ProductFormInput = {
  product: ProductDetail | null
  categories: Category[]
  formRef: RefObject<HTMLFormElement | null>
}

/** Estado del formulario de producto: valores, errores por campo y guardado. */
export const useProductForm = ({ product, categories, formRef }: ProductFormInput) => {
  const router = useRouter()
  const [isSaving, startSaving] = useTransition()
  const [values, setValues] = useState<ProductFormValues>(() =>
    product ? toFormValues(product, categories) : emptyProductValues,
  )
  const [errors, setErrors] = useState<ProductFormErrors>({})
  const [saveError, setSaveError] = useState<string | null>(null)
  const [openToneId, setOpenToneId] = useState<string | null>(null)

  // Lleva al primer campo con error, que en celular suele quedar fuera de la pantalla.
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    }
  }, [errors, formRef])

  const update = (changes: Partial<ProductFormValues>) => {
    setValues((current) => ({ ...current, ...changes }))
  }

  const addPhotos = (photos: string[]) => {
    setValues((current) => ({
      ...current,
      photos: [...new Set([...current.photos, ...photos])],
    }))
  }

  const removePhoto = (photo: string) => {
    setValues((current) => ({
      ...current,
      photos: current.photos.filter((candidate) => candidate !== photo),
    }))
  }

  const makeMainPhoto = (photo: string) => {
    setValues((current) => ({
      ...current,
      photos: [photo, ...current.photos.filter((candidate) => candidate !== photo)],
    }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const foundErrors = findProductErrors(values)
    setErrors(foundErrors)
    setSaveError(null)
    if (foundErrors.tones) {
      setOpenToneId(values.tones.find(hasToneProblem)?.id ?? null)
    }
    if (Object.keys(foundErrors).length > 0) {
      return
    }
    startSaving(async () => {
      const request = toSaveRequest(values)
      const result = await saveProduct({ request, categories, existing: product })
      if (!result.isOk) {
        setSaveError(result.error.message)
        return
      }
      useProductStore.getState().setNotice(`Guardaste ${request.name}.`)
      router.push(routes.adminProducts)
    })
  }

  return {
    values,
    errors,
    saveError,
    isSaving,
    openToneId,
    setOpenToneId,
    update,
    addPhotos,
    removePhoto,
    makeMainPhoto,
    handleSubmit,
  }
}
