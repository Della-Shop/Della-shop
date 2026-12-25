'use client'

import type { FC } from 'react'
import { SaveNotice } from '@/features/admin/layout/save-notice'
import { useCategoryStore } from './category-store'

const dismissNotice = () => {
  useCategoryStore.getState().setNotice(null)
}

export const CategoryNotice: FC = () => {
  const notice = useCategoryStore((state) => state.notice)
  return <SaveNotice notice={notice} onDismiss={dismissNotice} />
}
