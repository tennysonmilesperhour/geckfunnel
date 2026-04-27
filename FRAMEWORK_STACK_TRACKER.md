# FRAMEWORK STACK TRACKER

> The meta-tool. Tracks which frameworks are deployed where, how each one is 
> performing, and where the system is leaking. A living document — update 
> weekly during your Friday review.

---

## What This Is

You now have ~7 frameworks integrated across the funnel:
- **SPIN** (Rackham) — dialogue structure
- **Hormozi** — offer construction
- **Dunford** — positioning
- **Fitzpatrick** — listening protocol
- **Voss** — objection handling
- **StoryBrand** (Miller) — landing page narrative (light touch)
- **Cialdini** — influence audit (light touch)

Plus internal frameworks (the 7-agent pipeline, the message library tagging system, etc.)

The risk: frameworks become invisible. You stop knowing which ones are actually working. The tracker fixes that.

---

## The Two Things This Tracker Does

### Function 1: Provenance Map
For each surface in the funnel (a prompt, a message, a landing page, an email), document which frameworks are deployed there. Why this matters: when something underperforms, you can audit which framework's logic might be misfiring.

### Function 2: Performance Attribution
For each framework, track signals of whether it's actually working. Why this matters: most marketing books get integrated and never measured. You'll be able to say "the Voss objection-handling tools recovered 35% of stalled conversations" or "the Dunford repositioning lifted reply rates from 12% to 18%" instead of guessing.

---

## The Provenance Map

Track which frameworks are deployed where. Update when patches are applied.

### Across the funnel

| Surface | SPIN | Hormozi | Dunford | Fitzpatrick | Voss | StoryBrand | Cialdini |
|---------|------|---------|---------|-------------|------|------------|----------|
| Composer (Agent 4) | ✅ stages | ⚠️ offer awareness | ✅ positioning | — | — | — | ⚠️ unity (peer voice) |
| Conversationalist (Agent 6) | ✅ all stages | ✅ offer routing | ✅ alternatives mapping | ✅ Mom Test classification | ✅ all 4 tools | — | ⚠️ unity, authority |
| Closer (Agent 7) | — | ✅ tier routing | ✅ category framing | — | ⚠️ "no is safer" framing | — | — |
| Lead Magnet (Agent 8) | — | ✅ Hormozi criteria | ⚠️ category-aware | ✅ painkiller test | — | — | ⚠️ reciprocity |
| Site chatbot hero | — | — | ✅ positioning frame | — | — | ⚠️ light StoryBrand | — |
| SPIN Library variants | ✅ all | ⚠️ closes only | — | — | ✅ Section 8 added | — | ⚠️ scarcity (Founding Breeder) |
| Cold IG DMs | ✅ Section 1-2 | — | ✅ hook angles | — | — | — | ⚠️ unity (peer framing) |
| Cold emails | ✅ Section 3 | — | ✅ hook angles | — | — | — | ⚠️ authority |
| Founding Breeder offer | — | ✅ stack + scarcity | ✅ best-fit customer | — | — | — | ✅ scarcity (real cap) |
| Audit offer | — | ✅ money model | ✅ analyst framing | — | — | — | ⚠️ authority |
| Listening Protocol | — | — | — | ✅ entire doc | — | — | — |

Legend: ✅ = framework deployed / ⚠️ = principle present but not formal / — = not used here

### What this tells you at a glance

- **Conversationalist is the most framework-dense surface.** That's correct — it's where the most psychological complexity lives.
- **The site chatbot hero is sparse.** It has Dunford positioning but otherwise minimal framework deployment. Worth considering whether StoryBrand gets a stronger application here.
- **Lead Magnet agent uses Hormozi + Fitzpatrick** — the painkiller-test criterion comes from Fitzpatrick's idea that real pains beat speculative wants.
- **SPIN is everywhere but the offers** — correct division of labor. SPIN finds need, Hormozi resolves it.

---

## The Performance Attribution Tracker

