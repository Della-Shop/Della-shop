import type { FC, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type SectionTitleProps = {
  children: ReactNode
  id?: string
  className?: string
}

export const SectionTitle: FC<SectionTitleProps> = ({ children, id, className }) => {
  return (
    <h2 id={id} className={cn('font-display text-3xl leading-tight md:text-5xl', className)}>
      {children}
    </h2>
  )
}
