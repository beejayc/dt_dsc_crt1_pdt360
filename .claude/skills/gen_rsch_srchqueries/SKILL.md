---
name: gen-rsch-srchqueries
description: Extract core concepts from a product requirements document (PRD) and generate 3 targeted search queries for different research channels—YouTube educational content, academic/industry resources (case studies, whitepapers, research papers), and competitor analysis. Use this skill whenever a user provides a PRD, product brief, feature specification, or business requirements and needs to research the landscape, competitive positioning, understand industry trends or technical best practices related to the product.
---

# Research Search Query Generator

Generate targeted search queries from product requirements documents (PRD) to streamline market research and competitive analysis. This skill extracts the core technical and business concepts from a PRD and formulates three distinct search queries optimized for different research channels.

## When to Use This Skill

Trigger this skill when:
- A user shares a PRD or product specification and mentions research, competitor analysis, or due diligence
- You need to help bootstrap market research, technical due diligence, or product positioning
- The user wants to understand what competitors, academics, or industry practitioners are doing in a specific problem space
- You're preparing to evaluate a product's technical feasibility or market fit

This is particularly valuable in product development workflows where you need to quickly understand the competitive landscape and industry best practices before proceeding to design, implementation, or GTM strategy.

---

## Core Workflow

### 1. Extract Key Dimensions from PRD

Parse the PRD to identify:

**Core Problem & Domain**
- What specific problem does the product solve?
- Which industry/vertical is it targeting?
- What's the primary use case?

**Key Technologies & Approaches**
- What technologies, frameworks, or methodologies does the product employ or rely on?
- Are there specific architectural patterns mentioned?
- Any algorithmic or data-driven components?

**Target Users & Competitors**
- Who are the intended users?
- What problem spaces or adjacent markets exist?
- Any explicit competitors mentioned?

**Unique Value Proposition**
- What makes this product different?
- What are the novel or differentiated aspects?

---

## Generate Three Optimized Queries

### Query 1: YouTube Search (Educational Content)

**Purpose:** Find educational videos, tutorials, and explanations about the core technologies, frameworks, or methodologies used in the product.

**Search Focus:**
- Tutorial-style content on key technologies
- How-to guides and demonstrations
- Educational breakdowns of concepts or frameworks
- Industry practitioners explaining best practices

**Format Guidelines:**
- Include concrete terms users would search for
- Favor tutorial and educational keywords
- Keep under 8-10 words for platform optimization
- Example template: `[technology/framework] [tutorial/guide/explanation] [use case]`

---

### Query 2: Web Search - Case Studies & Whitepapers

**Purpose:** Locate academic papers, industry whitepapers, case studies, and technical documentation from thought leaders and established practitioners.

**Search Focus:**
- Academic research and peer-reviewed papers
- Industry whitepapers and technical reports
- Real-world case studies and implementation stories
- Best practices documentation from established companies
- Research papers on core algorithms or methodologies

**Format Guidelines:**
- Include research-oriented terms like "whitepaper", "case study", "research", "implementation"
- Target specific industries or problem domains
- Favor technical depth and rigor
- Example template: `[domain] [specific problem] whitepaper case study OR implementation`

---

### Query 3: Competitor & Market Search

**Purpose:** Identify direct competitors, adjacent solutions, and market positioning in the competitive landscape.

**Search Focus:**
- Existing competitors and similar solutions
- Comparative analyses and benchmarks
- Market sizing and landscape reports
- Alternative approaches to solving the same problem
- Industry-specific solutions and platforms

**Format Guidelines:**
- Include competitor names if known, or category terms
- Use comparative language ("vs", "alternative to", "compared")
- Target market analysis and positioning
- Example template: `[product category] [alternatives/competitors] [comparison/vs] OR [market analysis]`

---

## Output Format

Return three search queries in this exact structure:

```markdown
## Research Search Queries

**Based on PRD Analysis:**
- Core Problem: [1-2 sentence summary]
- Key Technologies: [comma-separated list]
- Target Domain: [domain/vertical]

### Query 1: YouTube Search
[Search query optimized for YouTube's educational content]

**Why this query:** [1-2 sentences explaining what content this will surface and how it helps]

---

### Query 2: Web Search - Case Studies & Whitepapers
[Search query optimized for academic/industry resources]

**Why this query:** [1-2 sentences explaining what resources this will surface and their value]

---

### Query 3: Competitor & Market Search
[Search query optimized for competitive intelligence]

**Why this query:** [1-2 sentences explaining what competitive insights this will surface]
```

---

## Best Practices

### 1. Specificity Over Breadth
- Extract specific technologies, frameworks, and problem domains from the PRD
- Generic queries ("product research", "business best practices") are less useful than targeted ones
- Use proper names for frameworks, methodologies, or products when mentioned

### 2. Multi-Dimensional Thinking
- Consider the technical dimension (how it's built)
- Consider the domain/business dimension (what problem it solves)
- Consider the competitive dimension (who else is solving this)
- Each query should illuminate a different angle

### 3. Leverage Keywords from PRD
- Mine the PRD for:
  - Technology stack terms (frameworks, languages, databases)
  - Problem domain language (industry jargon, specific use cases)
  - Unique features or differentiators
  - Mentioned competitors or adjacent markets

### 4. Search Platform Optimization
- **YouTube:** Favor tutorial, educational, how-to, and "for beginners" keywords
- **Web Search:** Include academic/professional terms; "whitepaper", "case study", "research", "implementation"
- **Competitor Search:** Use comparative language; include product categories; look for "alternatives", "vs", "comparison"

### 5. Query Length & Clarity
- Keep queries concise (8-12 words is ideal)
- Use Boolean operators (OR, AND) strategically
- Avoid stop words where they reduce clarity
- Test-drive mentally: "Would I actually search for this?"

---

## Example

**Sample PRD Excerpt:**
> Product: Real-time data pipeline orchestration platform using Apache Kafka and Spark. Targets data engineering teams at mid-market companies. Key differentiator: AI-powered anomaly detection and auto-remediation.

**Generated Queries:**

### Query 1: YouTube Search
`Apache Kafka streaming pipeline tutorial real-time data`

**Why this query:** Surfaces educational content on building real-time data pipelines with Kafka, helping understand baseline approaches and best practices the product builds upon.

### Query 2: Web Search
`real-time data pipeline orchestration whitepaper case study implementation OR research`

**Why this query:** Uncovers academic research and industry case studies on orchestration challenges, competitive solutions, and technical architectures in this space.

### Query 3: Competitor & Market Search
`Kafka data pipeline orchestration platform alternatives vs Airflow OR Flink`

**Why this query:** Identifies direct competitors, comparative analyses, and market positioning within the orchestration and real-time data space.

---

## Integration Tips

### Use with Other Skills

This skill works well in combination with:
- **Content research skills** - After generating queries, use them to bootstrap research workflows
- **Competitive analysis** - Feed these queries into competitive intelligence gathering
- **Product strategy** - Use research findings to validate product positioning

### Iterative Refinement

If the queries don't feel targeted enough:
1. Ask the user for clarification on the core problem or differentiator
2. Identify which dimensions (technical, domain, competitive) need deeper exploration
3. Regenerate queries with refined focus

---

## Notes

- This skill generates **search queries**, not research itself. The user will run these queries and evaluate results.
- Queries are optimized for online search platforms (YouTube, Google, etc.)
- Adjust terminology based on PRD clarity — if the PRD is vague on core technologies, use broader domain language.
- These queries serve as a starting point; users may refine them based on initial results.