This is the operational dashboard. Update each row weekly during Friday review.

### Per-framework signals

```
SPIN (Rackham)
─────────────────────────────────────────────────────────
What it does: structures all dialogue (S→P→I→N→close)
Signal of working: balanced reply counts at each stage; not all 
  stalling at S; not all jumping to close
Signal of broken: 80% of conversations dying at S = openers too 
  shallow; 0% reaching N = product never resolving the need surfaced
Track:
  - Reply rate at S → P advance
  - Reply rate at P → I advance  
  - Reply rate at I → N advance
  - Reply rate at N → close advance
Current numbers: __% / __% / __% / __% [fill in weekly]
```

```
HORMOZI (Value Equation, Money Model, Stack, Risk Reversal)
─────────────────────────────────────────────────────────
What it does: constructs offers, sets pricing logic
Signal of working: annual conversion > monthly; first-transaction 
  CAC payback; offer language gets specific positive comments
Signal of broken: 90%+ choosing monthly = annual offer not 
  compelling; high refund rate = guarantees being abused; "feels 
  salesy" feedback = stack went too far
Track:
  - Annual vs monthly conversion split (target 70%+ annual)
  - First-transaction profitability (target 100%)
  - Founding Breeder slots filled / 100
  - Refund rate (target <5%)
Current numbers: __% annual / $__ first txn / __/100 / __% refund
```

```
DUNFORD (Positioning)
─────────────────────────────────────────────────────────
What it does: frames competitive comparison, defines best-fit
Signal of working: prospects use YOUR positioning language back 
  to you ("yeah it's basically a spreadsheet replacement, right?")
Signal of broken: prospects keep comparing you to wrong things 
  ("how is this different from MorphMarket?" repeatedly = 
  positioning isn't landing); best-fit customers not converting
Track:
  - % of best-fit customers in pipeline (target >70%)
  - % of conversations where prospect uses positioning frame
  - Reply rate before vs after Dunford patches deployed
Current numbers: __% / __% / __% lift
```

```
FITZPATRICK (Mom Test / Listening Protocol)
─────────────────────────────────────────────────────────
What it does: filters smoke/noise from signal in replies
Signal of working: false-positive rate down (fewer "warm" leads 
  ghosting); time saved on dead-end conversations
Signal of broken: still chasing smoky leads = protocol not being 
  applied; ghost rate of "high-intent" leads >50% = protocol 
  needed but not used
Track:
  - Conversion rate of leads classified "high intent" 
    (target: 30%+, was probably 10% before protocol)
  - Time per dead-end conversation (target: shorter, killing 
    earlier)
Current numbers: __% / __ avg messages before kill
```

```
VOSS (Tactical Empathy / Objection Handling)
─────────────────────────────────────────────────────────
What it does: handles objections without crumbling or pushing
Signal of working: stalled conversations recovered; objections 
  surfaced explicitly (not hidden); "no is safer" framing 
  produces engagement
Signal of broken: Voss tools sound mechanical/repetitive; 
  prospects calling out the patterns ("are you running some 
  sales script on me?")
Track:
  - Recovery rate of stalled conversations (target: 30%+)
  - Frequency of "It sounds like..." per conversation 
    (target: max 1, alert if more)
  - "Calling out the script" incidents (target: 0)
Current numbers: __% / __ avg / __ incidents
```

```
STORYBRAND (Customer-as-Hero)
─────────────────────────────────────────────────────────
What it does: frames marketing copy with customer as hero
Signal of working: landing page bounce rate down; "this is for 
  me" feedback
Signal of broken: copy still sounds product-centric; bounce 
  rate up
Track (only after deployed to landing pages):
  - Landing page → chat-start conversion (target: 25%+)
  - Time on page (target: 90s+)
Current numbers: __% / __ sec
```

