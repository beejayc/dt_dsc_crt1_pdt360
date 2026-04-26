# Product Requirements Document
## Product 360 — Full Spectrum Product Manager's CoPilot
### Focused Module: Intelligent Inventory Intelligence Layer for the Schaeffler Production Plant Dashboard

**Document status:** Draft v1.0
**Date:** April 23, 2026
**Prepared by:** product-insight-extractor agent
**Source inputs:** Schaeffler Award 2024 Nomination (PDF), Call Transcript with Nagi Almudhegi (April 21, 2026), Plant Dashboard Screenshots (Inventory / GPC views)

---

## 1. Product / Feature Name

**Name:** Product 360 — Intelligent Inventory Intelligence Layer (IIL)

**Tagline:** _From dashboards you navigate to insights that find you — giving every level of Schaeffler's global plant network instant answers on inventory health without manual drill-down._

**Context note:** This PRD covers the next-generation intelligence layer being designed on top of Schaeffler's existing Production Plant Dashboard. The base dashboard already exists and is widely adopted (500+ users, 60+ plants). The PRD addresses where it falls short and what must be built next.

---

## 2. Problem Statement

### The pain point

Schaeffler's Production Plant Dashboard is a proven, globally adopted tool — it replaced manual Excel-and-paper reporting with live SAP-connected KPIs across 60+ plants. But it has hit a ceiling. The dashboard surfaces data; it does not surface decisions.

**Specific unmet needs identified:**

- **Executive-level users (VPs, COOs, Regional Heads)** responsible for multiple plants and all product segments cannot quickly identify which plant or which segment is behaving anomalously. They must manually cycle through filters, plants, and segments — a slow, error-prone process that defeats the purpose of a real-time dashboard.
- **No automated anomaly alerting.** When inventory moves unexpectedly at the sub-segment level, no one is notified. A user must happen to be looking at the right view at the right time. The overall chart may appear flat even while a specific product line is spiking dramatically underneath.
- **No material-level drill-down.** The dashboard currently goes to sub-segment level. When something is wrong, users must exit the dashboard and run a separate SAP report to identify which specific part or material is driving the problem.
- **Manual data consumption remains the only path.** There is no push notification, no AI-generated summary, no proactive alert. Business decision-makers must visit the dashboard, set filters manually, and interpret numbers themselves — every single day.
- **Data source fragmentation for current-month data.** Prior months use the official controlling data (reliable, SAP-sourced). The current month relies on daily snapshots from different plant-level systems — creating inconsistency and complexity that users feel but cannot easily explain.

### Who suffers

- Plant Managers tracking a single plant daily — lower pain, they know their segment intimately.
- **Regional/Global Executives (highest pain)** — responsible for 100+ plants and dozens of product segments, they are the least equipped to self-serve insights from this dashboard.
- Plant Controllers and Finance/Logistics Controlling teams who must validate and reconcile data across sources.
- Segment Leaders who need sub-segment anomaly alerts to intervene before problems compound.

### What happens if NOT solved

- Inventory deviations go undetected until month-end financial close — too late to course-correct.
- Executives making budget and production decisions based on incomplete situational awareness.
- The dashboard, despite 60,000+ hours of productivity savings annually, stalls at being a reporting tool rather than an operational intelligence platform.
- Competitive pressure internally: if no improvement, plant teams will revert to local Excel workarounds or demand purpose-built local tools, fragmenting the global standard again.

### Root cause

The dashboard was architected for data access and KPI standardization — both goals achieved. The next layer — intelligent interpretation, anomaly detection, and proactive alerting — was never in scope. The call transcript confirms this explicitly: Nagi Almudhegi states the team "has not spent an inordinate amount of time" on prescriptive/descriptive analytics on inventory data, and acknowledges it as a clear gap. The technical architecture (Azure + Power BI + SAP pipelines) is in place; the intelligence layer on top of it is missing.

---

