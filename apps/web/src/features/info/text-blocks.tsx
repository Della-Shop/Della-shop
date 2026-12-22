import type { FC } from 'react'
import type { TextBlock } from '@/data/info-pages'
import { PendingText } from './pending-text'

type TextBlocksProps = {
  blocks: TextBlock[]
}

export const TextBlocks: FC<TextBlocksProps> = ({ blocks }) => {
  return blocks.map((block) => (
    <section key={block.title} className="flex max-w-2xl flex-col gap-2">
      <h2 className="text-xl font-semibold md:text-2xl">{block.title}</h2>
      <p className="text-ink-soft text-lg leading-relaxed text-pretty">
        <PendingText>{block.text}</PendingText>
      </p>
    </section>
  ))
}
