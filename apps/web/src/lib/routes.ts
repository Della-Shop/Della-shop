export const routes = {
  home: '/',
  catalog: '/catalogo',
  cart: '/carrito',
  category: (slug: string) => `/catalogo?categoria=${slug}`,
  product: (slug: string) => `/producto/${slug}`,
  page: (slug: string) => `/${slug}`,
} as const

export const whatsappUrl = (phoneNumber: string, message?: string) => {
  const base = `https://wa.me/${phoneNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
