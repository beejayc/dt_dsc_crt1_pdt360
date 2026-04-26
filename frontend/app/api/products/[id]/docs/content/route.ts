import { NextRequest, NextResponse } from 'next/server'
import { getProduct } from '@/lib/repositories/products'
import { getProductDocs, readDocContent } from '@/lib/docs'

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params
  const filePath = req.nextUrl.searchParams.get('path')
  if (!filePath) {
    return NextResponse.json({ error: 'path query param is required' }, { status: 400 })
  }

  const product = getProduct(id)
  if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const docs = getProductDocs(product.name)
  if (!docs.found || !docs.productDir) {
    return NextResponse.json({ error: 'No docs directory for this product' }, { status: 404 })
  }

  const content = readDocContent(docs.productDir, filePath)
  if (content === null) {
    return NextResponse.json({ error: 'File not found' }, { status: 404 })
  }

  return NextResponse.json({
    content,
    name: filePath.split('/').pop() ?? filePath,
  })
}
