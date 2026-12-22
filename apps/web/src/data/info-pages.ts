// Textos de las páginas informativas. Lo que va entre [corchetes] lo debe confirmar la dueña
// antes de publicar: en la página sale resaltado para que no pase desapercibido.

export type TextBlock = {
  title: string
  text: string
}

export type HelpPageContent = {
  title: string
  intro: string
  illustrationUrl: string
}

export type FaqItem = {
  question: string
  answer: string
}

export type FaqGroup = {
  title: string
  items: FaqItem[]
}

export const shippingPage: HelpPageContent = {
  title: 'Envíos y pagos',
  intro: 'Enviamos a todo Colombia. En Mocoa la entrega es gratis.',
  illustrationUrl: '/ilustraciones/bolso.svg',
}

export const shippingBlocks: TextBlock[] = [
  {
    title: 'Cómo pagas',
    text: 'Por Nequi desde cualquier parte del país. Al recibir, solo en Mocoa y Villagarzón.',
  },
  {
    title: 'Cuál es tu zona',
    text: 'Mocoa y Villagarzón tienen su propia tarifa. Regional: [municipios por confirmar]. El resto del país es Nacional. Si tienes dudas, pregúntanos por WhatsApp antes de pedir.',
  },
  {
    title: 'Puntos de entrega en Mocoa',
    text: 'No tenemos tienda física. Si prefieres no recibir en tu casa, acordamos por WhatsApp un punto en Mocoa.',
  },
]

export const returnsPage: HelpPageContent = {
  title: 'Cambios',
  intro: 'Revisa tu pedido cuando llegue. Si algo no está bien, escríbenos.',
  illustrationUrl: '/ilustraciones/rubor.svg',
}

export const returnsBlocks: TextBlock[] = [
  {
    title: 'Cuándo hacemos cambios',
    text: 'El producto debe estar sellado, sin usar y en su empaque original. Tienes [número de días] desde que recibes el pedido.',
  },
  {
    title: 'Si llegó dañado o equivocado',
    text: 'Envíanos por WhatsApp una foto del producto y el número de tu pedido. [Solución que ofrece la tienda].',
  },
  {
    title: 'Quién paga el envío del cambio',
    text: '[Por confirmar: la tienda o el cliente, según el caso].',
  },
  {
    title: 'Si te arrepientes de la compra',
    text: '[Derecho de retracto: texto por revisar según la Ley 1480 de 2011].',
  },
]

export const faqPage: HelpPageContent = {
  title: 'Preguntas frecuentes',
  intro: 'Lo que más conviene saber antes de hacer tu pedido.',
  illustrationUrl: '/ilustraciones/paleta.svg',
}

export const faqGroups: FaqGroup[] = [
  {
    title: 'Pedidos',
    items: [
      {
        question: '¿Necesito crear una cuenta?',
        answer: 'No. Agregas los productos al carrito, llenas tus datos y confirmas por WhatsApp.',
      },
      {
        question: '¿Cómo sé que mi pedido quedó hecho?',
        answer:
          'Cuando envías el mensaje en WhatsApp. Si se abre el chat y no pulsas enviar, tu pedido no nos llega.',
      },
      {
        question: '¿Puedo cancelar mi pedido?',
        answer: 'Escríbenos por WhatsApp lo antes posible. [Hasta cuándo se puede cancelar].',
      },
    ],
  },
  {
    title: 'Pagos',
    items: [
      {
        question: '¿Puedo pagar al recibir?',
        answer: 'Sí, si estás en Mocoa o Villagarzón. Para el resto del país el pago es por Nequi.',
      },
      {
        question: '¿Puedo pagar con tarjeta?',
        answer: 'No. Recibimos Nequi y, en Mocoa y Villagarzón, pago al recibir.',
      },
    ],
  },
  {
    title: 'Envíos y cambios',
    items: [
      {
        question: '¿Cuánto demora el envío?',
        answer:
          'Con Interrapidísimo, de 2 a 5 días hábiles. En Mocoa y Villagarzón hacemos entrega a domicilio.',
      },
      {
        question: '¿Envían fuera de Colombia?',
        answer: 'No. Solo hacemos envíos dentro de Colombia.',
      },
      {
        question: '¿Puedo cambiar un producto?',
        answer:
          'Sí, si está sellado, sin usar y en su empaque original. En la página de cambios están las condiciones.',
      },
    ],
  },
]

export const contactPage: HelpPageContent = {
  title: 'Contacto',
  intro: 'Resolvemos tus dudas y confirmamos tu pedido por WhatsApp.',
  illustrationUrl: '/ilustraciones/labial.svg',
}

export const contactDetails = {
  whatsapp: '[Número por confirmar]',
  openingHours: '[Por confirmar]',
  location: 'Mocoa, Putumayo. Sin tienda física',
} as const

export const dataPolicyPage: HelpPageContent = {
  title: 'Tratamiento de datos',
  intro: 'Qué datos te pedimos, para qué los usamos y cómo puedes borrarlos.',
  illustrationUrl: '/ilustraciones/brocha.svg',
}

export const dataPolicyBlocks: TextBlock[] = [
  {
    title: 'Quién es responsable',
    text: '[Nombre o razón social, documento y correo]. Mocoa, Putumayo.',
  },
  {
    title: 'Qué datos guardamos',
    text: 'Tu nombre, tu ciudad, la zona de entrega, el medio de pago que eliges y los productos que pides. La dirección la pedimos por WhatsApp.',
  },
  {
    title: 'Para qué los usamos',
    text: 'Para preparar, entregar y hacer seguimiento a tu pedido. No te enviamos publicidad.',
  },
  {
    title: 'Con quién los compartimos',
    text: 'Con Interrapidísimo, cuando tu pedido va por transportadora. La conversación ocurre en WhatsApp, que tiene su propia política de privacidad.',
  },
  {
    title: 'Tus derechos',
    text: 'Puedes conocer, actualizar, corregir o borrar tus datos, y retirar tu autorización. También puedes presentar una queja ante la Superintendencia de Industria y Comercio.',
  },
  {
    title: 'Cómo ejercerlos',
    text: 'Escríbenos a [correo]. Respondemos consultas en máximo 10 días hábiles y reclamos en máximo 15.',
  },
  {
    title: 'Vigencia',
    text: 'Esta política rige desde el [fecha], según la Ley 1581 de 2012.',
  },
]

export const aboutPage = {
  title: 'Belleza desde Mocoa para todo el país',
  intro: 'Somos Della Shop: maquillaje, accesorios y bolsos desde Mocoa, Putumayo.',
  illustrationUrl: '/ilustraciones/mono.svg',
  story:
    '[Historia de la tienda: cómo empezó, quién está detrás y qué la hace distinta. La escribe la dueña].',
} as const

export const aboutFacts: TextBlock[] = [
  {
    title: 'Vendemos en línea',
    text: 'No tenemos tienda física. Escoges aquí y acordamos la entrega por WhatsApp.',
  },
  {
    title: 'Atendemos por WhatsApp',
    text: 'Confirmamos cada pedido contigo en el chat antes de enviarlo.',
  },
  {
    title: 'Llegamos a todo el país',
    text: 'Entrega gratis en Mocoa y envíos a todo Colombia.',
  },
]
