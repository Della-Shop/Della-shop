const COLOMBIAN_MOBILE = /^57(\d{3})(\d{3})(\d{4})$/

/** 573001234567 → "+57 300 123 4567". Si no es un celular de Colombia, solo agrega el "+". */
export const formatPhone = (phoneNumber: string) => {
  const match = COLOMBIAN_MOBILE.exec(phoneNumber)
  if (!match) {
    return `+${phoneNumber}`
  }
  const [, prefix, middle, end] = match
  return `+57 ${prefix} ${middle} ${end}`
}
