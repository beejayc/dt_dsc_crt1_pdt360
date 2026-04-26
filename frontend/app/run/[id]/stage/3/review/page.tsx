"use client"

import { use, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useRun } from '@/context/RunProvider'
import FindingCard from '@/components/research/FindingCard'
import type { ResearchFinding } from '@/lib/types'

export default function Stage3ReviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { run, updateRun, approveStage } = useRun()

  const allFindings: ResearchFinding[] = (run?.researchAgents ?? []).flatMap(a => a.findings)
  const [findings, setFindings] = useState<ResearchFinding[]>(allFindings)

  const includedCount = findings.filter(f => f.included).length

  function toggle(id: string) {
    setFindings(prev => prev.map(f => f.id === id ? { ...f, included: !f.included } : f))
  }

  function handleSynthesize() {
    // Write updated finding selections back to each agent
    const updatedAgents = (run?.researchAgents ?? []).map(agent => ({
      ...agent,
      findings: findings.filter(f => f.agentId === agent.id),
    }))
    updateRun({ researchAgents: updatedAgents })
    approveStage('3b')
    router.push(`/run/${id}/stage/4`)
  }

  // Group by agent for display
  const agentGroups = (run?.researchAgents ?? [])
    .filter(a => a.findings.length > 0)
    .map(a => ({
      label: a.label,
      findings: findings.filter(f => f.agentId === a.id),
    }))

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <div className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">Stage 3b</span>
        <h1 className="text-2xl font-semibold text-gray-900 mt-1">Research Review</h1>
        <p className="text-sm text-gray-500 mt-1">
          Select which findings to include in the synthesis. Uncheck anything irrelevant or low-quality — the Summarizer Agent will only use what you include.
        </p>
      </div>

      <div className="flex flex-col gap-6 mb-8">
        {agentGroups.map(group => (
          <div key={group.label}>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
              {group.label}
            </h3>
            <div className="flex flex-col gap-2">
              {group.findings.map(f => (
                <FindingCard key={f.id} finding={f} onToggle={() => toggle(f.id)} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-gray-200 pt-6">
        <p className="text-sm text-gray-500">
          <span className="font-medium text-gray-800">{includedCount}</span> of {findings.length} findings included
        </p>
        <button
          onClick={handleSynthesize}
          disabled={includedCount === 0}
          className="bg-brand-600 hover:bg-brand-700 disabled:opacity-40 text-white font-medium text-sm px-6 py-2.5 rounded-lg transition-colors"
        >
          Synthesize → Stage 4
        </button>
      </div>
    </div>
  )
}