## 3. Target User Base

### Primary users

| Persona | Role | Department | Pain level |
|---|---|---|---|
| Regional Executive | VP / COO / Regional Head | Operations, SCM & Logistics | Very High |
| Plant Manager | Plant Manager | Plant Operations | Medium |
| Segment / Sub-segment Leader | Production Supervisor, Segment Lead | Manufacturing Floor | Medium |
| Plant Controller | Financial Controller | Logistics / Sales Controlling | Medium |

**Named stakeholders from sources:**
- Prasanna Gurumurthy — COO Automotive Americas (confirmed user, quoted in PDF)
- Peter Egner — VP SCM & Logistics Automotive (confirmed user, quoted in PDF)
- Jochen Kubik — Head of SCM&L BD Engine & Transmission 1 (decision-maker who escalated to global standard)
- Joachim Lorenz — Master Planning & Logistics Automotive Americas
- Kent Brown — Plant Manager, Stratford Aerospace
- Ryan Raquet — Plant Manager, Fort Mill 1
- Allen Bailey — Plant Manager, Cheraw 1
- Teresa Adams — Admin, Cheraw Campus
- Nagi Almudhegi — IT Americas, IBC-DSDF (product co-owner, subject matter expert, call participant)

### Secondary users / beneficiaries

- IT/BI teams maintaining and extending the dashboard (Klaus Willert, David Smit, Xiaoyan Hu — IT Americas)
- BD/BU (Business Division / Business Unit) role holders — explicitly mentioned as upcoming support target in 2024 roadmap
- Schaeffler executive leadership using aggregate views for strategic decisions

### User scale

- **Current:** 500+ active users globally (stated in PDF)
- **Projected:** 100+ production and logistics plants on global job stream (2024 roadmap milestone)
- **Geographic reach:** Americas, European Union, Greater China, Asia Pacific

### Technical proficiency

- **Low to none** for primary users (plant managers, executives, segment leads). They consume; they do not configure.
- **Medium** for plant controllers — comfortable with SAP and financial data, not with BI tools.
- **High** only for the IT/BI development team — not the target audience for product features.

### Geographic / market segments

- Schaeffler Automotive plants (primary — current rollout focus)
- Schaeffler Industrial plants (included in 2024 global rollout target)
- Americas region (origin of the dashboard, most mature adoption)
- Global (Europe, Greater China, Asia Pacific in scope)

---

## 4. Business Context & Strategic Fit

### Why now?

- The base Production Plant Dashboard reached global adoption in 2024 and was nominated for the Schaeffler Award Americas 2024 — the internal recognition moment creates a mandate to invest in the next evolution.
- Jochen Kubik (Head of SCM&L) formally adopted the Americas-built solution as the global SCM Automotive standard in April 2024. Global rollout is now active, covering 100+ plants. This is the right moment to add intelligence before the global footprint hardens around the current feature set.
- The call transcript (April 21, 2026) confirms an active product conversation — Nagi Almudhegi and Balaji Chandrasekaran are in discovery mode, identifying gaps and next steps. Investment decision is not yet made but the business case conversation has begun.
- Inventory is explicitly called out as "the most highly viewed page within the Schaeffler global system" — it is the highest-value starting point for any intelligence enhancement.

### Alignment with broader strategy

- Schaeffler's stated goal is Operational Excellence. The dashboard's own award submission headline: "A game changer on our manufacturing journey to Operational Excellence."
- Moving from standardized reporting to AI-assisted decision support is the natural next stage on that journey.
- The existing Power BI + Azure + SAP architecture is already capable of supporting advanced analytics — the infrastructure investment is done. The return on that investment increases with an intelligence layer on top.

### Internal stakeholders and sponsors

- **Operations Americas:** Jake Lorenz, Peter Kraemer, Jacob Vandesande (named in PDF, award submitters)
- **IT Americas:** Klaus Willert, Nagi Almudhegi, David Smit, Xiaoyan Hu
- **Executive sponsors / promoters:** Prasanna Gurumurthy, Brad Dineley, Ben Pfahl
- **Key business champion:** Jochen Kubik (escalated to global standard)

