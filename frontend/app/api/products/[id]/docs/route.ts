import { NextRequest, NextResponse } from 'next/server'
import { getProduct } from '@/lib/repositories/products'
import { getProductDocs, writeDocContent } from '@/lib/docs'

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params
  const product = getProduct(id)
  if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const docs = getProductDocs(product.name)
  return NextResponse.json({ docs })
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params
  const product = getProduct(id)
  if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const body = await req.json().catch(() => null)
  if (!body || typeof body.path !== 'string' || typeof body.content !== 'string') {
    return NextResponse.json({ error: 'Body must contain { path, content }' }, { status: 400 })
  }

  const docs = getProductDocs(product.name)
  if (!docs.found || !docs.productDir) {
    return NextResponse.json({ error: 'No docs directory for this product' }, { status: 404 })
  }

  try {
    writeDocContent(docs.productDir, body.path, body.content)
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Write failed' },
      { status: 500 },
    )
  }
}
