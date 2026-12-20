import type { FC } from 'react'
import Image from 'next/image'
import { ButtonLink } from '@/components/ui/button-link'
import { Container } from '@/components/ui/container'
import { routes } from '@/lib/routes'

type NotFoundMessageProps = {
  title: string
  text: string
}

export const NotFoundMessage: FC<NotFoundMessageProps> = ({ title, text }) => {
  return (
    <Container className="flex flex-col items-center gap-5 py-20 text-center">
      <Image src="/marca/estrella-color.svg" alt="" width={96} height={96} unoptimized />
      <h1 className="font-display text-4xl">{title}</h1>
      <p className="text-ink-soft max-w-md text-lg">{text}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <ButtonLink href={routes.catalog}>Ver catálogo</ButtonLink>
        <ButtonLink href={routes.home} intent="secondary">
          Ir al inicio
        </ButtonLink>
      </div>
    </Container>
  )
}
