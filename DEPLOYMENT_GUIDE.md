# Chatbot Deployment Guide (for non-coders)

> Plain-language walkthrough for getting the standalone cold funnel chatbot live.
> You'll do this ~once. Takes about 60–90 minutes including coffee breaks.

---

## What you're actually deploying

Three things have to exist and talk to each other:

```
┌──────────────────┐       ┌──────────────────────┐       ┌──────────────┐
│ Your chatbot     │──────▶│  Supabase Edge       │──────▶│ Claude API   │
│ site on Vercel   │       │  Function ("chat")   │       │ (Anthropic)  │
│ (index.html)     │◀──────│  holds your API key  │◀──────│              │
└──────────────────┘       └──────────────────────┘       └──────────────┘
                                    │
                                    ▼
                           ┌──────────────────────┐
                           │  Supabase database   │
                           │  (stores all convos) │
                           └──────────────────────┘
```

**Why this architecture:** If we put the Anthropic API key directly in `index.html`, anyone visiting the site could view-source, steal the key, and run up your bill. The Edge Function is a little server between the browser and Claude — it holds the key, your browser doesn't see it.

---

## Step 1: Create your Supabase project (10 min)

You already use Supabase for Geck Inspect, so you can either:

**Option A:** Make a new Supabase project just for the sales funnel. Cleaner separation.
**Option B:** Add these tables to your existing Geck Inspect project. Simpler, but mixes data.

I recommend **Option A** because it keeps the funnel's conversation data separate from customer data.

1. Go to supabase.com, create a new project called `geck-sales-funnel`
2. Pick a strong database password and save it somewhere you won't lose it
3. Pick the region closest to Salt Lake City (US-West)
4. Wait ~2 minutes for it to provision

---

## Step 2: Run the database schema (5 min)

1. In your new Supabase project, click **SQL Editor** in the left sidebar
2. Click **New query**
3. Open `supabase-schema.sql` (from this folder)
4. Copy the entire contents, paste into the SQL editor
5. Click **Run** (bottom right)
6. You should see a success message and no errors

**What this did:** Created 5 tables — `prospects`, `conversations`, `messages`, `events`, `unsubscribes` — plus two helpful views for a dashboard later. It also turned on security so the tables can't be read without the proper key.

---

## Step 3: Get your API keys (5 min)

You need two keys:

**Key 1: Anthropic API key** (for Claude)
1. Go to console.anthropic.com
2. Navigate to API Keys
3. Create a new key named "Geck Sales Funnel"
4. Copy it — you can only see it once. Starts with `sk-ant-...`

**Key 2: Supabase keys** (for your project)
1. In Supabase dashboard, click **Project Settings** (gear icon) → **API**
2. Copy these three values somewhere safe:
   - **Project URL** (looks like `https://abcdef.supabase.co`)
   - **anon public** key (long string)
   - **service_role** key (longer string — keep this SECRET)

---

## Step 4: Deploy the Edge Function (20 min — the trickiest step)

This is the "server" piece. Don't be intimidated — you'll only run a few commands.

**Install the Supabase CLI** (one-time setup):

On your Mac mini, open Terminal and run:

```bash
# Install the CLI via Homebrew (if you have it) or npm
brew install supabase/tap/supabase
```

If you don't have Homebrew, run this instead:
```bash
npm install -g supabase
```

**Create a local project folder:**

```bash
cd ~/dyad-apps
mkdir geck-sales-funnel-backend
cd geck-sales-funnel-backend
supabase init
```

This creates a `supabase/` folder structure. You'll see it in Finder.

**Create the function:**

```bash
supabase functions new chat
```

This creates `supabase/functions/chat/index.ts`. **Open that file and replace its contents** with the contents of `supabase-edge-function.ts` from this folder.

**Link to your project:**

```bash
supabase login
# This opens a browser, log in, come back to terminal

supabase link --project-ref YOUR_PROJECT_REF
# Your project ref is the random string in your Supabase URL
# e.g. https://abcdefgh.supabase.co → project ref is "abcdefgh"
```

**Set the Anthropic API key as a secret:**

