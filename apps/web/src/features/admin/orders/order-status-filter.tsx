import type { FC } from 'react'
import { cn } from '@/lib/cn'
import { ORDER_STATUSES, orderStatusLabels } from './order-status'
import type { OrderFilter } from './use-admin-orders'

const FILTERS: OrderFilter[] = ['ALL', ...ORDER_STATUSES]

const filterLabel = (filter: OrderFilter) => {
  return filter === 'ALL' ? 'Todos' : orderStatusLabels[filter]
}

type OrderStatusFilterProps = {
  selected: OrderFilter
  onSelect: (filter: OrderFilter) => void
}

export const OrderStatusFilter: FC<OrderStatusFilterProps> = ({ selected, onSelect }) => {
  return (
    <div
      role="group"
      aria-label="Filtrar por estado"
      className="-mx-4 flex scrollbar-none gap-2 overflow-x-auto px-4 py-1 md:mx-0 md:flex-wrap md:px-0"
    >
      {FILTERS.map((filter) => (
        <button
          key={filter}
          type="button"
          aria-pressed={filter === selected}
          onClick={() => onSelect(filter)}
          className={cn(
            'h-11 shrink-0 cursor-pointer rounded-full px-4 font-medium whitespace-nowrap transition-colors',
            filter === selected
              ? 'bg-brand text-on-brand'
              : 'bg-surface-soft hover:bg-surface-tint',
          )}
        >
          {filterLabel(filter)}
        </button>
      ))}
    </div>
  )
}
