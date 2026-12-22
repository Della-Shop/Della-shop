import type { FC, ReactNode } from 'react'
import { ButtonLink } from '@/components/ui/button-link'
import { ChatIcon } from '@/components/ui/icons'
import { getStoreSettings } from '@/lib/catalog'
import { whatsappUrl } from '@/lib/routes'

type WhatsappLinkProps = {
  /** Mensaje que aparece ya escrito en el chat. */
  message: string
  children: ReactNode
}

export const WhatsappLink: FC<WhatsappLinkProps> = async ({ message, children }) => {
  const { whatsappNumber } = await getStoreSettings()
  return (
    <ButtonLink
      href={whatsappUrl(whatsappNumber, message)}
      intent="whatsapp"
      isExternal
      className="w-full md:w-auto md:self-start"
    >
      <ChatIcon className="size-5" />
      {children}
    </ButtonLink>
  )
}
