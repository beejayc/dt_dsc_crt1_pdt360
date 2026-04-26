"use client"

import { use, useEffect, useState, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'
import {
  FileText, File, Image, Presentation, CheckSquare, Square,
  FolderOpen, Loader2, Plus, RefreshCw, ArrowRight, Upload,
  Bot, ChevronDown, ChevronUp, X,
} from 'lucide-react'
import { useRun } from '@/context/RunProvider'
import {
  apiGetProductDocs, apiUploadResources, apiRunAgent,
  type DocFile, type ProductDocs,
} from '@/lib/api-client'
import { formatBytes, cn } from '@/lib/utils'

function FileIcon({ ext, className }: { ext: string; className?: string }) {
  const cls = cn('w-4 h-4 shrink-0', className)
  if (ext === 'pdf') return <FileText className={cn(cls, 'text-red-400')} />
  if (ext === 'docx' || ext === 'doc') return <FileText className={cn(cls, 'text-sky-400')} />
  if (ext === 'pptx' || ext === 'ppt') return <Presentation className={cn(cls, 'text-orange-400')} />
  if (ext === 'md' || ext === 'markdown') return <FileText className={cn(cls, 'text-blue-400')} />
  if (['png', 'jpg', 'jpeg', 'gif', 'webp'].includes(ext))
    return <Image className={cn(cls, 'text-purple-400')} />
  return <File className={cn(cls, 'text-gray-400')} />
}

function SelectableFile({
  file,
  selected,
  onToggle,
}: {
  file: DocFile
  selected: boolean
  onToggle: () => void
}) {
  return (
    <li
      onClick={onToggle}
      className={cn(
        'flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors border',
        selected
          ? 'bg-brand-50 border-brand-200'
          : 'bg-white border-gray-100 hover:bg-gray-50',
      )}
    >
      <span className="shrink-0 text-brand-500">
        {selected
          ? <CheckSquare className="w-4 h-4" />
          : <Square className="w-4 h-4 text-gray-300" />}
      </span>
      <FileIcon ext={file.ext} />
      <span className={cn('flex-1 text-[13px] truncate', selected ? 'text-gray-800' : 'text-gray-500')}>
        {file.name}
      </span>
      <span className="text-[11px] text-gray-400 shrink-0">{formatBytes(file.sizeBytes)}</span>
    </li>
  )
}

export default function Stage1Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { approveStage } = useRun()

  const [docs, setDocs] = useState<ProductDocs | null>(null)
  const [docsLoading, setDocsLoading] = useState(true)
  const [selectedPaths, setSelectedPaths] = useState<Set<string>>(new Set())

  const [showUpload, setShowUpload] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [agentRunning, setAgentRunning] = useState(false)
  const [agentLogs, setAgentLogs] = useState<string[]>([])
  const [showLogs, setShowLogs] = useState(false)

  const loadDocs = useCallback(() => {
    setDocsLoading(true)
    return apiGetProductDocs(id)
      .then(d => {
        setDocs(d)
        setSelectedPaths(new Set(d.stage1.map(f => f.path)))
      })
      .catch(() => setDocs(null))
      .finally(() => setDocsLoading(false))
  }, [id])

  useEffect(() => { loadDocs() }, [loadDocs])

  const toggleFile = useCallback((path: string) => {
    setSelectedPaths(prev => {
      const next = new Set(prev)
      if (next.has(path)) next.delete(path)
      else next.add(path)
      return next
    })
  }, [])

  async function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return
    setUploading(true)
    try {
      await apiUploadResources(id, Array.from(fileList))
      await loadDocs()
      setShowUpload(false)
    } catch (err) {
      console.error('Upload failed', err)
    } finally {
      setUploading(false)
    }
  }

  async function handleRunIntakeAgent() {
    setAgentRunning(true)
    setAgentLogs([])
    setShowLogs(true)
    try {
      const { logs } = await apiRunAgent(id, 'product-insight-extractor')
      for (const log of logs) {
        await new Promise(r => setTimeout(r, 350))
        setAgentLogs(prev => [...prev, log])
      }
      await loadDocs()
    } catch (err) {
      setAgentLogs(prev => [...prev, `Error: ${err instanceof Error ? err.message : 'Agent failed'}`])
    } finally {
      setAgentRunning(false)
    }
  }

  function handleProceed() {
    approveStage(1)
    router.push(`/run/${id}/stage/2`)
  }

  const resources = docs?.stage1 ?? []

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <div className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">Stage 1</span>
        <h1 className="text-2xl font-semibold text-gray-900 mt-1">Intake</h1>
        <p className="text-sm text-gray-500 mt-1">
          Review pre-loaded source materials. Select what to include, add more if needed,
          then proceed to PRD Review.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {/* Pre-loaded Resources */}
        <section className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <FolderOpen className="w-4 h-4 text-brand-500" />
            <h2 className="text-sm font-semibold text-gray-700">Source Materials</h2>
            {docs?.productDirName && (
              <span className="ml-auto text-[11px] font-mono text-gray-400 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded">
                docs/{docs.productDirName}/Stage1/
              </span>
            )}
          </div>

          {docsLoading ? (
            <div className="flex items-center gap-2 text-sm text-gray-400 py-4">
              <Loader2 className="w-4 h-4 animate-spin" />
              Scanning docs folder…
            </div>
          ) : resources.length === 0 ? (
            <p className="text-[13px] text-gray-400 italic py-2">
              No resources yet. Upload files below to get started.
            </p>
          ) : (
            <>
              <p className="text-[12px] text-gray-400 mb-3">
                Select the source materials to include as context for the PRD.
              </p>
              <ul className="flex flex-col gap-1.5">
                {resources.map(file => (
                  <SelectableFile
                    key={file.path}
                    file={file}
                    selected={selectedPaths.has(file.path)}
                    onToggle={() => toggleFile(file.path)}
                  />
                ))}
              </ul>
              <p className="text-[11px] text-gray-400 mt-3">
                {selectedPaths.size} of {resources.length} files selected
              </p>
            </>
          )}

          {/* Add / Rerun actions */}
          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-4 flex-wrap">
            <button
              onClick={() => setShowUpload(v => !v)}
              className="flex items-center gap-2 text-sm text-brand-600 hover:text-brand-800 font-medium transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Resources
            </button>
            {resources.length > 0 && (
              <button
                onClick={() => loadDocs()}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Refresh
              </button>
            )}
            {resources.length > 0 && (
              <button
                onClick={handleRunIntakeAgent}
                disabled={agentRunning}
                className={cn(
                  'ml-auto flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-colors',
                  agentRunning
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-brand-600 hover:bg-brand-700 text-white',
                )}
              >
                {agentRunning ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Running Agent…
                  </>
                ) : (
                  <>
                    <Bot className="w-4 h-4" />
                    Run Intake Agent
                  </>
                )}
              </button>
            )}
          </div>

          {/* Upload zone */}
          {showUpload && (
            <div className="mt-4">
              <div
                onDragOver={e => { e.preventDefault(); setDragOver(true) }}
                onDragLeave={() => setDragOver(false)}
                onDrop={e => {
                  e.preventDefault()
                  setDragOver(false)
                  handleFiles(e.dataTransfer.files)
                }}
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                  'border-2 border-dashed rounded-lg px-6 py-10 text-center cursor-pointer transition-colors',
                  dragOver
                    ? 'border-brand-500 bg-brand-50'
                    : 'border-gray-200 hover:border-brand-300 bg-gray-50',
                )}
              >
                {uploading ? (
                  <div className="flex flex-col items-center gap-2">
                    <Loader2 className="w-8 h-8 text-brand-400 animate-spin" />
                    <p className="text-sm text-gray-500">Uploading…</p>
                  </div>
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-gray-300 mx-auto mb-3" />
                    <p className="text-sm text-gray-600">
                      <span className="font-medium text-brand-600">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-gray-400 mt-1">PPTX · PDF · MD · PNG · JPEG · DOCX</p>
                  </>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept=".pptx,.pdf,.md,.png,.jpg,.jpeg,.docx,.txt"
                  className="hidden"
                  onChange={e => handleFiles(e.target.files)}
                />
              </div>
            </div>
          )}
        </section>

        {/* Agent log window */}
        {(agentLogs.length > 0 || agentRunning) && (
          <section className="bg-gray-950 rounded-xl border border-gray-800 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-800">
              <div className="flex items-center gap-2">
                <Bot className="w-3.5 h-3.5 text-brand-400" />
                <span className="text-[12px] font-medium text-gray-300">product-insight-extractor</span>
                {agentRunning && (
                  <span className="text-[11px] text-brand-400 flex items-center gap-1">
                    <Loader2 className="w-3 h-3 animate-spin" /> running
                  </span>
                )}
                {!agentRunning && agentLogs.length > 0 && (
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
                {agentRunning && (
                  <div className="flex items-center gap-2 text-gray-500">
                    <span className="text-gray-600 shrink-0">›</span>
                    <span className="animate-pulse">_</span>
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {/* Action bar */}
        <div className="flex items-center justify-end border-t border-gray-100 pt-4">
          <button
            onClick={handleProceed}
            className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-medium text-sm px-6 py-2.5 rounded-lg transition-colors"
          >
            Proceed to PRD Review
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
