import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { StageId, StageStatus } from './types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  })
}

export function formatRelativeTime(iso: string, now: Date = new Date()): string {
  const then = new Date(iso)
  const diffMs = now.getTime() - then.getTime()
  const sec = Math.round(diffMs / 1000)
  if (sec < 30) return 'just now'
  if (sec < 60) return `${sec}s ago`
  const min = Math.round(sec / 60)
  if (min < 60) return `${min} min ago`
  const hr = Math.round(min / 60)
  if (hr < 24) return `${hr}h ago`
  const day = Math.round(hr / 24)
  if (day < 7) return `${day}d ago`
  return formatDate(iso)
}

/** Returns true if stageId is accessible given the current stage statuses */
export function isStageUnlocked(
  stageId: StageId,
  stages: Record<string, StageStatus>,
): boolean {
  // Approved stages are always viewable (e.g. navigating back to review results)
  if (stages[String(stageId)] === 'approved') return true
  const order: StageId[] = [1, 2, 3, '3b', 4, 5]
  const idx = order.indexOf(stageId)
  if (idx === 0) return true
  const prev = order[idx - 1]
  return stages[String(prev)] === 'approved'
}

export const STAGE_LABELS: Record<string, string> = {
  '1':  'Intake',
  '2':  'PRD Review',
  '3':  'Market Research',
  '3b': 'Research Approved',
  '4':  'Synthesis',
  '5':  'Output Decks',
}
