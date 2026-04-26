import Link from 'next/link'
import { ArrowRight, Clock, CheckCircle2, AlertCircle, Loader2, Trash2 } from 'lucide-react'
import { cn, formatRelativeTime } from '@/lib/utils'
import type { ProductSummary, ProductStatus } from '@/lib/types'

const STATUS: Record<ProductStatus, {
  label: string
  pillClass: string
  Icon: typeof CheckCircle2
  iconClass: string
}> = {
  in_progress: {
    label: 'In Progress',
    pillClass: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200/60',
    Icon: Loader2,
    iconClass: 'text-blue-500',
  },
  completed: {
    label: 'Completed',
    pillClass: 'bg-green-50 text-green-700 ring-1 ring-green-200/60',
    Icon: CheckCircle2,
    iconClass: 'text-green-500',
  },
  stalled: {
    label: 'Stalled',
    pillClass: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200/60',
    Icon: AlertCircle,
    iconClass: 'text-amber-500',
  },
}

interface ProductCardProps {
  product: ProductSummary
  onDeleteRequest: (product: ProductSummary) => void
}

export default function ProductCard({ product, onDeleteRequest }: ProductCardProps) {
  const href = `/run/${product.id}/stage/${product.currentStage}`
  const status = STATUS[product.status]
  const StatusIcon = status.Icon

  return (
    <div className="group relative">
      <Link
        href={href}
        className={cn(
          'flex items-center justify-between gap-4 bg-white rounded-xl',
          'border border-gray-200 px-5 py-4',
          'hover:border-brand-400 hover:shadow-[0_4px_16px_-4px_rgba(59,85,230,0.15)]',
          'transition-all duration-150',
        )}
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <StatusIcon
            className={cn(
              'w-4 h-4 shrink-0',
              status.iconClass,
              product.status === 'in_progress' && 'animate-spin',
            )}
            aria-hidden
          />
          <div className="flex flex-col gap-0.5 min-w-0 flex-1">
            <span className="font-medium text-gray-900 text-[14px] truncate">
              {product.name}
            </span>
            <div className="flex items-center gap-2 text-[12px] text-gray-500">
              <span className="font-medium text-gray-600">{product.stageLabel}</span>
              <span className="text-gray-300">·</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" aria-hidden />
                {formatRelativeTime(product.updatedAt)}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span
            className={cn(
              'text-[11px] font-medium px-2 py-0.5 rounded-full',
              status.pillClass,
            )}
          >
            {status.label}
          </span>
          {/* spacer so arrow doesn't jump when delete button appears */}
          <div className="w-4" aria-hidden />
        </div>
      </Link>

      {/* Delete button — sits outside the Link so clicks don't navigate */}
      <button
        onClick={() => onDeleteRequest(product)}
        className={cn(
          'absolute right-5 top-1/2 -translate-y-1/2',
          'flex items-center justify-center w-7 h-7 rounded-md',
          'text-gray-300 hover:text-red-500 hover:bg-red-50',
          'opacity-0 group-hover:opacity-100 transition-all duration-150',
        )}
        aria-label={`Delete ${product.name}`}
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}
