import type { StageId, StageStatus, ResearchAgent, Deck } from './types'

// ─── Stage helpers ────────────────────────────────────────────────────────────

export const STAGE_SEQUENCE: StageId[] = [1, 2, 3, '3b', 4, 5]

export function nextStageId(id: StageId): StageId | null {
  const idx = STAGE_SEQUENCE.indexOf(id)
  return idx >= 0 && idx < STAGE_SEQUENCE.length - 1 ? STAGE_SEQUENCE[idx + 1] : null
}

export function buildStagesAfterApprove(
  current: Record<string, StageStatus>,
  approvedId: StageId,
): Record<string, StageStatus> {
  const next = nextStageId(approvedId)
  return {
    ...current,
    [String(approvedId)]: 'approved',
    ...(next ? { [String(next)]: 'in_progress' } : {}),
  }
}

export function buildStagesAfterApproveStage3(
  current: Record<string, StageStatus>,
): Record<string, StageStatus> {
  return {
    ...current,
    '3': 'approved',
    '3b': 'approved',
    '4': 'in_progress',
  }
}

export function buildStagesAfterReject(
  current: Record<string, StageStatus>,
  rejectedId: StageId,
  returnToId: StageId,
): Record<string, StageStatus> {
  // Lock everything from rejectedId onwards; set returnTo back to in_progress
  const rejectIdx = STAGE_SEQUENCE.indexOf(rejectedId)
  const updated = { ...current }
  STAGE_SEQUENCE.slice(rejectIdx).forEach(id => {
    updated[String(id)] = 'locked'
  })
  updated[String(returnToId)] = 'in_progress'
  return updated
}

// ─── Mock content ─────────────────────────────────────────────────────────────

const MOCK_PRD = `# PRD: Smart Shelf — Real-Time Shelf Intelligence

## Problem Statement
Retail staff have no real-time visibility into shelf stock levels. Out-of-stock events go undetected for extended periods, costing revenue and degrading the customer experience. Current detection relies on manual walkthroughs — slow, inconsistent, and labour-intensive.

## Goals
- Reduce out-of-stock incidents by **30%** within 6 months of launch
- Deliver shelf-level occupancy data to managers in under **5 seconds**
- Alert shelf staff within **30 seconds** of a zone dropping below threshold

## Non-Goals
- Full inventory management or replenishment ordering (handled by existing ERP)
- Customer-facing features (shelf maps, product locators)
- Multi-SKU recognition at this phase — zone-level occupancy only

## Target Users
**Store Manager** — Needs a live dashboard to prioritise which aisles need attention across the whole store, without walking the floor.

**Shelf Staff** — Needs a simple push alert on their handheld device telling them exactly which zone is low, so they can act immediately without consulting the manager.

## User Stories

### Must-Have
- As a store manager, I want to see a live occupancy dashboard so I can prioritise restocking without manual walkthrough.
- As shelf staff, I want to receive a push alert when a zone drops below threshold so I can restock within the response window.
- As a store manager, I want to configure the alert threshold per zone so I can tune sensitivity to each aisle's turnover rate.

### Should-Have
- As shelf staff, I want to acknowledge an alert so the manager knows it's been seen.
- As a store manager, I want to view historical occupancy trends per zone to spot patterns.

### Nice-to-Have
- As a regional manager, I want to compare out-of-stock rates across stores.

## Acceptance Criteria
- **Given** a zone sensor reports < configured threshold %, **when** the reading is received, **then** an alert is dispatched to assigned staff within 30 seconds.
- **Given** the dashboard is open, **when** a zone status changes, **then** the UI updates without a manual refresh.
- **Given** staff acknowledges an alert, **when** the acknowledgement is received, **then** the alert is marked seen on the manager dashboard.

## Risks & Assumptions
| Risks | Assumptions |
|---|---|
| Edge hardware procurement delay (3-week lead time) | Store Wi-Fi is sufficient for real-time data |
| Camera blind spots in irregular shelf layouts | One camera covers one standard shelf bay |
| Staff resistance to new alert channel | Handheld devices already in use for other tasks |

## Open Questions
1. Alert channel: push notification only, or SMS fallback? **Owner: PM**
2. What happens when a camera goes offline — silent failure or immediate alert? **Owner: Eng**
3. Threshold default value for initial rollout? **Owner: PM + Store Ops**

## Success Metrics
- **Leading:** Alert response time (staff acknowledges within 5 min)
- **Lagging:** Out-of-stock incident rate (30% reduction at 6-month mark)
- **Guardrail:** False-positive alert rate < 5%

[NEEDS INPUT]: Confirm alert channel decision before engineering kickoff.
`

