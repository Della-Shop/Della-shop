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
  /** Foto propia del tono. Si es null, se muestra la principal del producto. */
  imageUrl: string | null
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

/** Producto como lo necesita el carrito: precios y tonos actuales para pintar cada línea. */
export type CartProduct = Pick<
  ProductDetail,
  'id' | 'slug' | 'name' | 'imageUrl' | 'price' | 'salePrice' | 'isAvailable' | 'variants'
>

export type PaymentMethod = 'NEQUI' | 'CASH_ON_DELIVERY'

export type OrderItemInput = {
  productId: string
  variantId: string | null
  quantity: number
}

/** Cuerpo de `POST /orders` (docs/04-modelo-datos-y-api.md). */
export type CreateOrderRequest = {
  customerName: string
  city: string
  shippingZoneId: string
  paymentMethod: PaymentMethod
  dataConsent: boolean
  /** Total que vio el cliente. Si no coincide con el del servidor, responde PRICE_CHANGED. */
  expectedTotal: Cop
  items: OrderItemInput[]
}

export type CreateOrderResponse = {
  /** Número del pedido, como `DS-0001`. Es null si no se pudo guardar (plan de respaldo). */
  number: string | null
  subtotal: Cop
  shippingPrice: Cop
  total: Cop
  whatsappUrl: string
}

/** Cuerpo de `POST /admin/products` y `PATCH /admin/products/:id`. El slug lo pone el servidor. */
export type SaveProductRequest = {
  name: string
  categoryId: string
  /** Si la marca no existe, se crea. */
  brandName: string | null
  price: Cop
  salePrice: Cop | null
  description: string
  isAvailable: boolean
  /** La primera es la principal. */
  imageUrls: string[]
  variants: ProductVariant[]
}

/** Cuerpo de `POST /admin/categories`. El slug lo pone el servidor. */
export type SaveCategoryRequest = {
  name: string
}

export type ApiErrorCode =
  | 'VALIDATION_ERROR'
  | 'NOT_FOUND'
  | 'PRODUCT_UNAVAILABLE'
  | 'PRICE_CHANGED'
  | 'PAYMENT_NOT_ALLOWED'
  | 'TOO_MANY_REQUESTS'

export type ApiError = {
  code: ApiErrorCode
  message: string
}
