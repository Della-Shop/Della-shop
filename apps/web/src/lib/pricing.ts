import type { Cop, ProductSummary, ProductVariant } from '@della/contracts'

type PricedProduct = Pick<ProductSummary, 'price' | 'salePrice'>
type PricedVariant = Pick<ProductVariant, 'price'>

/**
 * Precio que aplica a un producto con el tono escogido.
 * Un tono con precio propio reemplaza el precio del producto, y entonces no aplica la oferta.
 */
export const variantPricing = (product: PricedProduct, variant: PricedVariant | null) => {
  if (variant?.price) {
    return { price: variant.price, salePrice: null }
  }
  return { price: product.price, salePrice: product.salePrice }
}

/** Lo que se cobra por una unidad: la oferta si la hay, si no el precio normal. */
export const unitPrice = (product: PricedProduct, variant: PricedVariant | null): Cop => {
  const { price, salePrice } = variantPricing(product, variant)
  return salePrice ?? price
}
