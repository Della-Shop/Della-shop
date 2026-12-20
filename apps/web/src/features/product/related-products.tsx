import type { FC } from 'react'
import type { ProductSummary } from '@della/contracts'
import { SectionTitle } from '@/components/ui/section-title'
import { ProductGrid } from '@/features/catalog/product-grid'

type RelatedProductsProps = {
  products: ProductSummary[]
}

export const RelatedProducts: FC<RelatedProductsProps> = ({ products }) => {
  if (products.length === 0) {
    return null
  }
  return (
    <section aria-labelledby="relacionados" className="flex flex-col gap-5 md:gap-7">
      <SectionTitle id="relacionados">También te puede gustar</SectionTitle>
      <ProductGrid products={products} className="md:grid-cols-4" />
    </section>
  )
}
