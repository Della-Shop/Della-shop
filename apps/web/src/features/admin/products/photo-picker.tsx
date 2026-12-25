'use client'

import type { ChangeEvent, FC } from 'react'
import { CameraIcon, CloseIcon } from '@/components/ui/icons'
import { FieldError, fieldErrorProps } from '@/features/admin/form/form-field'
import { StarFrame } from '@/features/catalog/star-frame'
import { MAX_PHOTOS } from './product-form-values'
import { PHOTO_TYPES } from './resize-photo'
import { usePhotoUpload } from './use-photo-upload'

const PHOTOS_FIELD_ID = 'fotos'

type PhotoItemProps = {
  photo: string
  position: number
  onRemove: (photo: string) => void
  onMakeMain: (photo: string) => void
}

const PhotoItem: FC<PhotoItemProps> = ({ photo, position, onRemove, onMakeMain }) => {
  const isMain = position === 1
  return (
    <li className="flex w-24 flex-col items-center gap-1">
      <div className="relative">
        <StarFrame imageUrl={photo} alt={`Foto ${position}`} className="h-28 w-24 rounded-2xl" />
        <button
          type="button"
          aria-label={`Quitar foto ${position}`}
          onClick={() => onRemove(photo)}
          className="absolute -top-2 -right-2 grid size-11 cursor-pointer place-items-center"
        >
          <span className="bg-ink text-surface grid size-7 place-items-center rounded-full">
            <CloseIcon className="size-4" />
          </span>
        </button>
      </div>
      {isMain ? (
        <span className="text-ink-soft flex min-h-11 items-center text-sm">Principal</span>
      ) : (
        <button
          type="button"
          aria-label={`Poner la foto ${position} como principal`}
          onClick={() => onMakeMain(photo)}
          className="text-brand min-h-11 cursor-pointer text-sm font-semibold"
        >
          Poner primera
        </button>
      )}
    </li>
  )
}

type PhotoPickerProps = {
  photos: string[]
  error: string | undefined
  onAdd: (photos: string[]) => void
  onRemove: (photo: string) => void
  onMakeMain: (photo: string) => void
}

export const PhotoPicker: FC<PhotoPickerProps> = ({
  photos,
  error,
  onAdd,
  onRemove,
  onMakeMain,
}) => {
  const { addFiles, isPreparing, problem } = usePhotoUpload({
    photoCount: photos.length,
    maxPhotos: MAX_PHOTOS,
    onAdd,
  })

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? [])
    // Se vacía para poder escoger otra vez la misma foto después de quitarla.
    event.target.value = ''
    if (files.length > 0) {
      void addFiles(files)
    }
  }

  return (
    <fieldset className="flex min-w-0 flex-col gap-2">
      <legend className="mb-3 font-semibold">
        Fotos{' '}
        <span className="text-ink-soft font-normal">
          ({photos.length} de {MAX_PHOTOS})
        </span>
      </legend>
      <ul className="flex flex-wrap gap-3">
        {photos.map((photo, index) => (
          <PhotoItem
            key={photo}
            photo={photo}
            position={index + 1}
            onRemove={onRemove}
            onMakeMain={onMakeMain}
          />
        ))}
        {photos.length < MAX_PHOTOS && (
          <li>
            <label className="border-brand text-brand hover:bg-surface-soft has-focus-visible:outline-brand flex h-28 w-24 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-2 text-sm font-semibold transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2">
              <CameraIcon className="size-6.5" />
              {isPreparing ? 'Cargando…' : 'Agregar'}
              <input
                id={PHOTOS_FIELD_ID}
                type="file"
                accept={PHOTO_TYPES}
                multiple
                disabled={isPreparing}
                aria-label="Agregar fotos"
                onChange={handleChange}
                className="sr-only"
                {...fieldErrorProps(PHOTOS_FIELD_ID, error)}
              />
            </label>
          </li>
        )}
      </ul>
      {problem && (
        <p role="alert" className="text-brand text-sm font-medium">
          {problem}
        </p>
      )}
      <FieldError fieldId={PHOTOS_FIELD_ID} message={error} />
    </fieldset>
  )
}
