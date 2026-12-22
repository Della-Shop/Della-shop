import type { Metadata } from 'next'
import { BackLink } from '@/components/ui/back-link'
import { NewProduct } from '@/features/admin/products/new-product'
import { getAdminBrandNames, getAdminCategories } from '@/lib/admin-catalog'
import { routes } from '@/lib/routes'

export const metadata: Metadata = {
  title: 'Nuevo producto | Panel',
}

const NewProductPage = async () => {
  const [categories, brandNames] = await Promise.all([getAdminCategories(), getAdminBrandNames()])
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-5">
      <BackLink href={routes.adminProducts}>Productos</BackLink>
      <h1 className="font-display text-3xl leading-tight md:text-5xl">Nuevo producto</h1>
      <NewProduct categories={categories} brandNames={brandNames} />
    </div>
  )
}

export default NewProductPage
