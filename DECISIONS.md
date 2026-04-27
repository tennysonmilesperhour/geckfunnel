# DECISIONS.md — Geck Sales Funnel

> The "why we chose X over Y, and under what conditions would we revisit" document.
> Each entry is an ADR (Architecture Decision Record).

---

## ADR-001: SPIN Selling as the core methodology

**Date:** 2026-04-21
**Status:** Accepted

**Context:** Needed a sales framework for a community (reptile hobbyists) that is strongly anti-pushy-sales. Considered AIDA, BANT, Sandler, and MEDDIC.

**Decision:** Use SPIN (Situation, Problem, Implication, Need-payoff) as the primary dialogue framework, augmented with Challenger Sale insights for business-tier outreach and JTBD framing for product positioning.

**Why:** SPIN's question-first structure lets the prospect do the selling — critical in a community that resents being pitched. Decades of validation, works for both high-touch business sales and consultative hobbyist conversations.

**Revisit if:** Reply rates stay below 5% after 200 tuned sends. SPIN may not fit DM-native short-form; may need to hybrid with a shorter framework.

---

## ADR-002: Two parallel tracks (hobbyist vs. business)

**Date:** 2026-04-21
**Status:** Accepted

**Context:** Buyers for $4–9/mo Geck Inspect look radically different from buyers for Geck Data analytics contracts.

**Decision:** Maintain separate segmentation, separate SPIN scripts, separate channels, separate close mechanics, separate metrics.

**Why:** A single unified funnel would produce messages that fit neither audience. Collapsing tracks is a common startup mistake.

**Revisit if:** A "mid-market" segment emerges (e.g., serious hobbyists who want analytics). Currently assumed rare enough to ignore.

---

## ADR-003: Human-in-the-loop for closing

**Date:** 2026-04-21
**Status:** Accepted

**Context:** Could build a fully-autonomous funnel that AI handles end-to-end. Instead, chose to escalate buying signals to Tennyson.

**Decision:** AI handles discovery, research, opener, and SPIN dialogue. Human (Tennyson) handles demos, pricing discussions, and contract negotiation.

**Why:** (1) Reply quality at the closing moment is disproportionately important. (2) AI-only closing is still unreliable at nuanced objection handling. (3) Customers buying from a "real person" have higher LTV and lower churn. (4) Reduces regulatory/reputational risk.

**Revisit if:** Volume grows to the point Tennyson is the bottleneck (>30 handoffs/week sustained). At that point, consider hiring a VA rather than automating further.

---

## ADR-004: Zero-cost stack for Phase 1

**Date:** 2026-04-21
**Status:** Accepted

**Context:** Could pay $210/mo for Phantombuster + Apollo + Instantly + ManyChat to accelerate, or start free and validate first.

**Decision:** Start free. Only paid tool is Claude API (usage-based, ~$5–15/mo at early volumes).

**Why:** Validation before investment. If the message doesn't convert at 50 prospects/week, it won't convert at 500 — paying for volume would just burn $200/mo learning a lesson that $15/mo teaches.

**Revisit if:** First 5 paid conversions close. At that point, reinvest revenue into Phantombuster + Instantly for 10x scale.

---

## ADR-005: Cold email as primary channel for business tier

**Date:** 2026-04-21
**Status:** Accepted

**Context:** Choices: IG outreach only, email only, LinkedIn, or mixed.

**Decision:** Email is primary for business tier. IG supplementary. LinkedIn deprioritized (low presence of reptile businesses).

**Why:** (1) Business owners have real email addresses that are findable. (2) Email allows longer, more substantive messages suited to a high-commitment decision. (3) Compliant cold email is legal (CAN-SPAM) with clear path to scale. (4) IG for business owners is often managed by social media contractors who don't make buying decisions.

**Revisit if:** Email deliverability becomes unreliable or response rates fall below 3%.

---

## ADR-006: Compliant comment-to-DM for IG (not cold DMs)

**Date:** 2026-04-21
**Status:** Accepted

**Context:** Could use gray-market tools to send unsolicited IG DMs at volume. Chose not to.

**Decision:** IG outreach runs through comment-to-DM (prospect triggers by commenting on a post) and human-approved manual DMs to highest-priority prospects. No TOS-violating automation.

**Why:** (1) Account bans are existential risk when personal brand = business. (2) Comment-to-DM converts 5–10x better than cold DMs anyway because intent is pre-qualified. (3) Future-proofs against Meta enforcement tightening.

**Revisit if:** Meta changes API to allow compliant cold messaging. (Unlikely.)

---

## ADR-007: Base44 as the dashboard/app layer

**Date:** 2026-04-21
**Status:** Accepted

**Context:** Could build on Base44, Retool, Bubble, or custom code.

**Decision:** Base44 for the operator dashboard. Supabase for persistent data. Claude API called from Base44 functions.

**Why:** Tennyson is already fluent in Base44. Existing infrastructure. Base44's AI-builder accelerates iteration.

**Revisit if:** Base44 limits become blockers (webhook complexity, long-running jobs, etc.). Migrate to Next.js on Vercel if needed — already the stack for Geck Inspect.

---

## ADR-008: Claude as the sole LLM

**Date:** 2026-04-21
**Status:** Accepted

**Context:** Could use Claude, GPT-4/5, Gemini, or mix.

**Decision:** Claude (Opus 4.7 for composition-heavy agents; Haiku for high-volume classification).

**Why:** (1) Claude's tone adherence in long-running persona tasks is strongest in testing. (2) Tennyson already has Claude workflow established. (3) Consistent model across agents simplifies debugging. (4) Cost-efficient: use Haiku for scoring/classification (cheap), Opus for the Composer and Conversationalist (quality critical).

**Revisit if:** A specific agent underperforms; swap individually.

---

## ADR-009: Supabase for persistent state

**Date:** 2026-04-21
**Status:** Accepted

**Context:** Needed a persistent store for prospects, conversations, metrics.

**Decision:** Supabase. Tables: `prospects`, `conversations`, `messages`, `events`, `metrics_daily`.

**Why:** Already in Tennyson's stack. Generous free tier. Postgres-native (can do proper analytics later without migration).

**Revisit if:** Volume exceeds free tier (~500 MB storage). At that point the revenue should easily fund the $25/mo upgrade.

---

## ADR-010: Prospect quality gate before outreach

**Date:** 2026-04-21
**Status:** Accepted

**Context:** Could message everyone discovered. Chose to filter.

**Decision:** Segmenter agent scores every prospect. Below-threshold prospects are parked, not messaged.

**Why:** (1) Deliverability reputation is finite; low-quality sends poison the well. (2) Reply rate is the metric that compounds; high-quality sends lift the average. (3) Community is small; messaging the wrong people creates negative word-of-mouth.

**Revisit if:** Scoring rubric produces too many false negatives (verified by periodic manual review of parked prospects).
