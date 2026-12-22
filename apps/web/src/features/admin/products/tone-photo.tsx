'use client'

import type { ChangeEvent, FC } from 'react'
import { CameraIcon } from '@/components/ui/icons'
import { StarFrame } from '@/features/catalog/star-frame'
import { PHOTO_TYPES } from './resize-photo'
import { usePhotoUpload } from './use-photo-upload'

const uploadLabel = (isPreparing: boolean, hasPhoto: boolean) => {
  if (isPreparing) {
    return 'Cargando…'
  }
  return hasPhoto ? 'Cambiar foto' : 'Agregar foto'
}

type TonePhotoProps = {
  imageUrl: string | null
  onChange: (imageUrl: string | null) => void
}

/** Foto propia de un tono: es la que ve el cliente al escogerlo en la tienda. */
export const TonePhoto: FC<TonePhotoProps> = ({ imageUrl, onChange }) => {
  const handleAdd = ([photo]: string[]) => {
    if (photo) {
      onChange(photo)
    }
  }
  const { addFiles, isPreparing, problem } = usePhotoUpload({
    photoCount: 0,
    maxPhotos: 1,
    onAdd: handleAdd,
  })

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? [])
    event.target.value = ''
    if (files.length > 0) {
      void addFiles(files)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="font-semibold">Foto de este tono</span>
      <div className="flex items-center gap-4">
        {imageUrl && (
          <StarFrame
            imageUrl={imageUrl}
            alt="Foto del tono"
            className="size-20 shrink-0 rounded-2xl"
          />
        )}
        <div className="flex flex-wrap items-center gap-x-4">
          <label className="text-brand has-focus-visible:outline-brand flex h-11 cursor-pointer items-center gap-2 rounded-lg font-semibold has-focus-visible:outline-3">
            <CameraIcon className="size-5" />
            {uploadLabel(isPreparing, imageUrl !== null)}
            <input
              type="file"
              accept={PHOTO_TYPES}
              disabled={isPreparing}
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>
          {imageUrl && (
            <button
              type="button"
              onClick={() => onChange(null)}
              className="text-brand h-11 cursor-pointer font-semibold"
            >
              Quitar foto
            </button>
          )}
        </div>
      </div>
      <p className="text-ink-soft text-sm">
        Se muestra al escoger el tono. Sin foto, se ve la principal del producto.
      </p>
      {problem && (
        <p role="alert" className="text-brand text-sm font-medium">
          {problem}
        </p>
      )}
    </div>
  )
}
