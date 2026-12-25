import type { FC } from 'react'
import { Switch } from '@/features/admin/form/switch'

type AvailabilitySwitchProps = {
  productName: string
  isAvailable: boolean
  isDisabled: boolean
  onChange: (isAvailable: boolean) => void
}

export const AvailabilitySwitch: FC<AvailabilitySwitchProps> = ({
  productName,
  isAvailable,
  isDisabled,
  onChange,
}) => {
  return (
    <Switch
      label={`${productName}: disponible para la venta`}
      isOn={isAvailable}
      onText="Disponible"
      offText="Agotado"
      isDisabled={isDisabled}
      onChange={onChange}
    />
  )
}
