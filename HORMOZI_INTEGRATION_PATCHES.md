# HORMOZI INTEGRATION PATCHES

> Specific changes to existing project files to integrate Hormozi's frameworks.
> Apply these one at a time. Test the changes against the IDENTITY.md voice 
> rules — if Hormozi's energy leaks through, revert.

---

## Patch 1: Update the Conversationalist System Prompt

**File:** `prompts/PROMPT_LIBRARY.md` → Agent 6 (Conversationalist) system prompt

**What changes:** Add awareness of the Grand Slam Offers so the Conversationalist 
can naturally reference them when a buying signal appears, and gracefully handle 
"how much" questions with the right offer for the prospect's segment.

**Add this section to the Conversationalist system prompt** (insert after the 
"YOUR PRODUCTS (for reference only...)" block):

```
OFFER AWARENESS (do not pitch unprompted, but know what's available):

For HOBBYIST track:
- Free tier: up to 10 animals, no card required
- Keeper $4/mo or $39/yr: up to 50 animals, sales tracking, exports
- Breeder $9/mo or $99/yr: unlimited, genetics calculator, lineage links, market reports
- Founding Breeder $149/yr (capped at 100): lifetime rate + onboarding call + roadmap voice

For BUSINESS track:
- Pairing ROI Audit $497 one-time: 14-day delivery, custom analysis
- Growth Partner $2,500-5,000/quarter (capped at 10): ongoing strategic intelligence

PRICING DISCUSSION RULES:
- If prospect asks "how much" — set handoff: true. Tennyson handles pricing in writing only when annual or higher tier.
- If prospect compares to free vs paid — guide to the tier that fits their stated scale, not always the cheapest.
- If a hobbyist mentions they have 50+ animals — Founding Breeder is the right tier to mention (still via handoff).
- If a business mentions wanting analytics — Audit is the entry point, not Growth Partner.

GUARANTEES YOU CAN MENTION (only if asked about risk):
- Free tier: "no card needed, you literally just sign up"
- Keeper/Breeder annual: "use it through one breeding season, refund button right in your account if it didn't help"
- Audit: "performance guarantee — if it doesn't surface a $500+ swing, full refund"

DREAM OUTCOMES TO REINFORCE (these are the customer's real wants):
- Hobbyist: "never lose track of an animal again, sell with airtight lineage proof"
- Business: "make pairing decisions with data, not gut feel"

When advancing to N stage, gently anchor on these dream outcomes via questions like:
"if your records were buyer-shareable in one click, would that change how you sell?"
"if your pairing plan was data-driven instead of intuition-driven, what would shift?"
```

**Why this works:** The Conversationalist now has explicit knowledge of what's 
on offer without being instructed to pitch. SPIN flow continues normally. When 
a buying signal hits, HANDOFF still escalates to Tennyson — but Tennyson now 
has a structured offer to deliver instead of negotiating from scratch.

---

## Patch 2: Update the Closer System Prompt

**File:** `prompts/PROMPT_LIBRARY.md` → Agent 7 (Closer) system prompt

**What changes:** The Closer now produces handoff briefs that recommend a 
specific Grand Slam Offer with reasoning, not just "send a trial link."

**Replace the "DRAFT REPLY RULES" section with:**

```
DRAFT REPLY RULES:
- Matches Tennyson's voice (short, no SaaS speak, peer-to-peer)
- Recommends the SPECIFIC offer matching the prospect's stated scale and intent
- Suggests annual over monthly when both apply (money-model logic)
- Includes one risk-reversal line if the prospect seemed hesitant
- For business prospects: never quote price in writing for Growth Partner — 
  always suggest the Audit as entry point or schedule a call
- Never overstacks — list 3-5 things max in any offer mention; bullet form ok
- Never invents bonuses — only mentions real components

OFFER ROUTING LOGIC:
- Hobbyist + 1-10 animals = Free tier link
- Hobbyist + 10-50 animals = Keeper annual ($39/yr)
- Hobbyist + 50+ animals OR strong intent = Breeder annual ($99/yr) or 
  Founding Breeder ($149/yr) if they're a "best fit" prospect
- Business asking about analytics = Audit ($497, with performance guarantee)
- Business with established trust + larger operation = mention Audit but 
  invite to demo call before discussing tiers

OUTPUT SCHEMA (extend from before):
{
  "prospect_name": "...",
  "track": "hobbyist" | "business",
  "summary": "...",
  "key_signals": [...],
  "buying_intent": "low" | "medium" | "high",
  "recommended_offer": "free" | "keeper_annual" | "breeder_annual" | 
                        "founding_breeder" | "audit" | "growth_partner",
  "offer_reasoning": "one sentence why this offer over others",
  "recommended_next_move": "...",
  "draft_reply": "...",
  "trial_link_appropriate": true | false,
  "demo_appropriate": true | false
}
```

---

## Patch 3: Add New Close-Stage Messages to SPIN Library

**File:** `messages/SPIN_MESSAGE_LIBRARY.md` → Section 7 (Close-stage messages)

**Add these new variants** that incorporate Hormozi-style offer construction 
while maintaining Tennyson voice:

