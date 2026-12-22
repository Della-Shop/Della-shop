import type { Metadata } from 'next'
import { Logo } from '@/components/brand/logo'
import { AdminNav } from '@/features/admin/layout/admin-nav'

export const metadata: Metadata = {
  title: 'Panel',
  robots: { index: false, follow: false },
}

const AdminLayout = ({ children }: LayoutProps<'/admin'>) => {
  return (
    <div className="flex flex-1 flex-col md:flex-row">
      <aside className="bg-ink text-surface fixed inset-x-0 bottom-0 z-30 px-5 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] md:sticky md:top-0 md:flex md:h-dvh md:w-62 md:shrink-0 md:flex-col md:gap-8 md:py-8">
        <Logo tone="light" className="hidden md:inline-flex" />
        <AdminNav />
      </aside>
      <main className="min-w-0 flex-1 px-4 pt-5 pb-28 md:px-10 md:py-10 lg:px-14">{children}</main>
    </div>
  )
}

export default AdminLayout
