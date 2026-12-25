import type { Metadata } from 'next'
import { Suspense } from 'react'
import { BackLink } from '@/components/ui/back-link'
import { CategoryEditor } from '@/features/admin/categories/category-editor'
import { CategoryFormSkeleton } from '@/features/admin/categories/category-form-skeleton'
import { getAdminCategories, getAdminProducts } from '@/lib/admin-catalog'
import { routes } from '@/lib/routes'

export const metadata: Metadata = {
  title: 'Editar categoría | Panel',
}

type EditorContentProps = Pick<PageProps<'/admin/categorias/[id]'>, 'params'>

const EditorContent = async ({ params }: EditorContentProps) => {
  const { id } = await params
  const [categories, products] = await Promise.all([getAdminCategories(), getAdminProducts()])
  return <CategoryEditor key={id} categoryId={id} categories={categories} products={products} />
}

const EditCategoryPage = ({ params }: PageProps<'/admin/categorias/[id]'>) => {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-5">
      <BackLink href={routes.adminCategories}>Categorías</BackLink>
      <h1 className="font-display text-3xl leading-tight md:text-5xl">Editar categoría</h1>
      <Suspense fallback={<CategoryFormSkeleton />}>
        <EditorContent params={params} />
      </Suspense>
    </div>
  )
}

export default EditCategoryPage
