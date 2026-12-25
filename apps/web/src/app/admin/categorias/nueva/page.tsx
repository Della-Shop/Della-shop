import type { Metadata } from 'next'
import { BackLink } from '@/components/ui/back-link'
import { CategoryEditor } from '@/features/admin/categories/category-editor'
import { getAdminCategories, getAdminProducts } from '@/lib/admin-catalog'
import { routes } from '@/lib/routes'

export const metadata: Metadata = {
  title: 'Nueva categoría | Panel',
}

const NewCategoryPage = async () => {
  const [categories, products] = await Promise.all([getAdminCategories(), getAdminProducts()])
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-5">
      <BackLink href={routes.adminCategories}>Categorías</BackLink>
      <h1 className="font-display text-3xl leading-tight md:text-5xl">Nueva categoría</h1>
      <CategoryEditor categoryId={null} categories={categories} products={products} />
    </div>
  )
}

export default NewCategoryPage
