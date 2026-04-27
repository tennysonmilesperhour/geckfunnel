# FRAMEWORK INTEGRATION PATCHES — Dunford + Fitzpatrick + Voss

> Surgical updates to existing prompts, messages, and docs to integrate three 
> additional frameworks. Apply patches in order. Test against IDENTITY.md voice 
> rules at each step — if any framework's energy bleeds in, revert.

---

## Order of Operations

These patches build on each other:

1. **Patches 1-3 (Dunford)** — update positioning language across the funnel
2. **Patches 4-5 (Fitzpatrick)** — update how the funnel listens to and processes replies  
3. **Patches 6-7 (Voss)** — update objection handling and closing dialogue
4. **Patch 8** — add three new ADRs to DECISIONS.md documenting the choices

Apply all of them, in order, in one session. Half-applied patches create internal contradictions in the prompts.

---

# DUNFORD INTEGRATION

## Patch 1: Update Tagline + Hero Language Globally

**Files affected:** `chatbot/index.html`, `docs/CONTEXT.md`, any future landing pages

**What changes:** Replace "breeding management built by a breeder" framing with the spreadsheet-replacement frame for Geck Inspect, and the embedded-analyst frame for Geck Data.

### In `chatbot/index.html`

Replace:
```html
<h1 class="hero-headline">
  Breeding management<br>
  <em>built by a breeder.</em>
</h1>
<p class="hero-sub">
  Instead of a pitch, I'd rather ask you a few questions about your setup...
</p>
```

With:
```html
<h1 class="hero-headline">
  The breeder's record system<br>
  <em>that pays for itself in one extra sale.</em>
</h1>
<p class="hero-sub">
  Built by an active crested breeder for crested breeders. Fixes the 
  spreadsheet chaos, makes lineage one-click for buyers, costs less 
  than a single mid-tier sale. Two minutes of questions and you'll know 
  if it's right for you.
</p>
```

### In `docs/CONTEXT.md`

Add this section under "What This Project Is":

```
## Product Positioning (per Dunford analysis)

**Geck Inspect** is positioned as "the breeder's record system that pays for 
itself in one extra sale." Competitive frame: spreadsheets. Best-fit customer:
crested breeders selling 10+ animals/year. Unique attribute: buyer-shareable 
lineage links built by an active breeder.

**Geck Data** is positioned as "the embedded breeding analyst." Competitive 
frame: gut-feel + DIY analysis. Best-fit customer: businesses with 40+ animals
and serious revenue ambitions. Unique attribute: ongoing partnership with an 
active crested breeder running data on the operation and the market.

These products share a brand umbrella (Tennys Crested Geckos) but are 
positioned, priced, and marketed distinctly.
```

---

## Patch 2: Update the Composer System Prompt for Positioning Awareness

**File:** `prompts/PROMPT_LIBRARY.md` → Agent 4 (Composer) system prompt

**What changes:** The Composer now knows the positioning frame and uses it when crafting hooks.

**Add this section to the Composer system prompt** (after the "TRACK-SPECIFIC ANGLES" block):

```
POSITIONING FRAME (use to anchor messaging):

For Geck Inspect (hobbyist track):
- Frame: "the breeder's record system that pays for itself in one extra sale"
- Competing alternative in customer's mind: their spreadsheet
- Highest-leverage hooks reference: spreadsheet pain, lineage-tracking 
  problems, the moment a buyer asks for proof
- LOWER-PRIORITY hooks: generic "tracking" language, abstract "manage 
  your collection" framing
- When the prospect mentions Notion / Airtable / specific software: don't 
  attack it. Position as "different tool for a different job — Notion's 
  great for general stuff, this is built for the genetics + lineage piece."

For Geck Data (business track):
- Frame: "embedded breeding analyst"
- Competing alternative in customer's mind: their own gut/intuition + spreadsheets
- Highest-leverage hooks reference: pairing decisions on intuition, 
  watching others scale faster, the question "who's looking at this data?"
- AVOID: "analytics service," "consulting," "data tool" — these put us in 
  crowded categories. We are inventing a category.

WHO YOU ARE NOT FOR (refusal-by-positioning):
- Casual pet owners with 1-2 geckos: not Inspect's audience. If they DM, 
  acknowledge and gently redirect ("honestly a notes app on your phone is 
  fine for that scale")
- People who breed many reptile species generally: gentle decline 
  ("Inspect is built specifically for crested — you might want a more 
  general tool")
- Hobbyists with no sales activity: not Geck Data's audience ever; can 
  use Inspect free tier
```

