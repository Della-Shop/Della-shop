import type { FC } from 'react'
import type { StoreSettings } from '@della/contracts'
import { contactDetails } from '@/data/info-pages'
import { formatPhone } from '@/lib/format-phone'
import { whatsappUrl } from '@/lib/routes'
import { PendingText } from './pending-text'

type ContactRowProps = {
  label: string
  value: string
  href?: string
}

const ContactRow: FC<ContactRowProps> = ({ label, value, href }) => {
  return (
    <div className="border-surface-tint flex flex-col gap-1 border-b py-4.5">
      <dt className="text-ink-soft">{label}</dt>
      <dd className="text-xl font-semibold">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand transition-colors"
          >
            {value}
          </a>
        ) : (
          <PendingText>{value}</PendingText>
        )}
      </dd>
    </div>
  )
}

type ContactListProps = {
  settings: StoreSettings
}

export const ContactList: FC<ContactListProps> = ({ settings }) => {
  return (
    <dl>
      <ContactRow
        label="WhatsApp"
        value={formatPhone(settings.whatsappNumber)}
        href={whatsappUrl(settings.whatsappNumber)}
      />
      <ContactRow label="Instagram" value={settings.socialHandle} href={settings.instagramUrl} />
      <ContactRow label="TikTok" value={settings.socialHandle} href={settings.tiktokUrl} />
      <ContactRow label="Horario de atención" value={contactDetails.openingHours} />
      <ContactRow label="Dónde estamos" value={contactDetails.location} />
    </dl>
  )
}
