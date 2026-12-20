// Tipos que comparten la tienda (apps/web) y la API.
// Los nombres siguen docs/04-modelo-datos-y-api.md.

/** Valor en pesos colombianos, sin decimales. */
export type Cop = number

export type Category = {
  id: string
  name: string
  slug: string
  imageUrl: string | null
}

export type Brand = {
  id: string
  name: string
  slug: string
}

export type ProductVariant = {
  id: string
  name: string
  colorHex: string | null
  price: Cop | null
  isAvailable: boolean
}

export type ProductSummary = {
  id: string
  slug: string
  name: string
  imageUrl: string
  price: Cop
  salePrice: Cop | null
  isAvailable: boolean
  /** Si tiene tonos o colores, hay que escoger uno antes de agregarlo al carrito. */
  hasVariants: boolean
  category: Pick<Category, 'name' | 'slug'>
  brand: Pick<Brand, 'name' | 'slug'> | null
}

export type ProductDetail = ProductSummary & {
  description: string
  imageUrls: string[]
  variants: ProductVariant[]
}

export type CatalogSort = 'recientes' | 'precio-menor' | 'precio-mayor'

export type CatalogQuery = {
  categorySlug: string | null
  search: string
  sort: CatalogSort
  page: number
}

export type CatalogPage = {
  products: ProductSummary[]
  total: number
  page: number
  pageCount: number
}

export type ShippingZone = {
  id: string
  name: string
  description: string
  price: Cop
  allowsCashOnDelivery: boolean
}

export type StoreSettings = {
  whatsappNumber: string
  instagramUrl: string
  tiktokUrl: string
  socialHandle: string
  featuredProductId: string | null
}
