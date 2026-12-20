import type { CSSProperties, FC } from 'react'
import { cn } from '@/lib/cn'

type SparkleProps = {
  className?: string
  style?: CSSProperties
}

/** Destello de cuatro puntas, como los de las historias de la tienda. */
export const Sparkle: FC<SparkleProps> = ({ className, style }) => {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn('fill-current', className)}
      style={style}
    >
      <path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" />
    </svg>
  )
}
