import type { Metadata } from 'next'
import { ButtonLink } from '@/components/ui/button-link'
import { PlusIcon } from '@/components/ui/icons'
import { AdminCategoryList } from '@/features/admin/categories/admin-category-list'
import { CategoryNotice } from '@/features/admin/categories/category-notice'
import { getAdminCategories, getAdminProducts } from '@/lib/admin-catalog'
import { routes } from '@/lib/routes'

export const metadata: Metadata = {
  title: 'Categorías | Panel',
}

const AdminCategoriesPage = async () => {
  const [categories, products] = await Promise.all([getAdminCategories(), getAdminProducts()])
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <h1 className="font-display text-3xl leading-tight md:text-5xl">Categorías</h1>
        <ButtonLink href={routes.adminNewCategory}>
          <PlusIcon className="size-5" />
          <span>
            Nueva<span className="sr-only md:not-sr-only"> categoría</span>
          </span>
        </ButtonLink>
      </div>
      <CategoryNotice />
      <AdminCategoryList categories={categories} products={products} />
    </div>
  )
}

export default AdminCategoriesPage
