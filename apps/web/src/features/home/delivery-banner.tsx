import type { FC } from 'react'
import { TruckIcon } from '@/components/ui/icons'

export const DeliveryBanner: FC = () => {
  return (
    <p className="bg-surface-tint flex items-center justify-center gap-2.5 px-4 py-4 text-center font-medium md:text-lg">
      <TruckIcon className="size-6 shrink-0" />
      <span>
        Entrega gratis en Mocoa y Villagarzón
        <span className="hidden md:inline">. Envíos a todo Colombia.</span>
      </span>
    </p>
  )
}
