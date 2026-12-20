import type { FC, ReactNode } from 'react'
import Link from 'next/link'
import { buttonStyles, type ButtonStyleProps } from './button-styles'

type ButtonLinkProps = ButtonStyleProps & {
  href: string
  children: ReactNode
  className?: string
  isExternal?: boolean
}

export const ButtonLink: FC<ButtonLinkProps> = ({
  href,
  children,
  className,
  intent,
  full,
  isExternal,
}) => {
  const classes = buttonStyles({ intent, full, class: className })
  if (isExternal) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  )
}
