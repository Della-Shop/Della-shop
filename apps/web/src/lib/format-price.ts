import type { Cop } from '@della/contracts'

const copFormatter = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 })

/** 25000 → "$25.000". Un precio de 0 se muestra como "Gratis". */
export const formatPrice = (value: Cop) => {
  if (value === 0) {
    return 'Gratis'
  }
  return `$${copFormatter.format(value)}`
}
