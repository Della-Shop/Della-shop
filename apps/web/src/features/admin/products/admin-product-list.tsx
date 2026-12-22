'use client'

import type { ChangeEvent, FC } from 'react'
import type { ProductSummary } from '@della/contracts'
import { SearchIcon } from '@/components/ui/icons'
import { AdminProductRow } from './admin-product-row'
import { useAdminProducts } from './use-admin-products'

const productCountLabel = (count: number) => {
  return count === 1 ? '1 producto' : `${count} productos`
}

type AdminProductListProps = {
  products: ProductSummary[]
}

export const AdminProductList: FC<AdminProductListProps> = ({ products }) => {
  const { search, setSearch, visibleProducts, setAvailability, isReady } =
    useAdminProducts(products)

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value)
  }

  return (
    <>
      <div role="search" className="relative">
        <label htmlFor="buscar-en-panel" className="sr-only">
          Buscar por nombre, marca o categoría
        </label>
        <SearchIcon className="pointer-events-none absolute top-1/2 left-4.5 size-5 -translate-y-1/2" />
        <input
          id="buscar-en-panel"
          type="search"
          value={search}
          onChange={handleSearchChange}
          placeholder="Nombre, marca o categoría"
          className="bg-surface-soft placeholder:text-ink-soft h-13 w-full rounded-full pr-5 pl-12"
        />
      </div>
      <p role="status" className="text-ink-soft text-sm">
        {productCountLabel(visibleProducts.length)}
      </p>
      {visibleProducts.length === 0 ? (
        <div className="bg-surface-soft flex flex-col items-center gap-2 rounded-3xl px-6 py-12 text-center">
          <p className="font-display text-2xl">No encontramos productos</p>
          <p className="text-ink-soft">Revisa cómo está escrito o busca por categoría.</p>
        </div>
      ) : (
        <ul>
          {visibleProducts.map((product) => (
            <AdminProductRow
              key={product.id}
              product={product}
              isDisabled={!isReady}
              onAvailabilityChange={setAvailability}
            />
          ))}
        </ul>
      )}
    </>
  )
}
