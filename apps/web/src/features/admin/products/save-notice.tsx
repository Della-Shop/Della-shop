'use client'

import { useEffect, type FC } from 'react'
import { CheckIcon } from '@/components/ui/icons'
import { useProductStore } from './product-store'

const NOTICE_DURATION_MS = 6000

/** Confirma en la lista que el producto quedó guardado y se quita solo. */
export const SaveNotice: FC = () => {
  const notice = useProductStore((state) => state.notice)
  const setNotice = useProductStore((state) => state.setNotice)

  useEffect(() => {
    if (!notice) {
      return
    }
    const timer = setTimeout(() => setNotice(null), NOTICE_DURATION_MS)
    return () => clearTimeout(timer)
  }, [notice, setNotice])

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
