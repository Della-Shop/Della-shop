/**
 * Id provisional mientras no hay API. No usa crypto.randomUUID porque el navegador lo bloquea
 * sin https, como al abrir el sitio en desarrollo desde el celular.
 */
export const createLocalId = (prefix: string) => {
  const random = Math.random().toString(36).slice(2, 8)
  return `${prefix}-${Date.now().toString(36)}-${random}`
}
