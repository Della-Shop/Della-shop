import type { Category, Cop, ProductDetail, SaveProductRequest } from '@della/contracts'

export const MAX_PHOTOS = 6
export const MAX_PRODUCT_NAME_LENGTH = 120
export const MAX_DESCRIPTION_LENGTH = 2000
export const MAX_TONE_NAME_LENGTH = 60
const MAX_PRICE_DIGITS = 8

/** Los precios se guardan como se ven en el campo, por ejemplo "$25.000". Vacío es sin precio. */
export type ToneValues = {
  id: string
  name: string
  colorHex: string | null
  imageUrl: string | null
  price: string
  isAvailable: boolean
}

export type ProductFormValues = {
  photos: string[]
  name: string
  price: string
  salePrice: string
  categoryId: string
  brandName: string
  tones: ToneValues[]
  description: string
  isAvailable: boolean
}

export type ProductFormErrors = Partial<
  Record<'photos' | 'name' | 'price' | 'salePrice' | 'categoryId' | 'tones', string>
>

const priceFormatter = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 })

/** "$25.000" → 25000. Devuelve null si no hay números. */
export const parsePrice = (text: string): Cop | null => {
  const digits = text.replace(/\D/g, '')
  return digits ? Number(digits) : null
}

/** Da formato de pesos a lo que se va escribiendo: "25000" → "$25.000". */
export const formatPriceInput = (text: string) => {
  const digits = text.replace(/\D/g, '').slice(0, MAX_PRICE_DIGITS)
  return digits ? `$${priceFormatter.format(Number(digits))}` : ''
}

const priceToInput = (price: Cop | null) => {
  return price === null ? '' : formatPriceInput(String(price))
}

export const emptyProductValues: ProductFormValues = {
  photos: [],
  name: '',
  price: '',
  salePrice: '',
  categoryId: '',
  brandName: '',
  tones: [],
  description: '',
  isAvailable: true,
}

export const toFormValues = (product: ProductDetail, categories: Category[]): ProductFormValues => {
  const category = categories.find((candidate) => candidate.slug === product.category.slug)
  return {
    photos: product.imageUrls,
    name: product.name,
    price: priceToInput(product.price),
    salePrice: priceToInput(product.salePrice),
    categoryId: category?.id ?? '',
    brandName: product.brand?.name ?? '',
    tones: product.variants.map((variant) => ({ ...variant, price: priceToInput(variant.price) })),
    description: product.description,
    isAvailable: product.isAvailable,
  }
}

const findSalePriceError = (salePrice: string, price: Cop | null) => {
  const value = parsePrice(salePrice)
  if (value === null) {
    return undefined
  }
  if (value === 0) {
    return 'Escribe un precio mayor que cero o deja el campo vacío.'
  }
  if (price && value >= price) {
    return 'Debe ser menor que el precio normal.'
  }
  return undefined
}

export const hasToneProblem = (tone: ToneValues) => {
  return !tone.name.trim() || parsePrice(tone.price) === 0
}

/** Revisa el formulario completo. Si no hay errores, devuelve un objeto vacío. */
export const findProductErrors = (values: ProductFormValues): ProductFormErrors => {
  const errors: ProductFormErrors = {}
  const price = parsePrice(values.price)
  if (values.photos.length === 0) {
    errors.photos = 'Agrega al menos una foto.'
  }
  if (!values.name.trim()) {
    errors.name = 'Escribe el nombre del producto.'
  }
  if (!price) {
    errors.price = 'Escribe el precio.'
  }
  const salePriceError = findSalePriceError(values.salePrice, price)
  if (salePriceError) {
    errors.salePrice = salePriceError
  }
  if (!values.categoryId) {
    errors.categoryId = 'Escoge una categoría.'
  }
  if (values.tones.some(hasToneProblem)) {
    errors.tones = 'Cada tono necesita un nombre, y su precio no puede ser cero.'
  }
  return errors
}

/** Convierte el formulario ya revisado en el cuerpo que recibe la API. */
export const toSaveRequest = (values: ProductFormValues): SaveProductRequest => {
  return {
    name: values.name.trim(),
    categoryId: values.categoryId,
    brandName: values.brandName.trim() || null,
    price: parsePrice(values.price) ?? 0,
    salePrice: parsePrice(values.salePrice),
    description: values.description.trim(),
    isAvailable: values.isAvailable,
    imageUrls: values.photos,
    variants: values.tones.map((tone) => ({
      ...tone,
      name: tone.name.trim(),
      price: parsePrice(tone.price),
    })),
  }
}
