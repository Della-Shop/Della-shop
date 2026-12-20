import type { FC } from 'react'
import { CheckIcon } from '@/components/ui/icons'

const NOTES = [
  'Entrega gratis en Mocoa y Villagarzón.',
  'Envíos a todo Colombia con Interrapidísimo, de 2 a 5 días hábiles.',
  'Pagas por Nequi, o al recibir si estás en Mocoa o Villagarzón.',
]

export const DeliveryNotes: FC = () => {
  return (
    <ul className="bg-surface-soft flex flex-col gap-2.5 rounded-3xl p-5">
      {NOTES.map((note) => (
        <li key={note} className="flex gap-2.5">
          <CheckIcon className="text-brand mt-0.5 size-5 shrink-0" />
          <span>{note}</span>
        </li>
      ))}
    </ul>
  )
}
