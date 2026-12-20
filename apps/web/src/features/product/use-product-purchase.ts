'use client'

import { useState } from 'react'
import type { ProductDetail } from '@della/contracts'
import { CONFIRMATION_MS } from '@/features/cart/cart-feedback'
import { useCartStore } from '@/features/cart/cart-store'
import { useTemporaryFlag } from '@/hooks/use-temporary-flag'

type PurchasableProduct = Pick<
  ProductDetail,
  'id' | 'price' | 'salePrice' | 'isAvailable' | 'variants'
>

const firstAvailableVariantId = (product: PurchasableProduct) => {
  return product.variants.find((variant) => variant.isAvailable)?.id ?? null
}

/** Estado de compra en la página de producto: tono escogido, precio que aplica y agregar al carrito. */
export const useProductPurchase = (product: PurchasableProduct) => {
  const addItem = useCartStore((state) => state.addItem)
  const [selectedVariantId, setSelectedVariantId] = useState(() => firstAvailableVariantId(product))
  const [justAdded, showAdded] = useTemporaryFlag(CONFIRMATION_MS)

  const selectedVariant =
    product.variants.find((variant) => variant.id === selectedVariantId) ?? null
  const needsVariant = product.variants.length > 0
  const canAdd = product.isAvailable && (!needsVariant || selectedVariant?.isAvailable === true)

  // Un tono con precio propio reemplaza el precio del producto, y entonces no aplica la oferta.
  const price = selectedVariant?.price ?? product.price
  const salePrice = selectedVariant?.price ? null : product.salePrice

  const addToCart = () => {
    if (!canAdd) {
      return
    }
    addItem(product.id, selectedVariant?.id ?? null)
    showAdded()
  }

  return {
    selectedVariant,
    selectVariant: setSelectedVariantId,
    price,
    salePrice,
    canAdd,
    justAdded,
    addToCart,
  }
}
