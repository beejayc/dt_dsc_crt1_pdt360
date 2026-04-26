import { NextResponse } from 'next/server'
import {
  listProducts, createProduct, DuplicateNameError,
} from '@/lib/repositories/products'

export const runtime = 'nodejs'

export async function GET() {
  const products = listProducts()
  return NextResponse.json({ products })
}

export async function POST(req: Request) {
  let body: { name?: string; cloneFromId?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const name = (body.name ?? '').trim()
  if (!name) {
    return NextResponse.json({ error: 'Name is required' }, { status: 400 })
  }

  try {
    const product = createProduct({ name, cloneFromId: body.cloneFromId })
    return NextResponse.json({ product }, { status: 201 })
  } catch (err) {
    if (err instanceof DuplicateNameError) {
      return NextResponse.json({ error: err.message, code: 'duplicate_name' }, { status: 409 })
    }
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 400 })
  }
}
