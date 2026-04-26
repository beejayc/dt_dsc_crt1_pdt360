# YouTube Research Report — Agentic AI Transformation for Business Analytics

**Date Generated:** April 23, 2026
**Videos Analyzed:** 1 (top video — deep focus report)
**Research Queries Used:**
- "agentic AI transformation business analytics 2024 2025"
- "agentic AI business analytics enterprise"
- "agentic AI data analytics transformation keynote"
- "agentic AI business intelligence analytics 2025"

---

## Top Video Selected

| Field | Detail |
|---|---|
| **Title** | Andrew Ng Explores The Rise Of AI Agents And Agentic Reasoning \| BUILD 2024 Keynote |
| **Channel** | Snowflake Inc. |
| **Views** | 1,088,296 |
| **Published** | November 19, 2024 |
| **Duration** | 26:51 |
| **URL** | https://www.youtube.com/watch?v=KrRD7r7y7NY |
| **Credibility** | Institutional — Snowflake BUILD 2024 conference keynote |

**Selection rationale:** Wins on all three dimensions simultaneously — institutional credibility (world-class speaker, major tech company conference), viewership scale (1.09M views), and direct analytical depth (four agentic design patterns with benchmark data, live visual analytics demo, explicit discussion of the AI application layer and data engineering).

---

## Speaker Profile

**Andrew Ng**
- Founder and Executive Chairman, Landing AI
- Co-Founder, Coursera
- Former head of Google Brain
- Former Chief Scientist, Baidu
- Creator of the deeplearning.ai curriculum (trained millions of AI practitioners)

---

## Full Transcript — Clean Text With Timestamps

### [0:00 — 0:30] Introduction

"Thank you. It's such a good time to be a builder. I'm excited to be back here at Snowflake Build. What I'd like to do today is share with you where I think are some of AI's biggest opportunities. You may have heard me say that I think AI is the new electricity — that's because AI is a general-purpose technology, like electricity. If I ask you what is electricity good for, it's always hard to answer because it's good for so many different things. And new AI technology is creating a huge set of opportunities for us to build new applications that weren't possible before."

---

### [0:50 — 1:48] The AI Stack and Where the Real Opportunity Lives

"People often ask me: where are the biggest AI opportunities? This is what I think of as the AI stack. At the lowest level is the semiconductors, and then on top of that a lot of the cloud infrastructure, including of course Snowflake, and then on top of that are many of the foundation model trainers and models. And it turns out that a lot of the media hype and excitement and social media buzz has been on these layers of the stack — kind of the new technology layers.

There's nothing wrong with that. But I think that almost by definition, there's another layer of the stack that has to work out even better — and that's the application layer — because we need the applications to generate even more value and even more revenue, so that you can really afford to pay the technology providers below. So I spend a lot of my time thinking about AI applications, and I think that's where a lot of the best opportunities will be to build new things."

---

### [1:51 — 3:10] Faster ML Development and Rapid Experimentation

"One of the trends that has been growing for the last couple of years — in no small part because of generative AI — is faster machine learning model development. In particular, generative AI is letting us build things faster than ever before. Take the problem of building a sentiment classifier — a typical workflow using supervised learning might be: take a month to get some labeled data, then train an AI model — that might take a few months — then find a cloud service or something to deploy on — that'll take another few months. And so for a long time, very valuable AI systems might take good AI teams 6 to 12 months to build.

But with generative AI, there are certain classes of applications where you can write a prompt in days and then deploy it in maybe days. And what this means is there are a lot of applications that used to take very good AI teams months to build that today you can build in maybe 10 days or so. This opens up the opportunity to experiment, build new prototypes, and ship new AI products."

---

### [3:13 — 4:50] Fast Experimentation as a Path to Invention

"Fast experimentation is becoming a more promising path to invention. Previously, if it took 6 months to build something, then we better study it, make sure there's user demand, have product managers look at it, document it, and then spend all that effort to build it. But now, for fast-moving AI teams, I see a design pattern where you can say: it'll take us a weekend to throw together a prototype — let's build 20 prototypes and see what sticks. And if 18 of them don't work out, we'll just ditch them and stick with what works.

