import type { Metadata } from 'next'
import { dataPolicyBlocks, dataPolicyPage } from '@/data/info-pages'
import { HelpPage } from '@/features/info/help-page'
import { TextBlocks } from '@/features/info/text-blocks'
import { routes } from '@/lib/routes'

export const metadata: Metadata = {
  title: dataPolicyPage.title,
  description: dataPolicyPage.intro,
}

const DataPolicyPage = () => {
  return (
    <HelpPage content={dataPolicyPage} currentHref={routes.dataPolicy}>
      <TextBlocks blocks={dataPolicyBlocks} />
    </HelpPage>
  )
}

export default DataPolicyPage
