// Gedeelde mailcode voor alle Toetskikker-mails.
// - teksten komen uit de tabel sprong_mail_tpl (eigen tekst, anders de standaardtekst)
// - aan/uit en voor wie (ouder, leraar, aanmelder) per mail
// - elke mail wordt vastgelegd in sprong_mail_sent, met open- en klikmeting
// Opmaak in een tekst: een regel per alinea, "- Label: waarde" komt in het grijze vak,
// [tekst](https://...) wordt een link, **woord** wordt vet. Een regel met een leeg {woord} valt weg.
export const SITE = "https://toetskikker.nl";
const FN = `${Deno.env.get("SUPABASE_URL")}/functions/v1`;

export type Tpl = {
  key: string; aan: boolean; verplicht: boolean; kan_ouder: boolean; kan_leraar: boolean; kan_aanmelder: boolean;
  voor_ouder: boolean; voor_leraar: boolean;
  d_subject: string | null; d_kop: string | null; d_regels: string | null; d_knop: string | null;
  subject: string | null; kop: string | null; regels: string | null; knop: string | null;
};
export type Msg = { subject: string; kop: string; regels: string[]; knop: string };

export async function tpls(admin: any): Promise<Record<string, Tpl>> {
  const { data } = await admin.from("sprong_mail_tpl").select("*");
  const out: Record<string, Tpl> = {};
  for (const t of (data ?? []) as Tpl[]) out[t.key] = t;
  return out;
}

export function allow(t: Tpl | undefined, role: string | null | undefined) {
  if (!t) return true; // geen instelling bekend: standaard versturen
  if (t.verplicht) return true;
  if (!t.aan) return false;
  if (role === "leraar") return t.kan_leraar && t.voor_leraar;
  if (role === "aanmelder") return t.kan_aanmelder;
  return !t.kan_ouder || t.voor_ouder;
}

const isEmpty = (v: unknown) => v === null || v === undefined || String(v).trim() === "";
export function sub(s: string, vars: Record<string, unknown>) {
  return s.replace(/\{([a-z_]+)\}/g, (_, k) => (isEmpty(vars[k]) ? "" : String(vars[k])));
}

// tekst invullen. fallback = standaardtekst uit de code als de tabel leeg of onbereikbaar is
export function fill(t: Tpl | undefined, vars: Record<string, unknown>, fallback: Msg): Msg {
  const raw = {
    subject: t?.subject || t?.d_subject || fallback.subject,
    kop: t?.kop || t?.d_kop || fallback.kop,
    regels: t?.regels ?? t?.d_regels ?? fallback.regels.join("\n"),
    knop: t?.knop || t?.d_knop || fallback.knop,
  };
  const lines = String(raw.regels).split(/\r?\n/).map((l) => l.trimEnd()).filter((l) => l.trim() !== "");
  const keep = lines.filter((l) => !(l.match(/\{([a-z_]+)\}/g) ?? []).some((m) => isEmpty(vars[m.slice(1, -1)])));
  return { subject: sub(raw.subject, vars).replace(/\s+/g, " ").trim(), kop: sub(raw.kop, vars).trim(), regels: keep.map((l) => sub(l, vars)), knop: sub(raw.knop, vars).trim() };
}

const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" } as Record<string, string>)[c]);
const safeUrl = (u: string) => /^https:\/\/[^\s"<>]+$/.test(u) ? u : SITE;

function inline(s: string, track: (u: string) => string) {
  // eerst escapen, daarna links en vet terugzetten
  let h = esc(s);
  h = h.replace(/\[([^\]]{1,120})\]\((https:\/\/[^\s)]+)\)/g, (_, t, u) => `<a href="${esc(track(safeUrl(u.replace(/&amp;/g, "&"))))}" style="color:#17964A;font-weight:bold;text-decoration:underline">${t}</a>`);
  h = h.replace(/(^|[\s(])(https:\/\/[^\s<)]+)/g, (_, pre, u) => `${pre}<a href="${esc(track(safeUrl(u.replace(/&amp;/g, "&"))))}" style="color:#17964A">${u.replace(/^https:\/\//, "")}</a>`);
  h = h.replace(/\*\*([^*]{1,80})\*\*/g, "<b>$1</b>");
  return h;
}
const plain = (s: string) => s.replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, "$1 ($2)").replace(/\*\*/g, "");

