import { mockProducts } from '@/data/mock-catalog'
import { toSummary } from './catalog'

// Datos del panel. Hoy son los de prueba; con la API será `GET /admin/products`,
// sin caché, porque el panel siempre debe mostrar lo último.

export const getAdminProducts = async () => {
  return mockProducts.map(toSummary)
}