One interesting implication is that evaluations — or evals, for short — are becoming a bigger bottleneck for how we build things. Back in the supervised learning world, if you're collecting 10,000 data points anyway to train a model, collecting an extra 1,000 data points for testing was fine. But for a lot of large language model-based apps, if there's no need to have any training data, if you make me slow down to collect a thousand test examples — boy, that seems like a huge bottleneck. And so the new development workflow often feels as if we're building and collecting data more in parallel rather than sequentially."

---

### [4:53 — 6:31] The New Mantra: Move Fast and Be Responsible

"The prototyping of machine learning has become much faster, but building a software application has lots of steps: does the product work, does the design work, does the software integration work, a lot of plumbing work, then after deployment DevOps and MLOps. So some of those other pieces are becoming faster but they haven't become faster at the same rate that the machine learning modeling part has become faster.

I think the mantra 'move fast and break things' got a bad rep because it broke things. I think some people interpret this to mean we shouldn't move fast — but I disagree with that. I think the better mantra is: move fast and be responsible. I'm seeing a lot of teams able to prototype quickly, evaluate and test robustly — without shipping anything out to the wider world that could cause damage or meaningful harm."

---

### [6:32 — 7:16] Agentic AI: The Single Most Important Technical Trend

"Now there's a lot going on in AI. Of all the things going on, in terms of technical trends, the one trend I'm most excited about is agentic AI workflows. So if you were to ask: what's the one most important AI technology to pay attention to? I would say it's agentic AI.

I think when I started saying this near the beginning of this year, it was a bit of a controversial statement. But now the word 'AI agents' has become so widely used by technical and non-technical people — it's become a little bit of a hype term. But let me share with you how I view AI agents and why I think they're important, approaching it just from a technical perspective."

---

### [7:16 — 8:31] Zero-Shot vs. Agentic Workflow — The Core Distinction

"The way that most of us use large language models today is with what's called zero-shot prompting — and that roughly means we would give it a prompt, ask it to write an essay or produce an output, and it's a bit like if we're going to a person and asking them to type out an essay by going from the first word to the last word all in one go, without ever using the backspace key. And it turns out people don't do our best writing this way. But despite the difficulty of being forced to write this way, language models do not bad — pretty well.

Here's what an agentic workflow looks like: to generate an essay, we ask an AI to first write an essay outline, and ask: do you need to do some web research? If so, let's download some web pages and put them into the context of the large language model. Then let's write the first draft, and then let's read the first draft and critique it and revise the draft. And by going round this loop over and over, it takes longer — but this results in a much better work output."

---

### [9:00 — 9:57] Benchmark Evidence — Agentic Workflows vs. Model Generations

"There are benchmarks that seem to show agentic workflows deliver much better results. This is the HumanEval Benchmark — a benchmark for coding puzzles. My team collected some data:

- GPT-3.5 zero-shot: **48%**
- GPT-4 zero-shot: **67%** — a huge improvement
- GPT-3.5 with an agentic workflow: **~95%**
- GPT-4 with an agentic workflow: even better

So the jump from zero-shot to agentic workflow is larger than the jump from one model generation to the next."

---

### [10:00 — 14:50] The Four Agentic Design Patterns

**Design Pattern 1: Reflection**

"I might start off prompting an LLM as a 'coder agent.' The LLM generates code. Then you construct a prompt that takes the code that was just generated and pastes the code back into the prompt, and asks: 'Here's some code intended for a task — examine this code and critique it.' The LLM may sometimes find some problems with it or make some useful suggestions. Then you prompt the same LLM with the feedback and ask it to improve the code, and it comes up with a new version. And maybe foreshadowing Tool Use — you can have the LLM run some unit tests and give the feedback of the unit test back to the LLM, providing additional feedback to help it iterate further. This type of reflection workflow is not magic — it doesn't solve all problems. But it will often take the baseline level performance and lift it to a better level."

**Design Pattern 2: Tool Use**