```
CIALDINI (Influence Principles)
─────────────────────────────────────────────────────────
What it does: light-touch psychological levers
Signal of working: real Founding Breeder scarcity respected; 
  authority from breeder credentials lands; unity (peer framing) 
  produces engagement
Signal of broken: people calling out manufactured scarcity; 
  authority feels claimed not earned
Track (qualitative):
  - Any "feels manipulated" feedback (target: 0)
  - Any "stop the fake urgency" feedback (target: 0)
Current numbers: __ incidents
```

---

## The Weekly Friday Review (with frameworks)

Here's what the existing Week 1 Friday review becomes once you have framework-level visibility:

### Step 1: Update raw numbers (10 min)
Same as Week 1 playbook — sends, replies, advances, conversions.

### Step 2: Update framework-level signals (10 min)
Walk down the Performance Attribution Tracker. Fill in current numbers. Note any framework that's flagging "broken" signals.

### Step 3: Spot-check the provenance map (5 min)
Did you change any prompts or messages this week? Update the Provenance Map.

### Step 4: Choose ONE framework to investigate (15 min)
Pick whichever framework has the weakest signal this week. Ask: is it broken, missing, or just newly deployed? 

If broken: what's the patch? Add to a "Framework Backlog" list.
If missing: where would it help? Add to backlog.
If newly deployed: give it 2 more weeks before judging.

### Step 5: Write one paragraph about the system (5 min)
Free-form. "This week the system felt [X]. The bottleneck appeared to be [Y]. Next week I'll [Z]."

This becomes a journal of the funnel's evolution. Future-you will thank you for keeping it.

---

## The Framework Backlog

A running list of framework-level changes you want to make but haven't yet. Format:

```
| Date Added | Framework | Issue | Proposed Patch | Priority |
|------------|-----------|-------|----------------|----------|
| 2026-04-26 | Dunford | Site chatbot still uses old "management" language in tier descriptions | Update tier copy to match positioning frame | High |
| 2026-04-26 | StoryBrand | Founding Breeder landing page doesn't exist yet | Build landing page using StoryBrand 7-part filter | Medium |
| 2026-04-26 | Voss | No mirroring deployed in cold openers | Test mirror-style opener variants vs current | Low |
```

Add to this list when frameworks need work. Pull from this list during weekly review.

---

## Anti-Pattern: Framework Fascination

Watch for this failure mode in yourself:

You start to find framework-level work more interesting than execution work. You spend the weekly review tweaking framework integrations instead of sending more messages. You read another marketing book and integrate another framework when the existing ones aren't fully deployed.

This is the operator's version of "polishing the dashboard while the business burns." The frameworks are *infrastructure*. They exist to support the actual work, which is sending messages and having conversations.

A simple test: in any given week, you should be spending 80%+ of your funnel time on direct customer-facing work (outreach, replies, demos) and 20% on framework-level work. If that ratio inverts for more than 2 weeks running, you're in framework fascination mode and need to course-correct.

---

## What "Done" Looks Like for Each Framework

A framework is fully integrated when:

✅ It's deployed in the relevant surfaces (per Provenance Map)
✅ It has a measurable signal (per Performance Attribution)
✅ The signal is actually being measured weekly (per Friday Review)
✅ The team (or future-you) can articulate what it does in one sentence

If any of these aren't true, the framework is partially integrated. Don't add new frameworks until existing ones reach all four.

---

## The Spreadsheet Version

For practical day-to-day tracking, copy this into a Google Sheet:

### Tab 1: "Provenance Map"
- Same table as above. One row per surface. One column per framework.

### Tab 2: "Weekly Performance"
- One row per week. Columns: date, sends, replies, reply rate, advances by stage, conversions, framework-specific metrics from Performance Attribution.

### Tab 3: "Framework Backlog"
- The backlog table.

### Tab 4: "Conversation Quality Notes"
- For specific conversations that taught you something. Date, prospect, what happened, what framework lesson.

This sheet becomes one of the most valuable assets in the project after 90 days of use. It's the difference between "running a funnel" and "operating a system."
