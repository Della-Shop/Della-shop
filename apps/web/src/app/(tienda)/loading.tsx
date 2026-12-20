import { Container } from '@/components/ui/container'
import { ProductGridSkeleton } from '@/features/catalog/product-grid-skeleton'

const StoreLoading = () => {
  return (
    <Container className="flex flex-col gap-6 py-10">
      <div className="bg-surface-soft h-10 w-2/3 animate-pulse rounded-full md:w-1/3" />
      <ProductGridSkeleton count={4} />
    </Container>
  )
}

export default StoreLoading
