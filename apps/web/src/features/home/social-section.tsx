import type { FC } from 'react'
import type { StoreSettings } from '@della/contracts'
import { ButtonLink } from '@/components/ui/button-link'
import { Container } from '@/components/ui/container'
import { SectionTitle } from '@/components/ui/section-title'

type SocialSectionProps = {
  settings: StoreSettings
}

export const SocialSection: FC<SocialSectionProps> = ({ settings }) => {
  return (
    <section aria-labelledby="redes">
      <Container className="flex flex-col gap-5 py-10 md:flex-row md:items-center md:justify-between md:py-18">
        <div className="flex flex-col gap-2">
          <SectionTitle id="redes" className="text-3xl md:text-4xl">
            Mira lo nuevo en nuestras redes
          </SectionTitle>
          <p className="text-ink-soft md:text-lg">Nos encuentras como {settings.socialHandle}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:flex">
          <ButtonLink href={settings.instagramUrl} intent="secondary" isExternal>
            Instagram
          </ButtonLink>
          <ButtonLink href={settings.tiktokUrl} intent="secondary" isExternal>
            TikTok
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