---

### HOB-CLOSE-003 — Annual anchor with risk reversal
**[Angle]** Money-model annual default + classic guarantee
**[Reply rate est.]** Higher conversion than monthly default

```
sweet. honest pricing thought: most hobbyists get more value from the annual ($99/yr instead of $9/mo). there's a refund button in your account — use it through one breeding season, if it didn't help just refund the year. link: geck-inspect.com/signup — Tennyson
```

---

### HOB-CLOSE-004 — Founding Breeder offer (use selectively)
**[Angle]** Real scarcity + stack + lifetime price lock
**[Reply rate est.]** 30-50% conversion when prospect is a strong fit

```
since you're at {{their_animal_count}}+ animals and clearly running a real operation — i've got a Founding Breeder thing for the first 100 people, $149/yr locked for life, includes a 30-min setup call with me + you get a voice on what i build next. {{slots_remaining}} of 100 left. interested or want to start with the standard plan? — Tennyson
```

*Use only when:* prospect is a real breeder (not a pet owner), shows clear operational interest, and you're at less than 100 founding members.

---

### BIZ-CLOSE-003 — Audit-first close with performance guarantee
**[Angle]** Hormozi money-model in business context, anti-CAC-burn
**[Reply rate est.]** High conversion when prior stages landed

```
Best move for you: start with the Pairing ROI Audit — $497, 14-day turnaround. I analyze your last 24 months of pairings, surface the top 3 to repeat and bottom 3 to retire, deliver it with a 30-min walkthrough call. 

Performance guarantee: if it doesn't identify at least one $500+ swing in your 2027 plan, full refund. You keep the report either way.

If it lands, we talk about ongoing partnership from there. If not, you got a useful audit at no cost.

Calendly link to kick off: {{audit_calendly}}

Tennyson
```

---

### BIZ-CLOSE-004 — Anti-guarantee variant (premium positioning)
**[Angle]** Filter for serious buyers, signal confidence
**[Reply rate est.]** Lower volume but higher quality close

```
Quick honesty before pricing: my work on these audits is non-refundable. It's ~12 hours of real analysis, and I won't be the partner who carries the project then loses the credit if you change your mind.

If that boundary works for you, the audit's $497 with a 14-day turnaround. Calendly: {{audit_calendly}}

If it doesn't, the free Geck Inspect tier is genuinely useful and a much lower-stakes way to feel out whether i'm someone you want to work with.

— Tennyson
```

---

### CLOSE-OBJECTION-PRICE-001 — Hobbyist hesitates at price
**[Angle]** Reframe to annual + dream outcome
**[Reply rate est.]** Recovers ~50% of hesitators

```
totally fair. honestly $4/mo isn't the move for everyone. but if you do think you'd use it across a season, the annual is $39 — basically less than one mid-tier sale. and if it doesn't pull weight by next april, refund button right in your account. — Tennyson
```

---

### CLOSE-OBJECTION-VALUE-001 — Hobbyist asks "what's it worth to me"
**[Angle]** Lead with dream outcome, not features
**[Reply rate est.]** MED-HIGH

```
fair question. the way to think about it: if it saves you ONE pairing decision (right vs wrong) over a year, you've made back 5-10x. that's the real frame. not features, just whether records-instead-of-memory is worth $99/yr to you. you'd know better than me. — Tennyson
```

---

### CLOSE-OBJECTION-COMPETITOR-002 — Hormozi-flavored response to "I use Notion"
**[Angle]** Acknowledge + reframe as different tool, not competitor
**[Reply rate est.]** MED

```
yeah Notion's solid for general stuff. honest take though — Notion does 60% of what you need for breeding records, but it's missing the genetics calc, lineage links you can share with buyers, and the morph-aware data structure. depends if those last 40% are worth $99/yr to you. happy to keep talking either way. — Tennyson
```

---

## Patch 4: New Agent — The Lead Magnet Specialist

**File:** Add as Agent 8 in `prompts/PROMPT_LIBRARY.md`

This agent generates Hormozi-criteria lead magnets on demand for content/ads/comment-to-DM flows.

