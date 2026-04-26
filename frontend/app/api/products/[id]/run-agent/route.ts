import { type NextRequest, NextResponse } from 'next/server'
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { getProduct } from '@/lib/repositories/products'
import { ensureProductDocsDir, writeDocContent } from '@/lib/docs'

export const runtime = 'nodejs'

function spawnClaude(
  args: string[],
  opts: { cwd: string; timeoutMs: number; maxBuffer: number },
): Promise<{ stdout: string; stderr: string }> {
  return new Promise((resolve, reject) => {
    const proc = spawn('claude', args, {
      cwd: opts.cwd,
      env: process.env,
      stdio: ['ignore', 'pipe', 'pipe'],  // close stdin so claude doesn't wait for input
    })

    let stdout = ''
    let stderr = ''

    proc.stdout.on('data', (chunk: Buffer) => { stdout += chunk.toString() })
    proc.stderr.on('data', (chunk: Buffer) => { stderr += chunk.toString() })

    const timer = setTimeout(() => {
      proc.kill('SIGTERM')
      reject(Object.assign(new Error(`Agent timed out after ${opts.timeoutMs / 1000}s`), { stderr, stdout }))
    }, opts.timeoutMs)

    proc.on('close', (code) => {
      clearTimeout(timer)
      if (code === 0) {
        resolve({ stdout, stderr })
      } else {
        reject(Object.assign(
          new Error(`Agent exited with code ${code}`),
          { stderr, stdout, code },
        ))
      }
    })

    proc.on('error', (err) => {
      clearTimeout(timer)
      reject(err)
    })
  })
}

// Agents dir is ../../.claude/agents/ relative to frontend/
const AGENTS_DIR = path.join(process.cwd(), '..', '..', '.claude', 'agents')

function readAgentSystemPrompt(agentName: string): string {
  const filePath = path.join(AGENTS_DIR, `${agentName}.md`)
  if (!fs.existsSync(filePath)) return ''
  const content = fs.readFileSync(filePath, 'utf-8')
  return content.replace(/^---[\s\S]*?---\n/, '').trim()
}

// ─── Simulated logs for non-insight-extractor agents ─────────────────────────

