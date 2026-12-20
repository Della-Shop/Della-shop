import type { FC } from 'react'
import Link from 'next/link'
import type { StoreSettings } from '@della/contracts'
import { Logo } from '@/components/brand/logo'
import { Container } from '@/components/ui/container'
import { routes } from '@/lib/routes'

type FooterLink = {
  label: string
  href: string
  isExternal?: boolean
}

type FooterColumnProps = {
  title: string
  links: FooterLink[]
}

const FooterColumn: FC<FooterColumnProps> = ({ title, links }) => {
  return (
    <div>
      <h2 className="font-bold">{title}</h2>
      <ul className="text-surface-tint mt-3 flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.href}>
            {link.isExternal ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-surface"
              >
                {link.label}
              </a>
            ) : (
              <Link href={link.href} className="hover:text-surface">
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

type SiteFooterProps = {
  settings: StoreSettings
}

export const SiteFooter: FC<SiteFooterProps> = ({ settings }) => {
  return (
    <footer className="bg-ink text-surface pb-24 md:pb-0">
      <Container className="grid gap-10 py-14 md:grid-cols-4 md:py-16">
        <div className="flex flex-col gap-3.5">
          <Logo tone="light" />
          <p className="text-surface-tint max-w-60">
            Maquillaje, accesorios y bolsos desde Mocoa, Putumayo.
          </p>
        </div>
        <FooterColumn
          title="Tienda"
          links={[
            { label: 'Catálogo', href: routes.catalog },
            { label: 'Sobre nosotros', href: routes.page('sobre-nosotros') },
          ]}
        />
        <FooterColumn
          title="Ayuda"
          links={[
            { label: 'Envíos y pagos', href: '/#envios' },
            { label: 'Cambios', href: routes.page('cambios') },
            { label: 'Preguntas frecuentes', href: routes.page('preguntas-frecuentes') },
            { label: 'Tratamiento de datos', href: routes.page('tratamiento-de-datos') },
          ]}
        />
        <FooterColumn
          title="Síguenos"
          links={[
            {
              label: `Instagram ${settings.socialHandle}`,
              href: settings.instagramUrl,
              isExternal: true,
            },
            {
              label: `TikTok ${settings.socialHandle}`,
              href: settings.tiktokUrl,
              isExternal: true,
            },
          ]}
        />
      </Container>
    </footer>
  )
}
