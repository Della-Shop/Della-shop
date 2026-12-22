const COMBINING_ACCENTS = /[\u0300-\u036f]/g

/** Quita tildes y mayúsculas para que "rimel" encuentre "Rímel". */
export const normalizeText = (text: string) => {
  return text.normalize('NFD').replace(COMBINING_ACCENTS, '').toLowerCase().trim()
}
