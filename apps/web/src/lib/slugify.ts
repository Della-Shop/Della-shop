import { normalizeText } from './normalize-text'

/** "Rímel negro 3,5 g" → "rimel-negro-3-5-g", para usarlo en la dirección web. */
export const slugify = (text: string) => {
  return normalizeText(text)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}
