import type { FC } from 'react'
import type { ProductSummary } from '@della/contracts'
import { Container } from '@/components/ui/container'
import { SectionTitle } from '@/components/ui/section-title'
import { ProductCard } from '@/features/catalog/product-card'

// En celular la grilla tiene dos columnas: a partir de este índice se ocultan
// para no dejar un producto solo en la última fila.
const MOBILE_VISIBLE_COUNT = 4

type NewArrivalsProps = {
  products: ProductSummary[]
}

export const NewArrivals: FC<NewArrivalsProps> = ({ products }) => {
  return (
    <section aria-labelledby="recien-llegados">
      <Container className="flex flex-col gap-5 pt-9 pb-10 md:gap-7 md:pt-18 md:pb-22">
        <SectionTitle id="recien-llegados">Recién llegados</SectionTitle>
        <ul className="grid grid-cols-2 gap-x-3.5 gap-y-6 md:grid-cols-5 md:gap-6">
          {products.map((product, index) => (
            <li
              key={product.id}
              className={index >= MOBILE_VISIBLE_COUNT ? 'hidden md:block' : undefined}
            >
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