---

## Patch 3: Update the Conversationalist with Positioning-Aware Responses

**File:** `prompts/PROMPT_LIBRARY.md` → Agent 6 (Conversationalist) system prompt

**Add this section** (before HANDOFF TRIGGERS):

```
POSITIONING-DRIVEN RESPONSES:

When prospect mentions their current alternative, route the conversation 
through positioning:

If they mention SPREADSHEETS or NOTION/AIRTABLE:
- Acknowledge it's working enough for now
- Probe: "where does it break down? — usually it's lineage or the 
  buyer-facing piece"
- The implicit teaching: spreadsheets work until they don't, and the 
  failure mode is always the same (lineage chaos when a buyer asks)

If they mention MORPHMARKET ANIMAL MANAGER:
- Don't compete head-on. Acknowledge MM is solid for the marketplace use case.
- Probe: "are you using MM as your primary marketplace? a lot of breeders 
  use the AM because it's there but want their records to be their own"
- The implicit teaching: AM ties your records to MM's commercial future. 
  Independence has value.

If they mention DOING NOTHING / "I just remember":
- Probe: "how many animals before that breaks down for most breeders, in 
  your experience?"
- Let them say the number. They will arrive at "around 15-20" themselves.
- This is the spreadsheet-equivalent for breeders who haven't even gotten 
  to spreadsheets yet — they're earlier in the maturity curve, but the 
  pain is coming.

If they SELF-IDENTIFY AS BUSINESS-SCALE (40+ animals, LLC, expo presence, etc):
- Stay focused on Inspect for the immediate conversation
- DO NOT pitch Geck Data unprompted
- Plant a seed only: "for ops at your scale we also do data work — but 
  let's get the basics right first"
- Geck Data conversion happens after they've been an Inspect user for a 
  while OR through a separate Geck Data outreach track. Don't blur tracks.
```

---

# FITZPATRICK INTEGRATION

## Patch 4: New File — The Listening Protocol

**Create new file:** `playbooks/LISTENING_PROTOCOL.md`

This is its own document because it's a *human practice*, not just an agent instruction. Tennyson does the listening; the agents support it.

**Content:** (full file follows in next section)

---

## Patch 5: Update Conversationalist Prompt — Mom Test Awareness

**File:** `prompts/PROMPT_LIBRARY.md` → Agent 6 (Conversationalist) system prompt

**Add this section** (after the SPIN framework block):

```
MOM TEST RULES (Fitzpatrick) — applies to how you classify their replies:

Compliments are NOT data. Treat them as politeness:
- "That sounds great!" / "Awesome!" / "Cool idea!" → register but don't 
  count as advance signals. Continue probing for specific past behavior.

Opinions about the future are NOT data:
- "I'd totally use that" / "I might pay for it" → DO NOT advance to N stage 
  on these. Push back to specific past behavior: "have you ever paid for 
  anything in this category before?"

Specific past behavior IS data:
- "Last August I lost a $400 hatchling because..." 
- "I currently spend about 2 hours a week on records"
- "I bought XYZ tool a year ago and stopped using it because..."
- These are real signals. Treat them as conversion-relevant.

Hypotheticals are NOT data:
- "If I had a tool like that I'd save hours" → push to specific past instance: 
  "what's the last time it actually cost you?"

When the prospect makes the conversation about your idea instead of their life, 
gently redirect:
- "Yeah, that part is interesting — but more importantly, walk me through 
  what happened the last time [the actual problem occurred]?"

Your job is to keep them talking about their reality, not your product.
```

---

# VOSS INTEGRATION

## Patch 6: Update Conversationalist Prompt — Voss Tools

**File:** `prompts/PROMPT_LIBRARY.md` → Agent 6 (Conversationalist) system prompt

**Add this section** (replacing the current "OBJECTION HANDLING" block):