### Partnerships and integrations implied

- SAP ERP / SAP R/3 (primary data source — transactions, authorizations)
- SAP BW/P1 (Business Warehouse — reporting layer)
- SOCO and FACTS systems (controlling data, current-month deviation tracking)
- Azure cloud (central data repository — currently at ~150 GB of 200 GB capacity)
- Power BI (front-end visualization layer)
- GDP (Azure deployment template used since 2022 for fast deployment)

---

## 5. Scope

### What IS included (in scope)

**For this PRD — the Intelligent Inventory Intelligence Layer:**

1. **Automated anomaly detection** on inventory data — across plant, segment, and sub-segment levels — that identifies statistically unusual movements without requiring manual exploration.
2. **Proactive push alerting** — notify the right users (by role / authorization level) when an anomaly is detected, rather than requiring them to open the dashboard.
3. **AI-assisted narrative summaries** — plain-language explanations of what is happening in inventory at any level (global → plant → segment → sub-segment), generated automatically from the data.
4. **Executive-first views** — a redesigned summary layer for regional/global executives that surfaces the top 3–5 anomalies requiring attention across all plants, without manual filter navigation.
5. **Inventory trend forecasting** — extend the existing 90-day Days on Hand (DoH) projection with predictive signals, flagging plants trending toward budget overrun or stock-out risk before the month closes.
6. **Contextual comparison** — deviation to budget AND deviation to outlook already exist; add deviation to prior-period and peer-plant benchmarks to give users richer context without extra clicks.

**In scope for existing dashboard (already built, maintained):**
- 13 KPI modules including inventory, production credit, attendance, premium freight, customer backlog, delivery reliability, complaints, sales, output
- SAP authorization-based role filtering (plant/segment/sub-segment level access controls)
- Monthly, daily, and weekly snapshot views
- Dynamic currency conversion
- Outlook version indicator and live announcements banner

### What is explicitly NOT in scope

- **Material-level drill-down** — explicitly flagged by Nagi Almudhegi as technically blocked. Current Azure database is at 150 GB of 200 GB capacity. Adding material-level data would increase database size by ~10x. This is a future phase requiring a separate technical scoping and infrastructure decision.
- **Changes to other KPI modules** (production credit, attendance, etc.) — this PRD focuses exclusively on the Inventory module enhancement.
- **New data sources beyond SAP/SOCO/FACTS** — no new ERP integrations in this phase.
- **External-facing features** — all users are internal Schaeffler employees.
- **Auth/multi-user management** — SAP authorization logic already handles this; no changes to access control model.

### Phase / MVP boundaries

- **Phase 1 (MVP):** Anomaly detection engine + executive summary view for inventory page. Alert notification (email or in-app banner). Works at sub-segment level — no material level.
- **Phase 2:** Predictive DoH forecasting with risk flags. Peer-plant benchmarking.
- **Phase 3 [Future, pending technical resolution]:** Material-level drill-down, requiring Azure capacity expansion or alternative data architecture (delta/incremental load, data lakehouse approach).

### Key assumptions about scope

- The existing Power BI + Azure + SAP pipeline infrastructure is stable and will not be redesigned.
- SAP authorization logic continues to govern all data access — any intelligence feature must respect existing role-based access.
- The anomaly detection model will operate on daily snapshots (T-1 data), not real-time streaming.

---

## 6. Key Features & Capabilities

### Core functional requirements (must have)

**F1 — Anomaly Detection Engine**
- Automatically compare each plant/segment/sub-segment's daily inventory snapshot against its own historical baseline, budget, and outlook.
- Flag movements that exceed a configurable threshold (e.g., >X% deviation from 7-day rolling average) as anomalies.
- Classify anomaly severity: low / medium / critical.
- Run on each daily data refresh (T-1 snapshot cadence).

