import type { Metadata } from 'next'
import { contactPage } from '@/data/info-pages'
import { ContactList } from '@/features/info/contact-list'
import { HelpPage } from '@/features/info/help-page'
import { WhatsappLink } from '@/features/info/whatsapp-link'
import { getStoreSettings } from '@/lib/catalog'
import { routes } from '@/lib/routes'

export const metadata: Metadata = {
  title: contactPage.title,
  description: contactPage.intro,
}

const ContactPage = async () => {
  const settings = await getStoreSettings()
  return (
    <HelpPage content={contactPage} currentHref={routes.contact}>
      <WhatsappLink message="Hola, quiero hacer una consulta.">Escribir por WhatsApp</WhatsappLink>
      <ContactList settings={settings} />
    </HelpPage>
  )
}

export default ContactPage
