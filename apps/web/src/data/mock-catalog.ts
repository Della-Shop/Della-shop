import type { Category, ProductSummary, ShippingZone, StoreSettings } from '@della/contracts'

// Datos de prueba mientras no existe la API. Productos, precios e imágenes son de ejemplo.

export const mockCategories: Category[] = [
  {
    id: 'cat-maquillaje',
    name: 'Maquillaje',
    slug: 'maquillaje',
    imageUrl: '/ilustraciones/brocha.svg',
  },
  {
    id: 'cat-accesorios',
    name: 'Accesorios',
    slug: 'accesorios',
    imageUrl: '/ilustraciones/mono.svg',
  },
  { id: 'cat-bolsos', name: 'Bolsos', slug: 'bolsos', imageUrl: '/ilustraciones/bolso.svg' },
  { id: 'cat-truly', name: 'Truly', slug: 'truly', imageUrl: '/ilustraciones/aceite.svg' },
]

const makeup = { name: 'Maquillaje', slug: 'maquillaje' }
const accessories = { name: 'Accesorios', slug: 'accesorios' }
const bags = { name: 'Bolsos', slug: 'bolsos' }

export const mockProducts: ProductSummary[] = [
  {
    id: 'p-labial-mate',
    slug: 'labial-mate',
    name: 'Labial mate',
    imageUrl: '/ilustraciones/labial.svg',
    price: 25000,
    salePrice: null,
    isAvailable: true,
    category: makeup,
    brand: null,
  },
  {
    id: 'p-bolso-mano',
    slug: 'bolso-de-mano',
    name: 'Bolso de mano',
    imageUrl: '/ilustraciones/bolso.svg',
    price: 68000,
    salePrice: null,
    isAvailable: true,
    category: bags,
    brand: null,
  },
  {
    id: 'p-rimel-negro',
    slug: 'rimel-negro',
    name: 'Rímel negro',
    imageUrl: '/ilustraciones/rimel.svg',
    price: 35000,
    salePrice: null,
    isAvailable: true,
    category: makeup,
    brand: null,
  },
  {
    id: 'p-mono-satinado',
    slug: 'mono-satinado',
    name: 'Moño satinado',
    imageUrl: '/ilustraciones/mono.svg',
    price: 12000,
    salePrice: null,
    isAvailable: true,
    category: accessories,
    brand: null,
  },
  {
    id: 'p-rubor-compacto',
    slug: 'rubor-compacto',
    name: 'Rubor compacto',
    imageUrl: '/ilustraciones/rubor.svg',
    price: 32000,
    salePrice: null,
    isAvailable: true,
    category: makeup,
    brand: null,
  },
  {
    id: 'p-paleta-sombras',
    slug: 'paleta-de-sombras',
    name: 'Paleta de sombras',
    imageUrl: '/ilustraciones/paleta.svg',
    price: 48000,
    salePrice: 39900,
    isAvailable: true,
    category: makeup,
    brand: null,
  },
]

export const mockShippingZones: ShippingZone[] = [
  {
    id: 'zona-local',
    name: 'Mocoa y Villagarzón',
    description: 'Domicilio',
    price: 0,
    allowsCashOnDelivery: true,
  },
  {
    id: 'zona-regional',
    name: 'Regional',
    description: 'Interrapidísimo, 2 a 5 días hábiles',
    price: 11000,
    allowsCashOnDelivery: false,
  },
  {
    id: 'zona-nacional',
    name: 'Nacional',
    description: 'Interrapidísimo, 2 a 5 días hábiles',
    price: 18000,
    allowsCashOnDelivery: false,
  },
]

export const mockStoreSettings: StoreSettings = {
  // Número de prueba: el real se configura en el panel.
  whatsappNumber: '573000000000',
  instagramUrl: 'https://www.instagram.com/della.shop___/',
  tiktokUrl: 'https://www.tiktok.com/@della.shop___',
  socialHandle: '@della.shop___',
  featuredProductId: 'p-paleta-sombras',
}
