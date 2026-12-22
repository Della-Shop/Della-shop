import { notFound } from 'next/navigation'
import { getProductBySlug, getRelatedProducts, getStoreSettings } from '@/lib/catalog'
import { DeliveryNotes } from './delivery-notes'
import { ProductBreadcrumb } from './product-breadcrumb'
import { ProductGallery } from './product-gallery'
import { ProductPurchase } from './product-purchase'
import { RelatedProducts } from './related-products'
import { VariantSelectionProvider } from './variant-selection'

type ProductContentProps = {
  params: Promise<{ slug: string }>
}

export const ProductContent = async ({ params }: ProductContentProps) => {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) {
    notFound()
  }
  const [related, settings] = await Promise.all([getRelatedProducts(product), getStoreSettings()])

  return (
    <>
      <div className="flex flex-col gap-5 md:gap-8">
        <ProductBreadcrumb product={product} />
        <VariantSelectionProvider key={product.id} variants={product.variants}>
          <div className="grid gap-6 md:grid-cols-2 md:gap-14">
            <ProductGallery imageUrls={product.imageUrls} productName={product.name} />
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                {product.brand && <p className="text-brand font-semibold">{product.brand.name}</p>}
                <h1 className="font-display text-4xl leading-tight md:text-5xl">{product.name}</h1>
              </div>
              <ProductPurchase product={product} whatsappNumber={settings.whatsappNumber} />
              <p className="text-lg">{product.description}</p>
              <DeliveryNotes />
            </div>
          </div>
        </VariantSelectionProvider>
      </div>
      <RelatedProducts products={related} />
    </>
  )
}
