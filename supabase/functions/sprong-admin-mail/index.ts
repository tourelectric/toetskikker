import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import { send, SITE, type Msg } from "./mail.ts";

// Losse mail vanuit beheer (bijv. een tip aan een leraar zonder klas).
// Alleen voor beheerders. Alleen naar adressen die een account hebben bij Toetskikker.
const CORS = { "Access-Control-Allow-Origin": "https://toetskikker.nl", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  const auth = req.headers.get("Authorization") ?? "";
  const url = Deno.env.get("SUPABASE_URL")!;
  const user = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: auth } } });
  const { data: isAdm } = await user.rpc("sprong_is_admin");
  if (isAdm !== true) return json({ error: "forbidden" }, 403);
  let b: any; try { b = await req.json(); } catch (_) { return json({ error: "body" }, 400); }
  const to = Array.isArray(b?.to) ? [...new Set(b.to.map((x: unknown) => String(x).trim().toLowerCase()).filter((x: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x)))] as string[] : [];
  const subject = String(b?.subject ?? "").replace(/\s+/g, " ").trim().slice(0, 140);
  const body = String(b?.body ?? "").replace(/\r/g, "").trim().slice(0, 5000);
  if (!to.length || to.length > 25 || !subject || !body) return json({ error: "invoer" }, 400);
  const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const regels = body.split(/\n{2,}/).map((p) => p.split("\n").join(" ").trim()).filter(Boolean);
  const msg: Msg = { subject, kop: subject, regels, knop: "Open Toetskikker" };
  const res: Record<string, string> = {};
  for (const e of to) {
    const { data: role } = await admin.rpc("sprong_email_role", { p_email: e });
    if (!role) { res[e] = "onbekend adres"; continue; }
    const ok = await send(admin, { key: "beheer_los", to: e, role, ref: subject.slice(0, 60), msg, link: `${SITE}/app/`,
      footer: role === "leraar" ? "Je krijgt dit omdat je een leraaraccount hebt bij Toetskikker." : "Je krijgt dit omdat je een account hebt bij Toetskikker." });
    res[e] = ok ? "verstuurd" : "mislukt";
  }
  return json({ res });
});
