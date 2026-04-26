"use client"

import { use, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  FileText, CheckCircle2, XCircle, AlertTriangle, Loader2,
} from 'lucide-react'
import { useRun } from '@/context/RunProvider'
import InlineEditor from '@/components/review/InlineEditor'
import {
  apiGetProductDocs, apiReadDocContent, apiWriteDocFile, apiGenerateResearchQueries,
  type ProductDocs,
} from '@/lib/api-client'
import { cn } from '@/lib/utils'

export default function Stage2Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { run, updateRun, approveStage, rejectStage } = useRun()

  const [docs, setDocs] = useState<ProductDocs | null>(null)
  const [prd, setPrd] = useState('')
  const [initialPrd, setInitialPrd] = useState('')
  const [prdLoading, setPrdLoading] = useState(true)
  const [prdSourcePath, setPrdSourcePath] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [confirmReject, setConfirmReject] = useState(false)

  useEffect(() => {
    setPrdLoading(true)
    apiGetProductDocs(id)
      .then(async d => {
        setDocs(d)
        // Use SQLite PRD if already approved on a previous visit
        if (run?.prd) {
          setPrd(run.prd)
          setInitialPrd(run.prd)
          return
        }
        // Otherwise load from Stage2 docs
        const prdFile = d.stage2.find(f => f.name.endsWith('_current.md') || f.ext === 'md')
        if (prdFile) {
          setPrdSourcePath(prdFile.path)
          const content = await apiReadDocContent(id, prdFile.path).catch(() => '')
          setPrd(content)
          setInitialPrd(content)
        }
      })
      .catch(() => {})
      .finally(() => setPrdLoading(false))
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  async function handleApprove() {
    if (!prd.trim()) return
    setSaving(true)
    try {
      if (docs?.found && run?.name) {
        const fileName = `${run.name.replace(/\s+/g, '')}_Approved.md`
        await apiWriteDocFile(id, `Stage2/${fileName}`, prd).catch(() => {})
      }
      updateRun({ prd })
      approveStage(2)
      // Generate research queries in background — non-blocking
      apiGenerateResearchQueries(id)
        .then(queries => updateRun({ researchQueries: queries }))
        .catch(() => {})
      router.push(`/run/${id}/stage/3`)
    } finally {
      setSaving(false)
    }
  }

  function handleReject() {
    rejectStage(2, 1)
    setConfirmReject(false)
    router.push(`/run/${id}/stage/1`)
  }

  const hasPrd = prd.trim().length > 0
  const isEdited = prd !== initialPrd
  const isApproved = run?.stages?.['2'] === 'approved'

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">Stage 2</span>
          {isApproved && (
            <span className="text-[11px] font-medium text-green-600 bg-green-50 border border-green-100 px-2 py-0.5 rounded-full">
              ✓ Approved
            </span>
          )}
        </div>
        <h1 className="text-2xl font-semibold text-gray-900 mt-1">PRD Review</h1>
        <p className="text-sm text-gray-500 mt-1">
          Review and edit the AI-generated PRD draft inline. Approve to unlock Market Research.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <section className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-4 h-4 text-brand-500" />
            <h2 className="text-sm font-semibold text-gray-700">Product Requirements Document</h2>
            {prdSourcePath && (
              <span className="ml-auto text-[11px] font-mono text-gray-400 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded truncate max-w-[240px]">
                {prdSourcePath}
              </span>
            )}
          </div>

          {prdLoading ? (
            <div className="flex items-center gap-2 text-sm text-gray-400 py-8">
              <Loader2 className="w-4 h-4 animate-spin" />
              Loading PRD draft…
            </div>
          ) : (
            <>
              <p className="text-[12px] text-gray-400 mb-3">
                Edit inline. Approved version saves as{' '}
                <span className="font-mono">
                  {run?.name?.replace(/\s+/g, '') ?? 'ProductName'}_Approved.md
                </span>
                .
              </p>
              <InlineEditor value={prd} onChange={setPrd} />
            </>
          )}
        </section>

        {/* Action bar */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <div className="flex items-center gap-3">
            {!confirmReject ? (
              <button
                onClick={() => setConfirmReject(true)}
                className="flex items-center gap-2 text-sm text-red-500 hover:text-red-700 transition-colors"
              >
                <XCircle className="w-4 h-4" />
                Back to Intake
              </button>
            ) : (
              <div className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                <span className="flex items-center gap-1.5 text-xs text-red-600">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  Returns to Intake and clears the PRD.
                </span>
                <button
                  onClick={handleReject}
                  className="text-xs font-medium text-red-600 hover:text-red-800 underline"
                >
                  Confirm
                </button>
                <button
                  onClick={() => setConfirmReject(false)}
                  className="text-xs text-gray-400 hover:text-gray-600"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          <button
            onClick={handleApprove}
            disabled={!isEdited || !hasPrd || saving}
            className={cn(
              'flex items-center gap-2 font-medium text-sm px-6 py-2.5 rounded-lg transition-colors',
              isEdited && hasPrd && !saving
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed',
            )}
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Saving…
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Approve PRD → Market Research
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