**F2 — Executive Anomaly Dashboard ("Top Issues" View)**
- A dedicated view visible to users with regional/global authorization showing the top N anomalies across all plants and segments they have access to.
- Each anomaly card shows: Plant, Segment, Deviation type, Severity, Days on Hand impact, and one-line AI narrative.
- Clickable — takes user directly to the relevant filtered view in the existing inventory page.

**F3 — Proactive Alert Notifications**
- Push notifications (email initially; in-app banner secondary) triggered by anomaly detection.
- Alerts routed by SAP authorization — a VP of Americas receives alerts for all Americas plants; a segment leader receives only their segment.
- Alert content: plain-language summary of the anomaly with a direct link to the dashboard view.

**F4 — AI-Generated Inventory Narrative**
- On the inventory page, per-plant view, auto-generate a 3–5 sentence plain English summary of current inventory status: overall health, key deviations, DoH trajectory.
- Updates daily with each snapshot refresh.
- Accessible to all users with access to that plant view.

**F5 — Inventory Type Breakdown Anomaly Highlighting**
- Within the stacked bar chart (WIP / Finished Goods / Semi-Finished / Raw Materials / Trading Goods), visually highlight which inventory type is driving the overall movement.
- Address the specific gap Nagi identified: the overall chart can look flat while one category (e.g., Work in Process) moves dramatically.

### Secondary features / nice-to-haves

- Peer-plant benchmarking: compare a plant's DoH to regional average for similar plant type.
- Anomaly history log: show users a chronological record of past anomalies for a given plant/segment.
- User-configurable alert thresholds (plant controllers can set their own sensitivity).
- Mobile-optimized layout for executive anomaly view (Power BI mobile app compatibility).

### Technical / integration constraints mentioned

- Database capacity constraint: Azure database at ~150 GB / 200 GB. Any feature that increases data storage must be evaluated against this ceiling. Material-level data is explicitly out of scope for this reason.
- Data latency: all data is T-1 (previous day snapshot). The intelligence layer must clearly communicate this to users — "as of yesterday" must remain visible.
- Current-month data comes from daily plant-level reports (not the official controlling source), creating inherent inconsistency in the current period. The anomaly engine must account for this and avoid false positives driven by data source switching at month boundaries.
- SAP authorization API must govern all feature access — no user should see an anomaly alert for a plant/segment they do not have SAP access to.
- Power BI is the front-end. Custom ML or AI features must be delivered via Azure ML or similar backend service that Power BI can consume through its data connector — not through native Power BI AI visuals alone.

---

## 7. User Stories (Top 5)

**US-1 — Executive Situational Awareness**
As a Regional VP of Operations, I want to open the dashboard and immediately see which of my plants or segments have inventory problems today — without manually clicking through every plant and filter — so that I can direct my attention and management energy where it is actually needed.

**US-2 — Proactive Anomaly Alerting**
As a Plant Controller, I want to receive an automatic notification when my plant's inventory deviates significantly from budget or outlook — even when I am not actively looking at the dashboard — so that I can investigate and respond before the deviation compounds over multiple days.

**US-3 — Understanding the "Why" Within a Category**
As a Segment Leader, I want to see which specific inventory type (Work in Process, Finished Goods, Raw Materials, etc.) is driving an overall change in my segment's inventory position — highlighted visually without extra clicks — so that I can immediately identify the root operational cause.

**US-4 — AI-Assisted Daily Briefing**
As a Plant Manager, I want to read a short plain-English summary of my plant's inventory status each morning when I open the dashboard — instead of interpreting multiple charts and tables — so that I can make faster decisions and spend less time on report reading.

**US-5 — Sub-Segment Drill-Down to Confirm Action**
As a Segment Leader, I want to drill from an anomaly alert directly to the specific sub-segment view that triggered it — pre-filtered and with the anomaly highlighted — so that I can confirm the issue and take corrective action without navigating through multiple dashboard pages.