"A large language model can be prompted to generate a request for an API call — to have it decide when it needs to search the web, execute code, issue a customer refund, send an email, or pull up a calendar entry. Tool Use is a major design pattern that is letting large language models make function calls, and I think this is expanding what we can do with these agentic workflows."

**Design Pattern 3: Planning / Reasoning**

"If you were to give a fairly complex request — 'generate an image of a girl reading a book' — then an LLM can look at that and decide to first use an OpenPose model to detect the pose, then generate a picture of a girl, then describe the image, then use speech-to-text or TTS to generate audio. So in planning, an LLM looks at a complex request and picks a sequence of actions to execute in order to deliver on a complex task."

**Design Pattern 4: Multi-Agent Collaboration**

"Instead of prompting an LLM to just do one thing, you prompt the LLM to play different roles at different points in time. The different 'agents' interact with each other and come together to solve a task. I feel like there's an analogy to if you're running jobs on a CPU — why do we need multiple processes? It's all the same processor at the end of the day. But we found that having multiple threads and processes is a useful abstraction for developers to take a task and break it down into subtasks. Multi-agent collaboration is a bit like that too."

---

### [15:08 — 16:27] The Rise of Visual AI — Large Multimodal Model Agents

"I want to highlight one aspect I'm particularly excited about: the rise of not just large language model-based agents, but large multimodal model-based agents. Given an image, if you want to use an LMM, you could do zero-shot prompting — a bit like telling it: take a glance at the image and tell me the output. But just as with LLM-based agents, multimodal model-based agents can do better with an iterative workflow — where you approach the problem step by step: detect the faces, detect the numbers, put it together. With this more iterative workflow, you can actually get an agent to do planning, test, write code, plan, test, write code — and come up with a more complex plan expressed in code to deliver on more complex tasks."

---

### [16:27 — 22:40] Live Demo — Landing AI Vision Agent

Andrew Ng switches to a live laptop demo of Landing AI's Vision Agent (available at va.landing.ai):

**Demo 1 — Counting Players in a Soccer Game**
"I'm going to say: count the players in the field. What this kicks off is a process that runs for a couple of minutes — to think through how to write code in order to come up with a plan to give an accurate result for counting the number of players. The code has selected seven players on the field — and I think that's right: 1, 2, 3, 4, 5, 6, 7. And part of the output is that it has also generated code — actual Python code — that you can run over and over on a large collection of images."

**Demo 2 — Goal Detection in Sports Video**
"Given a video, split this soccer game into clips of 5 seconds, find the clip where a goal is being scored, and display a frame. The output says 10:15, so it thinks there's a goal around there. And there you go — that's the goal. And as instructed, it extracted some of the frames associated with this."

**Demo 3 — Video Metadata Extraction to DataFrame**
"Write a program to split the input video into small video chunks every 6 seconds, describe each chunk, and store the information in a Pandas DataFrame along with clip name, start and end time. This is a way to look at video data that you may have and generate metadata for it — that you can then store in Snowflake or somewhere — to then build other applications on top of."

**Demo 4 — Semantic Video Search Application**
"My team at Landing AI built this demo app that uses code from the Vision Agent to take the video, split into chunks, store the metadata, and when I do a search for 'skier airborne,' it shows the clips that have high similarity. Let's try: 'gray wolf at night' — here's a gray wolf at night. Let's try: 'black luggage with rainbow strap' — there are a lot of black luggage, but with rainbow strap: there it is."

---

### [22:33 — 25:56] The Updated AI Stack and Four Macro Trends

"In addition to the stack I showed (semiconductors, cloud infrastructure, foundation models, applications), there's actually a new emerging agentic orchestration layer — LangChain, LangGraph, and platforms like Landing AI's Vision Agent. This new layer is making it easier for developers to build applications on top.

If you had to make me pick what's the one most important trend, I would say it's agentic AI. But here are four things worth paying attention to:

