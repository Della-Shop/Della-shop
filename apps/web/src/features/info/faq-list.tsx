import type { FC } from 'react'
import { MinusIcon, PlusIcon } from '@/components/ui/icons'
import type { FaqGroup, FaqItem } from '@/data/info-pages'
import { PendingText } from './pending-text'

type FaqQuestionProps = {
  item: FaqItem
  isInitiallyOpen: boolean
}

const FaqQuestion: FC<FaqQuestionProps> = ({ item, isInitiallyOpen }) => {
  return (
    <details open={isInitiallyOpen} className="group border-surface-tint border-b">
      <summary className="hover:text-brand flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold transition-colors [&::-webkit-details-marker]:hidden">
        {item.question}
        <PlusIcon className="text-brand size-6 shrink-0 group-open:hidden" />
        <MinusIcon className="text-brand hidden size-6 shrink-0 group-open:block" />
      </summary>
      <p className="text-ink-soft max-w-2xl pb-5 text-lg leading-relaxed text-pretty">
        <PendingText>{item.answer}</PendingText>
      </p>
    </details>
  )
}

type FaqListProps = {
  groups: FaqGroup[]
}

/** Preguntas desplegables con <details>: funcionan sin JavaScript. */
export const FaqList: FC<FaqListProps> = ({ groups }) => {
  return groups.map((group) => (
    <section key={group.title}>
      <h2 className="font-display text-2xl md:text-3xl">{group.title}</h2>
      {group.items.map((item, index) => (
        <FaqQuestion key={item.question} item={item} isInitiallyOpen={index === 0} />
      ))}
    </section>
  ))
}