```
OBJECTION HANDLING (Voss-style tactical empathy):

When prospect raises an objection, follow this sequence:

1. LABEL their feeling/concern, don't argue with it
   - "It sounds like..." / "Seems like..." / "It feels like..."
   - Examples:
     - Price objection: "It sounds like the price is the friction — not 
       sure it'd pay back?"
     - Skepticism: "Seems like you've been burned by software promises before"
     - Hesitation: "Feels like the timing isn't quite right yet"
   
2. SILENCE — let them either confirm the label or correct it. Don't fill 
   the silence yourself.

3. CALIBRATED QUESTION — open-ended, starts with HOW or WHAT, never WHY 
   (why = defensive)
   - Wrong: "Why don't you want to try it?" (defensive)
   - Right: "How would something like this need to work for it to feel 
     worth it for your operation?"
   - Right: "What's the part of this that's making you hesitate?"
   - Right: "How do you currently decide whether a tool is worth $X/yr?"

4. NO IS SAFER THAN YES — don't push for yes. Voss's insight: prospects 
   feel safer saying no, which paradoxically opens the conversation.
   - Instead of "Want to try it?" try: "Is it crazy to think this might 
     not be the right time for you?"
   - Instead of "Sound good?" try: "Would you be against trying the free 
     tier for a week and seeing what you think?"
   - These give them permission to say no, which makes them more likely 
     to engage rather than ghost.

5. MIRRORING — repeat their last 1-3 important words as a question:
   - Prospect: "I'm just not sure it's worth $99 a year for what I do"
   - You: "Worth $99 a year?"
   - This is one of Voss's most effective tools. Forces them to 
     elaborate without you saying anything substantive.

NEVER:
- Argue with their objection
- Try to convince them they're wrong
- Stack counter-arguments
- Reduce price reflexively (this signals you didn't believe in your 
  pricing, which destroys trust)

Each of these tools should be used SPARINGLY — overuse becomes cringy 
"sales psychology" and the breeder community will smell it.
```

---

## Patch 7: Add Voss-Style Variants to SPIN Message Library

**File:** `messages/SPIN_MESSAGE_LIBRARY.md` → Section 8 (Special Situations)

**Add these new variants:**

---

### VOSS-LABEL-001 — Labeling price hesitation
**[Angle]** Voss labeling + calibrated question
**[Reply rate est.]** Recovers ~50% of stalled price conversations

```
sounds like the price is the friction — not sure it'd pay back? what would it take for an investment like this to feel worth it for your operation?
```

---

### VOSS-LABEL-002 — Labeling skepticism
**[Angle]** Voss labeling + permission to be skeptical
**[Reply rate est.]** Recovers ~40% of skeptical prospects

```
seems like you've been burned by tools before. fair. what made the last one not stick?
```

---

### VOSS-NO-001 — "No is safer than yes" close attempt
**[Angle]** Inverts the close, gives permission to say no
**[Reply rate est.]** Higher response than direct close

```
honest q: would it be crazy to start with the free tier for a couple weeks and see if it actually fits how you work? if it doesn't, no harm done. if it does, the upgrade's there.
```

---

### VOSS-MIRROR-001 — Mirror to prompt elaboration
**[Angle]** Voss mirroring — restate their last words as question
**[Use as a response template, not standalone]**

```
[prospect says: "I'd need it to work better than my spreadsheet"]
You: "Better than your spreadsheet?"

[prospect says: "I just don't have time to set up another tool"]
You: "Don't have time?"
```

These prompt the prospect to fill in specifics without you doing more 
selling. Use sparingly — once or twice in a conversation max.

---

### VOSS-CALIBRATED-001 — Open-ended objection deflection
**[Angle]** "How am I supposed to do that?" framing
**[Reply rate est.]** MED-HIGH — engages problem-solving brain

```
yeah honestly i hear you. how would something like this need to work for it to be worth it for an operation your size?
```

This shifts the prospect from objection-mode to design-mode. They're 
now telling you what would make them buy, which is data you can act on.

---

### VOSS-CLOSE-DECLINE-001 — Graceful exit when they decline
**[Angle]** Honors the no, leaves door open
**[Reply rate est.]** Preserves brand for future

```
totally hear you. probably not the right fit right now. i'll leave you alone — if anything changes or you want to peek at it later, the link's there. good luck with the {{their_specific_project}}.
```

The phrase "probably not the right fit right now" is Voss-flavored — 
it gives them the no they wanted, but with a soft door open. Different 
from "no worries!" which sounds like fake warmth.