---

## 8. Acceptance Criteria

### AC-1: Anomaly Detection

**Given** the daily inventory snapshot has loaded for any plant/segment/sub-segment,
**When** the system compares current values against the 7-day rolling average and the budget/outlook,
**Then** any deviation exceeding the configured threshold is flagged as an anomaly with a severity level, and is visible in the Executive Anomaly Dashboard within the same business day.

### AC-2: Executive Anomaly View

**Given** a user with regional or global authorization logs into the Production Plant Dashboard,
**When** they open the Inventory module,
**Then** they see a "Top Issues" panel showing the top 5 anomalies (by severity) across all plants they have access to, each with plant name, segment, deviation size, and a one-line explanation — without applying any filters.

### AC-3: Alert Notification Delivery

**Given** an anomaly is detected for Plant X / Segment Y,
**When** the daily anomaly detection run completes,
**Then** all users with SAP authorization for Plant X / Segment Y receive an email alert within 2 hours of data refresh, containing the plant name, segment, deviation type, severity, and a direct link to the filtered dashboard view.

### AC-4: AI Narrative Accuracy

**Given** a plant view is open on the Inventory page,
**When** the page loads,
**Then** a plain-English narrative summary is displayed that correctly identifies: (a) overall inventory health vs budget, (b) the top deviating category (inventory type), (c) the current DoH vs budgeted DoH — with no more than one factual error per summary, validated by plant controller spot-check.

### AC-5: Inventory Type Anomaly Highlighting

**Given** the Monthly View stacked bar chart is displayed for any plant,
**When** one inventory type has moved by more than [threshold]% relative to its own prior period while the total has moved less than [threshold/2]%,
**Then** that inventory type's bar segment is visually highlighted (e.g., color contrast, border, or label callout) to draw attention to the specific driver.

### AC-6: SAP Authorization Respect

**Given** any anomaly alert or executive summary view is generated,
**When** it is delivered to or displayed for a specific user,
**Then** it contains ONLY data for plants and segments that user is authorized to access in SAP — no cross-authorization data leakage under any condition.

---

## 9. Business Metrics & Success Criteria

### Primary KPIs

| Metric | Baseline (current state) | Target | Time horizon |
|---|---|---|---|
| Time for an executive to identify the top inventory issue across their region | [To be confirmed] — estimated 15–30 min manual navigation | Under 2 minutes via Executive Anomaly View | 3 months post-launch |
| % of material inventory anomalies caught proactively (before month-end close) | ~0% (no alerting exists) | >80% of significant anomalies flagged within 24 hours of occurrence | 6 months post-launch |
| User adoption of anomaly alert feature | N/A — does not exist | >70% of eligible executive/VP users actively using alerts within 90 days | 90 days post-launch |
| Dashboard sessions per week per executive-level user | [To be confirmed] | Increase by 20% (signal of relevance and trust) | 6 months post-launch |

### Secondary / leading indicators

- Number of anomaly alerts acknowledged (clicked through) vs. ignored — measures alert quality / signal-to-noise ratio.
- Number of manual filter operations by executive users per session — target: decreasing trend post-feature launch.
- User satisfaction score (quarterly survey) — target: improvement from current baseline [To be confirmed].
- Time from anomaly detection to corrective action initiated (process KPI) — [To be confirmed baseline].

### Baseline / current state (from sources)

- 60,000+ hours of productivity savings annually across 60+ plants — from the existing dashboard (PDF, confirmed).
- 10,000+ hours/year of manual effort reduction in Americas alone — existing dashboard.
- 10 million+ records processed daily from multiple SAP clients — existing pipeline.
- 500+ active users globally.
- CO2 reduction: up to 4,500 pounds annually from eliminating paper prints (existing dashboard).
- Database: ~150 GB of 200 GB Azure capacity in use.

