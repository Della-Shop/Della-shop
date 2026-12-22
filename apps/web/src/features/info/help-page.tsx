import type { FC, ReactNode } from 'react'
import { Container } from '@/components/ui/container'
import type { HelpPageContent } from '@/data/info-pages'
import { HelpSideNav, MoreHelp } from './help-nav'
import { StarIllustration } from './star-illustration'

type HelpPageProps = {
  content: HelpPageContent
  currentHref: string
  children: ReactNode
}

/** Plantilla de las páginas de ayuda: encabezado, menú lateral y contenido. */
export const HelpPage: FC<HelpPageProps> = ({ content, currentHref, children }) => {
  return (
    <>
      <header className="bg-surface-soft">
        <Container className="flex items-center justify-between gap-20 py-7 md:py-11">
          <div className="flex flex-col gap-2.5 md:gap-3.5">
            <h1 className="font-display text-4xl leading-tight md:text-6xl">{content.title}</h1>
            <p className="text-lg text-pretty md:text-xl">{content.intro}</p>
          </div>
          <StarIllustration imageUrl={content.illustrationUrl} className="hidden w-48 md:block" />
        </Container>
      </header>
      <Container className="flex gap-24 py-8 md:pt-18 md:pb-24">
        <HelpSideNav currentHref={currentHref} />
        <div className="flex min-w-0 flex-1 flex-col gap-8 md:gap-9">
          {children}
          <MoreHelp currentHref={currentHref} />
        </div>
      </Container>
    </>
  )
}
