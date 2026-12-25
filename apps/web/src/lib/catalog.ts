import { cacheLife } from 'next/cache'
import type {
  AdminCategory,
  CartProduct,
  CatalogPage,
  CatalogQuery,
  Category,
  ProductDetail,
  ProductSummary,
} from '@della/contracts'
import {
  mockCategories,
  mockProducts,
  mockShippingZones,
  mockStoreSettings,
} from '@/data/mock-catalog'
import { normalizeText } from './normalize-text'

// Punto único de acceso a los datos de la tienda. Hoy lee datos de prueba;
// cuando exista la API, solo cambia el cuerpo de estas funciones.

const NEW_ARRIVALS_LIMIT = 5
const RELATED_LIMIT = 4
export const CATALOG_PAGE_SIZE = 12

export const toSummary = (product: ProductDetail): ProductSummary => {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    imageUrl: product.imageUrl,
    price: product.price,
    salePrice: product.salePrice,
    isAvailable: product.isAvailable,
    hasVariants: product.hasVariants,
    category: product.category,
    brand: product.brand,
  }
}

const effectivePrice = (product: ProductSummary) => {
  return product.salePrice ?? product.price
}

const matchesQuery = (product: ProductDetail, query: CatalogQuery) => {
  if (query.categorySlug && product.category.slug !== query.categorySlug) {
    return false
  }
  if (!query.search) {
    return true
  }
  const haystack = normalizeText(
    `${product.name} ${product.category.name} ${product.brand?.name ?? ''}`,
  )
  return haystack.includes(normalizeText(query.search))
}

const sortProducts = (products: ProductSummary[], sort: CatalogQuery['sort']) => {
  if (sort === 'precio-menor') {
    return products.toSorted((a, b) => effectivePrice(a) - effectivePrice(b))
  }
  if (sort === 'precio-mayor') {
    return products.toSorted((a, b) => effectivePrice(b) - effectivePrice(a))
  }
  return products
}

const toCategory = ({ id, name, slug, imageUrl }: AdminCategory): Category => {
  return { id, name, slug, imageUrl }
}

/** Solo las visibles, en el orden del panel. */
export const getCategories = async () => {
  'use cache'
  cacheLife('hours')
  return mockCategories.filter((category) => category.isVisible).map(toCategory)
}

export const getNewArrivals = async () => {
  'use cache'
  cacheLife('hours')
  return mockProducts.slice(0, NEW_ARRIVALS_LIMIT).map(toSummary)
}

const toCartProduct = (product: ProductDetail): CartProduct => {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    imageUrl: product.imageUrl,
    price: product.price,
    salePrice: product.salePrice,
    isAvailable: product.isAvailable,
    variants: product.variants,
  }
}

export const getCatalogPage = async (query: CatalogQuery): Promise<CatalogPage> => {
  'use cache'
  cacheLife('hours')
  const matching = mockProducts.filter((product) => matchesQuery(product, query)).map(toSummary)
  const sorted = sortProducts(matching, query.sort)
  const pageCount = Math.max(1, Math.ceil(sorted.length / CATALOG_PAGE_SIZE))
  const page = Math.min(query.page, pageCount)
  const start = (page - 1) * CATALOG_PAGE_SIZE
  return {
    products: sorted.slice(start, start + CATALOG_PAGE_SIZE),
    total: sorted.length,
    page,
    pageCount,
  }
}

export const getProductBySlug = async (slug: string) => {
  'use cache'
  cacheLife('hours')
  return mockProducts.find((product) => product.slug === slug) ?? null
}

export const getProductSlugs = async () => {
  'use cache'
  cacheLife('hours')
  return mockProducts.map((product) => product.slug)
}

export const getRelatedProducts = async (product: Pick<ProductSummary, 'id' | 'category'>) => {
  'use cache'
  cacheLife('hours')
  return mockProducts
    .filter(
      (candidate) =>
        candidate.category.slug === product.category.slug && candidate.id !== product.id,
    )
    .slice(0, RELATED_LIMIT)
    .map(toSummary)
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
  const product = mockProducts.find((candidate) => candidate.id === featuredProductId)
  return product ? toSummary(product) : null
}

export const getShippingZones = async () => {
  'use cache'
  cacheLife('hours')
  return mockShippingZones
}

/** Productos del carrito con su precio y disponibilidad actuales. Los que ya no existen no vuelven. */
export const getCartProducts = async (productIds: string[]) => {
  'use cache'
  cacheLife('minutes')
  return mockProducts.filter((product) => productIds.includes(product.id)).map(toCartProduct)
}
