# Product 360 — Project Memory

Running log of decisions, module status, and context not obvious from the code.
Update after major changes or decisions.

---

## Repo decisions

| Decision | Reason | Date |
|----------|--------|------|
| Docs folder uses Stage1–Stage5 subdirs (not `resources/` + `Stage1/Stage2/`) | Align filesystem structure with pipeline stage numbering; uploads, PRD, research, synthesis, decks each have their own folder | 2026-04-24 |
| Binary file route separate from text content route (`/docs/file` vs `/docs/content`) | Text route reads UTF-8 via `readFileSync`; binary route streams raw bytes — can't share without adding MIME detection and branching | 2026-04-24 |
| Stage 3 competitor regex uses `/competit/i` not `/competitor/i` | `COMPETITIVE_ANALYSIS_REPORT.md` doesn't contain the substring "competitor" — caught in production; `/competit/i` matches both `COMPETITIVE` and `COMPETITOR` | 2026-04-24 |
| Stage 4 synthesis initialized via `useRef` guard, not `useState(run?.roadmap)` | `useState` initializer only runs once at mount; if RunProvider hasn't loaded yet, initial value is `''` and subsequent `run` load doesn't update state. Ref guard checks after `run !== null`. | 2026-04-24 |
| Stage 5 deck viewer separate from Stage5 file panel | Files from docs/Stage5/ (NotebookLM PDFs, exports) are real artifacts; app-generated markdown decks are editable in-app. Two distinct UX needs — unified under one page but separate sections. | 2026-04-24 |
| Approval status badges + edit-only button enable on Stages 2–5 | PM should see when a stage is already approved (green ✓ badge next to stage label). Approve button disables until user edits content — prevents accidental re-approval. Tracks initial vs current state. | 2026-04-25 |
| Stage 3 button text: "Approve Market Research Reports" | Clarifies that all research findings are being approved together, not individual reports. Matches "Approve PRD", "Approve Synthesis" pattern. | 2026-04-25 |
| Stage 5 deck tabs filter by generated decks | Only show tabs for decks that have been generated (decks.length > 0). Prevents empty tab clutter if a future state allows partial deck generation. | 2026-04-25 |
| Stage 3 approval uses single `updateRun()` not two `approveStage()` calls | React batches consecutive `setRun` calls — both callbacks see same `prev` state, second call's changes win and stage 3 stays `in_progress`. `buildStagesAfterApproveStage3` in `lib/store.ts` sets stages 3, 3b, 4 atomically. | 2026-04-26 |
| Stage 5 `handleFinish` forces all stages to `approved` before redirect | 250ms debounced save races with dashboard load; explicit `apiUpdateProduct` with `completedStages` (all six stages `approved`) runs before `router.push`. Also heals products with stale stage data from the old double-approveStage bug. | 2026-04-26 |
| `isStageUnlocked` returns `true` if own status is `approved` | Approved stages must always be navigable — PM needs to review prior results. Without this, stale stage data (e.g. stage 2 stuck at `in_progress`) would lock stage 3 even though it was already approved. | 2026-04-26 |
| Delete product: trash icon outside Link + confirmation modal | Trash button is absolute-positioned outside `<Link>` so click doesn't navigate. Modal in `dashboard/page.tsx` (inline component) — on confirm calls `apiDeleteProduct`, removes from local state without refetch. | 2026-04-26 |
| SQLite is source of truth; disk writes are best-effort (`.catch(() => {})`) | Frontend must not block on file system; disk write failure should not prevent pipeline progression | 2026-04-23 |
| `npm install` requires `--legacy-peer-deps` | eslint@10 vs eslint-config-next@16 peer-range conflict; no functional impact | 2026-04-23 |

---

## Module status

