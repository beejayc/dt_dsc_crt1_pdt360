"use client"

import { CheckCircle2, XCircle, Loader2, Circle } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ResearchAgent } from '@/lib/types'

interface AgentCardProps {
  agent: ResearchAgent
  isActive: boolean
  onClick: () => void
}

function AgentStatusIcon({ status }: { status: ResearchAgent['status'] }) {
  if (status === 'complete') return <CheckCircle2 className="w-5 h-5 text-green-500" />
  if (status === 'error')    return <XCircle className="w-5 h-5 text-red-400" />
  if (status === 'running')  return <Loader2 className="w-5 h-5 text-brand-500 animate-spin" />
  return <Circle className="w-5 h-5 text-gray-300" />
}

const STATUS_LABEL: Record<ResearchAgent['status'], string> = {
  pending:  'Waiting',
  running:  'Running…',
  complete: 'Complete',
  error:    'Error',
}

export default function AgentCard({ agent, isActive, onClick }: AgentCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl border transition-all',
        isActive
          ? 'border-brand-400 bg-brand-50 shadow-sm'
          : 'border-gray-200 bg-white hover:border-gray-300',
        agent.status === 'running' && !isActive && 'border-brand-200',
      )}
    >
      <AgentStatusIcon status={agent.status} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-800 truncate">{agent.label}</p>
        <p className={cn(
          'text-xs mt-0.5',
          agent.status === 'complete' ? 'text-green-600' :
          agent.status === 'error'    ? 'text-red-500' :
          agent.status === 'running'  ? 'text-brand-600' :
          'text-gray-400',
        )}>
          {agent.status === 'complete'
            ? `${agent.findings.length} finding${agent.findings.length !== 1 ? 's' : ''}`
            : STATUS_LABEL[agent.status]
          }
        </p>
      </div>
    </button>
  )
}
