// ─── Stage & Product ─────────────────────────────────────────────────────────

export type StageId = 1 | 2 | 3 | '3b' | 4 | 5

export type StageStatus = 'locked' | 'pending' | 'in_progress' | 'awaiting_review' | 'approved' | 'rejected'

export interface PipelineStage {
  id: StageId
  label: string
  status: StageStatus
}

/**
 * Product is the top-level entity. Its `name` is the user-visible unique
 * identifier; `id` is a slugified, URL-safe form derived from the name.
 * Each Product owns one pipeline run (PRD, research, roadmap, decks).
 */
export interface Product {
  id: string             // slug derived from name (URL-safe, unique)
  name: string           // human-readable, unique
  createdAt: string      // ISO string
  updatedAt: string
  currentStage: StageId
  stages: Record<string, StageStatus>
  files: UploadedFile[]
  prd?: string
  roadmap?: string
  researchQueries?: string[]
  researchAgents: ResearchAgent[]
  decks: Deck[]
}

/** @deprecated Use Product. Kept temporarily for stage pages awaiting migration. */
export type PipelineRun = Product

// ─── Intake ──────────────────────────────────────────────────────────────────

export type FileType = 'video' | 'transcript' | 'pptx' | 'pdf' | 'image' | 'markdown' | 'docx' | 'other'

export interface UploadedFile {
  id: string
  name: string
  fileType: FileType
  sizeBytes: number
  uploadedAt: string
  storagePath?: string
  isPreloaded?: boolean
  included?: boolean
}

export interface VideoInput {
  type: 'url' | 'transcript'
  value: string
}

// ─── Research ────────────────────────────────────────────────────────────────

export type AgentStatus = 'pending' | 'running' | 'complete' | 'error'

export type AgentId = 'industry-trends' | 'competitor-scan' | 'youtube-research' | 'white-papers' | 'case-studies'

export interface ResearchAgent {
  id: AgentId
  label: string
  status: AgentStatus
  logs: string[]
  findings: ResearchFinding[]
}

export type Confidence = 'high' | 'medium' | 'low'

export interface ResearchFinding {
  id: string
  agentId: AgentId
  claim: string
  source: string
  sourceUrl?: string
  confidence: Confidence
  relevance: string
  included: boolean
}

// ─── Decks ───────────────────────────────────────────────────────────────────

export type DeckType = 'exec' | 'eng' | 'investor'

export type SlideType = 'title' | 'content' | 'bullets' | 'table' | 'chart' | 'closing'

export interface DeckSlide {
  id: string
  index: number
  type: SlideType
  title: string
  body: string
}

export interface Deck {
  id: string
  type: DeckType
  label: string
  slides: DeckSlide[]
}

// ─── Dashboard ───────────────────────────────────────────────────────────────

export type ProductStatus = 'in_progress' | 'completed' | 'stalled'

export interface ProductSummary {
  id: string
  name: string
  createdAt: string
  updatedAt: string
  currentStage: StageId
  status: ProductStatus
  stageLabel: string
}

/** @deprecated Use ProductStatus / ProductSummary. */
export type RunStatus = ProductStatus
/** @deprecated */
export type RunSummary = ProductSummary