export type RenderOpts = { link: string; footer: string; trackId?: string; unsub?: string; extraHtml?: string };
export function render(m: Msg, o: RenderOpts) {
  const track = (u: string) => o.trackId ? `${FN}/sprong-mail-open?i=${o.trackId}&u=${encodeURIComponent(u)}` : u;
  const parts: string[] = [];
  let facts: string[] = [];
  const flush = () => {
    if (!facts.length) return;
    parts.push(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F1EA;border-radius:12px;margin:4px 0 16px"><tr><td style="padding:12px 16px">${facts.map((f) => {
      const i = f.indexOf(":");
      return i > 0 && i < 40 ? `<p style="margin:4px 0;font-size:15px;line-height:1.4;color:#0E2A33"><span style="color:#5B7178">${inline(f.slice(0, i), track)}:</span> <b>${inline(f.slice(i + 1).trim(), track)}</b></p>`
        : `<p style="margin:4px 0;font-size:15px;line-height:1.4;color:#0E2A33">${inline(f, track)}</p>`;
    }).join("")}</td></tr></table>`);
    facts = [];
  };
  for (const l of m.regels) {
    if (/^- /.test(l)) { facts.push(l.slice(2)); continue; }
    flush();
    parts.push(`<p style="margin:0 0 14px;font-size:16px;line-height:1.5;color:#0E2A33">${inline(l, track)}</p>`);
  }
  flush();
  const pixel = o.trackId ? `<img src="${FN}/sprong-mail-open?i=${o.trackId}&p=1" width="1" height="1" alt="" style="display:block;border:0;width:1px;height:1px">` : "";
  const unsub = o.unsub ? ` <a href="${esc(o.unsub)}" style="color:#5B7178;text-decoration:underline">Afmelden</a>.` : "";
  const html = `<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${esc(m.subject)}</title></head>
