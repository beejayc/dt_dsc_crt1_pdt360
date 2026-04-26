# Product 360

**A PM-driven, AI-assisted product pipeline** that converts raw context into structured deliverables — PRDs, market research briefs, synthesis roadmaps, and presentation decks — with human review gates at each stage.

## What is Product 360?

Product 360 is a copilot for Product Managers that automates the early-stage product development workflow:

1. **Intake** — Ingest raw materials (PDFs, transcripts, screenshots, decks, notes)
2. **PRD Review** — AI-generated PRD draft → PM review & approval
3. **Market Research** — Parallel research agents (YouTube, white papers, competitor analysis) → PM review & approval
4. **Synthesis** — Merge findings into a structured roadmap & strategy document → PM review & approval
5. **Output Decks** — Generate Exec, Engineering, and Investor pitch decks → export & share

**Goal:** Reduce from weeks of work to hours, while keeping the PM in control at every gate.

## Quick Start

### Prerequisites
- Node.js 18+
- `npm` with `--legacy-peer-deps` flag (see below)

### Setup

```bash
# Clone and navigate to frontend
cd frontend

# Install dependencies (required flag due to eslint peer conflict)
npm install --legacy-peer-deps

# Start dev server
npm run dev
```

Visit `http://localhost:3000` to start. Create a new product or clone an existing one.

**Admin note:** To pre-populate a product with docs, create a folder in `docs/<ProductName>/` with subdirectories `Stage1/`, `Stage2/`, `Stage3/`, `Stage4/`, `Stage5/`, then create a product with that same name. The app will match by slug.

## Project Structure

```
dt_dsc_crt1_pdt360/
  ├── CLAUDE.md                    # Development guide (architecture, skills, agents)
  ├── architectures/
  │   └── PM360.excalidraw         # Visual pipeline diagram
  ├── docs/
  │   └── <ProductName>/           # One folder per product (matched by slug)
  │       ├── Stage1/              # Raw inputs (uploads land here)
  │       ├── Stage2/              # PRD draft + approved PRD
  │       ├── Stage3/              # Market research documents
  │       ├── Stage4/              # Synthesis & roadmap
  │       └── Stage5/              # Generated decks & exports
  ├── frontend/                    # Next.js 16 app (see frontend/CLAUDE.md)
  │   ├── app/api/products/[id]/   # REST endpoints (CRUD, docs, agents)
  │   ├── app/run/[id]/stage/*/    # Stage pages (1–5)
  │   ├── .data/product360.db      # SQLite database (gitignored, WAL mode)
  │   └── lib/
  │       ├── api-client.ts        # Typed fetch helpers
  │       ├── repositories/        # Database layer (DuplicateNameError, deriveStatus)
  │       └── docs.ts              # Server-side docs folder scanner
  └── .claude/
      ├── skills/intake/SKILL.md   # Project skill: `/intake`
      └── agents/                  # Project agents (market-competitive-analyst)
```

## Tech Stack

- **Frontend:** Next.js 16 (App Router, Turbopack) · React 18 · TypeScript (strict)
- **Database:** SQLite (better-sqlite3) at `frontend/.data/product360.db`
- **UI:** Tailwind CSS · Lucide icons · `@uiw/react-md-editor` (markdown editor)
- **State:** React Context (`RunProvider`) + REST API routes

## Key Features

### Approval & Edit Detection
Each stage shows an approval badge when approved and disables the approve button until the PM makes changes. Prevents accidental re-approvals.

### PM Review Gates
Every stage has a gate: approve to proceed, reject to return to the previous stage. Rejecting cascades — all downstream stages lock. Approved stages are always navigable — PMs can revisit any prior stage to review results.

### Delete Product
Trash icon appears on hover over any product card. Clicking opens a confirmation dialog showing the product name and a permanent-deletion warning. Cancel or backdrop-click to dismiss; confirm triggers delete and removes the card instantly.

### Docs-Driven Input
Products read pre-loaded files from `docs/<ProductName>/` by matching the slugified product name. No database required for input — use the filesystem.

### SQLite Persistence
All state (PRD, research findings, synthesis, decks) is stored in SQLite. Disk writes are best-effort; SQLite is always the source of truth.

## Development

**See `CLAUDE.md` for full development guide** — architecture details, agent setup, skill implementation, stage-specific patterns.

**See `frontend/CLAUDE.md`** for frontend-specific conventions — page map, component patterns, API routes, aesthetic system, type system.

### Common Tasks

**Run the frontend:**
```bash
cd frontend
npm install --legacy-peer-deps
npm run dev
```

**Build for production:**
```bash
cd frontend
npm run build
```

**Lint & type check:**
```bash
cd frontend
npm run lint
```

**Add a new stage skill** (e.g., `/market-research`):
- Create `.claude/skills/<name>/SKILL.md` with the skill definition
- Reference it in `CLAUDE.md` Skills table
- Invoke via `/skill-name` in the IDE

## Audience

**Primary:** Product Managers (non-technical)
**Secondary:** Co-developers wiring up real agents

UI copy uses plain English; mark technical notes with `[TECH NOTE]`.

## Status

| Area | Status |
|---|---|
| Frontend (8 pages) | ✓ Complete |
| SQLite persistence | ✓ Complete |
| Stages 1–5 (intake, PRD, research, synthesis, decks) | ✓ Complete |
| PM approval & rejection flow | ✓ Complete |
| Approval badge + edit detection UX | ✓ Complete |
| Delete product with confirmation dialog | ✓ Complete |
| Completed status on Finish Run | ✓ Complete |
| Back-navigation to approved stages | ✓ Complete |
| Project skill: `/intake` | ✓ Complete |
| Project skills: `/market-research`, `/synthesize`, `/deck-builder`, `/roadmap` | ⏳ Planned |
| Real agent integration | ⏳ Planned |
| Auth & multi-user | ⏳ Planned |

## Example: PlantDashboard

The repo includes a sample product: **PlantDashboard** (manufacturing analytics use case).

```
docs/PlantDashboard/
├── Stage1/              # Raw PDFs, screenshots, transcripts
├── Stage2/
│   ├── PlantDashboard_current.md   # AI-generated PRD
│   └── PlantDashboard_Approved.md  # PM-approved version
├── Stage3/              # Market research (pre-placed)
│   ├── industry-research-*.md
│   └── COMPETITIVE_ANALYSIS_REPORT.md
├── Stage4/
│   └── PlantDashboard_ProductVision.md  # Synthesis
└── Stage5/
    └── PlantDashboard_ExecutivePitch.pdf  # Generated deck
```

Create a product named `PlantDashboard` to see it in the app.

## Contributing

Follow the conventions in `CLAUDE.md` and `frontend/CLAUDE.md`. All new features should:
- Update the relevant `CLAUDE.md` section (stage, skill, or API route)
- Pass the approval gates (PM review for stage changes, team review for skills/agents)
- Match the aesthetic system (colors, shadows, typography from frontend/CLAUDE.md)

## Support

- **Development questions:** See `CLAUDE.md` and `frontend/CLAUDE.md`
- **Product questions:** Check `memory.md` (decisions, module status, key file paths)
- **Bug reports or feedback:** Open an issue in GitHub

---

**Built with Claude Code** · Last updated 2026-04-26