1. **Faster token generation** — Groq, Cerebras, and others are working on semiconductor and software approaches that will make agentic workflows much more practical at scale.
2. **LLMs tuned for agentic contexts** — Models are being optimized not just to answer human questions but explicitly for tool use and agentic workflows. Anthropic recently released a model that supports computer use.
3. **Rising importance of data engineering for unstructured data** — With generative AI we're much better than ever before at processing text, images, video, and audio. Managing unstructured data and its metadata is becoming a first-class business priority.
4. **The visual AI revolution is arriving** — The text processing revolution has already arrived. The image processing revolution is in a slightly early phase — but it is coming, and many businesses will be able to get a lot more value out of their visual data than was possible before."

---

### [25:56 — 26:34] Closing

"This is a great time to be a builder. Generative AI is letting us experiment faster than ever. Agentic AI is expanding the set of things that are now possible. There are just so many new applications that we can now build — in visual AI or not in visual AI — that just weren't possible ever before. If you're interested in checking out the visual AI demos that I ran, please go to va.landing.ai."

---

## Key Points

1. **The application layer is where AI wealth is created.** Semiconductors and foundation models get the hype; the application layer must generate more value than all underlying layers combined. This is a direct call to action for product builders.
2. **Generative AI compressed build time from months to days.** A six-month supervised learning pipeline is now a 10-day prompt-based prototype, fundamentally changing what's worth building.
3. **Evaluations (evals) are the new bottleneck.** With training data no longer required, the constraint shifts to testing and validation. The new workflow builds and collects evals in parallel, not sequentially.
4. **Agentic workflows outperform model upgrades.** GPT-3.5 + agentic workflow (95%) > GPT-4 zero-shot (67%) on HumanEval. The design pattern often matters more than the model chosen.
5. **Four canonical agentic design patterns.** Reflection, Tool Use, Planning, Multi-Agent Collaboration — practical taxonomy for builders, not theoretical constructs.
6. **Unstructured visual data is the next analytics frontier.** Most enterprise data in blob storage (images, video, audio) is unreachable by traditional BI. Agentic vision models can extract structured metadata on demand.
7. **A new agentic orchestration layer is forming.** LangChain, LangGraph, Landing AI Vision Agent sit between foundation models and applications — a significant tooling opportunity.
8. **Data engineering becomes strategic, not just operational.** Managing unstructured data and its movement to where AI can process it is now a first-class business priority — directly relevant to Snowflake's positioning.
9. **LLMs tuned for agentic use are qualitatively different.** Models optimized for tool use and computer use (Anthropic Claude cited) enable a higher ceiling for what agentic workflows can accomplish.
10. **Visual AI is next after text.** Organizations that identify and map their unstructured visual assets now will be positioned to act first.

---

## Notable Quotes

> "Of all the things going on in AI, in terms of technical trends, the one trend I'm most excited about is agentic AI workflows. If you were to ask what's the one most important AI technology to pay attention to, I would say it's agentic AI."

> "The improvement from GPT-3.5 to GPT-4 is dwarfed by the improvement from GPT-3.5 zero-shot to GPT-3.5 using an agentic workflow — which gets up to about 95%."

> "AI is the new electricity — because AI is a general-purpose technology. If I ask you what is electricity good for, it's always hard to answer because it's good for so many different things."

> "Move fast and be responsible. I'm seeing a lot of teams able to prototype quickly, evaluate and test robustly — without shipping anything out to the wider world that could cause damage or meaningful harm."

> "The jump from zero-shot to agentic workflow is larger than the jump from one model generation to the next."

---

## Frameworks and Tools Referenced

| Framework / Tool | Category | Context |
|---|---|---|
| HumanEval Benchmark | Evaluation | Evidence for agentic workflow superiority over model generation jumps |
| GPT-3.5 / GPT-4 | Foundation Models | Benchmark reference points |
| LangChain | Agentic Orchestration | Existing orchestration layer, becoming increasingly agentic |
| LangGraph | Agentic Orchestration | LangChain's agentic extension |
| Landing AI Vision Agent (va.landing.ai) | Visual AI Agent Platform | Full live demo; publicly available |
| OpenPose | Computer Vision | Used in the Planning design pattern example for pose detection |
| Anthropic Claude (computer use) | Foundation Model | Example of LLM tuned explicitly for agentic/tool-use contexts |
| Groq / Cerebras | Hardware / Inference | Leaders in faster token generation (critical for agentic workflows) |
| Snowflake | Data Cloud | Named as the destination for AI-generated metadata from visual sources |
| Pandas DataFrame | Data Processing | Output structure for video metadata in Demo 3 |

