# CLAUDE.md — Product 360 Frontend

Next.js 16 (App Router, Turbopack) frontend for the Product 360 pipeline.

## Dev commands

```bash
npm install --legacy-peer-deps   # required: eslint 10 vs eslint-config-next peer conflict
npm run dev                      # http://localhost:3000
npm run build
npm run lint
```

## Stack

- **Next.js 16** — App Router, server + client components, Turbopack build
- **React 18** + **TypeScript** (strict)
- **better-sqlite3** — synchronous SQLite driver (Node runtime only; declared in `serverExternalPackages`)
- **Tailwind CSS** — utility-first styling
- **@uiw/react-md-editor** — markdown editor (must use `next/dynamic` with `ssr: false`)
- **Lucide React** — icons
- **clsx + tailwind-merge** — conditional classnames

## Persistence architecture

Data is persisted to SQLite at `.data/product360.db` (gitignored, WAL mode). The unique entity is `Product`; its `id` is a slug derived from the user-supplied `name`.

```
UI components ──► lib/api-client.ts ──► app/api/products/[id]/route.ts ──► lib/repositories/products.ts ──► lib/db.ts (SQLite)
```

- `lib/db.ts` — SQLite init, schema for `products` + `files` tables, `slugify()` helper
- `lib/repositories/products.ts` — CRUD with `DuplicateNameError`, clone-from support, `deriveStatus()`
- `lib/api-client.ts` — typed fetch helpers (`apiListProducts`, `apiGetProduct`, `apiCreateProduct`, `apiUpdateProduct`, `apiDeleteProduct`, `ApiError`, `apiGetProductDocs`, `apiReadDocContent`, `apiWriteDocFile`, `apiUploadResources`, `apiRunAgent`, `apiGenerateResearchQueries`)
- `app/api/products/route.ts` — GET (list) / POST (create); returns 409 with `code: 'duplicate_name'` for collisions
- `app/api/products/[id]/route.ts` — GET / PATCH / DELETE
- `app/api/products/[id]/docs/route.ts` — GET returns `{ docs: ProductDocs }` (stage1–stage5 file lists); POST `{ path, content }` writes a file to the product docs folder
- `app/api/products/[id]/docs/content/route.ts` — GET `?path=<relative>` returns `{ content, name }` for a single doc file (text only)
- `app/api/products/[id]/docs/file/route.ts` — GET `?path=<relative>` streams binary files (PDF, PNG, DOCX, etc.) with correct `Content-Type`; used for PDF iframe embeds and downloads
- `app/api/products/[id]/upload/route.ts` — POST multipart; saves uploaded files to `Stage1/`
- `lib/api-client.ts` helpers: `apiListProducts` · `apiGetProduct` · `apiCreateProduct` · `apiUpdateProduct` · `apiDeleteProduct` · `apiGetProductDocs` · `apiReadDocContent` · `apiWriteDocFile` · `apiGetDocFileUrl` (sync, returns URL string) · `apiUploadResources` · `apiRunAgent` · `apiGenerateResearchQueries`
- `lib/docs.ts` — server-only utility: `findProductDocsDir`, `getProductDocs`, `readDocContent`, `writeDocContent`. Matches product to docs folder via `slugify(folderName) === product.id`. `DOCS_ROOT = path.join(process.cwd(), '..', 'docs')`.
- `context/RunProvider.tsx` — fetches via `apiGetProduct`, writes via `apiUpdateProduct` with 250ms debounce; exposes `loading` and `error`

> **Never** call `fetch('/api/...')` directly from a component. Always go through `lib/api-client.ts`.

## Key conventions

