import type { Product, ProductSummary } from '@/lib/types'
import type { ProductUpdate as RepoProductUpdate } from '@/lib/repositories/products'

// Re-export for convenience — keeps client code agnostic of repo paths.
export type { ProductUpdate } from '@/lib/repositories/products'

// ─── Docs types (mirrors lib/docs.ts) ────────────────────────────────────────

export interface DocFile {
  name: string
  path: string
  ext: string
  sizeBytes: number
}

export interface ProductDocs {
  found: boolean
  productDir: string | null
  productDirName: string | null
  stage1: DocFile[]   // raw input materials
  stage2: DocFile[]   // PRD draft + approved
  stage3: DocFile[]   // market research docs
  stage4: DocFile[]   // synthesis output
  stage5: DocFile[]   // deck output
}

export class ApiError extends Error {
  constructor(message: string, public status: number, public code?: string) {
    super(message)
    this.name = 'ApiError'
  }
}

async function asJson<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new ApiError(
      data.error ?? `Request failed with ${res.status}`,
      res.status,
      data.code,
    )
  }
  return data as T
}

export async function apiListProducts(): Promise<ProductSummary[]> {
  const res = await fetch('/api/products', { cache: 'no-store' })
  const data = await asJson<{ products: ProductSummary[] }>(res)
  return data.products
}

export async function apiGetProduct(id: string): Promise<Product> {
  const res = await fetch(`/api/products/${id}`, { cache: 'no-store' })
  const data = await asJson<{ product: Product }>(res)
  return data.product
}

export async function apiCreateProduct(name: string, cloneFromId?: string): Promise<Product> {
  const res = await fetch('/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, cloneFromId }),
  })
  const data = await asJson<{ product: Product }>(res)
  return data.product
}

export async function apiUpdateProduct(id: string, updates: RepoProductUpdate): Promise<Product> {
  const res = await fetch(`/api/products/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  })
  const data = await asJson<{ product: Product }>(res)
  return data.product
}

export async function apiDeleteProduct(id: string): Promise<void> {
  const res = await fetch(`/api/products/${id}`, { method: 'DELETE' })
  await asJson<{ ok: true }>(res)
}

// ─── Docs API ─────────────────────────────────────────────────────────────────

export async function apiGetProductDocs(id: string): Promise<ProductDocs> {
  const res = await fetch(`/api/products/${id}/docs`, { cache: 'no-store' })
  const data = await asJson<{ docs: ProductDocs }>(res)
  return data.docs
}

export async function apiReadDocContent(id: string, filePath: string): Promise<string> {
  const res = await fetch(
    `/api/products/${id}/docs/content?path=${encodeURIComponent(filePath)}`,
    { cache: 'no-store' },
  )
  const data = await asJson<{ content: string }>(res)
  return data.content
}

/** Returns a URL that streams the raw file bytes (PDF, PNG, etc.) */
export function apiGetDocFileUrl(id: string, filePath: string): string {
  return `/api/products/${id}/docs/file?path=${encodeURIComponent(filePath)}`
}

export async function apiWriteDocFile(
  id: string,
  filePath: string,
  content: string,
): Promise<void> {
  const res = await fetch(`/api/products/${id}/docs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ path: filePath, content }),
  })
  await asJson<{ ok: true }>(res)
}

export async function apiUploadResources(id: string, files: File[]): Promise<DocFile[]> {
  const formData = new FormData()
  for (const file of files) formData.append('files', file)
  const res = await fetch(`/api/products/${id}/upload`, { method: 'POST', body: formData })
  const data = await asJson<{ saved: DocFile[] }>(res)
  return data.saved
}

export async function apiRunAgent(
  id: string,
  agent: string,
  query?: string,
): Promise<{ logs: string[]; output: string }> {
  const res = await fetch(`/api/products/${id}/run-agent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ agent, query }),
  })
  return asJson<{ ok: true; logs: string[]; output: string }>(res)
}

export async function apiGenerateResearchQueries(id: string): Promise<string[]> {
  const res = await fetch(`/api/products/${id}/gen-research-queries`, { method: 'POST' })
  const data = await asJson<{ queries: string[] }>(res)
  return data.queries
}
