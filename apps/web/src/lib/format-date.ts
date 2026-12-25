// La zona horaria va fija para que el servidor y el navegador muestren la misma hora.
const dateTimeFormatter = new Intl.DateTimeFormat('es-CO', {
  day: 'numeric',
  month: 'short',
  hour: 'numeric',
  minute: '2-digit',
  timeZone: 'America/Bogota',
})

// Node y los navegadores separan "p. m." con espacios distintos.
const SPECIAL_SPACES = /[\u00a0\u202f]/g

/** "2026-12-23T19:42:00-05:00" → "23 de dic, 7:42 p. m." */
export const formatDateTime = (isoDate: string) => {
  return dateTimeFormatter.format(new Date(isoDate)).replace(SPECIAL_SPACES, ' ')
}
