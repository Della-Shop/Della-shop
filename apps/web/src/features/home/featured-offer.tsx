import type { FC } from 'react'
import type { ProductSummary } from '@della/contracts'
import { Sparkle } from '@/components/brand/sparkle'
import { ButtonLink } from '@/components/ui/button-link'
import { Container } from '@/components/ui/container'
import { PriceTag } from '@/features/catalog/price-tag'
import { StarFrame } from '@/features/catalog/star-frame'
import { routes } from '@/lib/routes'

type FeaturedOfferProps = {
  product: ProductSummary
}

export const FeaturedOffer: FC<FeaturedOfferProps> = ({ product }) => {
  const title = product.salePrice === null ? product.name : `${product.name} en oferta`
  return (
    <section aria-labelledby="oferta-destacada">
      <Container className="pb-10 md:pb-22">
        <div className="bg-surface-tint relative grid overflow-hidden rounded-4xl md:grid-cols-2 md:items-center">
          <StarFrame
            imageUrl={product.imageUrl}
            alt={product.name}
            sizes="(min-width: 768px) 40vw, 90vw"
            className="aspect-[4/3] bg-transparent md:order-2 md:aspect-[3/2]"
          />
          <Sparkle className="text-star motion-safe:animate-twinkle absolute top-10 right-1/3 hidden size-7 md:block" />
          <div className="flex flex-col gap-4 px-4 pb-6 md:px-16 md:py-12">
            <h2 id="oferta-destacada" className="font-display text-3xl leading-tight md:text-5xl">
              {title}
            </h2>
            <PriceTag price={product.price} salePrice={product.salePrice} size="lg" />
            <ButtonLink
              href={routes.product(product.slug)}
              className="md:w-auto md:self-start"
              full
            >
              Ver producto
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
