import type { FC, ReactNode } from 'react'
import Link from 'next/link'
import { ChevronLeftIcon } from './icons'

type BackLinkProps = {
  href: string
  children: ReactNode
}

export const BackLink: FC<BackLinkProps> = ({ href, children }) => {
  return (
    <Link
      href={href}
      className="hover:text-brand -ml-1 inline-flex h-11 items-center gap-2 self-start font-semibold transition-colors"
    >
      <ChevronLeftIcon className="size-5" />
      {children}
    </Link>
  )
}
