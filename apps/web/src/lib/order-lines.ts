import type { CartProduct, Cop, OrderItemInput, ProductVariant } from '@della/contracts'
import { unitPrice } from './pricing'

export type PricedLine = {
  product: CartProduct
  variant: ProductVariant | null
  quantity: number
  unitPrice: Cop
  lineTotal: Cop
  isAvailable: boolean
}

const findVariant = (product: CartProduct, variantId: string | null) => {
  if (!variantId) {
    return null
  }
  return product.variants.find((variant) => variant.id === variantId) ?? null
}

/** Una línea sin tono no sirve si el producto exige escoger uno, y un tono que ya no existe tampoco. */
const isLineResolvable = (
  product: CartProduct,
  variant: ProductVariant | null,
  variantId: string | null,
) => {
  if (variantId) {
    return variant !== null
  }
  return product.variants.length === 0
}

/**
 * Cruza las líneas del carrito con los productos actuales. Las líneas de productos
 * o tonos que ya no existen se descartan; las agotadas se marcan.
 */
export const priceLines = (items: OrderItemInput[], products: CartProduct[]): PricedLine[] => {
  return items.flatMap((item) => {
    const product = products.find((candidate) => candidate.id === item.productId)
    if (!product) {
      return []
    }
    const variant = findVariant(product, item.variantId)
    if (!isLineResolvable(product, variant, item.variantId)) {
      return []
    }
    const price = unitPrice(product, variant)
    return [
      {
        product,
        variant,
        quantity: item.quantity,
        unitPrice: price,
        lineTotal: price * item.quantity,
        isAvailable: product.isAvailable && (variant?.isAvailable ?? true),
      },
    ]
  })
}

export const sumLines = (lines: PricedLine[]): Cop => {
  return lines.reduce((total, line) => total + line.lineTotal, 0)
}

export const countUnits = (lines: Pick<PricedLine, 'quantity'>[]) => {
  return lines.reduce((total, line) => total + line.quantity, 0)
}
