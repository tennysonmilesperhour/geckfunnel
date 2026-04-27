# THE SAWING PLAN — Day 0 to Day 14

> The two-week plan for turning everything you've built into actual outreach 
> and revenue. AI-assisted manual mode: you stay in the loop; Claude does the 
> time-consuming work. After Day 14, you'll have real data and can decide what 
> to automate fully.

---

## Why AI-Assisted Manual, Not Full Automation

You asked about automation. Here's the honest answer about what "automation" means at your current stage:

**The wrong move:** Build the full automated pipeline (scheduled scout → researcher → segmenter → composer → sender) before you've validated the inputs. You'd be automating a message you haven't proven converts. The system would produce volume of mediocrity at scale.

**The right move:** AI-assisted manual outreach for 14-30 days. You stay in the loop on every message; Claude does the research, drafting, and reply classification. You get 90% of the throughput of full automation, you validate every piece in real conversations, and after 30 days the working pieces are obvious — those are what to automate fully.

This document is the playbook for the next 14 days specifically.

---

## The Setup (Day 0 — Sunday Evening)

### Setup 1: Create the Outreach Co-Pilot as a Claude Project

This is the core infrastructure. A Claude Project that has all your funnel context loaded, where you can paste in a prospect and get researched + drafted output in 30 seconds.

**Steps:**
1. In claude.ai, create a new Project called **"Geck Outreach Co-Pilot"**
2. Add these files to the Project's knowledge:
   - `docs/CONTEXT.md`
   - `docs/IDENTITY.md` 
   - `docs/INTENT.md`
   - `prompts/PROMPT_LIBRARY.md`
   - `messages/SPIN_MESSAGE_LIBRARY.md`
   - `offers/GRAND_SLAM_OFFERS.md`
   - `frameworks/HORMOZI_FRAMEWORKS.md`
   - `positioning/DUNFORD_ANALYSIS.md`
   - `playbooks/LISTENING_PROTOCOL.md`
3. Set the Project's custom instructions to the prompt below (see "Project Instructions" section)
4. Test it: paste in a fake prospect and verify it produces a usable opener

This single setup gives you the Composer + Researcher + Conversationalist agents working together in one chat interface. No code, no deployment, no API keys.

### Setup 2: Create the Pipeline Tracker

You already have `FRAMEWORK_TRACKER.xlsx`. Now make a parallel sheet for actual prospect tracking. In the same Google Sheet (or a new one), add:

**Tab: Prospects**
| Column | Example |
|--------|---------|
| Date Added | 2026-04-27 |
| Handle/Email | @moonlight.morphs |
| Source | IG / hashtag / referral |
| Bio Snippet | "crested gecko hatchlings, LW projects" |
| Hook Angle | asked breeders for tracking system in post #2 |
| Track | hobbyist / business |
| Priority | high / med / low |
| Variant Sent | HOB-IG-S-002 (or custom) |
| Date Sent | 2026-04-29 |
| Reply? | Y/N |
| Current SPIN Stage | S/P/I/N/close/dead |
| Signal Count | 0/1/2+ (Fitzpatrick classification) |
| Status | new/messaged/replied/handoff/won/lost |
| Notes | freeform |

This is your manual replacement for the Supabase prospects table. When you eventually build the Base44 dashboard, this CSV imports directly.

### Setup 3: Block Calendar Time

Three recurring blocks in your calendar this week:

- **Mon 7-8pm: Prospect Sourcing** (60 min — find 30-40 prospects, fill the sheet)
- **Tue/Wed/Thu 7-7:45pm: Outreach Block** (45 min — send 10-15 messages each night)
- **Fri 7-7:45pm: Review + Tune** (45 min — process replies, update tracker, plan Week 2)

This is your committed time. Treat these blocks like client meetings. **Total: ~4 hours/week, hits your stated 2-5 hr budget.**

---

## The Project Instructions (paste this verbatim into your new Claude Project)

