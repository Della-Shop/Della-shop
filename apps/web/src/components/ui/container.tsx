import type { FC, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type ContainerProps = {
  children: ReactNode
  className?: string
}

export const Container: FC<ContainerProps> = ({ children, className }) => {
  return <div className={cn('mx-auto w-full max-w-7xl px-4 md:px-10', className)}>{children}</div>
}
