"use client"

import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react'
import {
  buildStagesAfterApprove, buildStagesAfterReject, nextStageId,
} from '@/lib/store'
import { apiGetProduct, apiUpdateProduct } from '@/lib/api-client'
import type { Product, StageId } from '@/lib/types'

interface RunContextValue {
  run: Product | null
  loading: boolean
  error: string | null
  updateRun: (updates: Partial<Product>) => void
  approveStage: (stageId: StageId) => StageId | null
  rejectStage: (stageId: StageId, returnTo: StageId) => void
}

const RunContext = createContext<RunContextValue>({
  run: null,
  loading: false,
  error: null,
  updateRun: () => {},
  approveStage: () => null,
  rejectStage: () => {},
})

export function RunProvider({ id, children }: { id: string; children: React.ReactNode }) {
  const [run, setRun] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Debounce persistence so rapid setState calls don't spam the API.
  const pendingSave = useRef<NodeJS.Timeout | null>(null)
  const latestRun = useRef<Product | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    apiGetProduct(id)
      .then(p => { if (!cancelled) { setRun(p); latestRun.current = p; setError(null) } })
      .catch(err => { if (!cancelled) setError(err.message ?? 'Failed to load product') })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [id])

  const persistSoon = useCallback(() => {
    if (pendingSave.current) clearTimeout(pendingSave.current)
    pendingSave.current = setTimeout(() => {
      const r = latestRun.current
      if (!r) return
      apiUpdateProduct(r.id, {
        currentStage: r.currentStage,
        stages: r.stages,
        prd: r.prd,
        roadmap: r.roadmap,
        researchAgents: r.researchAgents,
        decks: r.decks,
        files: r.files,
      }).catch(() => { /* swallow — UI already reflects local state */ })
    }, 250)
  }, [])

  const updateRun = useCallback((updates: Partial<Product>) => {
    setRun(prev => {
      if (!prev) return prev
      const next = { ...prev, ...updates, updatedAt: new Date().toISOString() }
      latestRun.current = next
      persistSoon()
      return next
    })
  }, [persistSoon])

  const approveStage = useCallback((stageId: StageId): StageId | null => {
    const next = nextStageId(stageId)
    setRun(prev => {
      if (!prev) return prev
      const stages = buildStagesAfterApprove(prev.stages, stageId)
      const updated: Product = {
        ...prev,
        stages,
        currentStage: next ?? stageId,
        updatedAt: new Date().toISOString(),
      }
      latestRun.current = updated
      persistSoon()
      return updated
    })
    return next
  }, [persistSoon])

  const rejectStage = useCallback((stageId: StageId, returnTo: StageId) => {
    setRun(prev => {
      if (!prev) return prev
      const stages = buildStagesAfterReject(prev.stages, stageId, returnTo)
      const updated: Product = {
        ...prev,
        stages,
        currentStage: returnTo,
        updatedAt: new Date().toISOString(),
      }
      latestRun.current = updated
      persistSoon()
      return updated
    })
  }, [persistSoon])

  return (
    <RunContext.Provider value={{ run, loading, error, updateRun, approveStage, rejectStage }}>
      {children}
    </RunContext.Provider>
  )
}

export function useRun() {
  return useContext(RunContext)
}