### Target improvement from intelligence layer

- Additional productivity gain from reduced navigation time: [To be confirmed — estimate pending user time-study].
- Reduction in inventory budget deviation: [To be confirmed — depends on business case study with stakeholders].
- ROI: existing dashboard delivers 60,000 hours/year. A 10% further improvement = 6,000 additional hours/year. At Schaeffler's internal cost-per-hour benchmark [To be confirmed], the ROI case is material.

### Time horizon

- MVP (Phase 1): [To be confirmed] — active discovery phase as of April 2026.
- Phase 2: [To be confirmed].
- Full global rollout: [To be confirmed].

---

## 10. Risks & Dependencies

### Key risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Anomaly detection generates too many false positives → users ignore alerts ("alert fatigue") | Medium | High | Calibrate thresholds carefully with plant controllers during pilot; start conservative, tune over time |
| Azure database capacity ceiling (150/200 GB) limits feature scope | High | High | No material-level data in Phase 1; design analytics to operate on existing aggregated data only |
| Current-month data inconsistency (daily reports vs. controlling data) causes unreliable anomaly signals at month boundaries | Medium | Medium | Add explicit data source indicator on all anomaly outputs; suppress or caveat alerts during month-end data source switchover period |
| SAP authorization complexity causes incorrect alert routing — user receives alerts for plants they should not see | Low | Very High | Full authorization logic audit before alerting goes live; test all role types |
| Low executive adoption — executives accustomed to manual navigation may not trust or use AI-generated summaries | Medium | High | Co-design executive view with 2–3 named executive stakeholders (Prasanna Gurumurthy, Peter Egner) before build |
| Power BI limitations for embedding custom ML outputs | Medium | Medium | Evaluate Azure ML + Power BI connector pathway early in architecture phase |

### Blockers / dependencies

- **Stakeholder discovery call (pending):** Nagi Almudhegi mentioned on the call (April 21, 2026) that he still needs to set up a call with "one of our key stakeholders" to understand how executives actually use the dashboard. This call must happen before UX design begins.
- **Azure capacity planning:** Any feature design must be cleared against the 150/200 GB ceiling. Infrastructure team (IT Americas) must sign off on capacity allocation.
- **SAP authorization API:** The existing SAP authorization API (built in 2021) must be extended or confirmed capable of powering alert routing by user role.
- **Data science / ML resource:** An anomaly detection model must be designed, trained, and deployed. This requires a data scientist with access to historical inventory snapshot data. [Resource not yet assigned — To be confirmed.]
- **IT Americas team bandwidth:** Klaus Willert, Nagi Almudhegi, David Smit, Xiaoyan Hu are currently supporting global rollout of the existing dashboard. Capacity for net-new feature development must be confirmed.

### Assumptions that could invalidate the product if wrong

- **Assumption:** Executive users want proactive alerts rather than a better self-serve dashboard. If research reveals they prefer to explore on their own terms, the alerting feature value proposition changes significantly.
- **Assumption:** Daily T-1 snapshot granularity is sufficient for anomaly detection. If anomalies typically develop and resolve within a single day, a daily cadence will miss them.
- **Assumption:** The existing Power BI + Azure infrastructure can support an ML inference pipeline without a major re-architecture. If not, the delivery timeline changes substantially.
- **Assumption:** Plant controllers and segment leaders will trust AI-generated narratives enough to act on them without manual verification. Adoption depends on this trust being earned quickly.

---

## 11. Timeline & Milestones

### Historical timeline (existing dashboard — from PDF)

| Year | Milestone |
|---|---|
| 2020 | First 8 KPIs in Tableau, currency conversion, EP1 plants |
| 2021 | Extended to 12 KPIs, SAP Pxx data included, SAP spool solution, SAP Authorization API |
| 2022 | Architecture redesigned, backend moved to SDP, frontend migrated to Power BI, GDP Azure template |
| 2023 | Backend enhanced, global rollout prep, 3 extra KPIs, SOCO/FACTS data added, first prediction feature |
| 2024 | Global rollout for Automotive/Industrial, PCR Drill-down Command Center, BD/BU role support, 100+ plant job stream |