<body style="margin:0;padding:0;background:#F7F5EF"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#F7F5EF" style="background:#F7F5EF"><tr><td align="center" style="padding:16px 10px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;font-family:Arial,Helvetica,sans-serif">
<tr><td bgcolor="#0B4A57" style="background:#0B4A57;padding:20px 22px 18px;border-radius:16px 16px 0 0"><img src="${SITE}/img/logo-wit.png" width="168" height="34" alt="toetskikker" style="display:block;border:0"><div style="color:#FFE08A;font-size:19px;font-weight:bold;margin-top:10px;line-height:1.3">${esc(m.kop)}</div></td></tr>
<tr><td bgcolor="#FFFFFF" style="background:#FFFFFF;padding:22px 22px 8px;border:1px solid #E5E0D4;border-top:0">${parts.join("")}${o.extraHtml ?? ""}
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:6px 0 22px"><tr><td bgcolor="#17964A" style="background:#17964A;border-radius:999px"><a href="${esc(track(o.link))}" style="display:inline-block;padding:12px 22px;color:#FFFFFF;font-weight:bold;font-size:16px;text-decoration:none">${esc(m.knop)}</a></td></tr></table></td></tr>
<tr><td bgcolor="#FFFFFF" style="background:#FFFFFF;padding:14px 22px 18px;border:1px solid #E5E0D4;border-top:1px solid #EFEBE2;border-radius:0 0 16px 16px"><p style="margin:0;font-size:12px;line-height:1.5;color:#5B7178">${esc(o.footer)}${unsub}<br>Toetskikker&#8203; · BouwMijnShop&#8203;.nl · KvK&nbsp;95665293</p></td></tr>
</table>${pixel}</td></tr></table></body></html>`;
  const text = m.regels.map(plain).join("\n\n") + `\n\n${m.knop}: ${o.link}` + (o.unsub ? `\n\nAfmelden: ${o.unsub}` : "") + `\n\nToetskikker, handelsnaam van BouwMijnShop.nl, KvK 95665293`;
  return { html, text };
}

export type SendOpts = {
  key: string; to: string; role?: string | null; account_id?: string | null; ref?: string | null;
  msg: Msg; link: string; footer: string; unsub?: string; attachments?: { filename: string; content: string }[]; track?: boolean;
};
// verstuurt via Resend en legt alles vast. Geeft true terug als het gelukt is.
export async function send(admin: any, o: SendOpts): Promise<boolean> {
  const key = Deno.env.get("RESEND_API_KEY");
  if (!key) return false;
  const from = Deno.env.get("RESEND_FROM") ?? "Toetskikker <info@toetskikker.nl>";
  const { data: row } = await admin.from("sprong_mail_sent").insert({ key: o.key, email: o.to, role: o.role ?? null, account_id: o.account_id ?? null, ref: o.ref ?? null, subject: o.msg.subject }).select("id").single();
  const id = row?.id as string | undefined;
  const { html, text } = render(o.msg, { link: o.link, footer: o.footer, unsub: o.unsub, trackId: o.track === false ? undefined : id });
  const headers: Record<string, string> = {};
  if (o.unsub) { headers["List-Unsubscribe"] = `<${o.unsub}>`; headers["List-Unsubscribe-Post"] = "List-Unsubscribe=One-Click"; }
  let ok = false, err: string | null = null, rid: string | null = null;
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [o.to], reply_to: "hallo@toetskikker.nl", subject: o.msg.subject, html, text, headers, ...(o.attachments ? { attachments: o.attachments } : {}) }),
    });
    const t = await r.text();
    ok = r.ok; if (ok) { try { rid = JSON.parse(t).id ?? null; } catch (_) { /* geen id */ } } else err = `resend ${r.status}: ${t.slice(0, 200)}`;
  } catch (e) { err = String(e).slice(0, 200); }
  if (id) await admin.from("sprong_mail_sent").update({ ok, error: err, resend_id: rid }).eq("id", id);
  if (ok) await admin.rpc("sprong_mail_count", { p_key: o.key });
  else if (o.key !== "admin_melding") { try { await admin.rpc("sprong_admin_notify", { p_kind: "mails", p_title: "⚠️ Mail niet verstuurd", p_body: `Soort: ${o.key}. Zie beheer > Mails.` }); } catch (_) { /* niets */ } }
  return ok;
}

export const voornaam = (s: unknown) => { const v = String(s ?? "").trim().split(/\s+/)[0] ?? ""; return v && v.length <= 30 && !/@/.test(v) ? v.charAt(0).toUpperCase() + v.slice(1) : ""; };
export const eur = (n: number) => "€" + Math.abs(Number(n)).toFixed(2).replace(".", ",");
export const datum = (d: string | Date, jaar = true) => new Date(typeof d === "string" && d.length === 10 ? d + "T12:00:00Z" : d)
  .toLocaleDateString("nl-NL", { day: "numeric", month: "long", ...(jaar ? { year: "numeric" } : {}), timeZone: "Europe/Amsterdam" });
export const plusDag = (d: string, n: number) => { const x = new Date(d + "T12:00:00Z"); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };

// melding (push) voor de beheerder. Aan/uit per soort in beheer > Meldingen. Nooit namen of mailadressen in de melding.
export async function melding(admin: any, kind: "abo" | "geld_terug" | "mails" | "pay_done", title: string, body: string) {
  try { await admin.rpc("sprong_admin_notify", { p_kind: kind, p_title: title, p_body: body }); } catch (_) { /* niet blokkeren */ }
}

// mail naar ons (hallo@toetskikker.nl), aan/uit in beheer > Mails ("admin_melding")
export async function adminMail(admin: any, wat: string, wie: string) {
  try {
    const T = await tpls(admin);
    const t = T.admin_melding;
    if (!t || !t.aan) return;
    const wanneer = new Date().toLocaleString("nl-NL", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Amsterdam" });
    const fb: Msg = { subject: "Toetskikker: {wat}", kop: "{wat}", knop: "Open beheer", regels: ["- Wat: {wat}", "- Wie: {wie}", "- Wanneer: {wanneer}"] };
    await send(admin, { key: "admin_melding", to: Deno.env.get("ADMIN_MAIL") ?? "hallo@toetskikker.nl", role: "beheer", ref: wat.slice(0, 60), msg: fill(t, { wat, wie, wanneer }, fb),
      link: `${SITE}/beheer/`, footer: "Interne melding van Toetskikker.", track: false });
  } catch (_) { /* niet blokkeren */ }
}
