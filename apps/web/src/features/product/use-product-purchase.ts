'use client'

import type { ProductDetail } from '@della/contracts'
import { CONFIRMATION_MS } from '@/features/cart/cart-feedback'
import { useCartStore } from '@/features/cart/cart-store'
import { useTemporaryFlag } from '@/hooks/use-temporary-flag'
import { variantPricing } from '@/lib/pricing'
import { useVariantSelection } from './variant-selection'

type PurchasableProduct = Pick<
  ProductDetail,
  'id' | 'price' | 'salePrice' | 'isAvailable' | 'variants'
>

/** Estado de compra en la página de producto: tono escogido, precio que aplica y agregar al carrito. */
export const useProductPurchase = (product: PurchasableProduct) => {
  const addItem = useCartStore((state) => state.addItem)
  const { selectedVariant, selectVariant } = useVariantSelection()
  const [justAdded, showAdded] = useTemporaryFlag(CONFIRMATION_MS)

  const needsVariant = product.variants.length > 0
  const canAdd = product.isAvailable && (!needsVariant || selectedVariant?.isAvailable === true)

  const { price, salePrice } = variantPricing(product, selectedVariant)

  const addToCart = () => {
    if (!canAdd) {
      return
    }
    addItem(product.id, selectedVariant?.id ?? null)
    showAdded()
  }

  return {
    selectedVariant,
    selectVariant,
    price,
    salePrice,
    canAdd,
    justAdded,
    addToCart,
  }
}
