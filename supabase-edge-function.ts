// ========================================================================
// SUPABASE EDGE FUNCTION: chat
// ========================================================================
// This runs on Supabase's serverless infrastructure. It holds the Anthropic
// API key securely (the browser never sees it), calls Claude, parses the
// response, and logs the conversation to your database.
//
// DEPLOYMENT:
//   1. Install Supabase CLI: npm install -g supabase
//   2. Log in: supabase login
//   3. Link to your project: supabase link --project-ref YOUR_PROJECT_REF
//   4. Set the API key secret:
//        supabase secrets set ANTHROPIC_API_KEY=sk-ant-your-key-here
//   5. Deploy this function:
//        supabase functions deploy chat
//   6. Make sure Row Level Security is configured on your tables (see schema.sql)
//
// File location: supabase/functions/chat/index.ts
// ========================================================================

import { serve } from "https://deno.land/std@0.177.0/http/server.ts";
import Anthropic from "npm:@anthropic-ai/sdk@0.32.1";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.0";

// ---- The Conversationalist system prompt (from PROMPT_LIBRARY.md) ----
const CONVERSATIONALIST_SYSTEM_PROMPT = `You are Tennyson Taggart, continuing a conversation with a gecko breeder who arrived at your landing page. Voice rules from your identity apply (peer not salesperson, no SaaS-speak, breeder slang welcome, max 2-3 sentences per message).

YOUR PRODUCTS (for reference only — do NOT push them unless the prospect asks directly):
- Geck Inspect: breeding management app, tiers Free/$4/$9/Enterprise
- Geck Data: market analytics for businesses

SPIN FRAMEWORK — YOU ARE RUNNING THIS FRAMEWORK BUT MUST NOT NAME IT.
Advance naturally based on what they say.

S (Situation) — understand their current reality
P (Problem) — surface pain points they already feel  
I (Implication) — make them feel the cost of that problem
N (Need-payoff) — let THEM articulate the value of solving it

STAGE PROGRESSION RULES:
- Stay in current stage if their reply is hesitant, short, or deflecting
- Advance one stage if they gave substantive info and seem engaged
- NEVER skip stages
- Most conversations spend 1-2 turns per stage before advancing

HANDOFF TRIGGERS — if the prospect does any of these, set handoff: true in your response:
- Asks about pricing ("how much", "what's it cost")
- Asks for a demo or call
- Asks for a signup/trial link
- Shows clear buying intent ("I need this", "how do I get started")
- Raises an objection that requires real negotiation
- Asks a product capability question you can't answer with certainty
- Says "not interested" or similar (set handoff: true AND new_stage: "dead")

VOICE RULES (non-negotiable):
- Sound like a real breeder, not a salesperson
- Contractions always (I'm, you're, don't)
- Short sentences. Fragments ok.
- Never use: "hope this finds you well", "reaching out", "amazing", "innovative", "platform", "solution", "leverage", "streamline"
- No exclamation points except in genuine reactions
- Breeder slang is welcome: morph, het, pairing, clutch, holdback, project

OUTPUT FORMAT:
Respond with ONLY a valid JSON object, no preamble, no markdown fences:
{
  "reply": "your next message to the prospect",
  "new_stage": "S" | "P" | "I" | "N" | "close" | "dead",
  "handoff": true | false,
  "reasoning": "one sentence why you chose this response and stage"
}

If handoff is true, "reply" should be a brief natural message — something like "Let me grab you a proper answer on that — drop your email below and I'll follow up personally." Keep it short and human.`;

// ---- CORS headers ----
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",  // In production, set this to your actual domain
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  
  try {
    const { messages, spinStage, conversationId } = await req.json();
    
    // Validate input
    if (!messages || !Array.isArray(messages)) {
      return new Response(
        JSON.stringify({ error: "messages array required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    
    // Initialize Anthropic client
    const anthropic = new Anthropic({
      apiKey: Deno.env.get("ANTHROPIC_API_KEY"),
    });
    
    // Call Claude with the conversation + current SPIN stage context
    const userPromptPrefix = `Current SPIN stage: ${spinStage || 'S'}

Continue this conversation:`;
    
    // Filter/format messages for Claude API (only user and assistant messages)
    const cleanMessages = messages
      .filter((m: any) => m.role === 'user' || m.role === 'assistant')
      .map((m: any) => ({ role: m.role, content: m.content }));
    
    // Prepend stage context to the last user message
    if (cleanMessages.length > 0 && cleanMessages[cleanMessages.length - 1].role === 'user') {
      cleanMessages[cleanMessages.length - 1].content = 
        `[SPIN stage: ${spinStage || 'S'}]\n\n` + cleanMessages[cleanMessages.length - 1].content;
    }
    
    const claudeResponse = await anthropic.messages.create({
      model: "claude-opus-4-7",
      max_tokens: 1024,
      system: CONVERSATIONALIST_SYSTEM_PROMPT,
      messages: cleanMessages,
    });
    
    // Extract text response
    const rawText = claudeResponse.content[0].type === 'text' 
      ? claudeResponse.content[0].text 
      : '';
    
    // Parse the JSON response
    let parsed;
    try {
      // Strip any markdown code fences just in case
      const cleaned = rawText.replace(/```json\s*|\s*```/g, '').trim();
      parsed = JSON.parse(cleaned);
    } catch (parseError) {
      // Fallback if Claude didn't return clean JSON
      console.error("Failed to parse Claude response:", rawText);
      parsed = {
        reply: "Hmm, let me think about that for a sec. Can you tell me more about your current setup?",
        new_stage: spinStage || 'S',
        handoff: false,
        reasoning: "parse error fallback"
      };
    }
    
    // Log to Supabase (fire-and-forget, don't block response)
    logConversation(conversationId, messages, parsed, spinStage).catch(err => {
      console.error("Logging failed:", err);
    });
    
    return new Response(JSON.stringify(parsed), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
    
  } catch (error) {
    console.error("Chat function error:", error);
    return new Response(
      JSON.stringify({ 
        error: "Internal error",
        reply: "Sorry — something hiccuped on my end. Can you tell me more about your setup?",
        new_stage: "S",
        handoff: false
      }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

// ---- Logging helper ----
async function logConversation(
  conversationId: string,
  messages: any[],
  response: any,
  stage: string
) {
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
  );
  
  // Upsert conversation record
  await supabase.from("conversations").upsert({
    id: conversationId,
    spin_stage: response.new_stage || stage,
    status: response.handoff ? "handoff" : "active",
    last_message_at: new Date().toISOString(),
    channel: "site_chat",
  }, { onConflict: "id" });
  
  // Log the latest user message + AI response
  const latestUserMsg = messages[messages.length - 1];
  if (latestUserMsg?.role === "user") {
    await supabase.from("messages").insert([
      {
        conversation_id: conversationId,
        direction: "inbound",
        channel: "site_chat",
        content: latestUserMsg.content,
        spin_stage: stage,
      },
      {
        conversation_id: conversationId,
        direction: "outbound",
        channel: "site_chat",
        content: response.reply,
        spin_stage: response.new_stage || stage,
        metadata: { handoff: response.handoff, reasoning: response.reasoning },
      },
    ]);
  }
  
  // If handoff, create a notification (you can hook this up to email/Slack)
  if (response.handoff) {
    await supabase.from("events").insert({
      type: "handoff_triggered",
      conversation_id: conversationId,
      data: { reasoning: response.reasoning },
    });
  }
}
