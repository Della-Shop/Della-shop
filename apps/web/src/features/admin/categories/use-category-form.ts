'use client'

import { useState, useTransition, type FormEvent, type RefObject } from 'react'
import { useRouter } from 'next/navigation'
import type { AdminCategory, SaveCategoryRequest } from '@della/contracts'
import { routes } from '@/lib/routes'
import { useCategoryStore } from './category-store'
import { deleteCategory } from './delete-category'
import { saveCategory } from './save-category'

const emptyCategoryValues: SaveCategoryRequest = { name: '', imageUrl: null, isVisible: true }

const toValues = ({ name, imageUrl, isVisible }: AdminCategory): SaveCategoryRequest => {
  return { name, imageUrl, isVisible }
}

type CategoryFormInput = {
  category: AdminCategory | null
  categories: AdminCategory[]
  productCount: number
  nameRef: RefObject<HTMLInputElement | null>
}

/** Estado del formulario de categoría: valores, error, guardado y eliminación. */
export const useCategoryForm = ({
  category,
  categories,
  productCount,
  nameRef,
}: CategoryFormInput) => {
  const router = useRouter()
  const [isSaving, startSaving] = useTransition()
  const [values, setValues] = useState(() => (category ? toValues(category) : emptyCategoryValues))
  const [nameError, setNameError] = useState<string>()
  const [deleteError, setDeleteError] = useState<string>()

  const update = (changes: Partial<SaveCategoryRequest>) => {
    setNameError(undefined)
    setValues((current) => ({ ...current, ...changes }))
  }

  const goToList = (notice: string) => {
    useCategoryStore.getState().setNotice(notice)
    router.push(routes.adminCategories)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    startSaving(async () => {
      const result = await saveCategory({ request: values, categories, existing: category })
      if (!result.isOk) {
        setNameError(result.error.message)
        nameRef.current?.focus()
        return
      }
      goToList(`Guardaste ${result.category.name}.`)
    })
  }

  const handleDelete = () => {
    if (!category) {
      return
    }
    startSaving(async () => {
      const result = await deleteCategory(category, productCount)
      if (!result.isOk) {
        setDeleteError(result.error.message)
        return
      }
      goToList(`Eliminaste ${category.name}.`)
    })
  }

  return { values, update, nameError, deleteError, isSaving, handleSubmit, handleDelete }
}
