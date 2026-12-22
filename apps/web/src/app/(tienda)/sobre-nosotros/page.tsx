import type { Metadata } from 'next'
import { ButtonLink } from '@/components/ui/button-link'
import { Container } from '@/components/ui/container'
import { SectionTitle } from '@/components/ui/section-title'
import { aboutFacts, aboutPage } from '@/data/info-pages'
import { PendingText } from '@/features/info/pending-text'
import { StarIllustration } from '@/features/info/star-illustration'
import { TextBlocks } from '@/features/info/text-blocks'
import { routes } from '@/lib/routes'

export const metadata: Metadata = {
  title: 'Sobre nosotros',
  description: aboutPage.intro,
}

const AboutPage = () => {
  return (
    <>
      <header className="bg-surface-soft">
        <Container className="flex flex-col items-center gap-5 pt-7 pb-9 md:flex-row md:justify-between md:gap-20 md:py-16">
          <div className="flex flex-col gap-3 md:gap-5">
            <h1 className="font-display text-4xl leading-tight md:text-6xl">{aboutPage.title}</h1>
            <p className="text-lg text-pretty md:text-xl">{aboutPage.intro}</p>
          </div>
          <StarIllustration
            imageUrl={aboutPage.illustrationUrl}
            className="w-64 md:w-80 lg:w-104"
          />
        </Container>
      </header>
      <Container className="flex flex-col gap-3 py-9 md:gap-5 md:py-20">
        <SectionTitle>Nuestra historia</SectionTitle>
        <p className="max-w-3xl text-lg leading-relaxed text-pretty md:text-xl">
          <PendingText>{aboutPage.story}</PendingText>
        </p>
      </Container>
      <div className="bg-surface-soft">
        <Container className="flex flex-col gap-6 py-9 md:gap-8 md:py-20">
          <SectionTitle>Cómo trabajamos</SectionTitle>
          <div className="grid gap-6 md:grid-cols-3 md:gap-14">
            <TextBlocks blocks={aboutFacts} />
          </div>
        </Container>
      </div>
      <Container className="flex flex-col gap-4 py-9 md:flex-row md:items-center md:gap-6 md:py-18">
        <SectionTitle className="flex-1 md:text-4xl">Escoge tu próximo favorito</SectionTitle>
        <ButtonLink href={routes.catalog}>Ver catálogo</ButtonLink>
        <ButtonLink href={routes.contact} intent="secondary">
          Escribirnos
        </ButtonLink>
      </Container>
    </>
  )
}

export default AboutPage
