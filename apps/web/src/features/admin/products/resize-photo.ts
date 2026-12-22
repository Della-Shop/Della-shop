/** Formatos que se pueden escoger, para el atributo accept. */
export const PHOTO_TYPES = 'image/jpeg,image/png,image/webp'
const MAX_PHOTO_SIDE = 800
const PHOTO_QUALITY = 0.8

/**
 * Reduce una foto del celular y la devuelve como texto (data URL) para guardarla en el navegador.
 * Con la API, la foto se subirá directo a Cloudinary y aquí quedará su dirección.
 */
export const resizePhoto = async (file: File) => {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, MAX_PHOTO_SIDE / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  const context = canvas.getContext('2d')
  if (!context) {
    throw new Error('El navegador no permite preparar la foto.')
  }
  // JPEG no guarda transparencia: sin este fondo, las zonas transparentes quedan negras.
  context.fillStyle = 'white'
  context.fillRect(0, 0, canvas.width, canvas.height)
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  return canvas.toDataURL('image/jpeg', PHOTO_QUALITY)
}
