# WEEK 1 PLAYBOOK — Geck Sales Funnel

> Your first week running the funnel. Day-by-day, hour-by-hour.
> Goal: by Friday, you've contacted 30-40 real breeders, had 5-8 conversations,
> and ideally closed 1 paid signup. Everything is validation, not perfection.

---

## The one-sentence mission for this week

**Prove that a single message from Tennyson, using the SPIN libraries you have, can get a gecko breeder to reply.** That's it. Not scale, not polish, not automation — just evidence that the message works.

If Week 1 produces even 20% reply rates, everything else is just volume knobs. If it produces 2% reply rates, the message needs rewriting before you build any infrastructure.

---

## Time budget

You said 2–5 hours/week. Here's how that splits:

| Day | Time | Activity |
|-----|------|----------|
| Mon | 60 min | Setup + prospect collection |
| Tue | 45 min | First 10 messages sent |
| Wed | 30 min | Reply management + next 10 |
| Thu | 30 min | Reply management + next 10 |
| Fri | 45 min | Review, track results, tune for Week 2 |
| **Total** | **~3.5 hrs** | — |

If you only have 2 hours this week, skip Wednesday entirely and double up Thursday.

---

## MONDAY — Setup + Prospect Collection (60 min)

### Block 1: Create your tracking sheet (10 min)

Open a Google Sheet. Call it `Geck Sales Funnel — Pipeline`. Make these columns:

| Column | Example value |
|--------|---------------|
| Date found | 2026-04-27 |
| Handle/email | @moonlight.morphs |
| Source | IG |
| Name | Jamie |
| Scale | small (~20) |
| Track | hobbyist |
| Hook angle | asked about tracking in post 2 |
| Priority | high |
| Message variant | HOB-IG-S-002 |
| Date sent | — |
| Reply? | — |
| Current stage | — |
| Notes | — |

This is your poor man's Supabase `prospects` table. When you build the Base44 dashboard later, this sheet imports directly into it.

### Block 2: Seed your prospect list (50 min)

**Goal: 50 prospects identified by end of Monday.**

Pick 3 of these approaches. Don't do all of them — pick what's easiest:

**Approach A: IG follower mining (slowest but highest quality)**
1. Pick 5 "seed" accounts with large breeder audiences: @altitudeexotics, @pangeareptile, plus 3 others relevant to your morph focus
2. Open each one's follower list in Instagram
3. Scroll and manually note any handle that has "geckos" or "reptiles" or a morph term in their bio
4. Open each candidate's profile briefly, check if they post about breeding
5. Add the real ones to your sheet. Target: 20 from this method.

**Approach B: Hashtag harvesting (fastest)**
1. Search #crestedgecko, #lillywhite, #cappuccinogecko, #axanthicgecko
2. Scroll recent posts (last 30 days)
3. Tap the poster's profile, verify they're a breeder (not just a pet owner)
4. Add to sheet. Target: 20 from this method.

**Approach C: Morph Market vendor scanning (for business track)**
1. Go to morphmarket.com, filter to crested geckos, sort by most recent listings
2. Click into listings with prices $400+ (business-tier indicators)
3. Check the seller's profile for website/contact info
4. Add to sheet. Target: 10 from this method.

**For each prospect, fill in:** handle, source, scale (from their bio/grid), track (hobbyist or business), and most importantly a **hook angle** — one specific thing you noticed that could be referenced in an opener.

### Why hook angles matter more than anything

You can send a technically-perfect message, but if the hook angle is generic, it flops. Good hook angles:

✅ "posted a specific male-cap-to-proven-het-ax pairing last Tuesday"
✅ "mentioned in post 3 that their spreadsheet is getting out of hand"
✅ "just came back from Repticon Salt Lake"
✅ "the axanthic pinstripe from 4/18"