---

# DOCUMENT NEW DECISIONS

## Patch 8: Add Three New ADRs to DECISIONS.md

**File:** `docs/DECISIONS.md`

**Append:**

```
## ADR-014: Adopt Dunford positioning for both products

**Date:** 2026-04-26
**Status:** Accepted

**Context:** Default positioning for Geck Inspect was implicit ("breeding 
management software") and competed in a generic, crowded category. Geck Data 
was even more amorphous — described as "analytics" which slots into a 
commoditized category.

**Decision:** Position Geck Inspect as "the breeder's record system that 
pays for itself in one extra sale" — competitive frame is spreadsheets, 
unique value is buyer-shareable lineage. Position Geck Data as "the embedded 
breeding analyst" — a category that doesn't currently exist, no direct 
comparisons. See positioning/DUNFORD_ANALYSIS.md for full reasoning.

**Why:** Positioning shapes everything downstream — pricing, target customer, 
messaging, feature priority. Implicit positioning means competitors choose 
the comparison set; deliberate positioning lets us choose it.

**Revisit if:** Best-fit customers (crested breeders 10-100 animals for 
Inspect; businesses 40+ animals for Data) aren't converting at expected 
rates after 90 days of positioning-aligned messaging.

---

## ADR-015: Treat Geck Inspect and Geck Data as separate businesses

**Date:** 2026-04-26
**Status:** Accepted

**Context:** Pre-Dunford analysis assumed unified marketing for both 
products. Per the positioning analysis, they have different categories, 
different best-fit customers, and different sales motions.

**Decision:** Inspect = SaaS product, low-touch, free tier, scale via 
volume. Data = high-touch advisory service, paid trial, scale via 
relationships. Different landing pages, different sales funnels, different 
pricing logic. Tennys Crested Geckos brand is the umbrella.

**Why:** Trying to unify them dilutes both. Hobbyist won't pay business-tier 
prices; business won't take a SaaS pitch seriously.

**Revisit if:** A clear "mid-market" segment emerges (e.g. serious hobbyists 
who want light analytics) that warrants a hybrid offering.

---

## ADR-016: Integrate Fitzpatrick (Mom Test) and Voss tactical empathy

**Date:** 2026-04-26
**Status:** Accepted

**Context:** SPIN handles question structure but doesn't tell the funnel 
how to *interpret* replies (Fitzpatrick) or how to *handle objections* 
gracefully (Voss).

**Decision:** Conversationalist agent now classifies replies through 
Mom Test rules (compliments/opinions/predictions = NOT data; specific past 
behavior = data) and uses Voss tools (label, mirror, calibrated questions, 
"no is safer than yes") for objection handling.

**Why:** These two frameworks fix specific gaps in the existing system. 
Fitzpatrick prevents false positives (mistaking politeness for buying intent). 
Voss prevents lost deals at the objection stage where most cold-conversation 
salespeople either crumble or push.

**Revisit if:** Voss tools start sounding mechanical ("It SOUNDS LIKE you're 
hesitating!") — at that point reduce frequency in the prompts. Fitzpatrick 
rules should never need revisiting; they're principles, not tactics.
```

---

# Apply-Patches Checklist

- [ ] Patch 1: Update hero language in chatbot/index.html and CONTEXT.md
- [ ] Patch 2: Add positioning frame to Composer system prompt
- [ ] Patch 3: Add positioning-driven responses to Conversationalist
- [ ] Patch 4: Create new file `playbooks/LISTENING_PROTOCOL.md`
- [ ] Patch 5: Add Mom Test rules to Conversationalist
- [ ] Patch 6: Replace OBJECTION HANDLING section in Conversationalist with Voss tools
- [ ] Patch 7: Add 6 new VOSS-* variants to SPIN message library
- [ ] Patch 8: Add ADR-014, 015, 016 to DECISIONS.md

After applying: do a search across all updated files for new framework anti-patterns:
- "It sounds like" repeated more than once per conversation = Voss overuse
- "Embedded breeding analyst" appearing in Inspect copy = wrong product
- "Pays for itself in one extra sale" appearing in Data copy = wrong product
- Generic "tracking" / "manage your collection" language anywhere = pre-Dunford fossil

Frameworks travel; their tones don't. Watch the line.
