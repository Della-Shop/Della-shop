import type { Metadata, Viewport } from 'next'
import { Onest, Shrikhand } from 'next/font/google'
import './globals.css'

const shrikhand = Shrikhand({
  variable: '--font-shrikhand',
  subsets: ['latin'],
  weight: '400',
})

const onest = Onest({
  variable: '--font-onest',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: {
    default: 'Della Shop | Maquillaje, accesorios y bolsos',
    template: '%s | Della Shop',
  },
  description:
    'Maquillaje, accesorios y bolsos desde Mocoa, Putumayo. Arma tu pedido y confírmalo por WhatsApp. Envíos a todo Colombia.',
}

export const viewport: Viewport = {
  themeColor: '#fdf1f7',
}

const RootLayout = ({ children }: LayoutProps<'/'>) => {
  return (
    <html lang="es-CO" className={`${shrikhand.variable} ${onest.variable}`}>
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  )
}

export default RootLayout
