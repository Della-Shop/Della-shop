import type { AdminCategory, ProductDetail, ShippingZone, StoreSettings } from '@della/contracts'

// Datos de prueba mientras no existe la API. Productos, precios, tonos y textos son de ejemplo.
// El orden del arreglo es el de llegada: el primero es el más reciente.

export const mockCategories: AdminCategory[] = [
  {
    id: 'cat-maquillaje',
    name: 'Maquillaje',
    slug: 'maquillaje',
    imageUrl: '/ilustraciones/brocha.svg',
    isVisible: true,
  },
  {
    id: 'cat-accesorios',
    name: 'Accesorios',
    slug: 'accesorios',
    imageUrl: '/ilustraciones/mono.svg',
    isVisible: true,
  },
  {
    id: 'cat-bolsos',
    name: 'Bolsos',
    slug: 'bolsos',
    imageUrl: '/ilustraciones/bolso.svg',
    isVisible: true,
  },
  {
    id: 'cat-truly',
    name: 'Truly',
    slug: 'truly',
    imageUrl: '/ilustraciones/aceite.svg',
    isVisible: true,
  },
]

const makeup = { name: 'Maquillaje', slug: 'maquillaje' }
const accessories = { name: 'Accesorios', slug: 'accesorios' }
const bags = { name: 'Bolsos', slug: 'bolsos' }
const truly = { name: 'Truly', slug: 'truly' }
const trulyBrand = { name: 'Truly', slug: 'truly' }

type MockProductInput = Omit<ProductDetail, 'imageUrls' | 'hasVariants' | 'isAvailable'> & {
  isAvailable?: boolean
}

const defineProduct = (input: MockProductInput): ProductDetail => {
  const hasVariants = input.variants.length > 0
  const anyVariantAvailable = input.variants.some((variant) => variant.isAvailable)
  return {
    ...input,
    imageUrls: [input.imageUrl],
    hasVariants,
    isAvailable: input.isAvailable ?? (hasVariants ? anyVariantAvailable : true),
  }
}

const tone = (id: string, name: string, colorHex: string, isAvailable = true) => {
  return { id, name, colorHex, imageUrl: null, price: null, isAvailable }
}

const lipstickTone = (key: string, name: string, colorHex: string, isAvailable = true) => {
  const imageUrl = `/ilustraciones/labial-${key}.svg`
  return { ...tone(`v-labial-${key}`, name, colorHex, isAvailable), imageUrl }
}

