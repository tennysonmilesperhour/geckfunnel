# Geck Sales Funnel

AI-powered sales funnel for Geck Inspect + Geck Data, built on SPIN selling methodology.

## Folder structure

```
geck-sales-funnel/
├── README.md                        ← you are here
├── docs/                            ← project DNA (read first)
│   ├── CONTEXT.md                  ← what this project is and who it serves
│   ├── INTENT.md                   ← goals, non-goals, success criteria
│   ├── IDENTITY.md                 ← voice/tone rules (Tennyson's voice)
│   ├── DECISIONS.md                ← architecture decision records (ADRs)
│   └── ARCHITECTURE.md             ← system design, data model, agent pipeline
├── prompts/                         ← the AI brains
│   └── PROMPT_LIBRARY.md           ← all 7 agent prompts, paste-ready
├── messages/                        ← the AI mouths
│   └── SPIN_MESSAGE_LIBRARY.md     ← 40+ tested-pattern message variants
├── frameworks/                      ← sales methodology layer
│   ├── HORMOZI_FRAMEWORKS.md       ← Value Equation, Money Model, etc. — adapted
│   ├── HORMOZI_INTEGRATION_PATCHES.md ← what to update in existing files
│   └── THE_ROSTER.md               ← curated list of other thinkers worth studying
├── positioning/                     ← Dunford analysis and integration
│   ├── DUNFORD_ANALYSIS.md         ← positioning canvas applied to both products
│   └── INTEGRATION_PATCHES_DUNFORD_FITZPATRICK_VOSS.md ← updates to deploy
├── offers/                          ← the actual products being sold
│   └── GRAND_SLAM_OFFERS.md        ← every tier constructed via Value Equation
├── chatbot/                         ← customer-facing funnel page
│   ├── index.html                  ← standalone cold funnel site (deploy to Vercel)
│   ├── supabase-edge-function.ts   ← backend (deploy to Supabase)
│   ├── supabase-schema.sql         ← database setup (run in Supabase SQL editor)
│   └── DEPLOYMENT_GUIDE.md         ← non-coder walkthrough to get it live
├── playbooks/                       ← human operator guides
│   ├── WEEK_1_PLAYBOOK.md          ← day-by-day first week of outreach
│   └── LISTENING_PROTOCOL.md       ← Fitzpatrick Mom Test for processing replies
├── operations/                      ← living operational docs
│   ├── THE_SAWING_PLAN.md          ← Day 0-14 plan to start AI-assisted outreach
│   ├── CO_PILOT_SETUP.md           ← Claude Project setup for the AI co-pilot
│   ├── FRAMEWORK_STACK_TRACKER.md  ← meta-doc: which frameworks where, performance
│   ├── FRAMEWORK_TRACKER.xlsx      ← framework deployment + performance spreadsheet
│   └── PIPELINE_TRACKER.xlsx       ← daily-use prospect tracker (the operational tool)
└── automation/                      ← Phase 2 reference (build later)
    └── ORCHESTRATION_SPEC.md       ← scheduled agents + MCP server design
```

## Methodology stack

This project blends two complementary frameworks:

- **SPIN selling (Rackham)** — the dialogue layer; how we ask questions and uncover need
- **Hormozi frameworks** — the offer layer; how we construct what we sell and price it

SPIN is in the prompts and messages. Hormozi is in the frameworks/ and offers/ folders. Together they form the strategy: SPIN finds the need, Hormozi-constructed offers fill it.

## Suggested reading order

**If you're brand new to this project (Week 0):**
1. `docs/CONTEXT.md` — what is this
2. `docs/INTENT.md` — what are we trying to do
3. `playbooks/WEEK_1_PLAYBOOK.md` — what do I do Monday

**If you're actively running outreach:**
- `messages/SPIN_MESSAGE_LIBRARY.md` — grab a variant, send

**If you're building/configuring the system:**
1. `docs/ARCHITECTURE.md` — how the pieces connect
2. `prompts/PROMPT_LIBRARY.md` — what to paste into Claude API calls
3. `chatbot/DEPLOYMENT_GUIDE.md` — how to ship the customer-facing site

**If you're planning Phase 2 automation:**
- `automation/ORCHESTRATION_SPEC.md` — full design spec

**If you're an AI assistant joining this project:**
Read the docs in this order: CONTEXT → INTENT → IDENTITY → DECISIONS → ARCHITECTURE → PROMPT_LIBRARY. That's the full picture in ~20 minutes of reading.

## When starting a new Claude / Claude Code session

Point it at these files in this order:
1. `docs/CONTEXT.md` (what are we building)
2. `docs/INTENT.md` (what are we optimizing for)
3. `docs/IDENTITY.md` (how does it sound)
4. `docs/ARCHITECTURE.md` (how is it put together)
5. `docs/DECISIONS.md` (why did we choose this)
6. `prompts/PROMPT_LIBRARY.md` (the actual prompts to deploy)

## Phase gate

- **Phase 1 (current):** Zero-cost stack, manual outreach with AI-drafted messages, validate message-market fit
- **Phase 2:** Semi-automated, Researcher + Segmenter + Composer running
- **Phase 3:** Full agentic pipeline with paid scraping tools reinvested from revenue

## Related projects

- **Geck Inspect** — the product being sold (primary)
- **Geck Data** — analytics product being sold (business tier)
- **Tennys Crested Geckos** — the brand identity backing outreach (tennyscrestedgeckos.com)
