// Supabase Edge Function: ai-admin
// Lets an admin (a row in public.app_admins) see and change a user's AI writing-check allowance.
// Needs database/002_ai_quota.sql. Secrets: optional DAILY_LIMIT and ALLOWED_ORIGINS (same as writing-feedback).
//
// POST { action: "get",  email }
// POST { action: "set",  email, daily_limit?: number | null, bonus_add?: number, bonus_set?: number, note?: string }
//        daily_limit null = back to the default; bonus_add can be negative (never below 0)
// POST { action: "list" }  users with a custom allowance

import { createClient } from "npm:@supabase/supabase-js@2";

const DAILY_LIMIT = Math.max(1, parseInt(Deno.env.get("DAILY_LIMIT") ?? "10", 10) || 10);
const ORIGINS = (Deno.env.get("ALLOWED_ORIGINS") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false, autoRefreshToken: false },
});

function cors(req: Request): Record<string, string> {
  const origin = req.headers.get("Origin") ?? "";
  const allow = ORIGINS.length === 0 ? "*" : ORIGINS.includes(origin) ? origin : ORIGINS[0];
  return { "Access-Control-Allow-Origin": allow, "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", Vary: "Origin" };
}
const reply = (req: Request, status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors(req), "Content-Type": "application/json" } });
const startOfUtcDay = () => { const d = new Date(); d.setUTCHours(0, 0, 0, 0); return d.toISOString(); };
const int = (v: unknown, min: number, max: number) => (typeof v === "number" && Number.isInteger(v) && v >= min && v <= max ? v : null);

async function info(user: { id: string; email: string }) {
  const { data: q } = await admin.from("ai_quota").select("daily_limit, bonus, note, updated_at").eq("user_id", user.id).maybeSingle();
  const { count } = await admin.from("writing_feedback").select("id", { count: "exact", head: true })
    .eq("user_id", user.id).eq("paid_by_bonus", false).in("status", ["pending", "done"]).gte("created_at", startOfUtcDay());
  return { user, used_today: count ?? 0, daily_limit: q?.daily_limit ?? null, default_limit: DAILY_LIMIT, bonus: q?.bonus ?? 0, note: q?.note ?? null, updated_at: q?.updated_at ?? null };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return reply(req, 405, { error: "Method not allowed" });
  if (ORIGINS.length && req.headers.get("Origin") && !ORIGINS.includes(req.headers.get("Origin")!)) return reply(req, 403, { error: "Origin not allowed" });

  const jwt = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  const { data: auth, error: authErr } = jwt ? await admin.auth.getUser(jwt) : { data: null, error: true };
  if (authErr || !auth?.user) return reply(req, 401, { error: "Please sign in." });
  const { data: isAdmin } = await admin.from("app_admins").select("user_id").eq("user_id", auth.user.id).maybeSingle();
  if (!isAdmin) return reply(req, 403, { error: "Only admins can do this." });

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return reply(req, 400, { error: "Invalid request." }); }

  if (body.action === "list") {
    const { data: rows, error } = await admin.from("ai_quota").select("user_id, daily_limit, bonus, note, updated_at").order("updated_at", { ascending: false }).limit(200);
    if (error) return reply(req, 500, { error: "Could not read allowances." });
    const { data: emails } = await admin.rpc("admin_user_emails", { p_ids: (rows ?? []).map((r) => r.user_id) });
    const byId = new Map((emails ?? []).map((e: { id: string; email: string }) => [e.id, e.email]));
    return reply(req, 200, { default_limit: DAILY_LIMIT, users: (rows ?? []).map((r) => ({ ...r, email: byId.get(r.user_id) ?? "(deleted)" })) });
  }

  const email = typeof body.email === "string" ? body.email.trim().slice(0, 320) : "";
  if (!email) return reply(req, 400, { error: "Enter the user's e-mail address." });
  const { data: found, error: fErr } = await admin.rpc("admin_find_user", { p_email: email });
  if (fErr) { console.error("find", fErr); return reply(req, 500, { error: "Could not look up the user." }); }
  const user = Array.isArray(found) ? found[0] : null;
  if (!user) return reply(req, 404, { error: "No account with that e-mail address." });

  if (body.action === "get") return reply(req, 200, await info(user));

  if (body.action === "set") {
    const { data: cur } = await admin.from("ai_quota").select("daily_limit, bonus, note").eq("user_id", user.id).maybeSingle();
    const next = { daily_limit: cur?.daily_limit ?? null, bonus: cur?.bonus ?? 0, note: cur?.note ?? null };
    if ("daily_limit" in body) {
      if (body.daily_limit === null) next.daily_limit = null;
      else { const v = int(body.daily_limit, 0, 1000); if (v === null) return reply(req, 400, { error: "Daily limit must be a whole number from 0 to 1000." }); next.daily_limit = v; }
    }
    if ("bonus_set" in body) { const v = int(body.bonus_set, 0, 100000); if (v === null) return reply(req, 400, { error: "Extra checks must be 0 or more." }); next.bonus = v; }
    if ("bonus_add" in body) { const v = int(body.bonus_add, -100000, 100000); if (v === null) return reply(req, 400, { error: "Extra checks to add must be a whole number." }); next.bonus = Math.min(100000, Math.max(0, next.bonus + v)); }
    if (typeof body.note === "string") next.note = body.note.trim().slice(0, 300) || null;
    const { error } = await admin.from("ai_quota").upsert({ user_id: user.id, ...next, updated_by: auth.user.id }, { onConflict: "user_id" });
    if (error) { console.error("upsert", error); return reply(req, 500, { error: "Could not save." }); }
    return reply(req, 200, await info(user));
  }
  return reply(req, 400, { error: "Unknown action." });
});
