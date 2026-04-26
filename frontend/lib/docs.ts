import path from 'node:path'
import fs from 'node:fs'

// Docs root is ../docs relative to the Next.js frontend working directory
export const DOCS_ROOT = path.join(process.cwd(), '..', 'docs')

export interface DocFile {
  name: string
  path: string       // relative path from product docs dir root  (e.g. "Stage1/foo.md")
  ext: string        // without dot, lowercase
  sizeBytes: number
}

export interface ProductDocs {
  found: boolean
  productDir: string | null      // absolute path
  productDirName: string | null  // folder name as it appears on disk (e.g. "PlantDashboard")
  stage1: DocFile[]   // raw input materials
  stage2: DocFile[]   // PRD draft + approved
  stage3: DocFile[]   // market research docs
  stage4: DocFile[]   // synthesis output
  stage5: DocFile[]   // deck output
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
}

export function findProductDocsDir(
  productName: string,
): { dirPath: string; dirName: string } | null {
  if (!fs.existsSync(DOCS_ROOT)) return null
  const targetSlug = slugify(productName)

  let entries: fs.Dirent[]
  try {
    entries = fs.readdirSync(DOCS_ROOT, { withFileTypes: true })
  } catch {
    return null
  }

  for (const entry of entries) {
    if (!entry.isDirectory()) continue
    if (slugify(entry.name) === targetSlug) {
      return { dirPath: path.join(DOCS_ROOT, entry.name), dirName: entry.name }
    }
  }
  return null
}

function listDir(dir: string, prefix: string): DocFile[] {
  if (!fs.existsSync(dir)) return []
  try {
    return fs.readdirSync(dir, { withFileTypes: true })
      .filter(e => e.isFile())
      .map(e => {
        const abs = path.join(dir, e.name)
        const stat = fs.statSync(abs)
        return {
          name: e.name,
          path: `${prefix}/${e.name}`,
          ext: path.extname(e.name).slice(1).toLowerCase(),
          sizeBytes: stat.size,
        }
      })
  } catch {
    return []
  }
}

export function getProductDocs(productName: string): ProductDocs {
  const match = findProductDocsDir(productName)
  if (!match) {
    return {
      found: false, productDir: null, productDirName: null,
      stage1: [], stage2: [], stage3: [], stage4: [], stage5: [],
    }
  }

  const { dirPath, dirName } = match
  return {
    found: true,
    productDir: dirPath,
    productDirName: dirName,
    stage1: listDir(path.join(dirPath, 'Stage1'), 'Stage1'),
    stage2: listDir(path.join(dirPath, 'Stage2'), 'Stage2'),
    stage3: listDir(path.join(dirPath, 'Stage3'), 'Stage3'),
    stage4: listDir(path.join(dirPath, 'Stage4'), 'Stage4'),
    stage5: listDir(path.join(dirPath, 'Stage5'), 'Stage5'),
  }
}

export function ensureProductDocsDir(productName: string): { dirPath: string; dirName: string } {
  const existing = findProductDocsDir(productName)
  if (existing) return existing
  if (!fs.existsSync(DOCS_ROOT)) fs.mkdirSync(DOCS_ROOT, { recursive: true })
  const dirName = productName.trim().replace(/[^a-zA-Z0-9._-]/g, '-').replace(/-+/g, '-')
  const dirPath = path.join(DOCS_ROOT, dirName)
  for (const sub of ['Stage1', 'Stage2', 'Stage3', 'Stage4', 'Stage5']) {
    fs.mkdirSync(path.join(dirPath, sub), { recursive: true })
  }
  return { dirPath, dirName }
}

export function readDocContent(productDir: string, relativePath: string): string | null {
  const absPath = path.resolve(path.join(productDir, relativePath))
  if (!absPath.startsWith(path.resolve(productDir))) return null   // path traversal guard
  if (!fs.existsSync(absPath)) return null
  try {
    return fs.readFileSync(absPath, 'utf-8')
  } catch {
    return null
  }
}

export function writeDocContent(
  productDir: string,
  relativePath: string,
  content: string,
): void {
  const absPath = path.resolve(path.join(productDir, relativePath))
  if (!absPath.startsWith(path.resolve(productDir))) {
    throw new Error('Path traversal not allowed')
  }
  const dir = path.dirname(absPath)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(absPath, content, 'utf-8')
}
