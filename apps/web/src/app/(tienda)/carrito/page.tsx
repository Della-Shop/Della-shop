import type { Metadata } from 'next'
import { BackLink } from '@/components/ui/back-link'
import { Container } from '@/components/ui/container'
import { CartView } from '@/features/cart/cart-view'
import { routes } from '@/lib/routes'

export const metadata: Metadata = {
  title: 'Tu carrito',
  robots: { index: false },
}

const CartPage = () => {
  return (
    <Container className="flex max-w-5xl flex-col gap-5 pt-4 pb-14 md:gap-8 md:pt-8 md:pb-22">
      <BackLink href={routes.catalog}>Seguir comprando</BackLink>
      <h1 className="font-display text-4xl leading-tight md:text-5xl">Tu carrito</h1>
      <CartView />
    </Container>
  )
}

export default CartPage
