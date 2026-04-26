"use client"

import { cn } from '@/lib/utils'
import type { ProductStatus } from '@/lib/types'

export type StatusFilterValue = 'all' | ProductStatus

interface StatusFilterProps {
  value: StatusFilterValue
  onChange: (next: StatusFilterValue) => void
  counts: Record<StatusFilterValue, number>
}

const TABS: { value: StatusFilterValue; label: string }[] = [
  { value: 'all',         label: 'All' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed',   label: 'Completed' },
  { value: 'stalled',     label: 'Stalled' },
]

export default function StatusFilter({ value, onChange, counts }: StatusFilterProps) {
  return (
    <div
      className="inline-flex items-center gap-1 p-1 bg-white border border-gray-200 rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
      role="tablist"
      aria-label="Filter products by status"
    >
      {TABS.map(tab => {
        const active = value === tab.value
        const count = counts[tab.value] ?? 0
        return (
          <button
            key={tab.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.value)}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors',
              active
                ? 'bg-brand-600 text-white'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50',
            )}
          >
            <span>{tab.label}</span>
            <span
              className={cn(
                'text-[11px] tabular-nums px-1.5 py-px rounded',
                active ? 'bg-brand-700/40 text-white' : 'bg-gray-100 text-gray-500',
              )}
            >
              {count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
