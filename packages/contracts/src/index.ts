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

/** Categoría como la ve el panel, que también muestra las ocultas. */
export type AdminCategory = Category & {
  isVisible: boolean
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
  /** Es null si se calcula según peso y volumen, y se confirma por WhatsApp. */
  price: Cop | null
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
  /** Total que vio el cliente, sin el envío si está por confirmar. Si no coincide con el del servidor, responde PRICE_CHANGED. */
  expectedTotal: Cop
  items: OrderItemInput[]
}

export type CreateOrderResponse = {
  /** Número del pedido, como `DS-0001`. Es null si no se pudo guardar (plan de respaldo). */
  number: string | null
  subtotal: Cop
  /** Es null si el envío está por confirmar: el total no lo incluye. */
  shippingPrice: Cop | null
  total: Cop
  whatsappUrl: string
}

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED'

/** Nombre, tono y precio son una copia del momento: cambiar el producto no altera el pedido. */
export type OrderItem = {
  id: string
  productName: string
  variantName: string | null
  unitPrice: Cop
  quantity: number
}

export type OrderDetail = {
  id: string
  /** Como `DS-0001`. */
  number: string
  /** Fecha ISO. */
  createdAt: string
  customerName: string
  city: string
  zoneName: string
  paymentMethod: PaymentMethod
  status: OrderStatus
  /** Fecha ISO del pago. Es null si no se ha pagado. */
  paidAt: string | null
  items: OrderItem[]
  subtotal: Cop
  shippingPrice: Cop
  total: Cop
}

export type OrderSummary = Omit<OrderDetail, 'items' | 'subtotal' | 'shippingPrice'>

/** Cuerpo de `PATCH /admin/orders/:id`. El pago es una marca aparte del estado. */
export type UpdateOrderRequest = {
  status?: OrderStatus
  isPaid?: boolean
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

/**
 * Cuerpo de `POST /admin/categories` y `PATCH /admin/categories/:id`. El slug lo pone el servidor.
 * El orden se cambia aparte, con `position` en el mismo PATCH.
 */
export type SaveCategoryRequest = {
  name: string
  imageUrl: string | null
  isVisible: boolean
}

export type ApiErrorCode =
  | 'VALIDATION_ERROR'
  | 'NOT_FOUND'
  | 'PRODUCT_UNAVAILABLE'
  | 'PRICE_CHANGED'
  | 'CATEGORY_IN_USE'
  | 'PAYMENT_NOT_ALLOWED'
  | 'TOO_MANY_REQUESTS'

export type ApiError = {
  code: ApiErrorCode
  message: string
}
