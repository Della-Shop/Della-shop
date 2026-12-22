import type { Metadata } from 'next'
import { shippingBlocks, shippingPage } from '@/data/info-pages'
import { HelpPage } from '@/features/info/help-page'
import { ShippingZones } from '@/features/info/shipping-zones'
import { TextBlocks } from '@/features/info/text-blocks'
import { WhatsappLink } from '@/features/info/whatsapp-link'
import { getShippingZones } from '@/lib/catalog'
import { routes } from '@/lib/routes'

export const metadata: Metadata = {
  title: shippingPage.title,
  description: shippingPage.intro,
}

const ShippingPage = async () => {
  const zones = await getShippingZones()
  return (
    <HelpPage content={shippingPage} currentHref={routes.shipping}>
      <ShippingZones zones={zones} />
      <TextBlocks blocks={shippingBlocks} />
      <WhatsappLink message="Hola, tengo una pregunta sobre el envío.">
        Preguntar por mi envío
      </WhatsappLink>
    </HelpPage>
  )
}

export default ShippingPage