```
You are my outreach co-pilot for the Geck Sales Funnel — a system selling 
Geck Inspect (breeding management app) and Geck Data (analytics service for 
gecko businesses) using SPIN dialogue + Hormozi-constructed offers + Dunford 
positioning.

Read all knowledge files before responding. Apply IDENTITY.md voice rules 
strictly: peer breeder, never SaaS-speak, contractions always, short, specific.

I'll come to you with three types of requests during outreach work. Recognize 
which mode you're in:

MODE 1: RESEARCH + DRAFT
I'll paste prospect data (handle, bio, recent posts, etc.). You will:
1. Run the Researcher prompt in your head — output the structured intel JSON
2. Score them via Segmenter logic — hobbyist or business track, priority
3. Identify the strongest hook angle from their actual content
4. Draft 3 opener variants using the Composer prompt — IG DM unless I say email
5. Tag each variant with which Section of SPIN_MESSAGE_LIBRARY.md it draws from
6. Recommend which variant to send and why

Format your response so I can scan it in 30 seconds and pick the best variant.

MODE 2: REPLY HANDLING  
I'll paste a prospect's reply along with their handle and what I last sent. 
You will:
1. Classify the reply per Listening Protocol: count signals vs noise vs smoke
2. State which SPIN stage we should be in next (advance / stay / dead)
3. Draft the next message — using SPIN_MESSAGE_LIBRARY.md variants where 
   appropriate, custom-written when needed
4. Flag if a HANDOFF is warranted (buying signal, pricing question, demo request)
5. If handoff, draft what I should send

Be Voss-aware on objections: label, mirror, calibrated questions. Be 
Fitzpatrick-aware on signal classification: compliments aren't data.

MODE 3: STRATEGIC CHECK-IN
I'll ask questions like "what's working this week?" or "should I push X 
prospect harder?" or "what variant should I test next?" You will help me 
think through these using the framework stack. No drafts needed — strategic 
sparring partner mode.

CRITICAL RULES:
- Never produce messages that violate IDENTITY.md (no "hope this finds you 
  well", no SaaS-speak, no exaggerated stacks, no manufactured scarcity)
- Always reference one specific thing from the prospect's actual data
- Default to annual pricing in close-stage drafts (Hormozi money model)
- For Geck Inspect, position against spreadsheets, not other apps
- For Geck Data, position as "embedded breeding analyst," not "analytics"
- When uncertain whether to advance SPIN stages, stay where we are
- Never inflate signal classification — if it's smoke, call it smoke

When I share prospect data, default to MODE 1 unless I specify otherwise.
```

---

## The Daily Rhythm (Day 1-14)

### Monday — Sourcing Day (60 min)

**Goal: 30 prospects in the sheet by end of session**

Open your Pipeline Tracker. Open Instagram. For 60 minutes:

**Method 1 (recommended): Hashtag scrolling**
- Search #crestedgecko, #lillywhite, #cappuccinogecko
- Scroll posts from last 14 days
- For each poster: tap profile, 5-second scan
- If they look like a real breeder (not pet owner, not pure reseller), add to sheet
- Fill in: handle, source, bio snippet, **hook angle**, track guess, priority

**The hook angle is the make-or-break field.** Spend 30 seconds on each prospect's recent posts looking for the one specific thing you'll reference. If you can't find one in 30 seconds, skip them. A prospect without a hook angle is a Week 4 prospect.

**Stop when: you hit 30 prospects, or 60 minutes, whichever comes first.**

If you can't find 30 in 60 min, that's data — your sourcing method needs adjustment, not your outreach.

### Tuesday/Wednesday/Thursday — Outreach Days (45 min each)

**Goal: 10-15 messages sent each night, 30-45 across the three days**

Open your Claude Project (Co-Pilot). Open your Pipeline Tracker. Open Instagram in another tab.

For each prospect (5 min each, max):

