'use client'

import { useState, type FC } from 'react'
import Image from 'next/image'
import { StarFrame } from '@/features/catalog/star-frame'
import { cn } from '@/lib/cn'
import { useVariantSelection } from './variant-selection'

type ProductGalleryProps = {
  imageUrls: string[]
  productName: string
}

type ChosenPhoto = {
  variantId: string | null
  url: string
}

/** Fotos del producto. Si el tono escogido tiene foto propia, va de primera. */
export const ProductGallery: FC<ProductGalleryProps> = ({ imageUrls, productName }) => {
  const { selectedVariant } = useVariantSelection()
  const [chosen, setChosen] = useState<ChosenPhoto | null>(null)

  const variantId = selectedVariant?.id ?? null
  const variantUrl = selectedVariant?.imageUrl
  const photos = variantUrl ? [...new Set([variantUrl, ...imageUrls])] : imageUrls
  // Al cambiar de tono, la foto que se había tocado deja de contar y vuelve la primera.
  const activeUrl = chosen?.variantId === variantId ? chosen.url : photos[0]
  const alt =
    selectedVariant && activeUrl === variantUrl
      ? `${productName}, ${selectedVariant.name}`
      : productName

  return (
    <div className="flex flex-col gap-3">
      <StarFrame
        imageUrl={activeUrl}
        alt={alt}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="aspect-square rounded-4xl"
        isPriority
      />
      {photos.length > 1 && (
        <ul className="flex gap-3" aria-label="Fotos del producto">
          {photos.map((url, index) => (
            <li key={url}>
              <button
                type="button"
                onClick={() => setChosen({ variantId, url })}
                aria-label={`Ver foto ${index + 1} de ${photos.length}`}
                aria-pressed={url === activeUrl}
                className={cn(
                  'bg-surface-tint relative block size-20 overflow-hidden rounded-2xl border-2',
                  url === activeUrl ? 'border-brand' : 'border-transparent',
                )}
              >
                <Image src={url} alt="" fill unoptimized className="object-contain p-2" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