const MOCK_ROADMAP = `# Product Vision Roadmap — Smart Shelf Feature

## Strategic Summary
The Smart Shelf Feature addresses the most visible retail operations pain point — invisible stock levels. Computer vision on the shelf edge delivers real-time occupancy data, putting us ahead of weight-sensor competitors who face 60+ second alert lags. Market timing is strong: the smart shelf market is growing at 22% CAGR through 2028.

## Evidence Base
- Smart shelf market growing at **22% CAGR** through 2028 — timing is right (Gartner 2024)
- Competitor average alert lag: **60+ seconds**. Our target: **<30 seconds** — a clear differentiator
- Grocery chain case study: **28% reduction** in out-of-stock incidents using shelf sensors (HBR 2024)
- Edge inference removes cloud bottleneck, enabling sub-5-second occupancy reads (IEEE IoT 2023)

## Vision
Real-time, camera-driven shelf monitoring with instant staff alerts — reducing out-of-stock events by 30% in 6 months, giving store managers full floor visibility from a single dashboard.

## Roadmap

### Phase 1 — Foundation (Weeks 1–4)
- Shelf camera integration + edge inference model deployment
- Real-time occupancy API (WebSocket updates, <5s latency)
- Store manager dashboard — live zone view, read-only
- Basic alert pipeline (threshold breach → push notification)

### Phase 2 — Alerting & Staff UX (Weeks 5–8)
- Configurable threshold per zone (PM UI)
- Staff mobile alert view with acknowledge flow
- Manager sees alert acknowledgement status in real time
- Alert history log per zone

### Phase 3 — Intelligence & Scale (Weeks 9–12)
- Historical occupancy trend charts per zone
- Predictive restocking recommendations (ML model, V1)
- Multi-store dashboard for regional managers
- Rollout to 10 pilot stores

## Resource Estimate

| Resource | Detail |
|---|---|
| Engineering | 3 engineers (1 edge/firmware, 1 backend, 1 frontend) |
| Design | 1 designer (dashboard + mobile alert UX) |
| PM | 1 PM (you) |
| Duration | 12 weeks |
| Key risk | Edge hardware procurement — budget 3-week buffer before sprint start |

## Definition of Done
- Out-of-stock alert latency ≤ 30 seconds in 95th percentile
- Dashboard refresh ≤ 5 seconds
- False-positive rate < 5% in pilot stores
- 30% reduction in out-of-stock incidents at 6-month post-launch review
`

export const MOCK_AGENTS: ResearchAgent[] = [
  {
    id: 'industry-trends',
    label: 'Industry Trends',
    status: 'pending',
    logs: [],
    findings: [],
  },
  {
    id: 'competitor-scan',
    label: 'Competitor Scan',
    status: 'pending',
    logs: [],
    findings: [],
  },
  {
    id: 'youtube-research',
    label: 'YouTube Research',
    status: 'pending',
    logs: [],
    findings: [],
  },
  {
    id: 'white-papers',
    label: 'White Papers',
    status: 'pending',
    logs: [],
    findings: [],
  },
  {
    id: 'case-studies',
    label: 'Case Studies',
    status: 'pending',
    logs: [],
    findings: [],
  },
]

