import { type NextRequest, NextResponse } from 'next/server'
import path from 'node:path'
import fs from 'node:fs'
import { getProduct } from '@/lib/repositories/products'
import { ensureProductDocsDir } from '@/lib/docs'

export const runtime = 'nodejs'

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params
  const product = getProduct(id)
  if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  let formData: FormData
  try {
    formData = await req.formData()
  } catch {
    return NextResponse.json({ error: 'Invalid form data' }, { status: 400 })
  }

  const files = formData.getAll('files') as File[]
  if (!files.length) return NextResponse.json({ error: 'No files provided' }, { status: 400 })

  const { dirPath } = ensureProductDocsDir(product.name)
  const stage1Dir = path.join(dirPath, 'Stage1')
  if (!fs.existsSync(stage1Dir)) fs.mkdirSync(stage1Dir, { recursive: true })

  const saved: Array<{ name: string; path: string; ext: string; sizeBytes: number }> = []

  for (const file of files) {
    const safeName = path.basename(file.name)
    const dest = path.join(stage1Dir, safeName)
    const buffer = Buffer.from(await file.arrayBuffer())
    fs.writeFileSync(dest, buffer)
    saved.push({
      name: safeName,
      path: `Stage1/${safeName}`,
      ext: path.extname(safeName).slice(1).toLowerCase(),
      sizeBytes: buffer.length,
    })
  }

  return NextResponse.json({ saved })
}
