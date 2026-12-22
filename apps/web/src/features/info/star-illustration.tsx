import type { FC } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/cn'

type StarIllustrationProps = {
  imageUrl: string
  className?: string
}

/** Ilustración decorativa dentro de la estrella de la marca. */
export const StarIllustration: FC<StarIllustrationProps> = ({ imageUrl, className }) => {
  return (
    <div aria-hidden="true" className={cn('relative aspect-square shrink-0', className)}>
      <Image src="/marca/estrella-color.svg" alt="" fill unoptimized loading="eager" />
      <Image
        src={imageUrl}
        alt=""
        width={200}
        height={200}
        unoptimized
        loading="eager"
        className="absolute inset-x-0 top-1/4 mx-auto h-auto w-1/2"
      />
    </div>
  )
}
