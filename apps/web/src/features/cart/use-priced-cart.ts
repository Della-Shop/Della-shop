'use client'

import { useEffect, useState } from 'react'
import type { CartProduct } from '@della/contracts'
import { countUnits, priceLines, sumLines, type PricedLine } from '@/lib/order-lines'
import { fetchCartProducts } from './cart-actions'
import { useCartStore, type CartLine } from './cart-store'
import { useCartLines } from './use-cart-lines'

export type PricedCart =
  | { status: 'loading' }
  | { status: 'error' }
  | {
      status: 'ready'
      lines: PricedLine[]
      subtotal: number
      units: number
      hasUnavailable: boolean
    }

const NO_PRODUCTS: CartProduct[] = []

const productKeyOf = (lines: CartLine[]) => {
  return [...new Set(lines.map((line) => line.productId))].toSorted().join(',')
}

/** Quita del carrito las líneas cuyo producto o tono ya no existe en la tienda. */
const dropUnresolvableLines = (products: CartProduct[]) => {
  const { lines, removeItem } = useCartStore.getState()
  const resolvable = priceLines(lines, products)
  lines
    .filter(
      (line) =>
        !resolvable.some(
          (priced) =>
            priced.product.id === line.productId && (priced.variant?.id ?? null) === line.variantId,
        ),
    )
    .forEach((line) => removeItem(line.productId, line.variantId))
}

/**
 * El carrito con los precios y la disponibilidad de hoy. Las líneas salen del navegador
 * y los productos se piden a la tienda solo cuando cambia qué productos hay.
 */
export const usePricedCart = (): PricedCart => {
  const lines = useCartLines()
  const [fetched, setFetched] = useState<CartProduct[] | null>(null)
  const [hasFailed, setHasFailed] = useState(false)
  const productKey = lines ? productKeyOf(lines) : null

  useEffect(() => {
    if (!productKey) {
      return
    }
    let isCurrent = true
    fetchCartProducts(productKey.split(','))
      .then((products) => {
        if (!isCurrent) {
          return
        }
        setFetched(products)
        setHasFailed(false)
        dropUnresolvableLines(products)
      })
      .catch(() => {
        if (isCurrent) {
          setHasFailed(true)
        }
      })
    return () => {
      isCurrent = false
    }
  }, [productKey])

  if (hasFailed) {
    return { status: 'error' }
  }
  if (lines === null) {
    return { status: 'loading' }
  }
  // Mientras llega una consulta nueva se siguen usando los productos anteriores: al quitar
  // una línea no hace falta esperar. Solo se espera la primera vez.
  const products = productKey === '' ? NO_PRODUCTS : fetched
  if (!products) {
    return { status: 'loading' }
  }
  const pricedLines = priceLines(lines, products)
  return {
    status: 'ready',
    lines: pricedLines,
    subtotal: sumLines(pricedLines),
    units: countUnits(pricedLines),
    hasUnavailable: pricedLines.some((line) => !line.isAvailable),
  }
}
