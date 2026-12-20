import { Container } from '@/components/ui/container'
import { CategoryStars } from '@/features/home/category-stars'
import { DeliveryBanner } from '@/features/home/delivery-banner'
import { FeaturedOffer } from '@/features/home/featured-offer'
import { Hero } from '@/features/home/hero'
import { HowToBuy } from '@/features/home/how-to-buy'
import { NewArrivals } from '@/features/home/new-arrivals'
import { ShippingRates } from '@/features/home/shipping-rates'
import { SocialSection } from '@/features/home/social-section'
import {
  getCategories,
  getFeaturedProduct,
  getNewArrivals,
  getShippingZones,
  getStoreSettings,
} from '@/lib/catalog'

const HomePage = async () => {
  const [categories, newArrivals, featured, zones, settings] = await Promise.all([
    getCategories(),
    getNewArrivals(),
    getFeaturedProduct(),
    getShippingZones(),
    getStoreSettings(),
  ])

  return (
    <>
      <Hero highlightedProducts={newArrivals.slice(0, 2)} />
      <DeliveryBanner />
      <CategoryStars categories={categories} />
      <NewArrivals products={newArrivals} />
      {featured && <FeaturedOffer product={featured} />}
      <div className="bg-surface-soft">
        <Container className="grid gap-12 py-10 md:grid-cols-2 md:gap-28 md:py-20">
          <HowToBuy />
          <ShippingRates zones={zones} />
        </Container>
      </div>
      <SocialSection settings={settings} />
    </>
  )
}

export default HomePage
