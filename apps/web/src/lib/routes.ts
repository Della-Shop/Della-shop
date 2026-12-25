export const routes = {
  home: '/',
  catalog: '/catalogo',
  cart: '/carrito',
  order: '/pedido',
  shipping: '/envios-y-pagos',
  returns: '/cambios',
  faq: '/preguntas-frecuentes',
  contact: '/contacto',
  dataPolicy: '/tratamiento-de-datos',
  about: '/sobre-nosotros',
  admin: '/admin',
  adminProducts: '/admin/productos',
  adminNewProduct: '/admin/productos/nuevo',
  adminProduct: (id: string) => `/admin/productos/${id}`,
  adminOrders: '/admin/pedidos',
  adminOrder: (id: string) => `/admin/pedidos/${id}`,
  adminCategories: '/admin/categorias',
  adminNewCategory: '/admin/categorias/nueva',
  adminCategory: (id: string) => `/admin/categorias/${id}`,
  category: (slug: string) => `/catalogo?categoria=${slug}`,
  product: (slug: string) => `/producto/${slug}`,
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
