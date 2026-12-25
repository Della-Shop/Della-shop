import type { FC } from 'react'
import type { ShippingZone } from '@della/contracts'
import { SectionTitle } from '@/components/ui/section-title'
import { formatShipping } from '@/lib/format-shipping'

type ShippingRatesProps = {
  zones: ShippingZone[]
}

export const ShippingRates: FC<ShippingRatesProps> = ({ zones }) => {
  return (
    <section
      aria-labelledby="envios-titulo"
      id="envios"
      className="flex scroll-mt-28 flex-col gap-3"
    >
      <SectionTitle id="envios-titulo">Envíos a todo Colombia</SectionTitle>
      <dl className="flex flex-col">
        {zones.map((zone) => (
          <div key={zone.id} className="flex items-center justify-between gap-4 py-3.5">
            <dt>
              <span className="block text-base font-semibold md:text-lg">{zone.name}</span>
              <span className="text-ink-soft text-sm md:text-base">{zone.description}</span>
            </dt>
            <dd className="text-brand shrink-0 text-lg font-bold md:text-xl">
              {formatShipping(zone.price)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