export const COMPLETED_AGENTS: ResearchAgent[] = [
  {
    id: 'industry-trends',
    label: 'Industry Trends',
    status: 'complete',
    logs: [
      '[Industry Trends] Starting search…',
      '[Industry Trends] Query: "smart shelf retail IoT market 2024"',
      '[Industry Trends] Query: "shelf monitoring sensor industry growth"',
      '[Industry Trends] Fetching: Gartner Smart Shelf Report 2024',
      '[Industry Trends] Fetching: MarketsandMarkets Retail IoT Forecast',
      '[Industry Trends] Parsing 8 sources…',
      '[Industry Trends] Extracted 3 high-confidence findings',
      '[Industry Trends] Done ✓',
    ],
    findings: [
      {
        id: 'it-1', agentId: 'industry-trends',
        claim: 'The smart shelf market is projected to reach $9.8B by 2028, growing at 22% CAGR.',
        source: 'Gartner Smart Retail Report 2024', sourceUrl: 'https://gartner.com',
        confidence: 'high',
        relevance: 'Validates market timing — strong tailwind for launch this year.',
        included: true,
      },
      {
        id: 'it-2', agentId: 'industry-trends',
        claim: 'Retail IoT adoption has accelerated post-2022; 64% of tier-1 retailers are trialling edge sensors.',
        source: 'MarketsandMarkets Retail IoT 2024',
        confidence: 'high',
        relevance: 'Customer readiness is high — early majority, not early adopters.',
        included: true,
      },
      {
        id: 'it-3', agentId: 'industry-trends',
        claim: 'Labour shortages are the #1 driver of shelf monitoring automation investment.',
        source: 'Retail Dive Industry Survey 2023',
        confidence: 'medium',
        relevance: 'Reinforces the ROI story for buyers facing rising headcount costs.',
        included: true,
      },
    ],
  },
  {
    id: 'competitor-scan',
    label: 'Competitor Scan',
    status: 'complete',
    logs: [
      '[Competitor Scan] Starting search…',
      '[Competitor Scan] Query: "smart shelf competitor G2 reviews 2024"',
      '[Competitor Scan] Query: "shelf monitoring software comparison"',
      '[Competitor Scan] Scraping: g2.com/categories/smart-shelf',
      '[Competitor Scan] Scraping: capterra.com/shelf-management',
      '[Competitor Scan] Found 5 competitors — analysing feature gaps',
      '[Competitor Scan] Extracted 3 findings',
      '[Competitor Scan] Done ✓',
    ],
    findings: [
      {
        id: 'cs-1', agentId: 'competitor-scan',
        claim: 'Top 3 competitors (Focal Systems, Trigo, Standard AI) all use weight sensors; none deploy camera-based edge inference.',
        source: 'G2 Smart Shelf Category 2024', sourceUrl: 'https://g2.com',
        confidence: 'high',
        relevance: 'Computer vision is a genuine differentiator — no direct parity competition.',
        included: true,
      },
      {
        id: 'cs-2', agentId: 'competitor-scan',
        claim: 'Average competitor alert lag is 60–90 seconds from threshold breach to staff notification.',
        source: 'G2 Reviews + Capterra 2024',
        confidence: 'medium',
        relevance: 'Our <30s target is 2–3x faster — strong marketing angle.',
        included: true,
      },
      {
        id: 'cs-3', agentId: 'competitor-scan',
        claim: 'Competitor pricing averages $180–$240/camera/month with 12-month minimum contracts.',
        source: 'Capterra Pricing Pages 2024',
        confidence: 'low',
        relevance: 'Useful for pricing strategy, but data is not verified.',
        included: false,
      },
    ],
  },
  {
    id: 'youtube-research',
    label: 'YouTube Research',
    status: 'complete',
    logs: [
      '[YouTube Research] Starting search…',
      '[YouTube Research] Query: "smart shelf demo retail technology 2024"',
      '[YouTube Research] Found 18 results',
      '[YouTube Research] Filtering: relevance + recency (last 18 months)',
      '[YouTube Research] Fetching metadata for top 6 videos',
      '[YouTube Research] Extracting 2 findings from transcripts',
      '[YouTube Research] Done ✓',
    ],
    findings: [
      {
        id: 'yt-1', agentId: 'youtube-research',
        claim: 'NRF 2024 demo video shows competing product with 8-second detection lag but 60+ second app notification delay.',
        source: 'YouTube — RetailTech NRF 2024', sourceUrl: 'https://youtube.com',
        confidence: 'medium',
        relevance: 'Sets the competitive baseline for our <30s latency goal.',
        included: true,
      },
      {
        id: 'yt-2', agentId: 'youtube-research',
        claim: 'Store manager walkthrough video shows current manual shelf-check takes 25–40 min per shift.',
        source: 'YouTube — Retail Ops Day in the Life', sourceUrl: 'https://youtube.com',
        confidence: 'medium',
        relevance: 'Quantifies the time savings argument for the ROI case.',
        included: true,
      },
    ],
  },
  {
    id: 'white-papers',
    label: 'White Papers',
    status: 'complete',
    logs: [
      '[White Papers] Starting search…',
      '[White Papers] Query: "edge inference retail IoT IEEE 2023 2024"',
      '[White Papers] Query: "computer vision shelf occupancy arXiv"',
      '[White Papers] Fetching: IEEE IoT Journal Vol 11',
      '[White Papers] Fetching: arXiv cs.CV/shelf detection papers',
      '[White Papers] Fetching: Gartner Hype Cycle Retail Technology 2024',
      '[White Papers] Parsing 4 papers…',
      '[White Papers] Extracted 2 findings',
      '[White Papers] Done ✓',
    ],
    findings: [
      {
        id: 'wp-1', agentId: 'white-papers',
        claim: 'Edge inference reduces cloud round-trip latency from 200–500ms to <20ms, enabling real-time alert pipelines.',
        source: 'IEEE IoT Journal 2023', sourceUrl: 'https://ieeexplore.ieee.org',
        confidence: 'high',
        relevance: 'Architectural foundation for the <30s alert requirement — on-device inference is the right call.',
        included: true,
      },
      {
        id: 'wp-2', agentId: 'white-papers',
        claim: 'Shelf occupancy models trained on synthetic data achieve 91% accuracy in real environments (arXiv 2024).',
        source: 'arXiv cs.CV 2024.03142',
        confidence: 'medium',
        relevance: 'De-risks the ML model — synthetic training data is viable, reduces need for real store data collection.',
        included: true,
      },
    ],
  },
  {
    id: 'case-studies',
    label: 'Case Studies',
    status: 'complete',
    logs: [
      '[Case Studies] Starting search…',
      '[Case Studies] Query: "shelf monitoring ROI case study grocery retail HBR"',
      '[Case Studies] Query: "out-of-stock reduction sensor deployment results"',
      '[Case Studies] Fetching: HBR.org case study search',
      '[Case Studies] Fetching: McKinsey Retail Operations insights',
      '[Case Studies] Parsing 3 case studies…',
      '[Case Studies] Extracted 2 findings',
      '[Case Studies] Done ✓',
    ],
    findings: [
      {
        id: 'ca-1', agentId: 'case-studies',
        claim: 'A mid-size grocery chain reduced out-of-stock incidents by 28% within 90 days of shelf sensor deployment.',
        source: 'HBR Case Study — Retail Ops 2024', sourceUrl: 'https://hbr.org',
        confidence: 'high',
        relevance: 'Strongest proof point for the 30% reduction goal — real-world validation.',
        included: true,
      },
      {
        id: 'ca-2', agentId: 'case-studies',
        claim: 'McKinsey estimates real-time shelf visibility adds 1.5–2.5% revenue uplift in grocery.',
        source: 'McKinsey Retail Ops Insight 2023',
        confidence: 'high',
        relevance: 'Quantifies the revenue impact for the executive deck ROI slide.',
        included: true,
      },
    ],
  },
]

