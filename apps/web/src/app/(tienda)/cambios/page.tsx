import type { Metadata } from 'next'
import { returnsBlocks, returnsPage } from '@/data/info-pages'
import { HelpPage } from '@/features/info/help-page'
import { TextBlocks } from '@/features/info/text-blocks'
import { WhatsappLink } from '@/features/info/whatsapp-link'
import { routes } from '@/lib/routes'

export const metadata: Metadata = {
  title: returnsPage.title,
  description: returnsPage.intro,
}

const ReturnsPage = () => {
  return (
    <HelpPage content={returnsPage} currentHref={routes.returns}>
      <TextBlocks blocks={returnsBlocks} />
      <WhatsappLink message="Hola, tengo una pregunta sobre una devolución.">
        Preguntar por WhatsApp
      </WhatsappLink>
    </HelpPage>
  )
}

export default ReturnsPage
