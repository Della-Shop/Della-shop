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
  type ToneValues,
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
  const [failedAttempts, setFailedAttempts] = useState(0)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [openToneId, setOpenToneId] = useState<string | null>(null)

  // Lleva al primer campo con error, que en celular suele quedar fuera de la pantalla.
  useEffect(() => {
    if (failedAttempts > 0) {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    }
  }, [failedAttempts, formRef])

  /** Quita el error de un campo cuando se corrige. Al guardar se revisa todo otra vez. */
  const clearErrors = (fields: string[]) => {
    setErrors((current) =>
      Object.fromEntries(Object.entries(current).filter(([field]) => !fields.includes(field))),
    )
  }

  const update = (changes: Partial<ProductFormValues>) => {
    clearErrors(Object.keys(changes))
    setValues((current) => ({ ...current, ...changes }))
  }

  const addPhotos = (photos: string[]) => {
    if (photos.length > 0) {
      clearErrors(['photos'])
    }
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

  const addTone = (tone: ToneValues) => {
    setValues((current) => ({ ...current, tones: [...current.tones, tone] }))
    setOpenToneId(tone.id)
  }

  const updateTone = (toneId: string, changes: Partial<ToneValues>) => {
    clearErrors(['tones'])
    setValues((current) => ({
      ...current,
      tones: current.tones.map((tone) => (tone.id === toneId ? { ...tone, ...changes } : tone)),
    }))
  }

  const removeTone = (toneId: string) => {
    clearErrors(['tones'])
    setValues((current) => ({
      ...current,
      tones: current.tones.filter((tone) => tone.id !== toneId),
    }))
    setOpenToneId(null)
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
      setFailedAttempts((attempts) => attempts + 1)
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
    addTone,
    updateTone,
    removeTone,
    handleSubmit,
  }
}
