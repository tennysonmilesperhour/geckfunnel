-- ========================================================================
-- GECK SALES FUNNEL — SUPABASE SCHEMA
-- ========================================================================
-- Run this in your Supabase SQL editor to set up the tables the chatbot 
-- and full funnel need.
--
-- Project: Geck Sales Funnel
-- Notes:
--   - Uses RLS (Row Level Security) so only service_role can write
--   - Public anon role can insert into conversations/messages via Edge 
--     Function, which authenticates server-side
-- ========================================================================

-- ---------- PROSPECTS ----------
-- Every person we've ever discovered or interacted with.
create table if not exists prospects (
  id uuid primary key default gen_random_uuid(),
  source text not null,                  -- 'ig_followers', 'morph_market', 'manual', 'site_chat'
  source_ref text,                       -- original ID from source
  handle text,                           -- IG handle
  email text,                            -- if we have it
  full_name text,
  bio text,
  website text,
  raw_data jsonb default '{}'::jsonb,    -- anything else the scout grabbed
  enriched boolean default false,
  enrichment jsonb,                      -- output from Researcher agent
  segment text,                          -- 'hobbyist', 'business', 'parked'
  hobbyist_score integer,
  business_score integer,
  priority text,                         -- 'high', 'medium', 'low'
  status text default 'new',             -- 'new', 'queued', 'messaged', 'replied', 'handoff', 'won', 'lost', 'unsub'
  created_at timestamptz default now(),
  last_contacted_at timestamptz,
  updated_at timestamptz default now()
);

create index if not exists idx_prospects_status on prospects(status);
create index if not exists idx_prospects_segment on prospects(segment);
create index if not exists idx_prospects_handle on prospects(handle);

-- ---------- CONVERSATIONS ----------
-- One row per ongoing dialogue with a prospect.
create table if not exists conversations (
  id text primary key,                   -- string ID to support tmp_ prefix from site chat
  prospect_id uuid references prospects(id),
  channel text not null,                 -- 'email', 'ig_dm', 'site_chat'
  spin_stage text default 'S',           -- 'S', 'P', 'I', 'N', 'close', 'dead'
  status text default 'active',          -- 'active', 'stalled', 'handoff', 'won', 'dead'
  started_at timestamptz default now(),
  last_message_at timestamptz default now(),
  metadata jsonb default '{}'::jsonb
);

create index if not exists idx_conversations_status on conversations(status);
create index if not exists idx_conversations_prospect on conversations(prospect_id);

-- ---------- MESSAGES ----------
-- Every individual message, both directions.
create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id text references conversations(id) on delete cascade,
  direction text not null,               -- 'outbound', 'inbound'
  channel text not null,
  content text not null,
  spin_stage text,
  draft boolean default false,
  approved_by text,                      -- 'ai_auto' or 'tennyson'
  sent_at timestamptz default now(),
  metadata jsonb default '{}'::jsonb     -- opens, clicks, delivery status, reasoning
);

create index if not exists idx_messages_conversation on messages(conversation_id);
create index if not exists idx_messages_sent_at on messages(sent_at desc);

-- ---------- EVENTS ----------
-- Audit log for debugging + dashboard metrics.
create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  type text not null,                    -- 'handoff_triggered', 'trial_signup', 'demo_booked', etc.
  conversation_id text,
  prospect_id uuid,
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create index if not exists idx_events_type on events(type);
create index if not exists idx_events_created_at on events(created_at desc);

-- ---------- UNSUBSCRIBES ----------
-- Hard-list of handles/emails we should never contact again.
create table if not exists unsubscribes (
  id uuid primary key default gen_random_uuid(),
  handle text,
  email text,
  reason text,
  created_at timestamptz default now()
);

create unique index if not exists idx_unsubscribes_handle on unsubscribes(handle) where handle is not null;
create unique index if not exists idx_unsubscribes_email on unsubscribes(email) where email is not null;

-- ========================================================================
-- ROW LEVEL SECURITY
-- ========================================================================
-- Enable RLS on all tables so public access is blocked by default.
-- The Edge Function uses service_role key which bypasses RLS.

alter table prospects enable row level security;
alter table conversations enable row level security;
alter table messages enable row level security;
alter table events enable row level security;
alter table unsubscribes enable row level security;

-- Allow anon role to INSERT into conversations and messages only via the
-- Edge Function pattern. For real ownership later, add auth-based policies.

-- Policy: allow service role everything (default behavior, listed for clarity)
-- Service role key bypasses RLS entirely.

-- Policy: allow anon to insert conversations/messages (used by site chatbot)
-- The Edge Function itself runs as service_role; this policy is a belt-and-
-- suspenders measure in case you ever let frontend write directly.
create policy "anon can insert conversations"
  on conversations for insert
  to anon
  with check (true);

create policy "anon can insert messages"
  on messages for insert  
  to anon
  with check (true);

-- ========================================================================
-- HELPFUL VIEWS (for Base44 dashboard later)
-- ========================================================================

-- Active conversations with latest message
create or replace view active_conversations_view as
select
  c.id,
  c.prospect_id,
  c.channel,
  c.spin_stage,
  c.status,
  c.last_message_at,
  p.handle,
  p.full_name,
  p.segment,
  (
    select content 
    from messages m 
    where m.conversation_id = c.id 
    order by m.sent_at desc 
    limit 1
  ) as last_message,
  (
    select count(*) 
    from messages m 
    where m.conversation_id = c.id
  ) as message_count
from conversations c
left join prospects p on p.id = c.prospect_id
where c.status in ('active', 'handoff')
order by c.last_message_at desc;

-- Handoffs pending Tennyson's attention
create or replace view handoffs_pending_view as
select
  c.id as conversation_id,
  c.prospect_id,
  p.handle,
  p.full_name,
  p.segment,
  p.enrichment,
  c.last_message_at,
  (
    select content 
    from messages m 
    where m.conversation_id = c.id and m.direction = 'inbound'
    order by m.sent_at desc 
    limit 1
  ) as latest_inbound_message
from conversations c
left join prospects p on p.id = c.prospect_id
where c.status = 'handoff'
order by c.last_message_at desc;

-- ========================================================================
-- DONE
-- ========================================================================
-- After running this, verify tables exist with:
--   select table_name from information_schema.tables where table_schema = 'public';
-- ========================================================================
