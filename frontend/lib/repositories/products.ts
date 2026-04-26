import { getDb, slugify } from '@/lib/db'
import type {
  Product, ProductStatus, ProductSummary, StageId, StageStatus,
  ResearchAgent, Deck, UploadedFile,
} from '@/lib/types'
import { STAGE_LABELS } from '@/lib/utils'

interface ProductRow {
  id: string
  name: string
  created_at: string
  updated_at: string
  current_stage: string
  stages_json: string
  prd: string | null
  roadmap: string | null
  research_agents_json: string | null
  decks_json: string | null
  research_queries_json: string | null
}

interface FileRow {
  id: string
  product_id: string
  name: string
  file_type: string
  size_bytes: number
  uploaded_at: string
  storage_path: string | null
  is_preloaded: number
  included: number
}

function rowToProduct(row: ProductRow, files: FileRow[]): Product {
  const stages = JSON.parse(row.stages_json) as Record<string, StageStatus>
  const currentStage = parseStageId(row.current_stage)

  return {
    id: row.id,
    name: row.name,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    currentStage,
    stages,
    files: files.map(rowToFile),
    prd: row.prd ?? undefined,
    roadmap: row.roadmap ?? undefined,
    researchAgents: row.research_agents_json
      ? (JSON.parse(row.research_agents_json) as ResearchAgent[])
      : [],
    decks: row.decks_json
      ? (JSON.parse(row.decks_json) as Deck[])
      : [],
    researchQueries: row.research_queries_json
      ? (JSON.parse(row.research_queries_json) as string[])
      : undefined,
  }
}

function rowToFile(row: FileRow): UploadedFile {
  return {
    id: row.id,
    name: row.name,
    fileType: row.file_type as UploadedFile['fileType'],
    sizeBytes: row.size_bytes,
    uploadedAt: row.uploaded_at,
    storagePath: row.storage_path ?? undefined,
    isPreloaded: row.is_preloaded === 1,
    included: row.included === 1,
  }
}

function parseStageId(s: string): StageId {
  if (s === '3b') return '3b'
  const n = Number(s)
  if (n === 1 || n === 2 || n === 3 || n === 4 || n === 5) return n
  return 1
}

function deriveStatus(stages: Record<string, StageStatus>, currentStage: StageId): ProductStatus {
  const allDone = ['1', '2', '3', '3b', '4', '5'].every(
    k => stages[k] === 'approved' || stages[k] === 'locked',
  )
  if (allDone && stages['5'] === 'approved') return 'completed'
  const cur = stages[String(currentStage)]
  if (cur === 'awaiting_review' || cur === 'rejected') return 'stalled'
  return 'in_progress'
}

// ─── List ────────────────────────────────────────────────────────────────────

export function listProducts(): ProductSummary[] {
  const db = getDb()
  const rows = db
    .prepare('SELECT * FROM products ORDER BY updated_at DESC')
    .all() as ProductRow[]

  return rows.map(row => {
    const stages = JSON.parse(row.stages_json) as Record<string, StageStatus>
    const currentStage = parseStageId(row.current_stage)
    return {
      id: row.id,
      name: row.name,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      currentStage,
      status: deriveStatus(stages, currentStage),
      stageLabel: STAGE_LABELS[String(currentStage)] ?? 'Unknown',
    }
  })
}

// ─── Get one ─────────────────────────────────────────────────────────────────

export function getProduct(id: string): Product | null {
  const db = getDb()
  const row = db.prepare('SELECT * FROM products WHERE id = ?').get(id) as ProductRow | undefined
  if (!row) return null
  const files = db
    .prepare('SELECT * FROM files WHERE product_id = ? ORDER BY uploaded_at ASC')
    .all(id) as FileRow[]
  return rowToProduct(row, files)
}

// ─── Create ──────────────────────────────────────────────────────────────────

export interface CreateProductInput {
  name: string
  cloneFromId?: string
}

export class DuplicateNameError extends Error {
  constructor(public name: string) {
    super(`A product named "${name}" already exists`)
    this.name = 'DuplicateNameError'
  }
}

export function createProduct(input: CreateProductInput): Product {
  const db = getDb()
  const name = input.name.trim()
  if (!name) throw new Error('Name is required')

  const id = slugify(name)
  if (!id) throw new Error('Name must contain alphanumeric characters')

  const existing = db.prepare('SELECT id FROM products WHERE id = ? OR name = ?').get(id, name)
  if (existing) throw new DuplicateNameError(name)

  const now = new Date().toISOString()

  let prd: string | null = null
  let roadmap: string | null = null
  let researchAgents: ResearchAgent[] = []
  let decks: Deck[] = []

  if (input.cloneFromId) {
    const source = getProduct(input.cloneFromId)
    if (source) {
      prd = source.prd ?? null
      roadmap = source.roadmap ?? null
      researchAgents = source.researchAgents
      decks = source.decks
    }
  }

  // Initial stage state — only Stage 1 is in_progress
  const stages: Record<string, StageStatus> = {
    '1': 'in_progress',
    '2': 'locked',
    '3': 'locked',
    '3b': 'locked',
    '4': 'locked',
    '5': 'locked',
  }

  db.prepare(`
    INSERT INTO products (
      id, name, created_at, updated_at, current_stage, stages_json,
      prd, roadmap, research_agents_json, decks_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id, name, now, now, '1', JSON.stringify(stages),
    prd, roadmap, JSON.stringify(researchAgents), JSON.stringify(decks),
  )

  // If cloning, also copy non-preloaded files (preloaded files re-resolve from disk per product)
  if (input.cloneFromId) {
    const sourceFiles = db
      .prepare('SELECT * FROM files WHERE product_id = ?')
      .all(input.cloneFromId) as FileRow[]
    const insertFile = db.prepare(`
      INSERT INTO files (id, product_id, name, file_type, size_bytes, uploaded_at, storage_path, is_preloaded, included)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)
    for (const f of sourceFiles) {
      insertFile.run(
        crypto.randomUUID(), id, f.name, f.file_type, f.size_bytes, now,
        f.storage_path, f.is_preloaded, f.included,
      )
    }
  }

  return getProduct(id)!
}

// ─── Update ──────────────────────────────────────────────────────────────────

export type ProductUpdate = Partial<Omit<Product, 'id' | 'createdAt' | 'name'>>

export function updateProduct(id: string, updates: ProductUpdate): Product | null {
  const db = getDb()
  const existing = getProduct(id)
  if (!existing) return null

  const merged = { ...existing, ...updates, updatedAt: new Date().toISOString() }

  db.prepare(`
    UPDATE products SET
      updated_at = ?,
      current_stage = ?,
      stages_json = ?,
      prd = ?,
      roadmap = ?,
      research_agents_json = ?,
      decks_json = ?,
      research_queries_json = ?
    WHERE id = ?
  `).run(
    merged.updatedAt,
    String(merged.currentStage),
    JSON.stringify(merged.stages),
    merged.prd ?? null,
    merged.roadmap ?? null,
    JSON.stringify(merged.researchAgents),
    JSON.stringify(merged.decks),
    merged.researchQueries ? JSON.stringify(merged.researchQueries) : null,
    id,
  )

  return getProduct(id)
}

// ─── Delete ──────────────────────────────────────────────────────────────────

export function deleteProduct(id: string): boolean {
  const db = getDb()
  const result = db.prepare('DELETE FROM products WHERE id = ?').run(id)
  return result.changes > 0
}
