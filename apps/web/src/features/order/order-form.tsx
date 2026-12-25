'use client'

import type { FC } from 'react'
import Link from 'next/link'
import type { PaymentMethod, ShippingZone } from '@della/contracts'
import { ButtonLink } from '@/components/ui/button-link'
import { buttonStyles } from '@/components/ui/button-styles'
import { ChatIcon } from '@/components/ui/icons'
import { CartEmpty } from '@/features/cart/cart-empty'
import { CartLoadError } from '@/features/cart/cart-load-error'
import { CartSkeleton } from '@/features/cart/cart-skeleton'
import { CartSummary } from '@/features/cart/cart-summary'
import { formatShipping, totalLabel } from '@/lib/format-shipping'
import { paymentLabels } from '@/lib/order-message'
import { routes } from '@/lib/routes'
import { ChoiceCard } from './choice-card'
import { MAX_NAME_LENGTH } from './order-request'
import { TextField } from './text-field'
import { useOrderForm } from './use-order-form'

const isPaymentMethod = (value: string): value is PaymentMethod => {
  return value === 'NEQUI' || value === 'CASH_ON_DELIVERY'
}

const cashOnDeliveryAreas = (zones: ShippingZone[]) => {
  return zones
    .filter((zone) => zone.allowsCashOnDelivery)
    .map((zone) => zone.name)
    .join(' y ')
}

type OrderFormProps = {
  zones: ShippingZone[]
  whatsappNumber: string
}

export const OrderForm: FC<OrderFormProps> = ({ zones, whatsappNumber }) => {
  const form = useOrderForm(zones, whatsappNumber)

  if (form.cart.status === 'loading') {
    return <CartSkeleton />
  }
  if (form.cart.status === 'error') {
    return <CartLoadError />
  }
  if (form.cart.lines.length === 0) {
    return <CartEmpty />
  }
  if (form.cart.hasUnavailable) {
    return (
      <div role="alert" className="bg-surface-soft flex flex-col gap-4 rounded-3xl p-6">
        <p className="font-semibold">Hay productos agotados en tu carrito.</p>
        <ButtonLink href={routes.cart}>Revisar carrito</ButtonLink>
      </div>
    )
  }

  const handlePaymentSelect = (value: string) => {
    if (isPaymentMethod(value)) {
      form.selectPayment(value)
    }
  }

  return (
    <form onSubmit={form.handleSubmit} className="flex flex-col gap-7">
      <TextField
        name="customerName"
        label="Nombre"
        autoComplete="name"
        maxLength={MAX_NAME_LENGTH}
        placeholder="Ana Gómez"
      />
      <TextField
        name="city"
        label="Ciudad o municipio"
        autoComplete="address-level2"
        maxLength={MAX_NAME_LENGTH}
        placeholder="Mocoa, Putumayo"
      />

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-xl font-semibold">Entrega</legend>
        {zones.map((zone) => (
          <ChoiceCard
            key={zone.id}
            name="shippingZoneId"
            value={zone.id}
            title={zone.name}
            description={zone.description}
            isSelected={zone.id === form.zone?.id}
            onSelect={form.selectZone}
            trailing={formatShipping(zone.price)}
          />
        ))}
      </fieldset>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-xl font-semibold">Pago</legend>
        {form.zone?.allowsCashOnDelivery && (
          <ChoiceCard
            name="paymentMethod"
            value="CASH_ON_DELIVERY"
            title={paymentLabels.CASH_ON_DELIVERY}
            description={`Solo en ${cashOnDeliveryAreas(zones)}`}
            isSelected={form.paymentMethod === 'CASH_ON_DELIVERY'}
            onSelect={handlePaymentSelect}
          />
        )}
        <ChoiceCard
          name="paymentMethod"
          value="NEQUI"
          title={paymentLabels.NEQUI}
          description="Te damos el número en el chat"
          isSelected={form.paymentMethod === 'NEQUI'}
          onSelect={handlePaymentSelect}
        />
      </fieldset>

      <CartSummary
        units={form.cart.units}
        subtotal={form.subtotal}
        shippingLabel={formatShipping(form.shippingPrice)}
        totalLabel={totalLabel(form.shippingPrice)}
        total={form.total}
      />
      {form.shippingPrice === null && (
        <p className="text-ink-soft text-sm text-pretty">
          El envío se calcula según el peso y volumen del paquete. Te confirmamos el valor por
          WhatsApp.
        </p>
      )}

      <label className="flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          name="dataConsent"
          required
          className="accent-brand mt-0.5 size-6 shrink-0"
        />
        <span className="text-pretty">
          Autorizo el uso de mis datos para gestionar este pedido.{' '}
          <Link href={routes.dataPolicy} className="text-brand font-semibold underline">
            Ver tratamiento de datos
          </Link>
          .
        </span>
      </label>

      {form.error && (
        <p role="alert" className="bg-surface-soft text-brand rounded-2xl px-4 py-3 font-medium">
          {form.error.message}
        </p>
      )}

      <div className="flex flex-col gap-3">
        <button
          type="submit"
          disabled={form.isPending}
          className={buttonStyles({
            intent: 'whatsapp',
            full: true,
            class: 'disabled:cursor-wait disabled:opacity-70 disabled:active:scale-100',
          })}
        >
          <ChatIcon className="size-5" />
          {form.isPending ? 'Abriendo WhatsApp…' : 'Pedir por WhatsApp'}
        </button>
        <p className="text-ink-soft text-sm text-pretty">
          Se abre WhatsApp con tu pedido escrito. Solo tienes que enviarlo.
        </p>
      </div>
    </form>
  )
}
