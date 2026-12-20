'use client'

import type { FC } from 'react'
import type { ProductDetail } from '@della/contracts'
import { ButtonLink } from '@/components/ui/button-link'
import { buttonStyles } from '@/components/ui/button-styles'
import { BagIcon, ChatIcon, CheckIcon } from '@/components/ui/icons'
import { PriceTag } from '@/features/catalog/price-tag'
import { routes, whatsappUrl } from '@/lib/routes'
import { useProductPurchase } from './use-product-purchase'
import { VariantPicker } from './variant-picker'

type ProductPurchaseProps = {
  product: Pick<ProductDetail, 'id' | 'name' | 'price' | 'salePrice' | 'isAvailable' | 'variants'>
  whatsappNumber: string
}

const addButtonLabel = (canAdd: boolean, justAdded: boolean) => {
  if (!canAdd) {
    return 'Agotado'
  }
  return justAdded ? 'Agregado al carrito' : 'Agregar al carrito'
}

const questionMessage = (productName: string, variantName: string | null) => {
  const productLabel = variantName ? `${productName} (${variantName})` : productName
  return `Hola, quiero preguntar por el producto ${productLabel}.`
}

export const ProductPurchase: FC<ProductPurchaseProps> = ({ product, whatsappNumber }) => {
  const purchase = useProductPurchase(product)
  const variantName = purchase.selectedVariant?.name ?? null

  return (
    <div className="flex flex-col gap-6">
      <PriceTag price={purchase.price} salePrice={purchase.salePrice} size="lg" />
      {product.variants.length > 0 && (
        <VariantPicker
          variants={product.variants}
          selectedId={purchase.selectedVariant?.id ?? null}
          onSelect={purchase.selectVariant}
        />
      )}
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={purchase.addToCart}
          disabled={!purchase.canAdd}
          className={buttonStyles({
            intent: purchase.justAdded ? 'whatsapp' : 'primary',
            full: true,
            class:
              'disabled:bg-surface-tint disabled:text-ink-soft disabled:cursor-not-allowed disabled:active:scale-100',
          })}
        >
          {purchase.justAdded && <CheckIcon className="size-5" />}
          {purchase.canAdd && !purchase.justAdded && <BagIcon className="size-5" />}
          {addButtonLabel(purchase.canAdd, purchase.justAdded)}
        </button>
        <span role="status" className="sr-only">
          {purchase.justAdded ? `${product.name} agregado al carrito` : ''}
        </span>
        {purchase.justAdded && (
          <ButtonLink href={routes.cart} intent="secondary" full>
            Ver carrito
          </ButtonLink>
        )}
        <ButtonLink
          href={whatsappUrl(whatsappNumber, questionMessage(product.name, variantName))}
          intent="secondary"
          isExternal
          full
        >
          <ChatIcon className="size-5" />
          Preguntar por WhatsApp
        </ButtonLink>
      </div>
    </div>
  )
}
