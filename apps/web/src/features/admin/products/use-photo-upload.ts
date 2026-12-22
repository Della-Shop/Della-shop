'use client'

import { useState } from 'react'
import { MAX_PHOTOS } from './product-form-values'
import { resizePhoto } from './resize-photo'

type PhotoUploadInput = {
  photoCount: number
  onAdd: (photos: string[]) => void
}

/** Prepara las fotos escogidas y avisa si alguna no se pudo leer o si pasan del límite. */
export const usePhotoUpload = ({ photoCount, onAdd }: PhotoUploadInput) => {
  const [isPreparing, setIsPreparing] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)

  const addFiles = async (files: File[]) => {
    const accepted = files.slice(0, MAX_PHOTOS - photoCount)
    setIsPreparing(true)
    setProblem(accepted.length < files.length ? `Puedes poner hasta ${MAX_PHOTOS} fotos.` : null)
    const results = await Promise.allSettled(accepted.map(resizePhoto))
    const photos = results.flatMap((result) =>
      result.status === 'fulfilled' ? [result.value] : [],
    )
    if (photos.length < accepted.length) {
      setProblem('No pudimos leer una foto. Prueba con una imagen JPG o PNG.')
    }
    onAdd(photos)
    setIsPreparing(false)
  }

  return { addFiles, isPreparing, problem }
}
