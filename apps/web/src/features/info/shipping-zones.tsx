import type { FC } from 'react'
import type { ShippingZone } from '@della/contracts'
import { formatShipping } from '@/lib/format-shipping'

const paymentNote = (zone: ShippingZone) => {
  return zone.allowsCashOnDelivery
    ? 'Pagas por Nequi o al recibir'
    : 'Pagas por Nequi antes del envío'
}

type ShippingZonesProps = {
  zones: ShippingZone[]
}

export const ShippingZones: FC<ShippingZonesProps> = ({ zones }) => {
  return (
    <ul aria-label="Tarifas por zona">
      {zones.map((zone) => (
        <li
          key={zone.id}
          className="border-surface-tint flex items-center gap-3 border-b py-5 md:gap-6"
        >
          <div className="text-ink-soft grid flex-1 gap-1 md:grid-cols-3 md:items-center md:gap-6">
            <h2 className="text-ink text-lg font-semibold">{zone.name}</h2>
            <p>{zone.description}</p>
            <p>{paymentNote(zone)}</p>
          </div>
          <p className="text-brand shrink-0 text-right text-lg font-bold md:w-36 md:text-xl">
            {formatShipping(zone.price)}
          </p>
        </li>
      ))}
    </ul>
  )
}
