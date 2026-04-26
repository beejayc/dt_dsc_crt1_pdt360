# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> **This is the project-level file.** For workspace-wide rules see `../CLAUDE.md`. For frontend specifics see `frontend/CLAUDE.md`.

> **Full Spectrum Product Manager's CoPilot**
> A PM-driven, 5-stage agent pipeline that converts raw product context into structured deliverables — PRDs, research briefs, roadmaps, and presentation decks — with a PM review gate at each stage.

---

## Pipeline Overview

```
Intake ─► PRD Converter ─► [PM Review] ─► Parallel Research ─► [PM Review] ─► Synthesis ─► [PM Review] ─► Output Decks
```

| Stage | Code ID | Name | What happens |
|---|---|---|---|
| 1 | `1` | **Intake** | Show pre-loaded resources from `docs/ProductName/resources/` as selectable files; Add Resources + Rerun buttons; Proceed → Stage 2 |
| 2 | `2` | **PRD Review** | Load PRD draft from `docs/ProductName/Stage2/*_current.md`; PM edits inline; approve → saves `ProductName_Approved.md` + stores in SQLite → Stage 3 |
| 3 | `3` | **Market Research** | 3 UI tabs (YouTube Research, Research, Competitor Scan); pre-populates from `docs/ProductName/Stage3/` by `matchTab()` regex; each tab has an InlineEditor + "Run Agent" button; Approve Research also approves Stage 3b → Stage 4 |
| 3b | `'3b'` | **Research Approved** | Auto-approved alongside Stage 3; not shown as a separate page in the new flow |
| 4 | `4` | **Synthesis** | Run Synthesis Agent (simulated) → synthesised brief in InlineEditor; approve → Stage 5 |
| 5 | `5` | **Output Decks** | Roadmap → Exec Deck, Eng Deck, Investor Pitch (inline-editable) |

> **Note on Stage IDs:** `StageId = 1 | 2 | 3 | '3b' | 4 | 5`. `'3b'` is a string and maps to URL `/run/[id]/stage/3/review`. Stage 3 approval now calls `approveStage(3)` + `approveStage('3b')` in sequence, so 3b is auto-approved and the PM is taken directly to Stage 4.

PM review gates: Stage 1 (proceed), Stage 2 (PRD approve/reject), Stage 3 (research approve/reject), Stage 4 (synthesis approve/reject).

---

## Skills & Agents

### Project-scoped skills (`./.claude/skills/`)

| Skill | Status | Purpose |
|---|---|---|
| `/intake` | Implemented | Stage 1 — convert any input format into a structured PRD draft |
| `/market-research` | Planned | Stage 3 — orchestrate parallel research agents |
| `/synthesize` | Planned | Stage 4 — merge selected findings into roadmap |
| `/deck-builder` | Planned | Stage 5 — generate exec / eng / investor decks |
| `/roadmap` | Planned | Stage 5 — build roadmap with milestones, sprints, cost/team/time |

### Project-scoped agents (`./.claude/agents/`)

| Agent | Used by | Purpose |
|---|---|---|
| `market-competitive-analyst` | Stage 3 / 4 | Build-vs-buy analysis, competitor pricing, TCO, decision matrix; uses Haiku model |

### Workspace-shared agents (`../.claude/agents/`)

| Agent | Used by | Purpose |
|---|---|---|
| `product-insight-extractor` | Stage 1 / 2 | Extract a structured PRD from messy multi-format inputs (transcripts, PDFs, screenshots, decks) |
| `research-synthesizer` | Stage 3 | Web research + synthesis of case studies, white papers, HBR-style content |
| `youtube-research-reporter` | Stage 3 | Find and transcribe top YouTube videos on a topic, output consolidated report |

### Workspace-shared skills (also available)

`/prd-generator`, `/user-story-writer`, `/youtube-researcher`, `/claude-api`, `/simplify`, `/loop`, `/schedule`, `/update-config` — see `../CLAUDE.md`.