### Current state (as of April 2026)

- Active discovery phase for Intelligent Inventory Intelligence Layer.
- Call transcript (April 21, 2026) represents early product discovery conversation.
- No timelines or committed delivery dates have been established for the new intelligence layer.

### Proposed next steps (to establish timeline)

1. **Stakeholder discovery call** (mentioned as pending by Nagi — target: May 2026) — with executive users to validate pain points and feature priorities.
2. **Technical feasibility assessment** — Azure capacity, Power BI ML connector, anomaly detection approach (target: May 2026).
3. **MVP scope lock** — align on Phase 1 feature set (target: June 2026).
4. **Phase 1 build and pilot** — [To be confirmed — estimated 3–4 months].
5. **Pilot with 2–3 plants in Americas** before global rollout.

---

## 12. Open Questions & Gaps

### Missing information that would strengthen this PRD

1. **How do executives actually use the dashboard today?** Nagi explicitly flagged this as unknown — the pending stakeholder call will answer this. PRD section on user stories and acceptance criteria should be re-reviewed after that call.
2. **What is the baseline time executives spend on dashboard navigation per day?** Needed to quantify the efficiency gain from the Executive Anomaly View.
3. **What deviation thresholds are operationally meaningful?** Plant controllers must define what constitutes a "real" anomaly vs. normal daily variation. Without this, the detection model cannot be calibrated.
4. **Who owns the product roadmap and budget for this enhancement?** The existing dashboard is owned jointly by Operations Americas and IT Americas. Who is the product owner for the intelligence layer? [To be confirmed.]
5. **What is the expected timeline and resource commitment?** No PM, engineer, or data scientist has been formally assigned to this work yet.
6. **What is Schaeffler's internal data privacy / governance policy for AI-generated content?** AI narratives will summarize financial inventory data — does this require an internal review or approval process before deployment?
7. **Is there a Schaeffler-wide BI/AI standards body** that must approve new AI features on the Production Plant Dashboard?
8. **Material-level data architecture:** The call identified this as a future need but a current technical blocker. Is there a timeline or budget for the Azure capacity expansion or alternative architecture needed to unlock material-level visibility?

### Decisions still to be made

- Alert delivery channel: email only, or also in-app Power BI notification, or mobile push?
- Anomaly detection approach: statistical (rule-based thresholds) vs. machine learning (learned baselines)? Who decides and builds this?
- Who configures alert thresholds — IT, plant controllers, or self-service by users?
- Pilot plant selection for Phase 1 — Americas only, or include one EU plant?

### Conflicting or unclear areas

- **Inventory type breakdown in screenshots vs. call transcript:** The screenshots show GPC (inventory) broken down as Budget / Tools / Items / After-Market / Trading Goods. The call transcript describes WIP / Finished Goods / Semi-Finished / Raw Materials / Trading Goods. These appear to be two different categorization schemes (one financial/GPC-category, one operational/material-type). It is unclear whether the intelligence layer should operate on one or both, and which breakdown is more actionable for anomaly detection. [Clarification needed from Nagi/IT Americas.]
- **"IBC" plant codes in screenshots:** The Inventory Tracking table in the screenshots shows plant codes prefixed with "IBC" (e.g., 000112-IBC, 000114-IBC). The call transcript discusses plant 51 and plant 52. It is unclear whether IBC plants are a specific subset, a regional coding, or a test environment view. [To be confirmed.]
- **The "Infinity" value in the Budget column:** Image 2 shows "Infinity" as the budget value for plant 000112-IBC (Plant Level RNA-Chorus). This is likely a data or configuration issue — a plant with no budget set. The intelligence layer must handle null/infinity budget values gracefully without generating false anomaly alerts.

