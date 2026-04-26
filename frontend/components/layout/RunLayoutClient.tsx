"use client"

import { useRun } from '@/context/RunProvider'
import WizardNav from './WizardNav'

export default function RunLayoutClient({ children }: { children: React.ReactNode }) {
  const { run } = useRun()

  if (!run) {
    return (
      <div className="flex items-center justify-center h-full text-sm text-gray-400">
        Loading run…
      </div>
    )
  }

  return (
    <div className="flex h-[calc(100vh-3.5rem)]">
      <WizardNav runId={run.id} currentStage={run.currentStage} stages={run.stages} />
      <div className="flex-1 overflow-y-auto bg-gray-50">
        {children}
      </div>
    </div>
  )
}