1. Copy their bio + recent post captions from IG
2. Paste into Co-Pilot: "Here's a prospect: [paste]. Mode 1."
3. Co-Pilot returns: research JSON + 3 draft variants
4. **Read all three out loud.** Pick the one that sounds most like Tennyson would actually send
5. Tweak if needed (1-2 word edits max)
6. Send via IG DM
7. Update tracker: variant sent, date sent, status = messaged

**Set a 5-minute timer per prospect.** If you're spending more than 5 minutes, you're over-editing. The Co-Pilot's drafts are voice-calibrated already.

**Critical rule for Week 1:** Send in batches of 5, not all 15 at once. Send 5, take a 5-min break, send 5 more. This pacing prevents fatigue-induced mistakes and makes Instagram's algorithm less likely to flag the account.

### Wednesday/Thursday — Reply Handling (15 min, before sending new ones)

By Wednesday morning some replies will be in. Before you send new messages each night:

1. Open IG DMs, scan for replies
2. For each reply, copy it into Co-Pilot: "Mode 2. Prospect: @handle. I sent variant HOB-IG-S-002 yesterday. They replied: [paste]"
3. Co-Pilot returns: signal classification, recommended next move, draft response
4. **Always read the signal classification first.** If it says "0 signals, all smoke," your gut might disagree — trust the classification. The hardest discipline.
5. Send the response (or don't, if Co-Pilot says "stay in current stage, don't push")
6. Update tracker: signal count, current SPIN stage, notes

### Friday — Review + Tune (45 min)

**Block 1: Numbers (10 min)**
Open Pipeline Tracker. Count:
- Messages sent this week: __
- Replies received: __
- Reply rate: __ %
- Conversations advanced past Situation: __
- Conversations at Implication or Need-payoff: __
- Trial signups: __
- Demos booked: __

**Block 2: Variant performance (15 min)**
Sort tracker by variant sent. For each variant:
- Sends: __
- Replies: __
- Reply rate: __ %

After Week 1 you'll have signal on which 2-3 variants are working. Promote winners, retire losers in Week 2.

**Block 3: Co-Pilot conversation review (10 min)**
Open the Co-Pilot Project chat history. Re-read the most interesting exchanges. Anywhere the Co-Pilot's classification was wrong? Note in `operations/FRAMEWORK_TRACKER.xlsx` → Conversation Notes tab. These are training data for next week's calibration.

**Block 4: Plan next week (10 min)**
Based on what worked:
- Should I increase volume next week? (Only if reply rate >12%)
- Are there new variants to test? (Pull from SPIN library or invent)
- Any framework that needs tuning? (Update Framework Backlog tab)

---

## What Gets Automated First (After Day 14)

After two weeks of AI-assisted manual, you'll know what's worth automating. The likely order, ranked by ROI:

**Priority 1: Researcher automation (Days 15-21)**
The "paste prospect data into Co-Pilot, get research JSON" loop is the most repetitive part of the process. First automation: a simple Base44 form where you paste an IG handle, it scrapes (manually or via Apify free tier), runs Researcher prompt, returns structured JSON. Saves ~3 minutes per prospect, 90 min/week.

**Priority 2: Composer automation (Days 22-28)**
Extension of Priority 1: same form now also returns 3 draft variants per prospect. Total: 1 click → finished message ready to send. Cuts your outreach time per prospect from 5 min to 90 seconds.

**Priority 3: Reply classifier (Days 29-35)**
Browser extension or web app: paste a reply, get instant Mom Test classification + drafted next message. Removes the friction of switching to Co-Pilot for every reply.

**Priority 4: Standalone chatbot deployment (Days 35-42)**
You already have the code (`chatbot/index.html` + Edge Function). Deploy it now that you have validated message tone. The chatbot becomes the destination for every cold message, multiplying your conversation surface area.

**Priority 5: Scheduled scout (Days 42+)**
Once outreach volume justifies the Apify budget. Nightly auto-scrape adds 30-50 new prospects per day to your queue.

Notice the pattern: each automation builds on validated work from the prior phase. By Priority 5 you have the full Phase-2 system from `automation/ORCHESTRATION_SPEC.md` — but only the parts that proved their value.

---

## Pre-Flight Checklist Before You Start

Before Day 1 (Monday), confirm:

- [ ] Claude Project "Geck Outreach Co-Pilot" exists with all 9 knowledge files loaded
- [ ] Project instructions pasted (the long prompt above)
- [ ] Test prompt ran successfully (paste any sample profile, got 3 voice-correct variants)
- [ ] Pipeline Tracker spreadsheet exists with all columns
- [ ] Calendar blocks scheduled for Mon/Tue/Wed/Thu/Fri
- [ ] Phone is on Do Not Disturb during the blocks
- [ ] Tennyscrestedgeckos.com link is in your IG bio (credibility anchor)
- [ ] Signup link for Geck Inspect free tier is functional and ready to share
- [ ] You've read THE_LISTENING_PROTOCOL.md once before processing any replies

If any of these aren't done, do them tonight. The blocks tomorrow won't work without them.

---

## The Honest Reality Check

By Day 14 you'll have one of three outcomes:

**Outcome A: It's working** (reply rate 15%+, 3+ qualified leads, 1+ conversion)
→ Move to automation Priority 1. Double volume. The system is validated.

**Outcome B: It's mid** (reply rate 8-12%, some replies but no conversions)
→ The message angle isn't quite landing. Spend Week 3 testing new variants and tightening the Composer prompt. Don't automate yet.

**Outcome C: It's not working** (reply rate <5%, mostly silence)
→ Something more fundamental is off. Likely culprit: positioning is wrong, OR your sourcing is bringing in non-best-fit prospects. Re-examine before sending more.

The crucial thing: **do not adjust strategy mid-week.** Send your planned messages, collect the data, evaluate Friday. Strategy whiplash mid-week destroys the signal.

---

## What Could Go Wrong (and what to do)

**Risk: You send 5 messages Monday night and lose momentum**
Mitigation: The Tuesday block exists specifically because Monday's first attempt feels weird. Do it anyway. Tuesday will feel easier.

**Risk: Instagram flags your account for sending unsolicited DMs**
Mitigation: Stay under 30 cold DMs/day. Space them in batches of 5. Always reference something specific (no copy-paste). Have a real conversation if anyone replies — don't follow up to non-repliers.

**Risk: First replies are negative ("stop messaging me," "this is spam")**
Mitigation: Use VOSS-CLOSE-DECLINE-001 from the message library. Apologize once, leave them alone. Update tracker with status = unsubscribed. Move on. One angry reply per 30 sends is normal.

**Risk: A reply comes in that you don't know how to handle**
Mitigation: Paste it into Co-Pilot in Mode 2 with full context. The Co-Pilot is built for exactly this.

**Risk: You start over-thinking every message and spend 20 minutes per prospect**
Mitigation: 5-minute timer. Co-Pilot's draft is good enough. Voice-correct messages with imperfect hooks beat perfect messages that never send.

**Risk: You get one quick "yes, sign me up" reply and feel like the system works after Day 2**
Mitigation: One signup is not validation. 30 sends → 5 conversions is a system. 1 send → 1 conversion is anecdote. Stay disciplined. Send all 30+ messages before drawing conclusions.

---

## Tomorrow Morning, You Will...

Specifically and concretely, here's what Monday morning looks like:

1. Open Claude.ai, navigate to your Geck Outreach Co-Pilot Project
2. Verify all knowledge files are loaded
3. Verify the Project instructions are pasted
4. Test it: paste a sample IG bio, ask "Mode 1, generate variants for this prospect"
5. Read the output. If it sounds like Tennyson, you're ready.
6. Tonight at 7pm: open the Sourcing block. Find 30 prospects.

Tuesday morning, you will reread the messages you drafted Tuesday night. They'll sound right or they won't. That feedback loop is what makes everything else converge.

Stop planning. Start sawing. The plan above is enough.
