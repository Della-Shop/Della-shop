import type { FC } from 'react'
import { SectionTitle } from '@/components/ui/section-title'

const STEPS = [
  { title: 'Escoge tus productos', text: 'Agrégalos al carrito con su tono.' },
  { title: 'Confirma por WhatsApp', text: 'Te abrimos el chat con el pedido ya escrito.' },
  { title: 'Paga y recibe', text: 'Por Nequi, o al recibir si estás en Mocoa o Villagarzón.' },
]

export const HowToBuy: FC = () => {
  return (
    <section
      id="como-comprar"
      aria-labelledby="como-comprar-titulo"
      className="flex scroll-mt-28 flex-col gap-6"
    >
      <SectionTitle id="como-comprar-titulo">Cómo comprar</SectionTitle>
      <ol className="flex flex-col gap-6">
        {STEPS.map((step, index) => (
          <li key={step.title} className="flex gap-4">
            <span
              aria-hidden="true"
              className="font-display text-brand w-8 shrink-0 text-4xl leading-none md:w-11 md:text-5xl"
            >
              {index + 1}
            </span>
            <div className="flex flex-col gap-0.5">
              <h3 className="text-lg font-semibold md:text-xl">{step.title}</h3>
              <p className="text-ink-soft md:text-lg">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
