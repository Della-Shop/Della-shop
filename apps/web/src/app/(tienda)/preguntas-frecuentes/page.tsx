import type { Metadata } from 'next'
import { faqGroups, faqPage } from '@/data/info-pages'
import { FaqList } from '@/features/info/faq-list'
import { HelpPage } from '@/features/info/help-page'
import { WhatsappLink } from '@/features/info/whatsapp-link'
import { routes } from '@/lib/routes'

export const metadata: Metadata = {
  title: faqPage.title,
  description: faqPage.intro,
}

const FaqPage = () => {
  return (
    <HelpPage content={faqPage} currentHref={routes.faq}>
      <FaqList groups={faqGroups} />
      <WhatsappLink message="Hola, tengo una pregunta.">Hacer otra pregunta</WhatsappLink>
    </HelpPage>
  )
}

export default FaqPage
