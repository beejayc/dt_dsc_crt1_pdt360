"use client"

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Copy, AlertCircle, FolderPlus } from 'lucide-react'
import { apiListProducts, apiCreateProduct, ApiError } from '@/lib/api-client'
import { cn } from '@/lib/utils'
import type { ProductSummary } from '@/lib/types'

export default function NewProductPage() {
  const router = useRouter()

  const [name, setName] = useState('')
  const [products, setProducts] = useState<ProductSummary[]>([])
  const [cloneEnabled, setCloneEnabled] = useState(false)
  const [cloneFromId, setCloneFromId] = useState<string>('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    apiListProducts().then(setProducts).catch(() => { /* dropdown is optional */ })
  }, [])

  // Local uniqueness pre-check (server is the source of truth, but we surface early).
  const trimmed = name.trim()
  const localDuplicate = useMemo(
    () => products.some(p => p.name.toLowerCase() === trimmed.toLowerCase()),
    [products, trimmed],
  )
  const valid = trimmed.length > 0 && !localDuplicate

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!valid || submitting) return
    setSubmitting(true)
    setError(null)
    try {
      const product = await apiCreateProduct(
        trimmed,
        cloneEnabled && cloneFromId ? cloneFromId : undefined,
      )
      router.push(`/run/${product.id}/stage/1`)
    } catch (err) {
      if (err instanceof ApiError && err.code === 'duplicate_name') {
        setError(`A product named "${trimmed}" already exists. Pick a different name.`)
      } else {
        setError(err instanceof Error ? err.message : 'Failed to create product')
      }
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-lg">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1 text-[12px] text-gray-500 hover:text-gray-800 mb-4 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Products
        </Link>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-[0_1px_2px_rgba(0,0,0,0.02)] overflow-hidden">
          {/* Header */}
          <div className="px-7 pt-7 pb-5 border-b border-gray-100">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-brand-50 text-brand-600">
                <FolderPlus className="w-4 h-4" />
              </span>
              <h1 className="text-[17px] font-semibold text-gray-900 tracking-tight">
                Start a new product
              </h1>
            </div>
            <p className="text-[13px] text-gray-500 leading-relaxed">
              Pick a unique name. Every artifact this product generates — PRDs, research,
              roadmap, decks — will be filed under it.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="px-7 py-6 flex flex-col gap-5">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-[12px] font-semibold text-gray-700 mb-1.5 uppercase tracking-wide">
                Product Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="e.g. Schaeffler Inventory Intelligence"
                value={name}
                onChange={e => setName(e.target.value)}
                className={cn(
                  'w-full border rounded-lg px-3.5 py-2.5 text-[14px] transition-colors',
                  'focus:outline-none focus:ring-2',
                  localDuplicate
                    ? 'border-amber-300 focus:border-amber-400 focus:ring-amber-100'
                    : 'border-gray-300 focus:border-brand-500 focus:ring-brand-100',
                )}
                autoFocus
                autoComplete="off"
              />
              {localDuplicate ? (
                <p className="mt-1.5 text-[12px] text-amber-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  A product with this name already exists.
                </p>
              ) : trimmed && (
                <p className="mt-1.5 text-[12px] text-gray-400">
                  Will be saved as <span className="font-mono text-gray-600">{slugPreview(trimmed)}</span>
                </p>
              )}
            </div>

            {/* Clone toggle */}
            <div className="flex items-start gap-3 p-3.5 rounded-lg bg-gray-50 border border-gray-200">
              <input
                id="clone-toggle"
                type="checkbox"
                checked={cloneEnabled}
                disabled={products.length === 0}
                onChange={e => setCloneEnabled(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500 disabled:opacity-40"
              />
              <div className="flex-1">
                <label htmlFor="clone-toggle" className="text-[13px] font-medium text-gray-800 flex items-center gap-1.5 cursor-pointer">
                  <Copy className="w-3.5 h-3.5 text-gray-400" />
                  Clone artifacts from an existing product
                </label>
                <p className="text-[12px] text-gray-500 mt-0.5">
                  Copies the source product&apos;s PRD, research, roadmap, and decks as a starting point.
                </p>
                {cloneEnabled && (
                  <select
                    value={cloneFromId}
                    onChange={e => setCloneFromId(e.target.value)}
                    className="mt-2.5 w-full border border-gray-300 rounded-md px-2.5 py-1.5 text-[13px] bg-white focus:outline-none focus:ring-2 focus:ring-brand-100 focus:border-brand-500"
                  >
                    <option value="">Choose a product…</option>
                    {products.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                )}
                {products.length === 0 && (
                  <p className="text-[12px] text-gray-400 mt-1 italic">
                    No existing products to clone from yet.
                  </p>
                )}
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 text-[13px] px-3 py-2.5 rounded-lg">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={!valid || submitting || (cloneEnabled && !cloneFromId)}
              className="bg-brand-600 hover:bg-brand-700 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-medium text-[13px] py-2.5 rounded-lg transition-colors flex items-center justify-center gap-1.5"
            >
              {submitting ? 'Creating…' : (
                <>
                  Create Product
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
            <p className="text-[11px] text-gray-400 text-center -mt-1">
              Next: Stage 1 — Intake. You&apos;ll add files and references for this product.
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

function slugPreview(name: string): string {
  const slug = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
  return slug || '(invalid)'
}
