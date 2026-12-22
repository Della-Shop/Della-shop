import type { Metadata } from 'next'
import { Suspense } from 'react'
import { BackLink } from '@/components/ui/back-link'
import { ProductEditor } from '@/features/admin/products/product-editor'
import { ProductFormSkeleton } from '@/features/admin/products/product-form-skeleton'
import { getAdminBrandNames, getAdminCategories, getAdminProduct } from '@/lib/admin-catalog'
import { routes } from '@/lib/routes'

export const metadata: Metadata = {
  title: 'Editar producto | Panel',
}

type EditorContentProps = Pick<PageProps<'/admin/productos/[id]'>, 'params'>

const EditorContent = async ({ params }: EditorContentProps) => {
  const { id } = await params
  const [product, categories, brandNames] = await Promise.all([
    getAdminProduct(id),
    getAdminCategories(),
    getAdminBrandNames(),
  ])
  return (
    <ProductEditor
      key={id}
      productId={id}
      product={product}
      categories={categories}
      brandNames={brandNames}
    />
  )
}

const EditProductPage = ({ params }: PageProps<'/admin/productos/[id]'>) => {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-5">
      <BackLink href={routes.adminProducts}>Productos</BackLink>
      <h1 className="font-display text-3xl leading-tight md:text-5xl">Editar producto</h1>
      <Suspense fallback={<ProductFormSkeleton />}>
        <EditorContent params={params} />
      </Suspense>
    </div>
  )
}

export default EditProductPage
