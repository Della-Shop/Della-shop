import type { Metadata } from 'next'
import { ButtonLink } from '@/components/ui/button-link'
import { PlusIcon } from '@/components/ui/icons'
import { AdminProductList } from '@/features/admin/products/admin-product-list'
import { ProductNotice } from '@/features/admin/products/product-notice'
import { getAdminProducts } from '@/lib/admin-catalog'
import { routes } from '@/lib/routes'

export const metadata: Metadata = {
  title: 'Productos | Panel',
}

const AdminProductsPage = async () => {
  const products = await getAdminProducts()
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <h1 className="font-display text-3xl leading-tight md:text-5xl">Productos</h1>
        <ButtonLink href={routes.adminNewProduct}>
          <PlusIcon className="size-5" />
          <span>
            Nuevo<span className="sr-only md:not-sr-only"> producto</span>
          </span>
        </ButtonLink>
      </div>
      <ProductNotice />
      <AdminProductList products={products} />
    </div>
  )
}

export default AdminProductsPage
