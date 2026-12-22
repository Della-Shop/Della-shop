import type { Metadata } from 'next'
import { AdminProductList } from '@/features/admin/products/admin-product-list'
import { getAdminProducts } from '@/lib/admin-catalog'

export const metadata: Metadata = {
  title: 'Productos | Panel',
}

const AdminProductsPage = async () => {
  const products = await getAdminProducts()
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5">
      <h1 className="font-display text-3xl leading-tight md:text-5xl">Productos</h1>
      <AdminProductList products={products} />
    </div>
  )
}

export default AdminProductsPage