```bash
supabase secrets set ANTHROPIC_API_KEY=sk-ant-your-actual-key-here
```

**Deploy the function:**

```bash
supabase functions deploy chat
```

If everything worked, you'll see "Deployed Function chat on project [your-project]".

**Test it:** Go back to your Supabase dashboard → **Edge Functions** → you should see `chat` listed. Click it to see logs.

---

## Step 5: Configure the frontend (5 min)

1. Open `index.html` in your code editor (or just TextEdit)
2. Find these lines near the top of the `<script>` section:
   ```javascript
   const SUPABASE_URL = 'https://YOUR_PROJECT.supabase.co';
   const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY_HERE';
   ```
3. Replace with your actual values from Step 3
4. Save the file

---

## Step 6: Deploy the frontend to Vercel (10 min)

1. Create a GitHub repo called `geck-sales-funnel-web`
2. Upload just the `index.html` file to it (drag-and-drop on github.com works)
3. Go to vercel.com, click **New Project**
4. Import the GitHub repo
5. Vercel auto-detects it's a static site. Click **Deploy**.
6. ~30 seconds later you have a live URL like `geck-sales-funnel-web.vercel.app`

**Optional:** Connect a custom domain like `try.geck-inspect.com`:
- In Vercel project settings → Domains
- Add the domain, follow the DNS instructions
- Takes 5 minutes to propagate

---

## Step 7: Test it end-to-end (5 min)

1. Open your new site in a browser
2. Wait for Tennyson's opening message
3. Type a reply like "I've got about 30 geckos, using a spreadsheet"
4. Wait — you should see typing indicator, then Claude's reply
5. Continue the conversation — it should move through SPIN stages naturally
6. Try asking "how much does it cost?" — should trigger handoff banner

**If it's not working:**
- Open the browser DevTools (right-click → Inspect → Console tab)
- Look for errors
- Common culprits:
  - Wrong `SUPABASE_URL` or `SUPABASE_ANON_KEY` in index.html
  - Edge Function not deployed (check Supabase dashboard)
  - CORS issue (check Edge Function logs)

---

## Step 8: Watch your first conversations (ongoing)

1. Go to Supabase dashboard → **Table Editor**
2. Click on `conversations` table to see them accumulating
3. Click `messages` to see every exchange
4. Filter `events` by type = `handoff_triggered` to see buying signals

**Pro move:** Set up an email notification when a handoff happens.

Supabase has a feature called **Database Webhooks**. You can configure it to send an email or hit a Zapier webhook whenever a row is inserted into `events` with type = 'handoff_triggered'. That way you get a real-time ping every time a prospect hits a buying signal.

---

## Ongoing costs

- **Vercel:** Free forever for this traffic level
- **Supabase:** Free tier covers ~50,000 rows — plenty of runway
- **Claude API:** Pay per use. Each conversation costs ~$0.05–0.15. 100 conversations/month = $5–15.
- **Domain** (optional): ~$10/year

**Realistic monthly total: $5–20** for Phase 1 volumes.

---

## What to do if something breaks

**Symptom:** "Error: API error: 500"
→ Edge Function is erroring. Check logs in Supabase dashboard → Edge Functions → chat → Logs.

**Symptom:** Bot responds with the fallback message every time
→ Claude's returning non-JSON. Check logs for the raw output, may need to tune the prompt.

**Symptom:** Conversations show in DB but UI doesn't update
→ Frontend/backend state mismatch. Refresh the page, start a new conversation.

**Symptom:** Someone abusive is using the chatbot
→ You can block them by adding their IP to Vercel's firewall (Settings → Security → IP Blocking).

---

## When to evolve this

**After 10 conversations:** Read them all. Note what SPIN stage real prospects get stuck at. Update the Conversationalist prompt with proven patterns.

**After 50 conversations:** Add analytics. Drop in a tool like Plausible (privacy-friendly, $9/mo) to track traffic sources and conversion rates.

**After 100 conversations:** Build the Base44 admin dashboard so you can review conversations in one place instead of scrolling Supabase tables.

**After first paid customer from the chatbot:** Celebrate. This means the funnel works. Reinvest into paid scraping tools and scale.