| Module | Status | Notes |
|--------|--------|-------|
| Frontend prototype (8 pages) | Done | Next.js 16 App Router, Turbopack |
| Dashboard + New Product pages | Done | Status filter, clone-from, slug preview; delete product with confirmation modal; title "Product 360" |
| Product entity + SQLite persistence | Done | `frontend/.data/product360.db` |
| Backend API routes (`app/api/products`) | Done | list, create, get, update, delete |
| Stage unlock / reject logic | Done | `rejectStage` cascades downstream |
| Stage 1: Intake | Done | Selectable files from `Stage1/`, upload, proceed |
| Stage 2: PRD Review | Done | Load from `Stage2/`, inline edit, approve/reject. Shows ✓ Approved badge + button disabled until edits. |
| Stage 3: Market Research | Done | 3 tabs (YouTube/Research/Competitor), load from `Stage3/`, run-agent buttons, approve. Button text "Approve Market Research Reports". Shows ✓ Approved badge + disabled until edits. |
| Stage 4: Synthesis | Done | Load from `Stage4/` or `run.roadmap`; button in header; save `Stage4/*_Synthesis.md`. Shows ✓ Approved badge + disabled until edits. |
| Stage 5: Output Decks | Done | Stage5 files panel (PDF preview); 3 deck types (filtered); export to `Stage5/`; Finish Run sets all stages to `approved` atomically → product status becomes `completed` on dashboard. |
| Docs API (GET index, GET content, GET binary file, POST write) | Done | `/docs`, `/docs/content`, `/docs/file`, `/docs` POST |
| Research: Agentic BI for Automotive/Manufacturing | Done | `docs/PlantDashboard/Stage2/industry-research-agentic-bi-automotive-manufacturing.md` |
| Competitive analysis: PlantDashboard | Done | `docs/PlantDashboard/Stage3/COMPETITIVE_ANALYSIS_REPORT.md` |
| NotebookLM executive pitch deck | Done | `docs/PlantDashboard/Stage5/PlantDashboard_ExecutivePitch.pdf` |
| Project skill: `/intake` | Done | Converts raw inputs → structured PRD draft |
| Real agent integration (Stage 3 mocked) | Not started | Still uses simulated logs + stubs |
| Project skills: `/market-research`, `/synthesize`, `/deck-builder`, `/roadmap` | Not started | |
| Auth / multi-user | Not started | |

---

## Skills inventory

| Skill | Location | Status | Purpose |
|-------|----------|--------|---------|
| `/intake` | `.claude/skills/intake/SKILL.md` | Done | Stage 1 — convert input formats → PRD draft |
| `/market-research` | planned | Not started | Stage 3 — orchestrate parallel research agents |
| `/synthesize` | planned | Not started | Stage 4 — merge findings into roadmap |
| `/deck-builder` | planned | Not started | Stage 5 — generate exec/eng/investor decks |
| `/roadmap` | planned | Not started | Stage 5 — milestones, sprints, cost/team/time |

---

## Key file paths

| Artifact | Path |
|----------|------|
| SQLite DB | `frontend/.data/product360.db` |
| Docs root | `docs/` (one folder per product, matched by slug) |
| PlantDashboard Stage1 (inputs) | `docs/PlantDashboard/Stage1/` |
| PlantDashboard Stage2 (PRD) | `docs/PlantDashboard/Stage2/` |
| PlantDashboard Stage3 (research) | `docs/PlantDashboard/Stage3/` |
| PlantDashboard Stage4 (synthesis) | `docs/PlantDashboard/Stage4/PlantDashboard_ProductVision.md` |
| PlantDashboard Stage5 (decks) | `docs/PlantDashboard/Stage5/PlantDashboard_ExecutivePitch.pdf` |

---

## Open items

- Wire up real agents (Stage 3 youtube-research-reporter, research-synthesizer, competitor-analyzer)
- File-system uploads from Stage 1 currently save to `Stage1/` (via `/upload` route) — verify multipart form works end-to-end
- Stage 3 YouTube tab has no matching file yet for PlantDashboard — will stay empty until a youtube-research file is placed in `docs/PlantDashboard/Stage3/`

---

## How to update this file

After any of the following, add a row or update the relevant section:
- A module is completed or tagged
- A new skill is added or changed
- Design decision made (regex, data flow, UX structure)
- A repo-level decision is made
