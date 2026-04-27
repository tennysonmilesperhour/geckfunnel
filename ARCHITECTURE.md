# ARCHITECTURE.md — Geck Sales Funnel

> The "how the pieces fit together" document.
> Read this with a cup of coffee when you need to understand what talks to what.

---

## System Overview

Seven AI agents in a linear pipeline, with Supabase as shared state and Base44 as the operator interface.

```
┌─────────────────────────────────────────────────────────────────────┐
│                        DATA FLOW                                     │
│                                                                      │
│   External sources                                                   │
│   ┌──────────────────────────────────────────────┐                  │
│   │ IG follower lists • Morph Market • Expo dirs │                  │
│   │ Google Maps • Hunter.io • Apollo free tier    │                  │
│   └────────────────────┬─────────────────────────┘                  │
│                        │                                             │
│                        ▼                                             │
│                 [1] SCOUT ◄──── seeds list (managed in Base44)      │
│                        │                                             │
│                        ▼                                             │
│              prospects (Supabase)                                    │
│                        │                                             │
│                        ▼                                             │
│                 [2] RESEARCHER ◄──── Claude API (Haiku)             │
│                        │                                             │
│                        ▼                                             │
│           prospects.enriched = true                                  │
│                        │                                             │
│                        ▼                                             │
│                 [3] SEGMENTER ◄──── Claude API (Haiku)              │
│                        │                                             │
│                        ▼                                             │
│           prospects.score, prospects.segment                         │
│                        │                                             │
│                        ▼                                             │
│                 [4] COMPOSER ◄──── Claude API (Opus)                │
│                        │                                             │
│                        ▼                                             │
│                messages.draft                                        │
│                        │                                             │
│                   ┌────┴────┐                                        │
│                   ▼         ▼                                        │
│            (operator review)                                         │
│                   │         │                                        │
│                   ▼         ▼                                        │
│                 [5] SENDER                                           │
│                 ├─ Email: Gmail API                                  │
│                 ├─ IG DM: manual-assist via Base44 queue             │
│                 └─ IG comment→DM: ManyChat free tier                 │
│                        │                                             │
│                        ▼                                             │
│              messages.sent_at populated                              │
│                        │                                             │
│                        ▼                                             │
│              ── prospect replies ──                                  │
│                        │                                             │
│                        ▼                                             │
│                 [6] CONVERSATIONALIST ◄──── Claude API (Opus)       │
│                        │                                             │
│                   ┌────┴────┐                                        │
│                   ▼         ▼                                        │
│              (continue)   (HANDOFF signal)                           │
│                             │                                        │
│                             ▼                                        │
│                      [7] CLOSER                                      │
│                      ├─ Hobbyist: signup link, onboarding seq       │
│                      └─ Business: Calendly → Tennyson demo          │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Data Model (Supabase tables)

### `prospects`
Every person we've ever discovered.

| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| source | text | 'ig_followers', 'morph_market', 'apollo', 'manual' |
| source_ref | text | original ID from source |
| handle | text | IG handle or email address |
| full_name | text | |
| bio | text | |
| website | text | |
| public_email | text | |
| raw_data | jsonb | anything else the scout grabbed |
| enriched | boolean | researcher has processed this |
| enrichment | jsonb | researcher output |
| segment | text | 'hobbyist', 'business', 'parked' |
| score | integer | segmenter output |
| status | text | 'new', 'queued', 'messaged', 'replied', 'handoff', 'won', 'lost', 'unsub' |
| created_at | timestamptz | |
| last_contacted_at | timestamptz | |

### `conversations`
One row per prospect we've ever started talking to. Has many messages.

| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| prospect_id | uuid | FK |
| channel | text | 'email', 'ig_dm', 'site_chat' |
| spin_stage | text | 'S', 'P', 'I', 'N', 'close' |
| status | text | 'active', 'stalled', 'handoff', 'won', 'dead' |
| started_at | timestamptz | |
| last_message_at | timestamptz | |

### `messages`
Every individual message, both directions.

| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| conversation_id | uuid | FK |
| direction | text | 'outbound', 'inbound' |
| channel | text | mirrors conversation channel |
| content | text | |
| spin_stage | text | which stage this message is at |
| draft | boolean | true if not yet sent/approved |
| approved_by | text | 'ai_auto' or 'tennyson' |
| sent_at | timestamptz | null if draft |
| metadata | jsonb | opens, clicks, delivery status |

### `events`
Audit log for debugging + metrics.

### `metrics_daily`
Rolled up per-day counters for dashboard.

---

## Agent-to-Model Mapping

Cost optimization: use cheap models where quality-for-dollar is better, expensive where voice/nuance matters.

| Agent | Model | Reason |
|-------|-------|--------|
| Scout | (no LLM) | Just data plumbing |
| Researcher | Claude Haiku 4.5 | Classification task, cost-sensitive at volume |
| Segmenter | Claude Haiku 4.5 | Simple rubric scoring |
| Composer | Claude Opus 4.7 | Voice-critical, low volume |
| Conversationalist | Claude Opus 4.7 | Voice-critical, real-time |
| Closer | Claude Haiku 4.5 | Triggers templates based on intent detection |

**Estimated monthly API cost at Phase 1 volume (100 prospects/week):**
- Researcher: 400 runs × ~$0.005 = $2
- Segmenter: 400 runs × ~$0.002 = $1
- Composer: 100 runs × ~$0.05 = $5
- Conversationalist: ~300 turns × ~$0.03 = $9
- **Total: ~$17/mo**

---

## Base44 App Structure (operator UI)

Five screens:

1. **Pipeline** — Kanban-style board: New → Researched → Queued → Messaged → Replied → Handoff
2. **Approval Queue** — Cards showing AI-drafted messages awaiting human approve/edit/skip
3. **Active Convos** — Live conversations the Conversationalist is running, with eavesdrop/intervene buttons
4. **Handoffs** — Buying signals that need Tennyson now, with conversation context
5. **Metrics** — Daily/weekly rollups of every KPI in INTENT.md

---

## External Integrations

| Service | Purpose | Auth method |
|---------|---------|-------------|
| Claude API | All LLM calls | API key in Base44 env |
| Supabase | State store | Service role key |
| Gmail API | Send emails from Tennyson's inbox | OAuth |
| ManyChat | IG comment→DM flows | API key |
| Calendly | Demo booking for business tier | Webhook incoming |
| Instagram Graph API | Read-only for public profile data (limited) | App token |

---

## Security & Compliance Notes

- **PII:** Prospect data is personal info. Supabase RLS (Row-Level Security) enforced so only operator account can read.
- **Unsubscribe:** Every email includes working unsubscribe link. CAN-SPAM compliant.
- **IG TOS:** No automation that violates Meta terms. See ADR-006.
- **Rate limits:** Gmail caps at 500 sends/day from a regular account. Sender enforces soft limit of 50/day to stay safely invisible.
- **Data retention:** Parked/lost prospects purged at 18 months unless explicitly re-engaged.

---

## Phase Rollout (technical build order)

**Phase 1a — Manual foundations (Week 1)**
- Supabase tables created
- Base44 Pipeline + Approval Queue screens built
- Claude API integrated (Composer only)
- Tennyson manually scrapes 50 prospects, runs them through Composer, sends via Gmail

**Phase 1b — Researcher + Segmenter (Weeks 2–3)**
- Automate enrichment step
- Automate scoring
- Prospect → message draft fully automated; only send requires approval

**Phase 2 — Conversationalist (Weeks 4–6)**
- Inbound email parsing (Gmail API webhook or polling)
- Dialogue engine with SPIN stage tracking
- Handoff detection
- Approve-every-message mode first; fade to auto-send after 50 sanity-checked turns

**Phase 3 — Scout automation (Weeks 7–8)**
- Scheduled scraping jobs (free: IG follower exports + Morph Market manual dumps)
- Deduplication against existing prospects
- Auto-feed into Researcher

**Phase 4 — IG layer (Weeks 9+)**
- ManyChat flows live
- Comment-to-DM content campaigns
- Manual-assist queue for high-value cold DMs

**Phase 5 — Scale (Month 4+)**
- Migrate to paid tools (Phantombuster, Instantly) once revenue supports
- Add VA for overflow handoffs if needed
