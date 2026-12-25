import type { FC } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/cn'

type CategoryStarImageProps = {
  /** Dibujo de la categoría. Sin dibujo se ve solo la estrella. */
  imageUrl: string | null
  className?: string
}

/** Estrella de la marca con el dibujo de la categoría. El nombre va siempre al lado. */
export const CategoryStarImage: FC<CategoryStarImageProps> = ({ imageUrl, className }) => {
  return (
    <span className={cn('relative block', className)}>
      <Image src="/marca/estrella-color.svg" alt="" fill unoptimized />
      {imageUrl && (
        <Image src={imageUrl} alt="" fill unoptimized className="object-contain p-[29%]" />
      )}
    </span>
  )
}
