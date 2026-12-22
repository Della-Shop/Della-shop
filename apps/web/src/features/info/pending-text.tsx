import type { FC } from 'react'

const PENDING_PATTERN = /(\[[^\]]+\])/

type PendingTextProps = {
  children: string
}

/** Resalta lo que va entre [corchetes]: datos que faltan por confirmar antes de publicar. */
export const PendingText: FC<PendingTextProps> = ({ children }) => {
  return children.split(PENDING_PATTERN).map((part, index) => {
    if (!PENDING_PATTERN.test(part)) {
      return part
    }
    return (
      <strong key={index} className="text-brand font-semibold">
        {part}
      </strong>
    )
  })
}
