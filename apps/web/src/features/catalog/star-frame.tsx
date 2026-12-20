import type { FC } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/cn'

type StarFrameProps = {
  imageUrl: string
  alt: string
  className?: string
  sizes?: string
}

/** Foto del producto sobre una estrella blanca, el marco de todas las fotos de la tienda. */
export const StarFrame: FC<StarFrameProps> = ({ imageUrl, alt, className, sizes }) => {
  return (
    <div className={cn('bg-surface-tint relative overflow-hidden', className)}>
      <Image
        src="/marca/estrella-solida.svg"
        alt=""
        fill
        unoptimized
        className="scale-110 object-contain"
      />
      <Image
        src={imageUrl}
        alt={alt}
        fill
        sizes={sizes}
        unoptimized
        className="object-contain p-[22%]"
      />
    </div>
  )
}
