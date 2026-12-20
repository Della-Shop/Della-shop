import type { Metadata } from 'next'
import { BackLink } from '@/components/ui/back-link'
import { Container } from '@/components/ui/container'
import { OrderForm } from '@/features/order/order-form'
import { getShippingZones, getStoreSettings } from '@/lib/catalog'
import { routes } from '@/lib/routes'

export const metadata: Metadata = {
  title: 'Datos del pedido',
  robots: { index: false },
}

const OrderPage = async () => {
  const [zones, settings] = await Promise.all([getShippingZones(), getStoreSettings()])
  return (
    <Container className="flex max-w-xl flex-col gap-5 pt-4 pb-14 md:gap-8 md:pt-8 md:pb-22">
      <BackLink href={routes.cart}>Volver al carrito</BackLink>
      <h1 className="font-display text-4xl leading-tight md:text-5xl">¿A dónde lo llevamos?</h1>
      <OrderForm zones={zones} whatsappNumber={settings.whatsappNumber} />
    </Container>
  )
}

export default OrderPage
