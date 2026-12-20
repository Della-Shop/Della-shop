import type { FC } from 'react'
import type { ProductSummary } from '@della/contracts'
import { ButtonLink } from '@/components/ui/button-link'
import { Container } from '@/components/ui/container'
import { routes } from '@/lib/routes'
import { HeroArt } from './hero-art'

type HeroProps = {
  highlightedProducts: ProductSummary[]
}

export const Hero: FC<HeroProps> = ({ highlightedProducts }) => {
  return (
    <section aria-labelledby="portada-titulo" className="bg-surface-soft overflow-hidden">
      <Container className="grid items-center gap-6 pt-7 pb-8 md:grid-cols-2 md:gap-16 md:py-20">
        <div className="flex flex-col gap-4 md:gap-6">
          <h1 id="portada-titulo" className="font-display text-[2.5rem] leading-[1.08] md:text-7xl">
            Maquillaje que llega hasta tu puerta
          </h1>
          <p className="max-w-md text-lg md:text-xl">
            Labiales, bolsos y accesorios escogidos en Mocoa. Arma tu pedido aquí y lo confirmas por
            WhatsApp.
          </p>
          <div className="hidden gap-3.5 md:flex">
            <ButtonLink href={routes.catalog}>Ver catálogo</ButtonLink>
            <ButtonLink href="/#como-comprar" intent="secondary">
              Cómo comprar
            </ButtonLink>
          </div>
          <p className="text-ink-soft hidden md:block">
            Pagas por Nequi, o al recibir en Mocoa y Villagarzón.
          </p>
        </div>
        <div className="mx-auto w-4/5 max-w-xl md:w-full">
          <HeroArt highlightedProducts={highlightedProducts} />
        </div>
        <div className="flex flex-col gap-3 md:hidden">
          <ButtonLink href={routes.catalog} full>
            Ver catálogo
          </ButtonLink>
          <p className="text-ink-soft text-center text-sm">
            Nequi, o pago al recibir en Mocoa y Villagarzón
          </p>
        </div>
      </Container>
    </section>
  )
}
