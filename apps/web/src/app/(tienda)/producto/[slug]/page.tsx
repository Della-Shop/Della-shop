import { Suspense } from 'react'
import type { Metadata } from 'next'
import { Container } from '@/components/ui/container'
import { ProductContent } from '@/features/product/product-content'
import { ProductSkeleton } from '@/features/product/product-skeleton'
import { getProductBySlug, getProductSlugs } from '@/lib/catalog'

export const generateStaticParams = async () => {
  const slugs = await getProductSlugs()
  return slugs.map((slug) => ({ slug }))
}

export const generateMetadata = async ({
  params,
}: PageProps<'/producto/[slug]'>): Promise<Metadata> => {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) {
    return { title: 'Producto no encontrado' }
  }
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: [product.imageUrl] },
  }
}

// El producto se lee dentro de Suspense: así el marco de la página se precarga una sola vez
// y sirve para cualquier producto, y la navegación desde el catálogo es inmediata.
const ProductPage = ({ params }: PageProps<'/producto/[slug]'>) => {
  return (
    <Container className="flex flex-col gap-14 pt-5 pb-14 md:gap-22 md:pt-10 md:pb-22">
      <Suspense fallback={<ProductSkeleton />}>
        <ProductContent params={params} />
      </Suspense>
    </Container>
  )
}

export default ProductPage