---

## Business Analytics Relevance

This is the definitive foundational talk on why agentic AI is the transformational force in business analytics right now. Ng's argument directly challenges the existing analytics paradigm:

- Traditional analytics assumes data is structured and pre-labeled before analysis can happen.
- Agentic AI collapses that assumption. An agent can look at raw unstructured data — a video feed, an image archive, a legal document — and autonomously generate structured metadata, execute analysis plans, and output results in formats that existing BI stacks can consume.
- The benchmark evidence makes a powerful argument that future competitive advantage is not in which model you use but in whether you have built an agentic workflow around it.

---

## Thematic Analysis

**Theme 1: The Application Layer Is Where AI Wealth Is Created**
Ng explicitly argues that semiconductors and foundation models receive disproportionate attention while the application layer is where most builders should focus. For analytics product teams, this means building — not waiting for better models.

**Theme 2: Agentic Workflows Outperform Model Upgrades**
Organizations investing in agentic orchestration around existing models may outpace competitors who are waiting for the next foundation model release.

**Theme 3: Unstructured Data Is the Next Frontier for Business Analytics**
Traditional BI operates on structured tables. Agentic AI — especially multimodal agents — can convert unstructured visual data into structured, queryable metadata stored in platforms like Snowflake. Ng demonstrates this live with production-ready code.

**Theme 4: Evaluation Is the New Critical Bottleneck**
Investing in evaluation frameworks is now as important as investing in model selection.

**Theme 5: A New Infrastructure Layer Is Emerging**
Between foundation models and applications, a new agentic orchestration layer is forming. Organizations that build or adopt the right orchestration infrastructure early will have a structural advantage in deploying agentic analytics.

---

## Knowledge Gaps and Open Questions

1. **Governance and access control** — No discussion of row-level security, data governance, or audit trails when agents autonomously query enterprise data. Critical gap for regulated industries.
2. **Cost economics at scale** — No quantification of what it costs in API calls/compute to run an agentic vision pipeline over large data volumes. No TCO discussion.
3. **Failure modes and hallucination handling** — No discussion of error rates in production or how business users know when to trust agent output.
4. **Integration with existing BI stacks** — No discussion of how agent-generated metadata connects to Power BI, Tableau, Looker, or other visualization layers that business users use day-to-day.
5. **Human-in-the-loop design** — When should a human review or approve agent actions before they are committed (e.g., before a refund is issued, before metadata is written to a production table)?
6. **Small/mid-market applicability** — All examples are enterprise-scale. No discussion of whether organizations without dedicated data engineering teams can realistically adopt these workflows.
7. **Open-source alternatives** — LangChain/LangGraph are mentioned, but no coverage of fully open-source agentic stacks (CrewAI, AutoGen, etc.).

---

## Recommended Next Steps

1. **Build an agentic pipeline prototype against your own unstructured data.** The Vision Agent is publicly available at va.landing.ai. If your organization has image or video data in storage, this is the lowest-cost way to validate the value proposition for your specific data.
2. **Define your evaluation (evals) strategy before scaling.** Ng identifies evals as the new bottleneck. Before deploying any agentic analytics workflow in production, define how you measure whether agent outputs are correct — this is now the critical path, not model selection.
3. **Map your unstructured data assets.** Conduct a data audit specifically for unstructured sources: video, images, documents, audio. The next wave of analytics value is in this data.
4. **Monitor the agentic orchestration layer closely.** LangGraph, Landing AI Vision Agent, and Anthropic's computer use capability are all early-stage but moving fast. The infrastructure for agentic analytics is not yet mature and the competitive landscape will shift significantly over the next 12–18 months.

---

*Transcript extracted from YouTube (auto-generated, 661 segments). All view counts, dates, and speaker details verified April 23, 2026.*