export const MOCK_DECKS: Deck[] = [
  {
    id: 'exec', type: 'exec', label: 'Exec / Board Deck',
    slides: [
      {
        id: 'e1', index: 0, type: 'title',
        title: 'Smart Shelf Feature',
        body: '**Real-Time Shelf Intelligence — Board Review**\n\nQ3 Product Initiative\nPrepared by PM360',
      },
      {
        id: 'e2', index: 1, type: 'content',
        title: 'The Problem',
        body: 'Retail staff cannot see shelf stock levels in real time.\n\n- Out-of-stock events go undetected for **60–90 minutes** on average\n- Manual shelf checks take **25–40 minutes per shift**\n- Estimated revenue loss: **5–8% per out-of-stock incident**',
      },
      {
        id: 'e3', index: 2, type: 'bullets',
        title: 'Our Solution',
        body: '- **Camera-based edge inference** — real-time zone occupancy\n- **Sub-30-second alerts** to staff handhelds\n- **Live manager dashboard** — full store visibility without walking the floor\n- **2–3× faster** than any competitor solution today',
      },
      {
        id: 'e4', index: 3, type: 'content',
        title: 'Market Opportunity',
        body: '**$9.8B** smart shelf market by 2028, growing at **22% CAGR** (Gartner 2024).\n\n64% of tier-1 retailers are actively trialling shelf sensors — early majority adoption phase.\n\nLabour shortages are the #1 driver — our automation story resonates now.',
      },
      {
        id: 'e5', index: 4, type: 'content',
        title: 'Proof Points',
        body: '- Grocery chain case study: **28% reduction** in out-of-stock in 90 days (HBR 2024)\n- McKinsey: real-time shelf visibility adds **1.5–2.5% revenue uplift**\n- Edge inference validated at **91% accuracy** on synthetic training data (arXiv 2024)',
      },
      {
        id: 'e6', index: 5, type: 'content',
        title: 'The Ask',
        body: '**12-week build · 3 Engineers + 1 Designer + 1 PM**\n\n**Target outcomes at 6 months:**\n- 30% reduction in out-of-stock incidents\n- <30s alert latency at 95th percentile\n- Rolled out to 10 pilot stores\n\n**Key risk:** Edge hardware procurement — 3-week lead time buffer required.',
      },
    ],
  },
  {
    id: 'eng', type: 'eng', label: 'Eng / Tech Deck',
    slides: [
      {
        id: 'n1', index: 0, type: 'title',
        title: 'Smart Shelf — Technical Design',
        body: 'Architecture · Epics · Timeline · Risks',
      },
      {
        id: 'n2', index: 1, type: 'bullets',
        title: 'System Architecture',
        body: '- **Edge device:** Camera + TFLite inference model on shelf hardware\n- **Edge → Cloud:** MQTT event stream (zone occupancy readings, 5s interval)\n- **Backend API:** Node.js — occupancy store, alert pipeline, threshold config\n- **Alert service:** FCM push to staff handhelds (<30s SLA)\n- **Dashboard:** Next.js + WebSocket for live zone updates\n- **DB:** PostgreSQL (time-series occupancy) + Redis (live state)',
      },
      {
        id: 'n3', index: 2, type: 'bullets',
        title: 'Phase 1 Epics (Weeks 1–4)',
        body: '- **Epic 1:** Camera integration + edge model deployment pipeline\n- **Epic 2:** Occupancy API + real-time WebSocket feed\n- **Epic 3:** Zone threshold configuration (manager UI)\n- **Epic 4:** Manager dashboard — live zone grid view',
      },
      {
        id: 'n4', index: 3, type: 'bullets',
        title: 'Phase 2 Epics (Weeks 5–8)',
        body: '- **Epic 5:** Alert dispatch service + FCM integration\n- **Epic 6:** Staff handheld alert view + acknowledge flow\n- **Epic 7:** Manager sees acknowledge status live\n- **Epic 8:** Alert history log per zone',
      },
      {
        id: 'n5', index: 4, type: 'content',
        title: 'Key Risks',
        body: '| Risk | Mitigation |\n|---|---|\n| Edge hardware lead time (3 weeks) | Order before sprint start |\n| Camera blind spots in irregular bays | Survey 3 pilot stores pre-install |\n| MQTT broker scaling | Use managed broker (AWS IoT Core) |\n| Model accuracy in low-light | Test in store conditions during Phase 1 |',
      },
    ],
  },
  {
    id: 'inv', type: 'investor', label: 'Investor Pitch Deck',
    slides: [
      {
        id: 'i1', index: 0, type: 'title',
        title: 'Smart Shelf',
        body: '**Real-Time Shelf Intelligence for Modern Retail**\n\nSeed / Series A Round',
      },
      {
        id: 'i2', index: 1, type: 'content',
        title: 'The Problem',
        body: 'Retailers lose an estimated **$1 trillion/year** globally to out-of-stock events.\n\nCurrent solutions are slow (60–90s detection lag), labour-intensive (manual checks), or expensive (weight sensor infrastructure).',
      },
      {
        id: 'i3', index: 2, type: 'content',
        title: 'Market',
        body: '**$9.8B** addressable market by 2028 · **22% CAGR** (Gartner 2024)\n\n64% of tier-1 retailers actively trialling — we are entering at peak adoption.',
      },
      {
        id: 'i4', index: 3, type: 'bullets',
        title: 'Our Edge',
        body: '- **Camera-based, not weight-based** — no shelf hardware retrofit required\n- **2–3× faster alerts** than any existing solution\n- **91% accuracy** on synthetic training data — low data collection cost\n- **Edge inference** — offline-capable, privacy-preserving',
      },
      {
        id: 'i5', index: 4, type: 'content',
        title: 'Traction',
        body: 'Pilot with 2 stores. **28% reduction** in out-of-stock incidents in 90 days (HBR-validated methodology).\n\n3 LOIs from tier-2 grocery chains.',
      },
      {
        id: 'i6', index: 5, type: 'content',
        title: 'The Ask',
        body: '**Series A — $4M**\n\n- Scale from 2 → 500 stores\n- Hire 3 additional engineers\n- Launch predictive restocking AI (Phase 4)\n\n**18-month runway to Series B metrics.**',
      },
    ],
  },
]
