import type { FC } from 'react'
import Link from 'next/link'
import type { ProductSummary } from '@della/contracts'
import { PlusIcon } from '@/components/ui/icons'
import { AddToCartButton } from '@/features/cart/add-to-cart-button'
import { routes } from '@/lib/routes'
import { PriceTag } from './price-tag'
import { StarFrame } from './star-frame'

type ProductCardProps = {
  product: ProductSummary
}

export const ProductCard: FC<ProductCardProps> = ({ product }) => {
  return (
    <article className="group relative flex flex-col gap-1">
      <div className="relative">
        <StarFrame
          imageUrl={product.imageUrl}
          alt=""
          sizes="(min-width: 768px) 20vw, 50vw"
          className="aspect-[9/10] rounded-3xl transition-transform duration-200 ease-out group-hover:-translate-y-1"
        />
        {product.isAvailable && !product.hasVariants && (
          <AddToCartButton
            productId={product.id}
            productName={product.name}
            className="absolute right-2.5 bottom-2.5 z-10"
          />
        )}
        {product.isAvailable && product.hasVariants && (
          <Link
            href={routes.product(product.slug)}
            aria-label={`Escoger tono de ${product.name}`}
            className="bg-brand text-on-brand hover:bg-brand/90 absolute right-2.5 bottom-2.5 z-10 grid size-11 place-items-center rounded-full transition-[transform,background-color] duration-150 active:scale-90"
          >
            <PlusIcon className="size-5" />
          </Link>
        )}
        {!product.isAvailable && (
          <span className="bg-ink text-surface absolute top-3 left-3 rounded-full px-3 py-1 text-sm font-semibold">
            Agotado
          </span>
        )}
      </div>
      <h3 className="mt-1.5 text-base leading-snug font-medium">
        <Link href={routes.product(product.slug)} className="after:absolute after:inset-0">
          {product.name}
        </Link>
      </h3>
      <PriceTag price={product.price} salePrice={product.salePrice} />
    </article>
  )
}
