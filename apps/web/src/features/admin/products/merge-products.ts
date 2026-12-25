import type { ProductSummary } from '@della/contracts'

/** Pone primero los productos nuevos y cambia los editados por su versión guardada. */
export const mergeProducts = (products: ProductSummary[], savedProducts: ProductSummary[]) => {
  const savedById = new Map(savedProducts.map((product) => [product.id, product]))
  const knownIds = new Set(products.map((product) => product.id))
  const newProducts = savedProducts.filter((product) => !knownIds.has(product.id))
  return [...newProducts, ...products.map((product) => savedById.get(product.id) ?? product)]
}
