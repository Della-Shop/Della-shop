import { routes } from '@/lib/routes'

export const shopNavLinks = [
  { label: 'Maquillaje', href: routes.category('maquillaje') },
  { label: 'Accesorios', href: routes.category('accesorios') },
  { label: 'Bolsos', href: routes.category('bolsos') },
  { label: 'Truly', href: routes.category('truly') },
  { label: 'Envíos', href: '/#envios' },
] as const