Bad hook angles:
❌ "breeds crested geckos" (generic, true of everyone on your list)
❌ "nice page" (you can't say this in a message)
❌ "has a lot of followers" (weird to reference)

If you can't find a specific hook angle in 30 seconds of scrolling their feed, **skip that prospect.** A prospect without a hook angle is not a prospect this week — they're a Week 4 prospect, after you've nailed the formula on easier ones.

---

## TUESDAY — First 10 Messages (45 min)

### Block 1: Pick your message formula (5 min)

Open `SPIN_MESSAGE_LIBRARY.md`. You're sending IG DMs at Situation stage. That means Section 1.

For Week 1, **pick just 2 variants to test**, not all 8. Recommended starting pair:

- **HOB-IG-S-002** (transparent motive hook) — for hobbyists
- **BIZ-EMAIL-S-003** (peer respect opener) — for any business-track prospects

Testing 2 variants lets you compare. Testing 8 variants at week-1 volumes teaches you nothing because each variant only gets 1-2 data points.

### Block 2: Personalize and send 10 messages (40 min)

For each of your top 10 priority prospects:

1. Open the SPIN library, copy the variant template
2. Fill in the `{{variables}}` with real details from your research
3. **Read it out loud** — does it sound like something Tennyson would actually send at 10pm? If not, rewrite
4. Send the DM
5. Update your sheet: date sent, variant used, any notes

**This should take ~4 minutes per message.** If it's taking you 10 minutes, you're over-editing. The variants are already voice-calibrated — you're just swapping in real names and hooks.

### The "would I send this to a friend?" test

Before hitting send on each one, ask yourself: if this breeder showed this message to a mutual friend, would the friend think it's creepy/salesy?

If yes → rewrite.
If "meh" → rewrite.
If "oh that's a nice genuine message" → send.

This is the only quality gate that matters in Week 1.

---

## WEDNESDAY — Reply Management + Next 10 (30 min)

### Block 1: Handle replies (15 min)

By Wednesday morning some of your Tuesday messages will have replies. For each reply:

1. **Read what they said carefully.** What SPIN stage are they signaling?
   - Answered your Situation question with info → advance to Problem
   - Gave a short non-answer → stay in Situation, try a different angle
   - Asked a question back about you or the product → answer honestly, return to asking
   - Said "not interested" → reply graciously (use RECOVERY-003), close out

2. **Open `SPIN_MESSAGE_LIBRARY.md` to Section 4 (Problem follow-ups)** or Section 5 (Implication) depending on what advancing makes sense
3. Pick a variant, fill in variables from their reply, send
4. Update your sheet: current SPIN stage, notes on their reply

**Do NOT pitch the product yet.** Even if they seem interested. Stay in questioning mode until they explicitly ask what you built. Trust the framework — it works precisely because of this patience.

### Block 2: Send 10 more messages (15 min)

Same as Tuesday. Next 10 from your prospect list, same 2 variants, personalized per prospect.

---

## THURSDAY — Reply Management + Next 10 (30 min)

Repeat Wednesday's structure.

By now you should have ~5-10 active conversations. Some will be stalling. That's normal — only 30-50% of replies typically advance past turn 2.

**If a conversation stalls** (no reply in 48+ hours after your follow-up):
- Let it sit. Do NOT nudge yet.
- You'll send one recovery message next Monday if still silent.

**If a conversation is flowing** and reaches Implication stage:
- Congratulations, you're in the zone. These are the prospects who will convert.
- Stay patient. Ask the Implication question. Let them say the dollar figure.
- Advance to Need-payoff. Let them articulate the value.
- THEN and only then, if they ask what you built, share the link.

**If someone asks the pricing question** (any variant of "how much"):
- This is a buying signal. Respond with CLOSE variant from the library.
- For hobbyists: HOB-CLOSE-001 or HOB-CLOSE-002
- For businesses: BIZ-CLOSE-001 (demo-scheduling)

---

## FRIDAY — Review + Tune (45 min)

### Block 1: Count what happened (15 min)

Fill out this scoreboard in a note or at the top of your sheet:

```
WEEK 1 RESULTS
─────────────────
Messages sent:         __
Replies received:      __
Reply rate:            __%
Positive replies:      __
Negative ("not interested"):  __
Advanced past turn 2:  __
Conversations at Implication+:  __
Signups (free tier):   __
Demos booked:          __
Paid conversions:      __
```

### Block 2: Read every reply again (15 min)

Seriously — open every reply thread and re-read it. Look for:

- **What words did they use?** Their vocabulary is data. Are they saying "collection" or "project"? "records" or "database"? Use their words in your next messages.
- **What objections came up?** Price? Skepticism? Privacy? Note these — they inform what to address in content and future messages.
- **Who was the most excited?** What was different about how you approached them? That's the prototype for your best message.

### Block 3: Tune variants (15 min)

Based on what you learned:

**If reply rate > 25%:** Your messages are working. Next week, 2x the volume.

**If reply rate 10-25%:** Good but tunable. Pick one specific thing that seemed to work, double down on it. Retire the underperforming variant.

**If reply rate < 10%:** The message isn't connecting. Likely culprits:
- Hook angles weren't specific enough → scrutinize every prospect before messaging
- Messages are too long → shorter
- Sending to low-quality prospects → raise the bar on who qualifies

Write your tuning notes at the bottom of `SPIN_MESSAGE_LIBRARY.md` under a "PROVEN HIGH-PERFORMERS — WEEK 1" header. These notes eventually get promoted into the Composer's system prompt.

---

## What "success" looks like by Friday evening

**Minimum viable Week 1:**
- 30+ messages sent
- 5+ replies received
- 2+ conversations that advanced past the opener
- 1+ trial signup (even unpaid)
- Zero blocks/reports/angry replies

**Great Week 1:**
- 40 messages sent
- 12+ replies
- 6+ conversations that reached Problem or Implication stage
- 3+ trial signups
- 1 paid conversion OR 1 business demo booked

**Exceptional Week 1:**
- Any Week 1 that produces a paid conversion. That means the message works, the product resonates, and you can confidently build the automation layer.

---

## What to watch out for

### The trap of over-editing
Every message you send will feel like it could be better. You'll rewrite each one 3 times, send 4 instead of 10, and learn nothing. **Set a 4-minute timer per message and move on when it dings.** Good enough, personalized, sent > perfect, agonized over, unsent.

### The trap of pitching too early
When someone replies positively, your reflex will be to tell them about Geck Inspect. **Resist.** Ask the next SPIN question instead. Even if they say "tell me about your product," reply with "happy to — first, quick context question: [Problem stage question]." Every question you ask before pitching raises their commitment. SPIN isn't a technicality, it's the whole moat.

### The trap of chasing stalled conversations
If someone went silent after 1 reply, the temptation is to send "just bumping this!" Don't. Use RECOVERY-001 or 003 only, and only once, and only after 5+ days. More nudging = more brand damage.

### The trap of skipping Friday review
If you skip Friday, Week 2 is just Week 1 with more sends. You need the learnings to compound. The review is the highest-leverage 45 minutes of the week.

---

## Templates for tricky moments

### When someone asks "is this AI?"
> lol no, just tennyson. i run the gecko operation + built this myself. you can tell bc my typos are real

### When someone asks "how did you find me?"
> saw your [specific thing] — you're in the feeds i follow for this community. not using any scraping tools or anything sketchy.

### When someone asks for references / other breeders who use it
> small list so far, still early. happy to connect you with [name 1-2 real beta users if you have them] who've been using it. but honestly the best way is the free tier — set up 5 of your animals and see if it clicks.

### When someone is rude / dismissive
> no worries, not everyone's a fit. good luck with the [their project]. — tennyson

*Never argue. Never explain. Just exit gracefully.*

---

## Prep for Week 2

If Week 1 goes well, Week 2 changes in these ways:

- **Volume up to 50-75 sends.** You're confident in the message now.
- **Introduce email track.** Pick 10 businesses with findable emails, send BIZ-EMAIL variants.
- **Deploy the chatbot.** Now that you know what to link to, `try.geck-inspect.com` is worth spinning up.
- **Add one content piece.** Post one organic piece on your own IG that references an insight from Week 1 conversations.

But Week 2 is a Week 2 problem. Don't optimize for it during Week 1. Just run the playbook.