export const mockProducts: ProductDetail[] = [
  defineProduct({
    id: 'p-labial-mate',
    slug: 'labial-mate',
    name: 'Labial mate',
    imageUrl: '/ilustraciones/labial.svg',
    price: 25000,
    salePrice: null,
    category: makeup,
    brand: null,
    description:
      'Labial de acabado mate y larga duración. No reseca los labios y se desliza con una sola pasada.',
    variants: [
      lipstickTone('cereza', 'Rojo cereza', '#9b1b30'),
      lipstickTone('nude', 'Nude rosado', '#c98b84'),
      lipstickTone('vino', 'Vino', '#5e1a2e', false),
      lipstickTone('coral', 'Coral', '#e06a5a'),
    ],
  }),
  defineProduct({
    id: 'p-bolso-mano',
    slug: 'bolso-de-mano',
    name: 'Bolso de mano',
    imageUrl: '/ilustraciones/bolso.svg',
    price: 68000,
    salePrice: null,
    category: bags,
    brand: null,
    description:
      'Bolso pequeño con asa corta y cierre de broche. Cabe el celular, las llaves y un labial.',
    variants: [tone('v-bolso-rosa', 'Rosa', '#e994ba'), tone('v-bolso-negro', 'Negro', '#1f1a1c')],
  }),
  defineProduct({
    id: 'p-rimel-negro',
    slug: 'rimel-negro',
    name: 'Rímel negro',
    imageUrl: '/ilustraciones/rimel.svg',
    price: 35000,
    salePrice: null,
    category: makeup,
    brand: null,
    description: 'Da volumen y alarga las pestañas sin grumos. Resistente al agua.',
    variants: [],
  }),
  defineProduct({
    id: 'p-mono-satinado',
    slug: 'mono-satinado',
    name: 'Moño satinado',
    imageUrl: '/ilustraciones/mono.svg',
    price: 12000,
    salePrice: null,
    category: accessories,
    brand: null,
    description: 'Moño de tela satinada con pinza. Para el cabello suelto o recogido.',
    variants: [
      tone('v-mono-rosa', 'Rosa', '#e994ba'),
      tone('v-mono-negro', 'Negro', '#1f1a1c'),
      tone('v-mono-blanco', 'Blanco', '#ffffff'),
    ],
  }),
  defineProduct({
    id: 'p-rubor-compacto',
    slug: 'rubor-compacto',
    name: 'Rubor compacto',
    imageUrl: '/ilustraciones/rubor.svg',
    price: 32000,
    salePrice: null,
    category: makeup,
    brand: null,
    description: 'Rubor en polvo compacto con espejo. Color que se construye por capas.',
    variants: [
      tone('v-rubor-durazno', 'Durazno', '#f2a48a'),
      tone('v-rubor-rosa', 'Rosa', '#e58fa6'),
    ],
  }),
  defineProduct({
    id: 'p-paleta-sombras',
    slug: 'paleta-de-sombras',
    name: 'Paleta de sombras',
    imageUrl: '/ilustraciones/paleta.svg',
    price: 48000,
    salePrice: 39900,
    category: makeup,
    brand: null,
    description: 'Seis sombras en tonos rosa y vino, mate y con brillo. Incluye espejo.',
    variants: [],
  }),
  defineProduct({
    id: 'p-brocha-polvo',
    slug: 'brocha-para-polvo',
    name: 'Brocha para polvo',
    imageUrl: '/ilustraciones/brocha.svg',
    price: 18000,
    salePrice: null,
    category: makeup,
    brand: null,
    description: 'Brocha grande de cerdas suaves para polvo suelto o compacto.',
    variants: [],
  }),
  defineProduct({
    id: 'p-aceite-corporal',
    slug: 'aceite-corporal',
    name: 'Aceite corporal',
    imageUrl: '/ilustraciones/aceite.svg',
    price: 89000,
    salePrice: null,
    category: truly,
    brand: trulyBrand,
    description: 'Aceite corporal que hidrata y deja la piel con brillo suave. Aroma dulce.',
    variants: [],
  }),
  defineProduct({
    id: 'p-gloss-labial',
    slug: 'gloss-labial',
    name: 'Gloss labial',
    imageUrl: '/ilustraciones/labial.svg',
    price: 22000,
    salePrice: null,
    category: makeup,
    brand: null,
    description: 'Brillo labial que no se siente pegajoso. Se usa solo o encima del labial.',
    variants: [
      tone('v-gloss-transparente', 'Transparente', '#fdf1f7'),
      tone('v-gloss-rosa', 'Rosa', '#e994ba'),
    ],
  }),
  defineProduct({
    id: 'p-bolso-cruzado',
    slug: 'bolso-cruzado',
    name: 'Bolso cruzado',
    imageUrl: '/ilustraciones/bolso.svg',
    price: 75000,
    salePrice: null,
    category: bags,
    brand: null,
    description: 'Bolso con correa larga ajustable para llevar cruzado.',
    variants: [],
    isAvailable: false,
  }),
  defineProduct({
    id: 'p-pinzas-cabello',
    slug: 'pinzas-para-cabello',
    name: 'Pinzas para cabello',
    imageUrl: '/ilustraciones/mono.svg',
    price: 9000,
    salePrice: null,
    category: accessories,
    brand: null,
    description: 'Juego de pinzas pequeñas en colores surtidos.',
    variants: [],
  }),
  defineProduct({
    id: 'p-base-liquida',
    slug: 'base-liquida',
    name: 'Base líquida',
    imageUrl: '/ilustraciones/aceite.svg',
    price: 45000,
    salePrice: 41000,
    category: makeup,
    brand: null,
    description:
      'Base de cobertura media y acabado natural. Escoge el tono más parecido a tu piel.',
    variants: [
      tone('v-base-claro', 'Claro', '#f1cfb4'),
      tone('v-base-medio', 'Medio', '#d4a37f'),
      tone('v-base-canela', 'Canela', '#a8714d'),
    ],
  }),
  defineProduct({
    id: 'p-crema-corporal',
    slug: 'crema-corporal',
    name: 'Crema corporal',
    imageUrl: '/ilustraciones/aceite.svg',
    price: 65000,
    salePrice: null,
    category: truly,
    brand: trulyBrand,
    description: 'Crema corporal de textura ligera que se absorbe rápido.',
    variants: [],
  }),
  defineProduct({
    id: 'p-cosmetiquera',
    slug: 'cosmetiquera',
    name: 'Cosmetiquera',
    imageUrl: '/ilustraciones/bolso.svg',
    price: 30000,
    salePrice: null,
    category: bags,
    brand: null,
    description: 'Estuche con cierre para guardar el maquillaje en la cartera.',
    variants: [],
  }),
]

export const mockShippingZones: ShippingZone[] = [
  {
    id: 'zona-local',
    name: 'Mocoa',
    description: 'Domicilio',
    price: 0,
    allowsCashOnDelivery: true,
  },
  {
    id: 'zona-regional',
    name: 'Regional',
    description: 'Otros municipios de Putumayo, 3 a 5 días hábiles',
    price: null,
    allowsCashOnDelivery: false,
  },
  {
    id: 'zona-nacional',
    name: 'Nacional',
    description: 'Resto del país, 3 a 5 días hábiles',
    price: null,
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
