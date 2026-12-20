'use client'

import type { ChangeEvent, FC } from 'react'
import { useRouter } from 'next/navigation'
import type { CatalogSort } from '@della/contracts'

type SortSelectOption = {
  value: CatalogSort
  label: string
  href: string
}

type SortSelectProps = {
  options: SortSelectOption[]
  value: CatalogSort
}

export const SortSelect: FC<SortSelectProps> = ({ options, value }) => {
  const router = useRouter()

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const option = options.find((candidate) => candidate.value === event.target.value)
    if (option) {
      router.push(option.href, { scroll: false })
    }
  }

  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="text-ink-soft">Ordenar por</span>
      <select
        value={value}
        onChange={handleChange}
        className="border-surface-tint bg-surface h-11 rounded-full border-2 px-4 font-medium"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