const AGENT_LOGS: Record<string, string[]> = {
  'youtube-research-reporter': [
    'Initializing youtube-research-reporter...',
    'Parsing search query...',
    'Searching YouTube for relevant educational content...',
    'Ranking top videos by relevance and view count...',
    'Extracting key insights from video transcripts...',
    'Compiling YouTube research report...',
    'Done — YouTube research complete.',
  ],
  'research-synthesizer': [
    'Initializing research-synthesizer...',
    'Parsing search query...',
    'Searching for whitepapers, case studies, and industry reports...',
    'Analyzing content for domain relevance...',
    'Synthesizing findings across sources...',
    'Compiling consolidated research report...',
    'Done — Research synthesis complete.',
  ],
  'competitor-analyzer': [
    'Initializing competitor-analyzer...',
    'Parsing search query...',
    'Identifying direct and adjacent competitors...',
    'Analyzing product capabilities and market positioning...',
    'Extracting differentiators and gaps...',
    'Compiling competitor analysis report...',
    'Done — Competitor analysis complete.',
  ],
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params
  const product = getProduct(id)
  if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const body = await req.json().catch(() => ({}))
  const agent = body.agent as string
  const query = (body.query as string | undefined) ?? ''

  if (!agent) return NextResponse.json({ error: 'agent is required' }, { status: 400 })

  const productName = product.name

  // ── product-insight-extractor: real Claude invocation ─────────────────────
  if (agent === 'product-insight-extractor') {
    const { dirPath } = ensureProductDocsDir(productName)
    const resourcesDir = path.join(dirPath, 'resources')

    const resourceFiles = fs.existsSync(resourcesDir)
      ? fs.readdirSync(resourcesDir, { withFileTypes: true })
          .filter(e => e.isFile())
          .map(e => e.name)
      : []

    const systemPrompt = readAgentSystemPrompt('product-insight-extractor')

    const userPrompt = [
      `Product name: ${productName}`,
      `Product docs directory: ${dirPath}`,
      ``,
      `Source materials are in: ${resourcesDir}`,
      ``,
      `Files available:`,
      ...resourceFiles.map(f => `  - ${f}`),
      ``,
      `Read each source file in resources/, extract all product-relevant information, and generate a comprehensive structured PRD in Markdown.`,
      `Output ONLY the PRD markdown — no preamble, no explanation.`,
    ].join('\n')

    const logs: string[] = [
      'Initializing product-insight-extractor...',
      `Found ${resourceFiles.length} source file(s): ${resourceFiles.join(', ') || 'none'}`,
      'Invoking claude product-insight-extractor agent...',
      'Reading source materials...',
      'Extracting requirements, user pain points, and business context...',
      'Structuring PRD sections...',
      'Generating acceptance criteria and success metrics...',
    ]

    let output = ''
    try {
      const result = await spawnClaude(
        [
          '-p', userPrompt,
          ...(systemPrompt ? ['--system-prompt', systemPrompt] : []),
          '--tools', 'Read',
          '--add-dir', dirPath,
          '--dangerously-skip-permissions',
          '--output-format', 'text',
        ],
        { cwd: dirPath, timeoutMs: 180_000, maxBuffer: 10 * 1024 * 1024 },
      )
      output = result.stdout.trim()
    } catch (err: unknown) {
      const e = err as { message?: string; stderr?: string; stdout?: string; code?: number | string }
      const detail = (e.stderr?.trim() || e.message || String(err)).slice(0, 400)
      console.error('[run-agent] product-insight-extractor failed:', detail)
      logs.push(`Error: ${detail}`)
      return NextResponse.json({ ok: false, logs, output: e.stdout?.trim() ?? '' }, { status: 500 })
    }

    // Write PRD draft to Stage1/
    const filename = `${productName.replace(/\s+/g, '')}_current.md`
    writeDocContent(dirPath, `Stage1/${filename}`, output)
    logs.push(`Writing Stage1/${filename}...`)
    logs.push('Done — PRD draft ready for PM review.')

    return NextResponse.json({ ok: true, logs, output })
  }

  // ── Other agents: simulated ────────────────────────────────────────────────
  const logs = (AGENT_LOGS[agent] ?? ['Running agent...', 'Done.']).map(l =>
    l.replace('{ProductName}', productName.replace(/\s+/g, '')),
  )

  let output = ''

  if (agent === 'youtube-research-reporter') {
    output = `# YouTube Research Report\n\n**Query:** ${query}\n**Agent:** youtube-research-reporter\n\n> _Agent simulation — connect real youtube-research-reporter to populate from live YouTube search._\n\n## Top Videos Found\n\n### 1. [Video Title Placeholder]\n- **Channel:** ...\n- **Views:** ...\n- **Key insight:** ${query.split(' ').slice(0, 4).join(' ')} fundamentals explained\n\n### 2. [Video Title Placeholder]\n- **Channel:** ...\n- **Key insight:** Industry best practices for ${productName}\n\n## Synthesized Insights\n\n- **Insight 1:** Core concept relevant to query\n- **Insight 2:** Industry best practice observed across top videos\n- **Insight 3:** Common implementation patterns\n\n## Recommended Resources\n\n- Resource A\n- Resource B\n`
  } else if (agent === 'research-synthesizer') {
    output = `# Research Synthesis Report\n\n**Query:** ${query}\n**Agent:** research-synthesizer\n\n> _Agent simulation — connect real research-synthesizer for live whitepaper/case study search._\n\n## Whitepapers & Reports\n\n### Key Findings\n\n- **Finding 1:** Industry adoption patterns for ${productName.toLowerCase()}\n- **Finding 2:** Technical architecture best practices\n- **Finding 3:** ROI benchmarks from comparable implementations\n\n## Case Studies\n\n### Case Study 1 — Enterprise Implementation\n- **Company:** [Fortune 500 manufacturer]\n- **Outcome:** 30% reduction in manual effort\n- **Technology:** Relevant tech stack\n\n## Industry Trends\n\n- **Trend 1:** AI/ML integration in operations is accelerating\n- **Trend 2:** Cloud-native architectures replacing on-premise\n- **Trend 3:** Executive dashboards shifting from reporting to decision support\n`
  } else if (agent === 'competitor-analyzer') {
    output = `# Competitor Analysis\n\n**Query:** ${query}\n**Agent:** competitor-analyzer\n\n> _Agent simulation — connect real competitor-analyzer for live market scan._\n\n## Direct Competitors\n\n| Competitor | Core Offering | Strength | Gap |\n|---|---|---|---|\n| Competitor A | Similar product category | Strong brand | Limited customization |\n| Competitor B | Adjacent solution | Deep integrations | High implementation cost |\n\n## Market Positioning\n\n### ${productName} Differentiators\n\n- **Differentiator 1:** Domain-specific intelligence vs. generic BI\n- **Differentiator 2:** Native SAP/Azure integration\n- **Differentiator 3:** Role-based executive views\n\n## Gaps in Existing Market\n\n- Gap 1: No proactive alerting in current solutions\n- Gap 2: Poor executive UX across competitors\n- Gap 3: Siloed data sources not unified\n`
  } else {
    output = `# ${agent}\n\n> Agent simulation complete for query: ${query}\n`
  }

  return NextResponse.json({ ok: true, logs, output })
}
