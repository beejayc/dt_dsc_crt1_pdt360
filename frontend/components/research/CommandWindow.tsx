"use client"

import { useEffect, useRef } from 'react'
import { Terminal } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { AgentStatus } from '@/lib/types'

interface CommandWindowProps {
  agentLabel: string
  logs: string[]
  status: AgentStatus
}

export default function CommandWindow({ agentLabel, logs, status }: CommandWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to latest log
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [logs])

  return (
    <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-700 h-full flex flex-col">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-700 bg-gray-800">
        <Terminal className="w-3.5 h-3.5 text-gray-400" />
        <span className="text-xs text-gray-400 font-mono">{agentLabel}</span>
        <span className={cn(
          'ml-auto text-xs font-mono',
          status === 'running'  ? 'text-yellow-400 animate-pulse' :
          status === 'complete' ? 'text-green-400' :
          status === 'error'    ? 'text-red-400' :
          'text-gray-500',
        )}>
          {status === 'running' ? '● running' : status === 'complete' ? '✓ done' : status === 'error' ? '✗ error' : '○ waiting'}
        </span>
      </div>

      {/* Log output */}
      <div className="flex-1 overflow-y-auto px-4 py-3 font-mono text-xs leading-relaxed min-h-[260px]">
        {logs.length === 0 ? (
          <span className="text-gray-600">Waiting for agent to start…</span>
        ) : (
          logs.map((line, i) => (
            <div key={i} className="text-gray-300 whitespace-pre-wrap">{line}</div>
          ))
        )}
        {status === 'running' && (
          <div className="text-brand-400 animate-pulse mt-1">▋</div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  )
}
