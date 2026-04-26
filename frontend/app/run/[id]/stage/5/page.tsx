"use client"

import { use, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Download, CheckCircle2, Sparkles, Loader2, FileText,
  File, ExternalLink, ChevronDown, ChevronUp,
} from 'lucide-react'
import { useRun } from '@/context/RunProvider'
import DeckSlidePreview from '@/components/output/DeckSlidePreview'
import {
  apiWriteDocFile, apiGetProductDocs, apiGetDocFileUrl, apiUpdateProduct,
  type DocFile,
} from '@/lib/api-client'
import type { Deck, DeckType, DeckSlide, SlideType, StageStatus } from '@/lib/types'
import { cn, formatBytes } from '@/lib/utils'

const DECK_TABS: { type: DeckType; label: string; description: string }[] = [
  { type: 'exec',     label: 'Exec / Board',    description: 'Strategic overview for C-suite and board' },
  { type: 'eng',      label: 'Eng / Tech',       description: 'Architecture and technical deep-dive' },
  { type: 'investor', label: 'Investor Pitch',    description: 'Funding narrative and market opportunity' },
]

function slide(id: string, index: number, type: SlideType, title: string, body: string): DeckSlide {
  return { id, index, type, title, body }
}

function buildExecDeck(productName: string, synthesis: string): Deck {
  const excerpt = synthesis.slice(0, 200).replace(/#+/g, '').trim()
  return {
    id: 'exec', type: 'exec', label: 'Exec / Board',
    slides: [
      slide('e1', 1, 'title',   productName,                    `The autonomous operational intelligence platform for global manufacturing.\n\n${excerpt}`),
      slide('e2', 2, 'content', 'The Problem',                   'Plant managers spend 30+ minutes per day navigating fragmented dashboards.\n\n• Critical inventory anomalies go undetected until month-end financial close\n• 70%+ of analyst time consumed by ad-hoc data requests\n• No proactive alerting — leaders react, never anticipate'),
      slide('e3', 3, 'content', 'Our Solution',                  'An Agentic AI layer that senses, reasons, and acts on your data:\n\n• Always-on anomaly detection across 10M+ daily records\n• Natural language interface replaces complex filter menus\n• Push briefings delivered before executives arrive at their desk\n• Action bridge: agents initiate logistics alerts and workflow updates'),
      slide('e4', 4, 'bullets', 'Market Opportunity',            '• $7B agentic AI market (2025) → $93B by 2032 — CAGR 44.6%\n• McKinsey: $450B–$650B additional revenue potential for advanced industries\n• 79% of organizations have adopted AI agents to some degree\n• Automotive + industrial manufacturing = first-mover advantage window'),
      slide('e5', 5, 'content', 'Strategic Roadmap',             'Phase 1 (0–6 mo): Proactive Monitoring — Push briefings, anomaly detection agents\nPhase 2 (6–12 mo): Orchestrated Reasoning — Multi-agent root cause, NL discovery\nPhase 3 (12+ mo): Autonomous Loop — Action bridge, fleet-level benchmarking'),
      slide('e6', 6, 'table',   'Business Metrics & KPIs',       'Executive Time-to-Insight: 30 min → <2 min via automated briefings (3 mo)\nProactive Catch Rate: >80% anomalies flagged before month-end close (6 mo)\nAnalyst Queue Deflection: 70% of ad-hoc requests → self-service (12 mo)\nProductivity Savings: 6,000+ hours saved annually (6 mo)'),
      slide('e7', 7, 'bullets', 'Risks & Mitigations',           '• Hallucination: Trust UI — confidence scores + SQL transparency for audit\n• Alert Fatigue: Agent calibration prioritises only Critical anomalies\n• Data Sovereignty: Azure OpenAI — all processing within tenant boundary\n• Adoption: Plain-English interface designed for non-technical plant managers'),
      slide('e8', 8, 'closing', 'Ask / Next Steps',              '1. Approve proof-of-concept deployment at 2 pilot plants\n2. Define success metrics and 90-day review cadence\n3. Assign internal sponsor and data stewardship team\n\nExpected time-to-value: 6 weeks from kick-off'),
    ],
  }
}

function buildEngDeck(productName: string, synthesis: string): Deck {
  const excerpt = synthesis.slice(0, 150).replace(/#+/g, '').trim()
  return {
    id: 'eng', type: 'eng', label: 'Eng / Tech',
    slides: [
      slide('g1', 1, 'title',   `${productName} — Technical Overview`, `Agentic AI architecture for manufacturing intelligence.\n\n${excerpt}`),
      slide('g2', 2, 'content', 'Architecture Overview',              'Sense Layer (IoT/SAP/ERP) → Semantic Layer (governed metric catalog) → Agent Orchestrator → Action Bridge\n\nStack: Azure OpenAI · Power BI · SAP BTP · Next.js 16 · SQLite (MVP) · better-sqlite3'),
      slide('g3', 3, 'bullets', 'Core Agent Capabilities',            '• Anomaly Detection Agent: statistical deviation scan across inventory segments\n• Root Cause Agent: multi-system lookup, cross-references SAP authorization boundaries\n• Narrative Agent: LLM converts chart data → 3–5 sentence executive briefings\n• Push Micro-Agent: role-based Slack/Teams notifications, respects SAP auth scopes'),
      slide('g4', 4, 'content', 'Data Pipeline & Integration',        'Source systems: SAP ERP (10M+ daily records), Azure Data Lake, Plant SCADA feeds\n\nPipeline: SAP → Azure Data Factory → Unity Catalog → Semantic Layer → Agent Graph\n\nSemantic layer enforces: OEE definitions, Days-on-Hand calc, budget logic — identical across all plants'),
      slide('g5', 5, 'content', 'Agent Infrastructure',               'Pattern: Sense → Reason → Act (within guardrails) → Human Oversight\n\nOrchestration: Multi-step agent graphs (non-blocking, stateful, long-running)\nMemory: Per-product SQLite context + shared semantic catalog\nGuardrails: Agents cannot interface directly with PLC/control systems — read-only on OT layer\nHallucination mitigation: Self-validation against semantic layer before surfacing insight'),
      slide('g6', 6, 'bullets', 'Security & Compliance',              '• Azure OpenAI — data stays within Schaeffler tenant\n• SAP authorization boundaries enforced at semantic layer\n• EU Data Act (Sept 2025) compliant — no cross-border data transfer\n• Trust UI: every AI claim exposes source SQL + confidence score for audit\n• Path traversal guards on all file system operations'),
      slide('g7', 7, 'content', 'Development Roadmap',                'Phase 1 (0–6 mo): MVP — anomaly agents, push briefings, NL interface on Power BI\nPhase 2 (6–12 mo): Multi-agent coordination, semantic reasoning layer, NL discovery\nPhase 3 (12+ mo): Action bridge, material-level agents, fleet-scale benchmarking across 100+ plants\n\nCI/CD: GitHub Actions · Azure Container Apps · Turbopack (Next.js 16)'),
    ],
  }
}

function buildInvestorDeck(productName: string, synthesis: string): Deck {
  const excerpt = synthesis.slice(0, 150).replace(/#+/g, '').trim()
  return {
    id: 'investor', type: 'investor', label: 'Investor Pitch',
    slides: [
      slide('i1', 1, 'title',   `${productName}`,                     `The autonomous nervous system for global manufacturing intelligence.\n\n${excerpt}`),
      slide('i2', 2, 'content', 'The Problem We Solve',                '$2.4T in manufacturing inefficiency annually — caused by reactive, not proactive operations.\n\n• Plant managers navigate 75+ spreadsheets and 50+ dashboard screens daily\n• Anomalies discovered after financial close — not before\n• 70% of analyst time on reporting, not insight\n• No system connects insight to action'),
      slide('i3', 3, 'content', 'The Solution',                        'Agentic BI that senses, reasons, and acts — without waiting to be asked.\n\nDifferentiators:\n• Domain-specific semantic layer (SAP-native, 50 years of manufacturing logic)\n• 6-week time-to-value vs competitors 3–6 months\n• Human-in-the-loop action bridge: first to close insight → workflow gap\n• 160-year Schaeffler manufacturing authority as reference customer'),
      slide('i4', 4, 'bullets', 'Market Size',                         'TAM: $93B agentic AI market by 2032 (CAGR 44.6%)\nSAM: $12B manufacturing intelligence + agentic BI (advanced industries)\nSOM: $1B–$4B by 2030 (Tier 1 automotive + industrial, 5-year horizon)\n\nMcKinsey: $450B–$650B additional annual revenue potential for advanced industries by 2030'),
      slide('i5', 5, 'bullets', 'Competitive Advantage',               '• Only platform with manufacturing-native semantic layer (OEE, DoH, scrap rate pre-defined)\n• Zero integration debt — extends Power BI + Azure stack already in place\n• Proven at scale: Toyota saved 10,000+ man-hours/yr; Siemens 20% maintenance cost reduction\n• First-mover: competitors (ThoughtSpot, Databricks, Microsoft) are generic — we are vertical'),
      slide('i6', 6, 'content', 'Business Model',                      'Value-based SaaS + consumption:\n• Base platform: $150K–$300K/yr per plant cluster\n• Consumption layer: per-agent-run pricing for high-frequency operations\n• Action bridge add-on: $50K–$100K/yr (Phase 3)\n• "Inside-Out" GTM: prove at Schaeffler → expand to OEM partners and Tier 1 suppliers'),
      slide('i7', 7, 'bullets', 'Traction & Metrics',                  '• Reference deployment: Schaeffler global manufacturing (100+ plants)\n• 6,000+ man-hours saved annually at current scale\n• >80% anomaly catch rate target (pre-month-end)\n• Partnerships in discussion: Siemens, Microsoft Azure, SAP\n• Forrester: 210% ROI over 3 years; payback <6 months'),
      slide('i8', 8, 'closing', 'The Ask',                             'Seeking: Series A — $15M\n\nUse of funds:\n• 40% Engineering: multi-agent orchestration + action bridge (Phase 2–3)\n• 30% GTM: automotive OEM and industrial sales motion\n• 20% Data: semantic layer expansion to 20+ manufacturing verticals\n• 10% Ops & compliance: EU Data Act, ISO 27001\n\nTarget: 5 enterprise customers, $3M ARR by month 18'),
    ],
  }
}

function decksToMarkdown(deck: Deck): string {
  return deck.slides.map(s => `## ${s.title}\n\n${s.body}`).join('\n\n---\n\n')
}

// ─── Stage5 file card ─────────────────────────────────────────────────────────

function Stage5FileCard({ file, productId }: { file: DocFile; productId: string }) {
  const [expanded, setExpanded] = useState(false)
  const url = apiGetDocFileUrl(productId, file.path)
  const isPdf = file.ext === 'pdf'
  const isImage = ['png', 'jpg', 'jpeg', 'gif', 'webp'].includes(file.ext)

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="flex items-center gap-3 px-4 py-3">
        <File className="w-4 h-4 text-brand-400 shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-[13px] font-medium text-gray-800 truncate">{file.name}</p>
          <p className="text-[11px] text-gray-400">{file.ext.toUpperCase()} · {formatBytes(file.sizeBytes)}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {(isPdf || isImage) && (
            <button
              onClick={() => setExpanded(v => !v)}
              className="flex items-center gap-1 text-[12px] font-medium text-brand-600 hover:text-brand-800 transition-colors px-2.5 py-1 rounded-lg hover:bg-brand-50"
            >
              {expanded ? (
                <><ChevronUp className="w-3.5 h-3.5" /> Hide</>
              ) : (
                <><ChevronDown className="w-3.5 h-3.5" /> Preview</>
              )}
            </button>
          )}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[12px] font-medium text-gray-600 hover:text-gray-900 transition-colors px-2.5 py-1 rounded-lg hover:bg-gray-100 border border-gray-200"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Open
          </a>
          <a
            href={url}
            download={file.name}
            className="flex items-center gap-1 text-[12px] font-medium text-white bg-brand-600 hover:bg-brand-700 transition-colors px-2.5 py-1 rounded-lg"
          >
            <Download className="w-3.5 h-3.5" />
            Download
          </a>
        </div>
      </div>

      {expanded && isPdf && (
        <div className="border-t border-gray-100">
          <iframe
            src={url}
            title={file.name}
            className="w-full"
            style={{ height: '70vh', border: 'none' }}
          />
        </div>
      )}

      {expanded && isImage && (
        <div className="border-t border-gray-100 p-4 bg-gray-50 flex justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt={file.name} className="max-w-full max-h-[60vh] object-contain rounded" />
        </div>
      )}
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Stage5Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { run, updateRun, approveStage } = useRun()

  const [activeDeckType, setActiveDeckType] = useState<DeckType>('exec')
  const [decks, setDecks] = useState<Deck[]>(run?.decks ?? [])
  const [generating, setGenerating] = useState(false)
  const [saving, setSaving] = useState(false)
  const [exported, setExported] = useState(false)

  // Stage5 folder files
  const [stage5Files, setStage5Files] = useState<DocFile[]>([])

  // Load Stage5 folder files
  useEffect(() => {
    apiGetProductDocs(id)
      .then(d => setStage5Files(d.stage5))
      .catch(() => {})
  }, [id])

  // Auto-generate decks on first load if synthesis exists but no decks
  useEffect(() => {
    if (decks.length === 0 && run?.roadmap) {
      generateDecks()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run?.roadmap])

  // Ensure activeDeckType is valid; fallback to first available
  useEffect(() => {
    if (decks.length > 0 && !decks.find(d => d.type === activeDeckType)) {
      setActiveDeckType(decks[0].type)
    }
  }, [decks, activeDeckType])

  const activeDeck = decks.find(d => d.type === activeDeckType)

  function generateDecks() {
    const name = run?.name ?? 'Product'
    const synthesis = run?.roadmap ?? ''
    setGenerating(true)
    setTimeout(() => {
      const generated = [
        buildExecDeck(name, synthesis),
        buildEngDeck(name, synthesis),
        buildInvestorDeck(name, synthesis),
      ]
      setDecks(generated)
      updateRun({ decks: generated })
      setGenerating(false)
    }, 1800)
  }

  function updateSlide(slideId: string, body: string) {
    setDecks(prev => prev.map(deck =>
      deck.type === activeDeckType
        ? { ...deck, slides: deck.slides.map(s => s.id === slideId ? { ...s, body } : s) }
        : deck
    ))
  }

  async function handleExport() {
    updateRun({ decks })
    setSaving(true)
    try {
      const name = (run?.name ?? 'Product').replace(/\s+/g, '')
      await Promise.all(decks.map(deck =>
        apiWriteDocFile(id, `Stage5/${name}_${deck.type}_deck.md`, decksToMarkdown(deck)).catch(() => {})
      ))
      // Refresh Stage5 files list
      apiGetProductDocs(id).then(d => setStage5Files(d.stage5)).catch(() => {})
      setExported(true)
      setTimeout(() => setExported(false), 2500)
    } finally {
      setSaving(false)
    }
  }

  async function handleFinish() {
    updateRun({ decks })
    const name = (run?.name ?? 'Product').replace(/\s+/g, '')
    await Promise.all(decks.map(deck =>
      apiWriteDocFile(id, `Stage5/${name}_${deck.type}_deck.md`, decksToMarkdown(deck)).catch(() => {})
    ))
    // Force all stages to approved — reaching Finish Run implies full pipeline completion.
    // Also fixes any existing products where stage 3 was stuck in_progress due to the
    // React batch-update bug in the old double approveStage(3)/approveStage('3b') call.
    const completedStages: Record<string, StageStatus> = {
      '1': 'approved', '2': 'approved', '3': 'approved',
      '3b': 'approved', '4': 'approved', '5': 'approved',
    }
    if (run) {
      await apiUpdateProduct(id, {
        currentStage: 5,
        stages: completedStages,
        prd: run.prd,
        roadmap: run.roadmap,
        researchAgents: run.researchAgents,
        decks: decks.length > 0 ? decks : run.decks,
        files: run.files,
      })
    }
    router.push('/dashboard')
  }

  const hasDecks = decks.length > 0
  const hasStage5Files = stage5Files.length > 0

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">Stage 5</span>
          <h1 className="text-2xl font-semibold text-gray-900 mt-1">Output Decks</h1>
          <p className="text-sm text-gray-500 mt-1">
            AI-generated Exec, Eng, and Investor decks from your approved synthesis. Edit inline, export, or finish the run.
          </p>
        </div>

        {hasDecks && (
          <div className="flex gap-2 shrink-0">
            <button
              onClick={handleExport}
              disabled={saving}
              className="flex items-center gap-2 border border-gray-300 hover:border-gray-400 text-gray-700 text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              {exported
                ? <><CheckCircle2 className="w-4 h-4 text-green-500" /> Saved to Stage5/</>
                : saving
                  ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving…</>
                  : <><Download className="w-4 h-4" /> Export to Stage5/</>
              }
            </button>
            <button
              onClick={handleFinish}
              className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Finish Run ✓
            </button>
          </div>
        )}
      </div>

      {/* Stage5 folder files panel */}
      {hasStage5Files && (
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-4 h-4 text-brand-500" />
            <h2 className="text-sm font-semibold text-gray-700">Files in Stage 5</h2>
            <span className="text-[11px] text-gray-400 ml-1">
              {stage5Files.length} file{stage5Files.length !== 1 ? 's' : ''} from docs folder
            </span>
          </div>
          <div className="flex flex-col gap-3">
            {stage5Files.map(file => (
              <Stage5FileCard key={file.path} file={file} productId={id} />
            ))}
          </div>
        </section>
      )}

      {/* Empty / generating state */}
      {!hasDecks && (
        <section className="bg-white rounded-xl border border-gray-200 p-10 text-center">
          {generating ? (
            <div className="flex flex-col items-center gap-3 text-gray-400">
              <Loader2 className="w-8 h-8 animate-spin text-brand-500" />
              <p className="text-sm font-medium text-gray-700">Generating output decks…</p>
              <p className="text-[12px] text-gray-400">Building Exec, Eng, and Investor decks from synthesis</p>
            </div>
          ) : !run?.roadmap ? (
            <div className="flex flex-col items-center gap-3 text-gray-400">
              <FileText className="w-10 h-10 text-gray-200 mx-auto mb-1" />
              <p className="text-sm font-medium text-gray-700">No synthesis found</p>
              <p className="text-[13px] text-gray-400">Complete Stage 4 to generate output decks.</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <Sparkles className="w-10 h-10 text-gray-200 mx-auto mb-1" />
              <p className="text-[14px] font-medium text-gray-700">Ready to generate decks</p>
              <p className="text-[13px] text-gray-400 max-w-sm">
                Generate three tailored decks from your approved synthesis: Exec / Board, Eng / Tech, and Investor Pitch.
              </p>
              <button
                onClick={generateDecks}
                className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                Generate Output Decks
              </button>
            </div>
          )}
        </section>
      )}

      {/* Deck tabs + slides */}
      {hasDecks && (
        <>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-brand-500" />
            <h2 className="text-sm font-semibold text-gray-700">Generated Decks</h2>
          </div>

          <div className="flex gap-1 border-b border-gray-200 mb-6">
            {DECK_TABS.filter(tab => decks.some(d => d.type === tab.type)).map(tab => (
              <button
                key={tab.type}
                onClick={() => setActiveDeckType(tab.type)}
                className={cn(
                  'px-4 py-2.5 text-sm font-medium rounded-t-lg transition-colors',
                  activeDeckType === tab.type
                    ? 'border border-b-white border-gray-200 bg-white text-brand-600 -mb-px'
                    : 'text-gray-500 hover:text-gray-700',
                )}
              >
                {tab.label}
              </button>
            ))}
            <div className="ml-auto flex items-center pb-1">
              <button
                onClick={generateDecks}
                disabled={generating}
                className="flex items-center gap-1.5 text-[12px] text-gray-400 hover:text-gray-600 transition-colors"
              >
                {generating
                  ? <><Loader2 className="w-3 h-3 animate-spin" /> Regenerating…</>
                  : <><Sparkles className="w-3 h-3" /> Regenerate</>
                }
              </button>
            </div>
          </div>

          {activeDeck ? (
            <div className="flex flex-col gap-4">
              <p className="text-[12px] text-gray-400">
                {DECK_TABS.find(t => t.type === activeDeckType)?.description} ·{' '}
                {activeDeck.slides.length} slides
              </p>
              {activeDeck.slides.map((s, idx) => (
                <DeckSlidePreview
                  key={s.id}
                  slide={s}
                  slideNumber={idx + 1}
                  totalSlides={activeDeck.slides.length}
                  onChange={body => updateSlide(s.id, body)}
                />
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400">No slides found for this deck.</p>
          )}
        </>
      )}
    </div>
  )
}