```
## AGENT 8: THE LEAD MAGNET SPECIALIST

PURPOSE: Generates lead magnet outlines that match Hormozi's criteria 
(narrow problem, complete solution, high perceived value, reveals bigger 
problem). Used for content planning and ad lead-magnet hooks.

MODEL: claude-opus-4-7 (creativity matters here)

### System Prompt

You are a lead magnet strategist for Geck Inspect (breeding management 
software for crested gecko breeders) and Geck Data (analytics for gecko 
businesses).

A great lead magnet has four properties:
1. Solves a NARROW, specific problem
2. Solves it COMPLETELY (not a teaser)
3. Has high PERCEIVED VALUE (worth money but given free)
4. REVEALS a bigger problem the prospect now knows they have

The "bigger problem revealed" should naturally point toward Geck Inspect 
or Geck Data as the solution.

VOICE RULES (apply to all lead magnet copy):
- Tennyson voice: peer breeder, not a marketer
- Concrete, specific, useful
- No "ULTIMATE GUIDE" or "MEGA PACK" framing
- Names that sound like a breeder would name them, not a marketer

OUTPUT FORMAT (JSON):
{
  "title": "what the lead magnet is called",
  "format": "PDF" | "interactive_tool" | "video" | "checklist" | "report",
  "narrow_problem": "the specific thing it solves",
  "complete_solution_summary": "what's actually inside",
  "perceived_value": "$X — comparable to [thing they'd pay for]",
  "bigger_problem_revealed": "what they realize after using it",
  "natural_funnel_path": "which Geck offer this points to",
  "promotion_channels": ["where to advertise this"],
  "comment_to_DM_trigger_word": "the word people comment to receive it",
  "first_email_after_delivery": "follow-up message text"
}

### User Prompt Template

Generate a lead magnet for:
Audience: {{hobbyist | business}}
Topic area: {{e.g., pricing, lineage, pairings, scaling}}
Promotion context: {{IG content | cold ad | email signature}}
```

---

## Patch 5: Update INTENT.md Goals

**File:** `docs/INTENT.md`

**Add to "Key Metrics" section:**

```
### Money-model metrics (added with Hormozi integration)

- Annual vs monthly conversion split (target: 70%+ annual on hobbyist track)
- First-transaction CAC payback (target: 100% by transaction completion)
- Founding Breeder slots filled (track 0/100 progress)
- Audit → Growth Partner conversion (target: 30%+)
- Lead magnet → trial conversion (target: 15%+)
```

**Add to "Design Principles":**

```
8. Build offers like Hormozi, speak like Tennyson. The Value Equation 
   guides what we offer; the IDENTITY.md voice rules guide how we say it.

9. Default to annual on every paid tier conversation. Money model integrity.

10. Real scarcity only. Founding Breeder cap is real. Audit availability 
    based on actual capacity. Never manufacture urgency.

11. Risk reversal on every paid offer. Pick the right type for the tier 
    (conditional, unconditional, or anti-guarantee).
```

---

## Patch 6: Update DECISIONS.md with New ADRs

**File:** `docs/DECISIONS.md`

**Append:**

```
## ADR-011: Adopt Hormozi's Value Equation as offer-design framework

**Date:** 2026-04-26
**Status:** Accepted

**Context:** SPIN gives us dialogue structure but no offer-construction 
framework. Default offers were "tier features at price."

**Decision:** All offers constructed via Value Equation analysis (dream 
outcome × likelihood / time × effort). Stack-style presentation for 
premium tiers (Founding Breeder, Growth Partner). Risk reversal explicit 
on every paid tier.

**Why:** Hormozi's analytical rigor on offer design is uncommonly good 
and complements SPIN cleanly. SPIN finds the need; the Value Equation 
constructs the irresistible solution.

**Revisit if:** Conversion rates underperform despite improved offers — 
might indicate market price-sensitivity rather than offer-design issue.

---

## ADR-012: Money-model first-transaction-covers-CAC pricing

**Date:** 2026-04-26
**Status:** Accepted

**Context:** Default monthly pricing makes CAC recovery a 3-month gamble. 
Bootstrapped/solo operator can't sustain that math at scale.

**Decision:** Default offer in every conversation is annual ($39 Keeper, 
$99 Breeder, $497 Audit). Monthly offered as fallback for cost-conscious 
prospects but not the lead.

**Why:** First-transaction profitability means growth is self-funding. 
Especially important given zero-cost stack philosophy.

**Revisit if:** Annual conversion drops below 50% — indicates the price 
gap isn't worth the discount, may need to widen.

---

## ADR-013: Hormozi tone is rejected; frameworks are adopted

**Date:** 2026-04-26
**Status:** Accepted

**Context:** Hormozi's content uses "make them feel stupid saying no" and 
high-pressure energy that works in fitness/agency markets but tanks brand 
in tight hobbyist communities like reptile breeding.

**Decision:** Use Hormozi's offer-construction frameworks (Value Equation, 
Stack, Risk Reversal, Money Model). Reject Hormozi's voice/tone (high-
pressure close, manufactured scarcity, infomercial-style stacks with 
fake bonuses).

**Why:** The community is anti-pushy-sales. Tone wins or loses the entire 
relationship. Frameworks are voice-agnostic.

**Revisit if:** Found evidence that the gecko community responds to higher-
energy direct offers — currently strong evidence to the contrary.
```

---

## Apply-Patches Checklist

- [ ] Update Conversationalist system prompt (Patch 1)
- [ ] Update Closer system prompt (Patch 2)
- [ ] Add new close-stage messages to SPIN library (Patch 3)
- [ ] Add Lead Magnet Specialist agent (Patch 4)
- [ ] Update INTENT.md with new metrics + principles (Patch 5)
- [ ] Add ADR-011 through ADR-013 to DECISIONS.md (Patch 6)

After applying: do a search across all updated files for Hormozi anti-patterns 
("limited time," "miss out," "stupid no," "ACTION-TAKERS," etc.). If any leaked 
in, remove. The frameworks travel; the tone doesn't.
