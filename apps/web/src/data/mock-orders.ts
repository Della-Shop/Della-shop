import type { OrderDetail, OrderItem } from '@della/contracts'

// Pedidos de prueba mientras no existe la API. Personas, fechas y precios son de ejemplo.
// El primero es el más reciente.

type MockOrderInput = Omit<OrderDetail, 'items' | 'subtotal' | 'total'> & {
  items: Omit<OrderItem, 'id'>[]
}

const defineOrder = (input: MockOrderInput): OrderDetail => {
  const subtotal = input.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
  return {
    ...input,
    items: input.items.map((item, index) => ({ ...item, id: `${input.id}-${index + 1}` })),
    subtotal,
    total: subtotal + input.shippingPrice,
  }
}

const local = { zoneName: 'Mocoa', shippingPrice: 0 }
const regional = { zoneName: 'Regional', shippingPrice: 11000 }
const national = { zoneName: 'Nacional', shippingPrice: 18000 }

export const mockOrders: OrderDetail[] = [
  defineOrder({
    id: 'o-7',
    number: 'DS-0007',
    createdAt: '2026-12-23T19:42:00-05:00',
    customerName: 'Ana Gómez',
    city: 'Mocoa',
    ...local,
    paymentMethod: 'CASH_ON_DELIVERY',
    status: 'PENDING',
    paidAt: null,
    items: [
      { productName: 'Labial mate', variantName: 'Rojo cereza', unitPrice: 25000, quantity: 2 },
      { productName: 'Rímel negro', variantName: null, unitPrice: 35000, quantity: 1 },
    ],
  }),
  defineOrder({
    id: 'o-6',
    number: 'DS-0006',
    createdAt: '2026-12-23T11:15:00-05:00',
    customerName: 'Valentina Ortiz',
    city: 'Cali',
    ...national,
    paymentMethod: 'NEQUI',
    status: 'PENDING',
    paidAt: null,
    items: [
      { productName: 'Paleta de sombras', variantName: null, unitPrice: 39900, quantity: 1 },
      { productName: 'Moño satinado', variantName: 'Rosa', unitPrice: 12000, quantity: 3 },
    ],
  }),
  defineOrder({
    id: 'o-5',
    number: 'DS-0005',
    createdAt: '2026-12-22T16:30:00-05:00',
    customerName: 'Laura Díaz',
    city: 'Villagarzón',
    ...regional,
    paymentMethod: 'NEQUI',
    status: 'CONFIRMED',
    paidAt: '2026-12-22T17:05:00-05:00',
    items: [{ productName: 'Bolso de mano', variantName: 'Rosa', unitPrice: 68000, quantity: 1 }],
  }),
  defineOrder({
    id: 'o-4',
    number: 'DS-0004',
    createdAt: '2026-12-22T09:08:00-05:00',
    customerName: 'Paola Muñoz',
    city: 'Mocoa',
    ...local,
    paymentMethod: 'CASH_ON_DELIVERY',
    status: 'SHIPPED',
    paidAt: null,
    items: [
      { productName: 'Base líquida', variantName: 'Medio', unitPrice: 41000, quantity: 1 },
      { productName: 'Brocha para polvo', variantName: null, unitPrice: 18000, quantity: 1 },
    ],
  }),
  defineOrder({
    id: 'o-3',
    number: 'DS-0003',
    createdAt: '2026-12-20T14:20:00-05:00',
    customerName: 'Camila Ruiz',
    city: 'Pasto',
    ...national,
    paymentMethod: 'NEQUI',
    status: 'SHIPPED',
    paidAt: '2026-12-20T15:00:00-05:00',
    items: [{ productName: 'Aceite corporal', variantName: null, unitPrice: 89000, quantity: 1 }],
  }),
  defineOrder({
    id: 'o-2',
    number: 'DS-0002',
    createdAt: '2026-12-19T18:55:00-05:00',
    customerName: 'Daniela Rojas',
    city: 'Mocoa',
    ...local,
    paymentMethod: 'NEQUI',
    status: 'CANCELLED',
    paidAt: null,
    items: [{ productName: 'Cosmetiquera', variantName: null, unitPrice: 30000, quantity: 1 }],
  }),
  defineOrder({
    id: 'o-1',
    number: 'DS-0001',
    createdAt: '2026-12-15T10:12:00-05:00',
    customerName: 'Sara López',
    city: 'Bogotá',
    ...national,
    paymentMethod: 'NEQUI',
    status: 'DELIVERED',
    paidAt: '2026-12-15T10:40:00-05:00',
    items: [{ productName: 'Rímel negro', variantName: null, unitPrice: 35000, quantity: 1 }],
  }),
]
