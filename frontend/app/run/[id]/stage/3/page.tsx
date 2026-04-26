"use client"

import { use, useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import {
  Youtube, BookOpen, Target,
  CheckCircle2, Loader2, Play, Bot,
  ChevronDown, ChevronUp, X, Pencil,
} from 'lucide-react'
import { useRun } from '@/context/RunProvider'
import InlineEditor from '@/components/review/InlineEditor'
import {
  apiGetProductDocs, apiReadDocContent, apiRunAgent,
  type DocFile,
} from '@/lib/api-client'
import { cn } from '@/lib/utils'
import { buildStagesAfterApproveStage3 } from '@/lib/store'

// ─── Tab definitions (5 → 3) ─────────────────────────────────────────────────

interface ResearchTab {
  id: string
  label: string
  Icon: React.ComponentType<{ className?: string }>
  patterns: RegExp[]
  agent: string
  queryIndex: number
}

const TABS: ResearchTab[] = [
  {
    id: 'youtube',
    label: 'YouTube Research',
    Icon: Youtube,
    patterns: [/youtube/i],
    agent: 'youtube-research-reporter',
    queryIndex: 0,
  },
  {
    id: 'research',
    label: 'Research',
    Icon: BookOpen,
    patterns: [/whitepaper|white.paper|white_paper|case.stud|industry|trend|agentic|bi.dashboard|bi-dashboard/i],
    agent: 'research-synthesizer',
    queryIndex: 1,
  },
  {
    id: 'competitor',
    label: 'Competitor Scan',
    Icon: Target,
    patterns: [/competit|scan|analys/i],
    agent: 'competitor-analyzer',
    queryIndex: 2,
  },
]

function matchTab(filename: string): string | null {
  for (const tab of TABS) {
    if (tab.patterns.some(p => p.test(filename))) return tab.id
  }
  return null
}

// ─── Per-tab state ────────────────────────────────────────────────────────────

interface TabState {
  content: string
  initialContent: string
  loading: boolean
  running: boolean
  file: DocFile | null
}

const emptyTab = (): TabState => ({ content: '', initialContent: '', loading: false, running: false, file: null })

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Stage3Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { run, updateRun, approveStage } = useRun()

  const [activeTab, setActiveTab] = useState('youtube')
  const [tabStates, setTabStates] = useState<Record<string, TabState>>(
    Object.fromEntries(TABS.map(t => [t.id, emptyTab()])),
  )
  const [docsLoading, setDocsLoading] = useState(true)
  const [approving, setApproving] = useState(false)

  // Research queries (editable)
  const [queries, setQueries] = useState<string[]>(['', '', ''])
  const [editingQuery, setEditingQuery] = useState<number | null>(null)

  // Agent log window
  const [agentLogs, setAgentLogs] = useState<string[]>([])
  const [activeAgent, setActiveAgent] = useState<string | null>(null)
  const [showLogs, setShowLogs] = useState(false)
  const logEndRef = useRef<HTMLDivElement>(null)

  // Populate queries from run context
  useEffect(() => {
    if (run?.researchQueries && run.researchQueries.length > 0) {
      setQueries(run.researchQueries)
    }
  }, [run?.researchQueries])

  // Auto-scroll logs
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [agentLogs])

  // Load Stage2 docs and match to tabs
  useEffect(() => {
    setDocsLoading(true)
    apiGetProductDocs(id)
      .then(async d => {
        const tabFiles: Record<string, DocFile[]> = {}
        for (const file of d.stage3) {
          const tabId = matchTab(file.name)
          if (tabId) {
            if (!tabFiles[tabId]) tabFiles[tabId] = []
            tabFiles[tabId].push(file)
          }
        }

        for (const [tabId, files] of Object.entries(tabFiles)) {
          setTabStates(prev => ({ ...prev, [tabId]: { ...prev[tabId], loading: true } }))
          const contents: string[] = []
          for (const file of files) {
            try {
              const content = await apiReadDocContent(id, file.path)
              contents.push(content)
            } catch {
              // skip unreadable files
            }
          }
          const merged = contents.join('\n\n---\n\n')
          setTabStates(prev => ({
            ...prev,
            [tabId]: {
              content: merged,
              initialContent: merged,
              loading: false,
              running: false,
              file: files[0] ?? null,
            },
          }))
        }
      })
      .catch(() => {})
      .finally(() => setDocsLoading(false))
  }, [id])

  function setContent(tabId: string, content: string) {
    setTabStates(prev => ({ ...prev, [tabId]: { ...prev[tabId], content } }))
  }

  async function runAgent(tab: ResearchTab) {
    const query = queries[tab.queryIndex] ?? ''
    setTabStates(prev => ({ ...prev, [tab.id]: { ...prev[tab.id], running: true } }))
    setActiveAgent(tab.agent)
    setAgentLogs([])
    setShowLogs(true)
    setActiveTab(tab.id)
    try {
      const { logs, output } = await apiRunAgent(id, tab.agent, query)
      for (const log of logs) {
        await new Promise(r => setTimeout(r, 300))
        setAgentLogs(prev => [...prev, log])
      }
      setTabStates(prev => ({ ...prev, [tab.id]: { ...prev[tab.id], content: output, initialContent: output, running: false } }))
    } catch (err) {
      setAgentLogs(prev => [...prev, `Error: ${err instanceof Error ? err.message : 'Agent failed'}`])
      setTabStates(prev => ({ ...prev, [tab.id]: { ...prev[tab.id], running: false } }))
    } finally {
      setActiveAgent(null)
    }
  }

  function handleQueryChange(index: number, value: string) {
    setQueries(prev => {
      const next = [...prev]
      next[index] = value
      return next
    })
  }

  function saveQueries() {
    setEditingQuery(null)
    updateRun({ researchQueries: queries })
  }

  function handleApprove() {
    setApproving(true)
    if (run) {
      const updatedStages = buildStagesAfterApproveStage3(run.stages)
      updateRun({ stages: updatedStages, currentStage: 4 })
    }
    router.push(`/run/${id}/stage/4`)
  }

  const completedCount = TABS.filter(t => tabStates[t.id].content).length
  const queryLabels = ['YouTube', 'Research', 'Competitor']
  const hasEdits = Object.values(tabStates).some(tab => tab.content !== tab.initialContent)
  const isApproved = run?.stages?.['3'] === 'approved'

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">Stage 3</span>
            {isApproved && (
              <span className="text-[11px] font-medium text-green-600 bg-green-50 border border-green-100 px-2 py-0.5 rounded-full">
                ✓ Approved
              </span>
            )}
          </div>
          <h1 className="text-2xl font-semibold text-gray-900 mt-1">Market Research</h1>
          <p className="text-sm text-gray-500 mt-1">
            Review AI-recommended queries, run research agents, then approve to proceed to Synthesis.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-[12px] text-gray-400 whitespace-nowrap">
            {completedCount} / {TABS.length} completed
          </span>
          <button
            onClick={handleApprove}
            disabled={approving || completedCount === 0 || !hasEdits}
            className={cn(
              'flex items-center gap-2 font-medium text-sm px-5 py-2.5 rounded-lg transition-colors whitespace-nowrap',
              completedCount > 0 && hasEdits && !approving
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed',
            )}
          >
            {approving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Approving…
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Approve Market Research Reports → Synthesis
              </>
            )}
          </button>
        </div>
      </div>

      {/* Research Queries Panel */}
      <section className="bg-white rounded-xl border border-gray-200 mb-6 overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-3.5 border-b border-gray-100 bg-gray-50">
          <Bot className="w-4 h-4 text-brand-500" />
          <h2 className="text-sm font-semibold text-gray-700">Recommended Research Queries</h2>
          <span className="text-[11px] text-gray-400 ml-1">Generated from approved PRD</span>
        </div>
        <div className="divide-y divide-gray-100">
          {TABS.map((tab, i) => {
            const { Icon } = tab
            const isEditing = editingQuery === i
            const isRunning = tabStates[tab.id].running
            return (
              <div key={tab.id} className="flex items-center gap-3 px-5 py-3.5">
                <div className="flex items-center gap-2 shrink-0 w-36">
                  <Icon className="w-3.5 h-3.5 text-brand-400" />
                  <span className="text-[12px] font-medium text-gray-600">{queryLabels[i]}</span>
                </div>
                <div className="flex-1 min-w-0">
                  {isEditing ? (
                    <input
                      autoFocus
                      type="text"
                      value={queries[i] ?? ''}
                      onChange={e => handleQueryChange(i, e.target.value)}
                      onBlur={saveQueries}
                      onKeyDown={e => { if (e.key === 'Enter') saveQueries() }}
                      className="w-full text-[13px] text-gray-800 bg-brand-50 border border-brand-200 rounded px-2 py-1 outline-none"
                    />
                  ) : (
                    <div
                      onClick={() => setEditingQuery(i)}
                      className="flex items-center gap-1.5 group cursor-text"
                    >
                      <span className={cn(
                        'text-[13px] truncate',
                        queries[i] ? 'text-gray-700' : 'text-gray-400 italic',
                      )}>
                        {queries[i] || 'Click to add query…'}
                      </span>
                      <Pencil className="w-3 h-3 text-gray-300 group-hover:text-gray-500 shrink-0 transition-colors" />
                    </div>
                  )}
                </div>
                <button
                  onClick={() => runAgent(tab)}
                  disabled={isRunning || !!activeAgent}
                  className={cn(
                    'flex items-center gap-1.5 text-[12px] font-medium px-3 py-1.5 rounded-lg transition-colors shrink-0',
                    isRunning
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : activeAgent && activeAgent !== tab.agent
                        ? 'bg-gray-50 text-gray-300 cursor-not-allowed'
                        : 'bg-brand-600 hover:bg-brand-700 text-white',
                  )}
                >
                  {isRunning ? (
                    <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Running…</>
                  ) : (
                    <><Play className="w-3.5 h-3.5" /> Run Agent</>
                  )}
                </button>
              </div>
            )
          })}
        </div>
      </section>

      {/* Tab bar */}
      <div className="flex border-b border-gray-200 mb-0 overflow-x-auto">
        {TABS.map(tab => {
          const state = tabStates[tab.id]
          const hasContent = !!state.content
          const { Icon } = tab
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-3 text-[13px] font-medium border-b-2 transition-colors -mb-px whitespace-nowrap shrink-0',
                activeTab === tab.id
                  ? 'border-brand-600 text-brand-700 bg-white'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300',
              )}
            >
              <Icon className={cn('w-3.5 h-3.5', hasContent ? 'text-green-500' : 'text-gray-400')} />
              {tab.label}
              {state.running && <Loader2 className="w-3 h-3 animate-spin text-brand-400 shrink-0" />}
              {hasContent && !state.running && (
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
              )}
            </button>
          )
        })}
      </div>

      {/* Tab panels */}
      {TABS.map(tab => {
        const state = tabStates[tab.id]
        const { Icon } = tab
        if (tab.id !== activeTab) return null

        return (
          <div key={tab.id} className="bg-white rounded-b-xl rounded-tr-xl border border-t-0 border-gray-200">
            <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-100">
              <Icon className="w-4 h-4 text-brand-500" />
              <h2 className="text-sm font-semibold text-gray-700 flex-1">{tab.label}</h2>
              {state.file && (
                <span className="text-[11px] font-mono text-gray-400 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded">
                  {state.file.path}
                </span>
              )}
              {state.content && (
                <span className="text-[11px] font-medium text-green-600 bg-green-50 border border-green-100 px-2 py-0.5 rounded-full">
                  Populated
                </span>
              )}
            </div>

            <div className="p-6">
              {state.loading || (docsLoading && !state.content) ? (
                <div className="flex items-center gap-2 text-sm text-gray-400 py-8 justify-center">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Loading research document…
                </div>
              ) : state.running ? (
                <div className="flex items-center gap-2 text-sm text-gray-400 py-8 justify-center">
                  <Loader2 className="w-4 h-4 animate-spin text-brand-400" />
                  Agent running — see log window below…
                </div>
              ) : state.content ? (
                <InlineEditor
                  value={state.content}
                  onChange={v => setContent(tab.id, v)}
                />
              ) : (
                <div className="text-center py-14">
                  <Icon className="w-10 h-10 text-gray-200 mx-auto mb-3" />
                  <p className="text-[14px] font-medium text-gray-700 mb-1">{tab.label}</p>
                  <p className="text-[13px] text-gray-400 max-w-sm mx-auto">
                    No content yet. Edit the query in the <strong>Recommended Research Queries</strong> panel above, then click <strong>Run Agent</strong> to generate this report.
                  </p>
                </div>
              )}
            </div>
          </div>
        )
      })}

      {/* Agent log window */}
      {(agentLogs.length > 0 || activeAgent) && (
        <section className="mt-4 bg-gray-950 rounded-xl border border-gray-800 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-800">
            <div className="flex items-center gap-2">
              <Bot className="w-3.5 h-3.5 text-brand-400" />
              <span className="text-[12px] font-medium text-gray-300">
                {activeAgent ?? 'agent'}
              </span>
              {activeAgent && (
                <span className="text-[11px] text-brand-400 flex items-center gap-1">
                  <Loader2 className="w-3 h-3 animate-spin" /> running
                </span>
              )}
              {!activeAgent && agentLogs.length > 0 && (
                <span className="text-[11px] text-green-400">done</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowLogs(v => !v)}
                className="text-gray-500 hover:text-gray-300 transition-colors"
              >
                {showLogs ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              <button
                onClick={() => { setAgentLogs([]); setShowLogs(false) }}
                className="text-gray-500 hover:text-gray-300 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
          {showLogs && (
            <div className="p-4 font-mono text-[12px] text-gray-300 space-y-1 max-h-48 overflow-y-auto">
              {agentLogs.map((log, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-gray-600 shrink-0 select-none">›</span>
                  <span>{log}</span>
                </div>
              ))}
              {activeAgent && (
                <div className="flex items-center gap-2 text-gray-500">
                  <span className="text-gray-600 shrink-0">›</span>
                  <span className="animate-pulse">_</span>
                </div>
              )}
              <div ref={logEndRef} />
            </div>
          )}
        </section>
      )}
    </div>
  )
}