---

## Repo Layout

```
dt_dsc_crt1_pdt360/
  CLAUDE.md                        # this file — project orchestration
  architectures/
    PM360.excalidraw               # visual pipeline architecture (design source of truth)
  docs/
    <ProductName>/                 # one folder per product (matched by slugify)
      Stage1/                      # raw input materials (PDFs, DOCX, screenshots, PNGs) — uploads land here
      Stage2/                      # PRD draft + approved PRD
        <ProductName>_current.md   # AI-generated PRD draft (read by Stage 2 page)
        <ProductName>_Approved.md  # PM-approved PRD (written on Stage 2 approve)
      Stage3/                      # market research docs (pre-placed; matched to tabs via matchTab())
        *.md
      Stage4/                      # synthesis output
      Stage5/                      # deck output
  frontend/                        # Next.js 16 app — see frontend/CLAUDE.md for details
    lib/docs.ts                    # server-side docs folder scanner / reader / writer
    app/api/products/[id]/
      docs/route.ts                # GET docs index · POST write doc file
      docs/content/route.ts        # GET doc file content (by ?path= query param)
    app/api/products/              # SQLite-backed REST endpoints (Product CRUD)
    .data/product360.db            # SQLite database (gitignored)
  .claude/
    skills/intake/SKILL.md         # only project skill currently implemented
```

> **Docs ↔ Product matching:** `findProductDocsDir(productName)` in `lib/docs.ts` scans `docs/` and matches the folder whose slugified name equals the product slug. E.g., folder `"PlantDashboard"` → slug `"plantdashboard"` matches product ID `"plantdashboard"`. Product names must be chosen to match an existing docs folder for the files to appear in Stage 1/2.

---

## Frontend (Next.js 16)

**See `frontend/CLAUDE.md` for full details — page map, components, persistence architecture, aesthetic system.**

Quick orientation:
- **Stack:** Next.js 16 App Router (Turbopack) · React 18 · TypeScript · Tailwind · `@uiw/react-md-editor` (must use `next/dynamic` with `ssr: false`) · Lucide · `better-sqlite3`
- **State:** `RunProvider` React Context wrapping all `/run/[id]/*` routes; persisted to **SQLite** at `frontend/.data/product360.db` via REST APIs at `app/api/products/`. The unique entity is `Product` (its `id` is a slug derived from `name`); `localStorage` is no longer used.
- **Mock content:** `lib/store.ts` still exports `COMPLETED_AGENTS` for Stage 3's simulated log replay. Newly created products start empty — clone-from-existing is how you seed real content into a new product.
- **Audience:** Product Managers (non-technical). Use plain English in all UI copy. Flag technical content with `[TECH NOTE]`.

**Dev commands:**

```bash
cd frontend
npm install --legacy-peer-deps   # eslint 10 vs eslint-config-next peer conflict
npm run dev                      # http://localhost:3000
npm run build
npm run lint
```

---

## Output Artifacts

Each completed pipeline run produces:

| Stage | Artifact | Location |
|---|---|---|
| 2 | PM-approved PRD | `docs/<ProductName>/Stage2/<ProductName>_Approved.md` |
| 2 | PRD also stored | SQLite `products.prd` column (source of truth) |
| 3 | Research docs (read) | `docs/<ProductName>/Stage3/*.md` (pre-placed, not written by frontend) |
| 3 | Research briefs | `docs/<ProductName>/Stage3/<topic>.md` (planned — currently read-only) |
| 4 | Synthesis / roadmap | `docs/<ProductName>/Stage4/<ProductName>_Synthesis.md` + SQLite `products.roadmap` |
| 5 | Exec / Eng / Investor decks | `docs/<ProductName>/Stage5/*_<type>_deck.md` |

Stage 2 writes `<ProductName>_Approved.md` to disk via the docs API (`POST /api/products/[id]/docs`). SQLite is always the source of truth — disk write failure does not block pipeline advancement.

