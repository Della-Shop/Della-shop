import { routes } from '@/lib/routes'

export const shopNavLinks = [
  { label: 'Maquillaje', href: routes.category('maquillaje') },
  { label: 'Accesorios', href: routes.category('accesorios') },
  { label: 'Bolsos', href: routes.category('bolsos') },
  { label: 'Truly', href: routes.category('truly') },
  { label: 'Envíos', href: routes.shipping },
] as const

export const helpNavLinks = [
  { label: 'Envíos y pagos', href: routes.shipping },
  { label: 'Devoluciones', href: routes.returns },
  { label: 'Preguntas frecuentes', href: routes.faq },
  { label: 'Contacto', href: routes.contact },
  { label: 'Tratamiento de datos', href: routes.dataPolicy },
] as const
