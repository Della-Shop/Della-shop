import { cacheLife } from 'next/cache'
import {
  mockCategories,
  mockProducts,
  mockShippingZones,
  mockStoreSettings,
} from '@/data/mock-catalog'

// Punto único de acceso a los datos de la tienda. Hoy lee datos de prueba;
// cuando exista la API, solo cambia el cuerpo de estas funciones.

const NEW_ARRIVALS_LIMIT = 5

export const getCategories = async () => {
  'use cache'
  cacheLife('hours')
  return mockCategories
}

export const getNewArrivals = async () => {
  'use cache'
  cacheLife('hours')
  return mockProducts.slice(0, NEW_ARRIVALS_LIMIT)
}

export const getStoreSettings = async () => {
  'use cache'
  cacheLife('hours')
  return mockStoreSettings
}

export const getFeaturedProduct = async () => {
  'use cache'
  cacheLife('hours')
  const { featuredProductId } = mockStoreSettings
  return mockProducts.find((product) => product.id === featuredProductId) ?? null
}

export const getShippingZones = async () => {
  'use cache'
  cacheLife('hours')
  return mockShippingZones
}
