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

// Dirección pública de la tienda, para que los enlaces compartidos muestren la foto correcta.
const SITE_URL = process.env.SITE_URL ?? 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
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
    <html
      lang="es-CO"
      data-scroll-behavior="smooth"
      className={`${shrikhand.variable} ${onest.variable}`}
    >
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  )
}

export default RootLayout
