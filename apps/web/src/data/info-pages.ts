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
    text: 'Por Nequi desde cualquier parte del país. Al recibir, solo en Mocoa. Para envíos fuera de Mocoa, los productos se pagan antes de enviarlos.',
  },
  {
    title: 'Cuánto cuesta el envío',
    text: 'En Mocoa es gratis. Para el resto del país se calcula según el peso y volumen del paquete, y te lo damos a conocer al generar la guía de seguimiento.',
  },
  {
    title: 'Cuál es tu zona',
    text: 'Regional son los demás municipios de Putumayo: Colón, Orito, Puerto Asís, Puerto Caicedo, Puerto Guzmán, Puerto Leguízamo, San Francisco, San Miguel (La Dorada), Santiago, Sibundoy, Valle del Guamuez (La Hormiga) y Villagarzón. El resto del país es Nacional.',
  },
  {
    title: 'Puntos de entrega en Mocoa',
    text: 'No tenemos tienda física. Si prefieres no recibir en tu casa, acordamos por WhatsApp un punto en Mocoa.',
  },
]

export const returnsPage: HelpPageContent = {
  title: 'Devoluciones',
  intro: 'Condiciones de pago, envío y reembolso para pedidos fuera de Mocoa.',
  illustrationUrl: '/ilustraciones/rubor.svg',
}

export const returnsBlocks: TextBlock[] = [
  {
    title: 'Pago antes del envío',
    text: 'Para hacer envíos nacionales debes pagar primero el valor de los productos que quieres comprar.',
  },
  {
    title: 'Valor del envío',
    text: 'Se calcula según el peso y volumen del paquete. Te lo damos a conocer al generar la guía de seguimiento.',
  },
  {
    title: 'Tiempo de entrega',
    text: 'De 3 a 5 días hábiles.',
  },
  {
    title: 'Si no recibes el pedido',
    text: 'Si la transportadora nos devuelve el paquete, te reembolsamos los productos descontando el valor del envío. Si prefieres que lo enviemos de nuevo, debes pagar antes el nuevo envío.',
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
        question: '¿Qué hacen con mis datos?',
        answer: 'Solo los usamos para preparar y entregar tu pedido. No te enviamos publicidad.',
      },
      {
        question: '¿Puedo cancelar mi pedido?',
        answer: 'Sí, antes de que lo enviemos. Escríbenos por WhatsApp lo antes posible.',
      },
    ],
  },
  {
    title: 'Pagos',
    items: [
      {
        question: '¿Puedo pagar al recibir?',
        answer: 'Sí, si estás en Mocoa. Para el resto del país el pago es por Nequi.',
      },
      {
        question: '¿Puedo pagar con tarjeta?',
        answer: 'No. Recibimos Nequi y, en Mocoa, pago al recibir.',
      },
    ],
  },
  {
    title: 'Envíos y devoluciones',
    items: [
      {
        question: '¿Cuánto demora el envío?',
        answer: 'Con Interrapidísimo, de 3 a 5 días hábiles. En Mocoa hacemos entrega a domicilio.',
      },
      {
        question: '¿Envían fuera de Colombia?',
        answer: 'No. Solo hacemos envíos dentro de Colombia.',
      },
      {
        question: '¿Cuánto cuesta el envío?',
        answer:
          'En Mocoa es gratis. Para el resto del país depende del peso y volumen del paquete, y te lo confirmamos por WhatsApp.',
      },
      {
        question: '¿Qué pasa si no recibo el pedido?',
        answer:
          'Si la transportadora nos lo devuelve, te reembolsamos los productos descontando el envío, o lo enviamos de nuevo si pagas antes el nuevo envío.',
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
  openingHours:
    'Lunes a sábado, de 8 a. m. a 8 p. m. Domingos y festivos podemos tardar más en responder',
  location: 'Mocoa, Putumayo. Sin tienda física',
} as const

export const dataPolicyPage: HelpPageContent = {
  title: 'Cómo cuidamos tus datos',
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
