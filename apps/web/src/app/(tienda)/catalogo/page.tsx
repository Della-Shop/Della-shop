import { Suspense } from 'react'
import type { Metadata } from 'next'
import { Container } from '@/components/ui/container'
import { CatalogContent } from '@/features/catalog/catalog-content'
import { CatalogSkeleton } from '@/features/catalog/catalog-skeleton'

export const metadata: Metadata = {
  title: 'Catálogo',
  description:
    'Maquillaje, accesorios, bolsos y productos Truly. Arma tu pedido y confírmalo por WhatsApp.',
}

const CatalogPage = ({ searchParams }: PageProps<'/catalogo'>) => {
  return (
    <Container className="flex flex-col gap-6 pt-6 pb-14 md:gap-10 md:pt-12 md:pb-22">
      <Suspense fallback={<CatalogSkeleton />}>
        <CatalogContent searchParams={searchParams} />
      </Suspense>
    </Container>
  )
}

export default CatalogPage
