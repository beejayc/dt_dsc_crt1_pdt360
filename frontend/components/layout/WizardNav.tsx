"use client"

import Link from 'next/link'
import { CheckCircle2, Circle, Lock, AlertCircle } from 'lucide-react'
import { cn, isStageUnlocked, STAGE_LABELS } from '@/lib/utils'
import type { StageId, StageStatus } from '@/lib/types'

const STAGES: StageId[] = [1, 2, 3, '3b', 4, 5]

interface WizardNavProps {
  runId: string
  currentStage: StageId
  stages: Record<string, StageStatus>
}

function stageHref(runId: string, stageId: StageId): string {
  if (stageId === '3b') return `/run/${runId}/stage/3/review`
  return `/run/${runId}/stage/${stageId}`
}

function StageIcon({ status }: { status: StageStatus }) {
  if (status === 'approved')
    return <CheckCircle2 className="w-5 h-5 text-green-500" />
  if (status === 'locked')
    return <Lock className="w-5 h-5 text-gray-300" />
  if (status === 'rejected')
    return <AlertCircle className="w-5 h-5 text-red-400" />
  if (status === 'in_progress' || status === 'awaiting_review')
    return (
      <span className="w-5 h-5 rounded-full border-2 border-brand-500 flex items-center justify-center">
        <span className="w-2 h-2 rounded-full bg-brand-500" />
      </span>
    )
  return <Circle className="w-5 h-5 text-gray-400" />
}

export default function WizardNav({ runId, currentStage, stages }: WizardNavProps) {
  return (
    <nav className="w-56 shrink-0 border-r border-gray-200 bg-white pt-6 pb-10 flex flex-col gap-1 px-3">
      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 px-2 mb-3">
        Pipeline
      </p>
      {STAGES.map((stageId, idx) => {
        const status: StageStatus = (stages[String(stageId)] ?? 'locked')
        const unlocked = isStageUnlocked(stageId, stages)
        const isCurrent = stageId === currentStage
        const label = STAGE_LABELS[String(stageId)]

        const inner = (
          <span className={cn(
            'flex items-center gap-3 px-2 py-2 rounded-lg text-sm transition-colors',
            isCurrent && 'bg-brand-50 text-brand-700 font-medium',
            !isCurrent && unlocked && 'text-gray-700 hover:bg-gray-100',
            !unlocked && 'text-gray-300 cursor-not-allowed',
          )}>
            <StageIcon status={status} />
            <span>{label}</span>
          </span>
        )

        return (
          <div key={String(stageId)} className="relative">
            {idx < STAGES.length - 1 && (
              <span className="absolute left-[1.15rem] top-9 w-px h-3 bg-gray-200" />
            )}
            {unlocked
              ? <Link href={stageHref(runId, stageId)}>{inner}</Link>
              : inner
            }
          </div>
        )
      })}
    </nav>
  )
}
