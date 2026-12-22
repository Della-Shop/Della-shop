import { mockCategories, mockProducts } from '@/data/mock-catalog'
import { toSummary } from './catalog'

// Datos del panel. Hoy son los de prueba; con la API será `GET /admin/products`,
// sin caché, porque el panel siempre debe mostrar lo último.

export const getAdminProducts = async () => {
  return mockProducts.map(toSummary)
}

/** Con la API será `GET /admin/products/:id`. */
export const getAdminProduct = async (id: string) => {
  return mockProducts.find((product) => product.id === id) ?? null
}

/** Con la API será `GET /admin/categories`: trae también las categorías ocultas. */
export const getAdminCategories = async () => {
  return mockCategories
}

/** Con la API será `GET /admin/brands`. */
export const getAdminBrandNames = async () => {
  const names = mockProducts.flatMap((product) => (product.brand ? [product.brand.name] : []))
  return [...new Set(names)].toSorted((a, b) => a.localeCompare(b, 'es'))
}