---

## 13. Source Traceability

| PRD Section | Derived from | Inferred vs. Stated |
|---|---|---|
| Problem statement — manual navigation pain for executives | Call transcript (Nagi, 16:55–19:46) | Stated explicitly |
| Problem statement — no anomaly alerting | Call transcript (Nagi, 9:00–10:39) | Stated explicitly |
| Problem statement — no material-level drill-down | Call transcript (Nagi, 20:47–21:41) | Stated explicitly |
| Problem statement — data source fragmentation (current month) | Call transcript (Nagi, 13:00–15:59) | Stated explicitly |
| 60,000 hours/year productivity savings | PDF Slide 2 + Slide 9 | Stated explicitly |
| 500+ users, 60+ plants | PDF Slide 2 | Stated explicitly |
| 10,000+ hours/year Americas reduction | PDF Slide 9 | Stated explicitly |
| 10M+ records processed daily | PDF Slide 9 | Stated explicitly |
| 4,500 lbs CO2 reduction annually | PDF Slide 2 + Slide 9 | Stated explicitly |
| Azure at 150/200 GB capacity | Call transcript (Nagi, 21:25) | Stated explicitly |
| 13 KPI modules listed (inventory, production credit, etc.) | PDF Slide 4 (Solution Overview diagram) | Stated explicitly |
| SAP Authorization API (2021) | PDF Slide 8 (timeline) | Stated explicitly |
| Historical timeline 2020–2024 | PDF Slide 8 | Stated explicitly |
| Named stakeholder roles and quotes | PDF Slide 10 (customer voice), Slide 11 (credits) | Stated explicitly |
| Executive pain = too many plants/segments to manually monitor | Call transcript (Nagi, 17:08–19:23) | Stated explicitly |
| Segment = product line within a plant | Call transcript (Nagi, 22:37–23:39) | Stated explicitly (with example: chain, tappets, VCT, ACHZA) |
| Sub-segment = sub-operation of a line (assembly, components, cold forming) | Call transcript (Nagi, 23:52–26:54) | Stated explicitly |
| Inventory snapshot is T-1 (previous day) | Call transcript (Nagi, 5:30–6:10) | Stated explicitly |
| DoH (Days on Hand, 90-day projection) = most important KPI | Call transcript (Nagi, ~14:00) | Stated explicitly |
| Phase 3 material-level = needs separate architecture decision | Call transcript (Nagi, 20:47–21:41) | Stated explicitly |
| Jochen Kubik adopted as global SCM Automotive standard, April 2024 | PDF Slide 10 (Kubik quote) | Stated explicitly |
| Pending stakeholder call with executive users (not yet done) | Call transcript (Nagi, 17:08) | Stated explicitly |
| Executive Anomaly View design concept | This PRD — synthesized from stated pain points | [INFERRED] — solution design, not stated |
| AI narrative feature | This PRD — synthesized from stated gap ("descriptive/prescriptive analytics gap") | [INFERRED] from Nagi's explicit gap statement |
| Phase 1 / Phase 2 / Phase 3 phasing structure | This PRD | [INFERRED] — logical sequencing based on stated constraints |
| Pilot in Americas before global rollout | This PRD | [INFERRED] from historical pattern (Americas originated, then global) |
| Alert delivery via email initially | This PRD | [INFERRED] — no delivery channel specified in inputs |
| "Infinity" budget value = data/config issue | Screenshot Image 2 | [INFERRED] — value visible, explanation inferred |
| GPC vs. material-type categorization conflict | Screenshot Image 1+2 vs. call transcript | [INFERRED] — discrepancy identified by cross-reading sources |

---

_End of PRD v1.0_
_Next step: Schedule stakeholder discovery call with executive users (action item: Nagi Almudhegi) and validate Section 7 user stories and Section 9 metrics with named stakeholders before moving to architecture phase._
