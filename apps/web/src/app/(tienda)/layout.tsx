import { MobileTabBar } from '@/features/layout/mobile-tab-bar'
import { SiteFooter } from '@/features/layout/site-footer'
import { SiteHeader } from '@/features/layout/site-header'
import { getStoreSettings } from '@/lib/catalog'
import { whatsappUrl } from '@/lib/routes'

const StoreLayout = async ({ children }: LayoutProps<'/'>) => {
  const settings = await getStoreSettings()
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter settings={settings} />
      <MobileTabBar whatsappHref={whatsappUrl(settings.whatsappNumber)} />
    </>
  )
}

export default StoreLayout
