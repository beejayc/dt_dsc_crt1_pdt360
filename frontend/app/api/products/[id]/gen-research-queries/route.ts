import { type NextRequest, NextResponse } from 'next/server'
import { getProduct, updateProduct } from '@/lib/repositories/products'

export const runtime = 'nodejs'

function generateQueriesFromPrd(prd: string, productName: string): string[] {
  // Extract technology terms from PRD
  const techKeywords = [
    'SAP', 'Power BI', 'Azure', 'Machine Learning', 'AI', 'Python', 'React',
    'dashboard', 'analytics', 'inventory', 'supply chain', 'manufacturing',
    'IoT', 'cloud', 'anomaly detection', 'forecasting', 'automation', 'ERP',
    'API', 'real-time', 'ML', 'NLP',
  ]
  const foundTech = techKeywords.filter(k => prd.toLowerCase().includes(k.toLowerCase()))
  const techStr = foundTech.slice(0, 3).join(' ') || productName

  // Extract domain
  const domainMap: Record<string, string> = {
    'manufacturing': 'manufacturing operations',
    'supply chain': 'supply chain management',
    'inventory': 'inventory management',
    'healthcare': 'healthcare operations',
    'finance': 'financial operations',
    'retail': 'retail analytics',
    'logistics': 'logistics and distribution',
    'automotive': 'automotive manufacturing',
    'production': 'production operations',
    'plant': 'plant operations',
  }
  const foundDomain = Object.entries(domainMap).find(([k]) =>
    prd.toLowerCase().includes(k),
  )
  const domain = foundDomain ? foundDomain[1] : 'enterprise software'

  // Extract core problem verb (anomaly, alert, detect, forecast, automate)
  const problemVerbs = ['anomaly detection', 'alerting', 'forecasting', 'automation', 'intelligence', 'monitoring', 'analytics']
  const foundProblem = problemVerbs.find(v => prd.toLowerCase().includes(v)) ?? 'analytics'

  return [
    `${techStr} ${foundProblem} tutorial implementation guide`,
    `${domain} ${foundProblem} whitepaper case study research OR implementation`,
    `${productName} alternatives competitors comparison ${domain} market analysis`,
  ]
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params
  const product = getProduct(id)
  if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const prd = product.prd ?? ''
  const queries = generateQueriesFromPrd(prd, product.name)

  updateProduct(id, { researchQueries: queries })

  return NextResponse.json({ queries })
}
