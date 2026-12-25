'use client'

import { createStorageHook } from '@/features/admin/storage/create-storage-hook'
import { useOrderStore } from './order-store'

/** Lee los cambios de pedidos guardados en este navegador y dice si ya están listos. */
export const useOrderStorage = createStorageHook([useOrderStore])
