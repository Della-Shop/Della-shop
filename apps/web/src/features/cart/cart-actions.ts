'use server'

import { getCartProducts } from '@/lib/catalog'

const MAX_PRODUCTS = 100

/** Productos del carrito con precios actuales. Las líneas viven en el navegador; los precios, en la tienda. */
export const fetchCartProducts = async (productIds: string[]) => {
  const uniqueIds = [...new Set(productIds.filter((id) => typeof id === 'string'))]
    .slice(0, MAX_PRODUCTS)
    .toSorted()
  return getCartProducts(uniqueIds)
}
