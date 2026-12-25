'use client'

import { useEffect, type FC } from 'react'
import { CheckIcon } from '@/components/ui/icons'

const NOTICE_DURATION_MS = 6000

type SaveNoticeProps = {
  notice: string | null
  /** Debe ser estable: si cambia, el tiempo vuelve a empezar. */
  onDismiss: () => void
}

/** Confirma en la lista que algo quedó guardado y se quita solo. */
export const SaveNotice: FC<SaveNoticeProps> = ({ notice, onDismiss }) => {
  useEffect(() => {
    if (!notice) {
      return
    }
    const timer = setTimeout(onDismiss, NOTICE_DURATION_MS)
    return () => clearTimeout(timer)
  }, [notice, onDismiss])

  return (
    <div role="status">
      {notice && (
        <p className="bg-surface-soft text-success flex items-center gap-2 rounded-2xl px-4 py-3 font-medium">
          <CheckIcon className="size-5 shrink-0" />
          {notice}
        </p>
      )}
    </div>
  )
}
