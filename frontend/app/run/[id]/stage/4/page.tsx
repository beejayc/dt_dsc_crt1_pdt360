"use client"

import { use, useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import {
  Sparkles, CheckCircle2, XCircle, AlertTriangle, Loader2,
} from 'lucide-react'
import { useRun } from '@/context/RunProvider'
import InlineEditor from '@/components/review/InlineEditor'
import { apiWriteDocFile, apiGetProductDocs, apiReadDocContent } from '@/lib/api-client'
import { cn } from '@/lib/utils'

export default function Stage4Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { run, updateRun, approveStage, rejectStage } = useRun()

  const [synthesis, setSynthesis] = useState('')
  const [initialSynthesis, setInitialSynthesis] = useState('')
  const [loadingDoc, setLoadingDoc] = useState(true)
  const [synthesising, setSynthesising] = useState(false)
  const [confirmReject, setConfirmReject] = useState(false)
  const [saving, setSaving] = useState(false)

  // Initialize synthesis once: prefer run.roadmap, then Stage4 folder file
  const initialized = useRef(false)
  useEffect(() => {
    if (initialized.current) return
    if (run === null) return  // RunProvider not yet loaded
    initialized.current = true

    if (run?.roadmap) {
      setSynthesis(run.roadmap)
      setInitialSynthesis(run.roadmap)
      setLoadingDoc(false)
      return
    }

    // Fall back to any .md file in Stage4/
    apiGetProductDocs(id)
      .then(async d => {
        const file = d.stage4.find(f => f.ext === 'md')
        if (!file) return
        const content = await apiReadDocContent(id, file.path).catch(() => null)
        if (content) {
          setSynthesis(content)
          setInitialSynthesis(content)
        }
      })
      .catch(() => {})
      .finally(() => setLoadingDoc(false))
  }, [id, run])

  function handleRunSynthesis() {
    setSynthesising(true)
    setTimeout(() => {
      const stub = buildSynthesisStub(run?.name ?? 'Product')
      setSynthesis(stub)
      setInitialSynthesis(stub)
      updateRun({ roadmap: stub })
      setSynthesising(false)
    }, 2200)
  }

  async function handleApprove() {
    if (!synthesis.trim()) return
    setSaving(true)
    try {
      updateRun({ roadmap: synthesis })
      const fileName = `${(run?.name ?? 'Product').replace(/\s+/g, '')}_Synthesis.md`
      await apiWriteDocFile(id, `Stage4/${fileName}`, synthesis).catch(() => {})
      approveStage(4)
      router.push(`/run/${id}/stage/5`)
    } finally {
      setSaving(false)
    }
  }

  function handleReject() {
    rejectStage(4, 3)
    setConfirmReject(false)
    router.push(`/run/${id}/stage/3`)
  }

  const hasContent = synthesis.trim().length > 0
  const isEdited = synthesis !== initialSynthesis
  const isApproved = run?.stages?.['4'] === 'approved'

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">Stage 4</span>
          {isApproved && (
            <span className="text-[11px] font-medium text-green-600 bg-green-50 border border-green-100 px-2 py-0.5 rounded-full">
              ✓ Approved
            </span>
          )}
        </div>
        <h1 className="text-2xl font-semibold text-gray-900 mt-1">Synthesis</h1>
        <p className="text-sm text-gray-500 mt-1">
          The Synthesis Agent merges your approved PRD and research findings into a unified product
          brief. Edit inline, then approve to generate output decks.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {/* Synthesis content */}
        <section className="bg-white rounded-xl border border-gray-200 p-6">
          {/* Section header — button always visible here */}
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-brand-500" />
            <h2 className="text-sm font-semibold text-gray-700">Synthesised Product Brief</h2>
            {hasContent && (
              <span className="text-[11px] font-medium text-green-600 bg-green-50 border border-green-100 px-2 py-0.5 rounded-full">
                Ready to edit
              </span>
            )}
            <div className="ml-auto">
              <button
                onClick={handleRunSynthesis}
                disabled={synthesising || loadingDoc}
                className={cn(
                  'flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-colors',
                  synthesising || loadingDoc
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-brand-600 hover:bg-brand-700 text-white',
                )}
              >
                {synthesising ? (
                  <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Running…</>
                ) : (
                  <><Sparkles className="w-3.5 h-3.5" /> Run Synthesis Agent</>
                )}
              </button>
            </div>
          </div>

          {/* Content area */}
          {loadingDoc && !initialized.current ? (
            <div className="flex items-center gap-2 text-sm text-gray-400 py-8 justify-center">
              <Loader2 className="w-4 h-4 animate-spin" />
              Loading synthesis document…
            </div>
          ) : synthesising ? (
            <div className="flex flex-col items-center gap-3 py-16 text-gray-400">
              <Loader2 className="w-6 h-6 animate-spin text-brand-500" />
              <p className="text-sm">Synthesis Agent is running…</p>
              <p className="text-[12px] text-gray-300">Merging PRD + research findings</p>
            </div>
          ) : hasContent ? (
            <>
              <p className="text-[12px] text-gray-400 mb-3">
                Edit the synthesised brief before approving. Changes are saved automatically.
              </p>
              <InlineEditor value={synthesis} onChange={setSynthesis} />
            </>
          ) : (
            <div className="text-center py-14">
              <Sparkles className="w-10 h-10 text-gray-200 mx-auto mb-3" />
              <p className="text-[14px] font-medium text-gray-700 mb-1">No synthesis yet</p>
              <p className="text-[13px] text-gray-400 mb-2 max-w-sm mx-auto">
                Click <strong>Run Synthesis Agent</strong> above to merge your approved PRD and
                research findings into a unified product brief.
              </p>
            </div>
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
                Reject — Back to Research
              </button>
            ) : (
              <div className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                <span className="flex items-center gap-1.5 text-xs text-red-600">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  Returns to Market Research. Synthesis will be cleared.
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
            disabled={!isEdited || !hasContent || saving || synthesising}
            className={cn(
              'flex items-center gap-2 font-medium text-sm px-6 py-2.5 rounded-lg transition-colors',
              isEdited && hasContent && !saving && !synthesising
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
                Approve Synthesis → Generate Decks
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

function buildSynthesisStub(productName: string): string {
  return `# Synthesis: ${productName}

> _Generated by the Synthesis Agent from the approved PRD and research findings._
> _Edit this document before approving._

---

## Executive Summary

_Insert a 2–3 sentence summary of the product vision and strategic rationale._

## Key Insights from Research

### Industry Trends
_Summarise the most relevant industry shifts that shape this product's opportunity._

### Competitive Landscape
_Summarise competitive positioning and differentiation._

### Customer Signals
_Highlight what YouTube research, case studies, and white papers reveal about customer needs._

## Recommended Product Direction

_Describe the proposed product strategy based on the PRD + research synthesis._

## Prioritised Features

| Priority | Feature | Rationale |
|---|---|---|
| P0 | | |
| P1 | | |
| P2 | | |

## Open Questions

- _Question 1_
- _Question 2_

---

_Approve this synthesis to proceed to Output Deck generation._
`
}
