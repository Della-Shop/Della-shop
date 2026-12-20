'use client'

import { useState, type FC } from 'react'
import Image from 'next/image'
import { StarFrame } from '@/features/catalog/star-frame'
import { cn } from '@/lib/cn'

type ProductGalleryProps = {
  imageUrls: string[]
  productName: string
}

export const ProductGallery: FC<ProductGalleryProps> = ({ imageUrls, productName }) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeUrl = imageUrls[activeIndex] ?? imageUrls[0]

  return (
    <div className="flex flex-col gap-3">
      <StarFrame
        imageUrl={activeUrl}
        alt={productName}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="aspect-square rounded-4xl"
        isPriority
      />
      {imageUrls.length > 1 && (
        <ul className="flex gap-3" aria-label="Fotos del producto">
          {imageUrls.map((url, index) => (
            <li key={url}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Ver foto ${index + 1} de ${imageUrls.length}`}
                aria-pressed={index === activeIndex}
                className={cn(
                  'bg-surface-tint relative block size-20 overflow-hidden rounded-2xl border-2',
                  index === activeIndex ? 'border-brand' : 'border-transparent',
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