- All types live in `lib/types.ts` — `Product` is the top-level entity; `PipelineRun` is a deprecated alias (still used inside stage pages)
- Pages are thin — they import and compose components; no business logic in page files
- Client components need `"use client"` at top — everything else is RSC by default
- **Next.js 16 dynamic params:** `params` is a `Promise`. In server components, `await params`. In client components, `const { id } = use(params)` (import `use` from React)
- `cn()` helper from `lib/utils.ts` for merging Tailwind classes; `formatRelativeTime()` for timestamps; `formatBytes()` for file sizes
- **Docs folder matching:** Stages show pre-loaded files only when a docs folder exists whose slugified name matches the product ID. E.g., `docs/PlantDashboard/` → product ID `"plantdashboard"`. Create the product with a name that matches the folder.
- **Docs folder structure:** Each product's docs folder has five stage subdirectories: `Stage1/` (raw input materials) · `Stage2/` (PRD draft + approved) · `Stage3/` (market research) · `Stage4/` (synthesis output) · `Stage5/` (deck output). `ensureProductDocsDir` creates all five. Uploads land in `Stage1/`.
- **Stage 3 file → tab matching:** `matchTab(filename)` routes files to one of three tabs using regex. Patterns: YouTube `/youtube/i`; Research `/whitepaper|white.paper|white_paper|case.stud|industry|trend|agentic|bi.dashboard|bi-dashboard/i`; Competitor `/competit|scan|analys/i` (matches `COMPETITIVE`, `COMPETITOR`, `ANALYSIS` — note: simple `competitor` won't match `COMPETITIVE`).
- **Stage 4 synthesis loading:** On mount, loads synthesis in priority order: (1) `run.roadmap` from SQLite if already set; (2) first `.md` file found in `Stage4/` docs folder. A `useRef` guard (`initialized`) prevents overwriting user edits on re-renders. "Run Synthesis Agent" button lives in the section header — always visible above the editor, not inside the content area.
- **Stage 5 PDF viewer:** Loads `stage5` file list on mount via `apiGetProductDocs`. Renders a "Files in Stage 5" panel (above deck tabs) — each file gets Open + Download buttons. PDFs and images show a collapsible inline preview (iframe for PDF, `<img>` for images) using `apiGetDocFileUrl` → `/api/products/[id]/docs/file?path=...`.
- **Path traversal guard:** `readDocContent`, `writeDocContent`, and the binary file route all use `path.resolve()` comparison to ensure all file access stays within the product's docs directory.

## Aesthetic system

- **Theme:** light mode only
- **Primary:** `brand` palette (indigo blue `#3b55e6` at 600)
- **Surfaces:** `bg-gray-50` page · `bg-white` cards · `border-gray-200` dividers
- **Type:** body uses `text-[14px]` / `text-[13px]`; headings use `tracking-tight` (intentionally tighter than Tailwind defaults — Linear/Notion feel)
- **Radius:** `rounded-lg` (10px) buttons · `rounded-xl` (12px) cards · `rounded-2xl` (16px) main page cards
- **Shadows:** near-invisible at rest (`shadow-[0_1px_2px_rgba(0,0,0,0.02)]`); brand-tinted on hover (`shadow-[0_4px_16px_-4px_rgba(59,85,230,0.15)]`)
- **Icons:** Lucide only · `w-4 h-4` inline · `w-3.5 h-3.5` compact
- **Status semantics:** `in_progress` → blue + `Loader2` (spinning) · `completed` → green + `CheckCircle2` · `stalled` → amber + `AlertCircle`

## Page → Component map

| Page | Primary components |
|---|---|
| `/dashboard` | `ProductCard` (trash icon on hover → delete modal), `StatusFilter`, `DeleteConfirmDialog` (inline in page) |
| `/products/new` | inline form (slug preview, clone-from dropdown) |
| `/run/new` | redirects to `/products/new` (legacy bookmarks only) |
| `/run/[id]/stage/1` | `SelectableFile` list (reads `Stage1/`), upload → saves to `Stage1/`, Run Intake Agent, Proceed |
| `/run/[id]/stage/2` | `InlineEditor` (PRD loaded from `Stage2/*_current.md`), approve (saves `Stage2/*_Approved.md` + SQLite) / reject → Stage 1 |
| `/run/[id]/stage/3` | 3-tab research viewer (YouTube Research, Research, Competitor Scan); files matched from `Stage3/` via `matchTab()` regex; `InlineEditor` per tab; Run Agent button per tab; approve → auto-approves 3b → Stage 4 |
| `/run/[id]/stage/4` | "Run Synthesis Agent" button in section header (always visible); loads synthesis from `run.roadmap` → fallback `Stage4/*.md`; `InlineEditor`; approve saves `Stage4/*_Synthesis.md` + SQLite → Stage 5 / reject → Stage 3 |
| `/run/[id]/stage/3/review` | Research approved view |
| `/run/[id]/stage/5` | Stage5 Files panel (PDF/image preview + download from `Stage5/` docs folder); `DeckSlidePreview` per slide; generates Exec/Eng/Investor decks from synthesis; export saves `Stage5/*_<type>_deck.md`; Finish Run → dashboard |

## Linear wizard rules

- Stages unlock sequentially — Stage N is accessible only if Stage N-1 status is `approved`
- `WizardNav` reads `run.stages` to compute locked/unlocked/current state
- `rejectStage(id, returnTo)` (in `lib/store.ts`) locks `id` and every stage after it in `STAGE_SEQUENCE`, then sets `returnTo` back to `in_progress`. Downstream data (research, decks) is **not** automatically cleared — pages will show stale content until re-simulated
- Stage 3 still uses `COMPLETED_AGENTS` from `lib/store.ts` for the simulated agent log replay (no real backend yet)

## Approval UX (Stages 2–5)

- **Approval badge**: Green `✓ Approved` badge appears next to stage label when `run.stages[stageId] === 'approved'`
- **Edit detection**: Approve button disables unless content has changed since load (tracks `initialContent` vs `content` state)
- **Stage 2** (PRD Review): Button disabled if PRD not edited. Text: "Approve PRD → Market Research"
- **Stage 3** (Market Research): Button disabled if no tab content edited. Text: "Approve Market Research Reports → Synthesis"
- **Stage 4** (Synthesis): Button disabled if synthesis not edited. Text: "Approve Synthesis → Generate Decks"
- **Stage 5** (Output Decks): Deck tabs filtered to show only generated decks (`decks.length > 0`). Auto-selects first deck if active deck type becomes unavailable

## Stage 3 approval — single atomic update

`handleApprove` on Stage 3 must approve both stage `3` and `3b` simultaneously. Two consecutive `approveStage()` calls are **wrong** — React batches the `setRun` calls and both callbacks see the same `prev` state, leaving stage 3 stuck at `in_progress`. Use `buildStagesAfterApproveStage3(run.stages)` from `lib/store.ts` and call `updateRun()` once.

## Stage unlock rules

`isStageUnlocked(stageId, stages)` in `lib/utils.ts`:
- Stage is always accessible if `stages[stageId] === 'approved'` (already completed → always viewable)
- Otherwise: stage 1 always unlocked; others unlock when previous stage is `'approved'`
- This ensures completed products can navigate back to any prior stage to review results

## Delete product

Trash icon button (`Trash2`) in `ProductCard` — `opacity-0 group-hover:opacity-100`, sits outside the `<Link>` element so clicks don't navigate. Passes product to `onDeleteRequest` prop. `DeleteConfirmDialog` is an inline component in `dashboard/page.tsx` — modal with backdrop dismiss, product name, red delete button with spinner, inline error display. On confirm: calls `apiDeleteProduct`, removes from local `products` state without refetch.

## Completed status on Finish Run

`handleFinish` in Stage 5 explicitly constructs `completedStages` with all six stages set to `'approved'` and awaits `apiUpdateProduct` before `router.push('/dashboard')`. This ensures the DB is updated before the dashboard's `apiListProducts()` runs. It also fixes products with stale stage data (e.g. stage 3 stuck at `in_progress` from the old batch-update bug) — reaching Finish Run implies all prior stages were completed.
