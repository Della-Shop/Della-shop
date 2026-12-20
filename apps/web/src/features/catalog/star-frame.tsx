import type { FC } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/cn'

type StarFrameProps = {
  imageUrl: string
  alt: string
  className?: string
  sizes?: string
  /** Para la foto principal de la página: se descarga de inmediato y antes que las demás. */
  isPriority?: boolean
}

/**
 * Foto del producto sobre una estrella blanca, el marco de todas las fotos de la tienda.
 * La estrella es el mismo archivo pequeño en todas las tarjetas: se carga de una vez.
 */
export const StarFrame: FC<StarFrameProps> = ({
  imageUrl,
  alt,
  className,
  sizes,
  isPriority = false,
}) => {
  return (
    <div className={cn('bg-surface-tint relative overflow-hidden', className)}>
      <Image
        src="/marca/estrella-solida.svg"
        alt=""
        fill
        unoptimized
        loading="eager"
        className="scale-110 object-contain"
      />
      <Image
        src={imageUrl}
        alt={alt}
        fill
        sizes={sizes}
        unoptimized
        loading={isPriority ? 'eager' : 'lazy'}
        fetchPriority={isPriority ? 'high' : 'auto'}
        className="object-contain p-[22%]"
      />
    </div>
  )
}
