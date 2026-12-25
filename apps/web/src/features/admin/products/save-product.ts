import type { ApiError, Category, ProductDetail, SaveProductRequest } from '@della/contracts'
import { createLocalId } from '@/features/admin/storage/create-local-id'
import { slugify } from '@/lib/slugify'
import { useAvailabilityStore } from './availability-store'
import { useProductStore } from './product-store'

export type SaveProductResult = { isOk: true } | { isOk: false; error: ApiError }

type SaveProductInput = {
  request: SaveProductRequest
  categories: Category[]
  /** Producto que se edita, o null si es nuevo. */
  existing: ProductDetail | null
}

const fail = (message: string): SaveProductResult => {
  return { isOk: false, error: { code: 'VALIDATION_ERROR', message } }
}

/**
 * Guarda un producto nuevo o editado. Sigue el contrato de `POST` y `PATCH /admin/products`:
 * cuando exista la API, esta función solo la llamará. Mientras tanto queda en este navegador.
 */
export const saveProduct = async ({
  request,
  categories,
  existing,
}: SaveProductInput): Promise<SaveProductResult> => {
  const category = categories.find((candidate) => candidate.id === request.categoryId)
  const [mainImageUrl] = request.imageUrls
  if (!category || !mainImageUrl) {
    return fail('Faltan datos del producto.')
  }

  const product: ProductDetail = {
    id: existing?.id ?? createLocalId('p'),
    // La dirección no cambia al editar, para no dañar los enlaces ya compartidos.
    slug: existing?.slug ?? slugify(request.name),
    name: request.name,
    imageUrl: mainImageUrl,
    imageUrls: request.imageUrls,
    price: request.price,
    salePrice: request.salePrice,
    isAvailable: request.isAvailable,
    hasVariants: request.variants.length > 0,
    category: { name: category.name, slug: category.slug },
    brand: request.brandName ? { name: request.brandName, slug: slugify(request.brandName) } : null,
    description: request.description,
    variants: request.variants,
  }

  const previousProducts = useProductStore.getState().savedProducts
  try {
    useProductStore.getState().putProduct(product)
    useAvailabilityStore.getState().setAvailability(product.id, product.isAvailable)
  } catch {
    // El navegador limita cuánto se puede guardar, y las fotos ocupan casi todo ese espacio.
    useProductStore.setState({ savedProducts: previousProducts })
    return fail('No hay espacio en este navegador para guardar. Quita una foto e intenta otra vez.')
  }
  return { isOk: true }
}
