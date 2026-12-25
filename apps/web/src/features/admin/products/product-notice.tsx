'use client'

import type { FC } from 'react'
import { SaveNotice } from '@/features/admin/layout/save-notice'
import { useProductStore } from './product-store'

const dismissNotice = () => {
  useProductStore.getState().setNotice(null)
}

export const ProductNotice: FC = () => {
  const notice = useProductStore((state) => state.notice)
  return <SaveNotice notice={notice} onDismiss={dismissNotice} />
}
