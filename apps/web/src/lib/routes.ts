export const routes = {
  home: '/',
  catalog: '/catalogo',
  cart: '/carrito',
  order: '/pedido',
  dataPolicy: '/tratamiento-de-datos',
  category: (slug: string) => `/catalogo?categoria=${slug}`,
  product: (slug: string) => `/producto/${slug}`,
  page: (slug: string) => `/${slug}`,
} as const

/**
 * Enlace para abrir un chat de WhatsApp. Con texto se usa api.whatsapp.com: la redirección
 * de wa.me cambia los emojis por un símbolo de error.
 */
export const whatsappUrl = (phoneNumber: string, message?: string) => {
  if (!message) {
    return `https://wa.me/${phoneNumber}`
  }
  const query = new URLSearchParams({ phone: phoneNumber, text: message })
  return `https://api.whatsapp.com/send?${query.toString()}`
}