---

## Build Status

| Area | Status |
|---|---|
| Frontend prototype (8 pages) | Done |
| Rebrand to Product 360 | Done |
| Dashboard + New Product pages (status filter, clone-from, slug preview) | Done |
| Product entity + SQLite persistence (`.data/product360.db`) | Done |
| Backend API routes (`app/api/products`) — list, create, get, update, delete | Done |
| Stage unlock / reject logic | Done |
| Agent log streaming simulation (`setTimeout` chains, Stage 3) | Done |
| Project skill: `/intake` | Done |
| Stage 1: resources-only intake (selectable files, add/rerun buttons, proceed) | Done |
| Stage 2: PRD Review — inline editor + approve (saves Approved.md) / reject → Stage 1 | Done |
| Stage 3: Market Research — 3 UI tabs (YouTube Research, Research, Competitor Scan), populate from docs/Stage3 via matchTab() regex, run-agent buttons, approve → Stage 4 | Done |
| Stage 4: Synthesis — run synthesis agent (simulated), InlineEditor, approve → Stage 5 | Done |
| Stage 5: Output Decks — Files panel (PDF/image preview), 3-deck generator (exec/eng/investor), export saves `Stage5/*_deck.md`, Finish Run | Done |
| Project skills: `/market-research`, `/synthesize`, `/deck-builder`, `/roadmap` | Not started |
| Real agent integration (Stage 3 still uses mocked logs/findings) | Not started |
| Docs API (GET index, GET content, POST write) | Done |
| File-system writes from frontend (uploads → `.data/uploads/<product-id>/`) | Not started |
| Auth / multi-user | Not started |

---

## Additional API Routes (not in frontend/CLAUDE.md)

| Route | Method | Purpose |
|---|---|---|
| `app/api/products/[id]/upload/route.ts` | POST multipart | Save uploaded files to `Stage1/`; returns `{ saved: DocFile[] }` |
| `app/api/products/[id]/run-agent/route.ts` | POST `{ agent, query? }` | Invoke a named agent; returns `{ logs, output }` |
| `app/api/products/[id]/gen-research-queries/route.ts` | POST | Generate research query strings from PRD; returns `{ queries }` |

## Python Environment

`venv/` at project root contains the `notebooklm` CLI tool (and `playwright`). Activate with `source venv/bin/activate` when running the `/notebooklm` skill or scripts that call it.

## Working Notes

- **Domain context:** Recent input materials (`docs/resources/`) are from a Schaeffler manufacturing analytics use case (Plant Dashboard / Inventory Intelligence). The Product 360 frontend is domain-agnostic — Schaeffler is one example of input it processes, not a special mode.
- **Reject cascades downstream.** `rejectStage(id, returnTo)` locks the rejected stage and every stage after it in `STAGE_SEQUENCE`, then sets `returnTo` back to `in_progress`. Downstream data (research, decks) is **not** automatically cleared — pages will show stale content until re-simulated.
- **Fresh products start empty.** Newly created products have `prd: undefined`, `researchAgents: []`, `decks: []`. Use the **clone-from** dropdown on `/products/new` to seed a new product with another's artifacts. This matches the goal of saving all artifacts under the product name.
- **Docs folder must match product name.** Stage 1 and 2 only show pre-loaded files when `slugify(docs folder name) === product.id`. Name the product to match the docs folder — e.g., folder `docs/PlantDashboard/` → create product named `"PlantDashboard"` (ID: `plantdashboard`).
- **PRD load priority in Stage 1:** if `run.prd` is already set in SQLite (post-approval), that value is shown instead of re-reading from disk. This prevents overwriting PM edits on revisit.
- **Audience reminder:** Primary audience is Product Managers (non-technical). Secondary is co-developers wiring up real agents. Default to plain English; mark anything technical with `[TECH NOTE]`.
