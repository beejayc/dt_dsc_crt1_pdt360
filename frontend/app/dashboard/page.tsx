"use client"

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { Plus, Inbox, Sparkles, AlertTriangle, Loader2 } from 'lucide-react'
import ProductCard from '@/components/dashboard/ProductCard'
import StatusFilter, { type StatusFilterValue } from '@/components/dashboard/StatusFilter'
import { apiListProducts, apiDeleteProduct, ApiError } from '@/lib/api-client'
import type { ProductSummary } from '@/lib/types'

export default function DashboardPage() {
  const [products, setProducts] = useState<ProductSummary[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [filter, setFilter] = useState<StatusFilterValue>('all')
  const [pendingDelete, setPendingDelete] = useState<ProductSummary | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    apiListProducts()
      .then(p => { if (!cancelled) { setProducts(p); setError(null) } })
      .catch(err => {
        if (cancelled) return
        setError(err instanceof ApiError ? err.message : 'Failed to load products')
        setProducts([])
      })
    return () => { cancelled = true }
  }, [])

  const counts = useMemo(() => {
    const list = products ?? []
    return {
      all:         list.length,
      in_progress: list.filter(p => p.status === 'in_progress').length,
      completed:   list.filter(p => p.status === 'completed').length,
      stalled:     list.filter(p => p.status === 'stalled').length,
    } as Record<StatusFilterValue, number>
  }, [products])

  const visible = useMemo(() => {
    if (!products) return []
    if (filter === 'all') return products
    return products.filter(p => p.status === filter)
  }, [products, filter])

  const loading = products === null

  async function handleDeleteConfirm() {
    if (!pendingDelete) return
    setDeleting(true)
    setDeleteError(null)
    try {
      await apiDeleteProduct(pendingDelete.id)
      setProducts(prev => prev ? prev.filter(p => p.id !== pendingDelete.id) : prev)
      setPendingDelete(null)
    } catch (err) {
      setDeleteError(err instanceof ApiError ? err.message : 'Delete failed')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex items-start justify-between mb-2 gap-4">
        <div>
          <h1 className="text-[32px] font-semibold text-gray-900 tracking-tight">Product 360</h1>
          <p className="text-[15px] text-gray-500 mt-1">
            Every product you&apos;ve started — pipelines, artifacts, and decks, all under one name.
          </p>
        </div>
        <Link
          href="/products/new"
          className="flex items-center gap-1.5 bg-brand-600 hover:bg-brand-700 text-white text-[13px] font-medium px-3.5 py-2 rounded-lg transition-colors shrink-0 shadow-[0_1px_2px_rgba(59,85,230,0.3)]"
        >
          <Plus className="w-4 h-4" />
          New Product
        </Link>
      </div>

      {/* Filter row */}
      {!loading && counts.all > 0 && (
        <div className="mt-6 mb-5">
          <StatusFilter value={filter} onChange={setFilter} counts={counts} />
        </div>
      )}

      {/* Body */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-[13px] px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      {loading ? (
        <LoadingSkeleton />
      ) : counts.all === 0 ? (
        <EmptyDashboard />
      ) : visible.length === 0 ? (
        <EmptyFilter filter={filter} />
      ) : (
        <div className="flex flex-col gap-2.5">
          {visible.map(p => (
            <ProductCard key={p.id} product={p} onDeleteRequest={setPendingDelete} />
          ))}
        </div>
      )}

      {/* Delete confirmation modal */}
      {pendingDelete && (
        <DeleteConfirmDialog
          product={pendingDelete}
          deleting={deleting}
          error={deleteError}
          onConfirm={handleDeleteConfirm}
          onCancel={() => { setPendingDelete(null); setDeleteError(null) }}
        />
      )}
    </div>
  )
}

function DeleteConfirmDialog({
  product,
  deleting,
  error,
  onConfirm,
  onCancel,
}: {
  product: ProductSummary
  deleting: boolean
  error: string | null
  onConfirm: () => void
  onCancel: () => void
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={e => { if (e.target === e.currentTarget) onCancel() }}
    >
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm mx-4 p-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="flex-shrink-0 w-9 h-9 rounded-full bg-red-50 flex items-center justify-center">
            <AlertTriangle className="w-4 h-4 text-red-500" />
          </div>
          <div>
            <h2 className="text-[15px] font-semibold text-gray-900 leading-tight">Delete product?</h2>
            <p className="text-[13px] text-gray-500 mt-1">
              <span className="font-medium text-gray-700">{product.name}</span> and all its pipeline data
              will be permanently deleted. This cannot be undone.
            </p>
          </div>
        </div>

        {error && (
          <p className="text-[12px] text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2 mb-4">
            {error}
          </p>
        )}

        <div className="flex gap-2 justify-end">
          <button
            onClick={onCancel}
            disabled={deleting}
            className="px-4 py-2 text-[13px] font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={deleting}
            className="flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors disabled:opacity-60"
          >
            {deleting
              ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Deleting…</>
              : 'Delete Product'
            }
          </button>
        </div>
      </div>
    </div>
  )
}

function LoadingSkeleton() {
  return (
    <div className="flex flex-col gap-2.5 mt-6">
      {[0, 1, 2].map(i => (
        <div
          key={i}
          className="h-[68px] bg-white rounded-xl border border-gray-200 animate-pulse"
          style={{ animationDelay: `${i * 80}ms` }}
        />
      ))}
    </div>
  )
}

function EmptyDashboard() {
  return (
    <div className="mt-8 text-center py-16 px-6 border-2 border-dashed border-gray-200 rounded-2xl bg-white/40">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-50 text-brand-600 mb-4">
        <Sparkles className="w-6 h-6" />
      </div>
      <h2 className="text-[15px] font-semibold text-gray-900">Start your first product</h2>
      <p className="text-[13px] text-gray-500 mt-1.5 max-w-sm mx-auto">
        Give it a name, upload your raw context, and Product 360 will turn it into a PRD,
        research, roadmap, and decks — with you in the loop at every step.
      </p>
      <Link
        href="/products/new"
        className="inline-flex items-center gap-1.5 mt-5 bg-brand-600 hover:bg-brand-700 text-white text-[13px] font-medium px-4 py-2 rounded-lg transition-colors"
      >
        <Plus className="w-4 h-4" />
        New Product
      </Link>
    </div>
  )
}

function EmptyFilter({ filter }: { filter: StatusFilterValue }) {
  const label = filter === 'in_progress' ? 'in progress' : filter
  return (
    <div className="mt-2 text-center py-12 px-6 border border-dashed border-gray-200 rounded-xl">
      <Inbox className="w-5 h-5 text-gray-300 mx-auto mb-2" aria-hidden />
      <p className="text-[13px] text-gray-500">No products are currently <span className="font-medium text-gray-700">{label}</span>.</p>
    </div>
  )
}
