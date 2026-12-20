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
  category: Pick<Category, 'name' | 'slug'>
  brand: Pick<Brand, 'name' | 'slug'> | null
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
