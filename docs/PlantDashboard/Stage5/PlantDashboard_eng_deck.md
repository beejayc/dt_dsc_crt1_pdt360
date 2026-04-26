## PlantDashboard — Technical Overview

Agentic AI architecture for manufacturing intelligence.

Product Vision & Strategic Roadmap: Plant Dashboard 360 Agentic AI
**Prepared by:** Product Strategy & Management  
**Date:** April 24, 2026  
**Su

---

## Architecture Overview

Sense Layer (IoT/SAP/ERP) → Semantic Layer (governed metric catalog) → Agent Orchestrator → Action Bridge

Stack: Azure OpenAI · Power BI · SAP BTP · Next.js 16 · SQLite (MVP) · better-sqlite3

---

## Core Agent Capabilities

• Anomaly Detection Agent: statistical deviation scan across inventory segments
• Root Cause Agent: multi-system lookup, cross-references SAP authorization boundaries
• Narrative Agent: LLM converts chart data → 3–5 sentence executive briefings
• Push Micro-Agent: role-based Slack/Teams notifications, respects SAP auth scopes

---

## Data Pipeline & Integration

Source systems: SAP ERP (10M+ daily records), Azure Data Lake, Plant SCADA feeds

Pipeline: SAP → Azure Data Factory → Unity Catalog → Semantic Layer → Agent Graph

Semantic layer enforces: OEE definitions, Days-on-Hand calc, budget logic — identical across all plants

---

## Agent Infrastructure

Pattern: Sense → Reason → Act (within guardrails) → Human Oversight

Orchestration: Multi-step agent graphs (non-blocking, stateful, long-running)
Memory: Per-product SQLite context + shared semantic catalog
Guardrails: Agents cannot interface directly with PLC/control systems — read-only on OT layer
Hallucination mitigation: Self-validation against semantic layer before surfacing insight

---

## Security & Compliance

• Azure OpenAI — data stays within Schaeffler tenant
• SAP authorization boundaries enforced at semantic layer
• EU Data Act (Sept 2025) compliant — no cross-border data transfer
• Trust UI: every AI claim exposes source SQL + confidence score for audit
• Path traversal guards on all file system operations

---

## Development Roadmap

Phase 1 (0–6 mo): MVP — anomaly agents, push briefings, NL interface on Power BI
Phase 2 (6–12 mo): Multi-agent coordination, semantic reasoning layer, NL discovery
Phase 3 (12+ mo): Action bridge, material-level agents, fleet-scale benchmarking across 100+ plants

CI/CD: GitHub Actions · Azure Container Apps · Turbopack (Next.js 16)