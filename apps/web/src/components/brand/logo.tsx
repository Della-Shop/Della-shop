import type { FC } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/cn'
import { routes } from '@/lib/routes'

type LogoProps = {
  tone?: 'brand' | 'light'
  className?: string
}

export const Logo: FC<LogoProps> = ({ tone = 'brand', className }) => {
  return (
    <Link
      href={routes.home}
      aria-label="Della Shop, ir al inicio"
      className={cn('inline-flex items-center gap-1.5', className)}
    >
      <Image
        src="/marca/estrella-color.svg"
        alt=""
        width={40}
        height={40}
        unoptimized
        loading="eager"
      />
      <span
        className={cn(
          'font-display text-3xl leading-none',
          tone === 'light' ? 'text-surface' : 'text-brand',
        )}
      >
        Della
      </span>
    </Link>
  )
}
