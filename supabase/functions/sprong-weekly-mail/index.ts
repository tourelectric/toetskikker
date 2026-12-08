import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import { tpls, allow, fill, send, SITE, type Msg } from "./mail.ts";

// Weekoverzicht op zondag: voor ouders (per kind) en voor leraren (per klas).
// Tekst, aan/uit en doelgroep stel je in bij beheer > Mails. GET ?unsub=<token> meldt af voor alle mails.
// Ouders: inzet in plaats van percentages, huiswerk van de juf, en elke week een ding om samen te doen.
const NAMES: Record<string, string> = { procenten: "procenten", breuken: "breuken", kommagetallen: "kommagetallen", verhoudingen: "verhoudingen", meten: "meten en omrekenen", tijd: "rekenen met tijd", geld: "rekenen met geld", delen: "delen met rest", gemiddelde: "gemiddelde", oppervlakte: "oppervlakte en omtrek", schaal: "schaal en kaart", breukkomma: "breuken, kommagetallen en procenten", afronden: "afronden", negatief: "negatieve getallen", inhoud: "inhoud", tabel: "tabellen lezen", vermenigvuldigen: "keersommen met komma", werkwoorden: "werkwoordspelling", spelling: "spelling", leestekens: "leestekens", woordenschat: "woordenschat", grammatica: "grammatica", hoofdgedachte: "hoofdgedachte", verwijswoord: "verwijswoorden", woordbetekenis: "woordbetekenis", feitmening: "feit of mening", tekstdoel: "doel van de tekst", conclusie: "conclusie trekken", volgorde: "volgorde in een tekst", tafels: "tafels", engels: "Engelse woorden", plannen: "plannen", hoeken: "hoeken", klok: "klokkijken", grafiek: "grafieken lezen" };
const TIPS: Record<string, string> = { procenten: "Reken samen met een folder uit hoeveel 25% korting is.", breuken: "Verdeel samen een pizza of reep chocola in gelijke stukken.", kommagetallen: "Laat je kind de kassabon optellen.", verhoudingen: "Reken samen een recept om naar meer personen.", meten: "Weeg en meet samen dingen in huis en reken om.", tijd: "Vraag bij een rit of film: hoe laat zijn we klaar?", geld: "Laat je kind uitrekenen wat je terugkrijgt bij de kassa.", delen: "Verzin samen verdeelsommen met een rest: hoeveel auto's zijn nodig voor 23 kinderen?", gemiddelde: "Houd een week de buitentemperatuur bij en reken samen het gemiddelde uit.", oppervlakte: "Meet samen de keukentafel en reken de omtrek en oppervlakte uit.", schaal: "Zoek samen op een kaart hoe ver het echt is naar opa en oma.", negatief: "Kijk samen naar de weerkaart: van -3 naar 4 graden, hoeveel warmer is dat?", hoeken: "Zoek samen in huis een rechte hoek, een scherpe hoek en een stompe hoek.", klok: "Laat je kind een dag lang zeggen hoe laat het is, ook op een klok met wijzers.", werkwoorden: "Gebruik het ezelsbruggetje: vervang door lopen.", spelling: "Laat je kind elke dag 5 lastige woorden opschrijven.", leestekens: "Lees samen hardop en let op waar je even stopt.", woordenschat: "Kies samen een moeilijk woord en gebruik het allebei vandaag een keer.", woordbetekenis: "Zoek samen moeilijke woorden op en gebruik ze in een zin.", hoofdgedachte: "Vraag na het lezen: waar ging dit vooral over?", verwijswoord: "Vraag bij hij of dat: naar wie of wat wijst dit?", feitmening: "Lees samen nieuws en vraag: kun je dit controleren?" };
const ALG = ["Meet samen de keukentafel en reken de omtrek uit.", "Laat je kind vooraf schatten wat de boodschappen kosten. Klopt het bij de kassa?", "Lees samen een kort nieuwsbericht en vraag: waar gaat het vooral over?", "Kook samen en reken het recept om van 4 naar 6 personen.", "Vraag bij een rit: als we om 13:45 vertrekken en het duurt anderhalf uur, hoe laat zijn we er?", "Kies samen een moeilijk woord en gebruik het allebei vandaag een keer."];
const URL_FN = `${Deno.env.get("SUPABASE_URL")}/functions/v1/sprong-weekly-mail`;
const nm = (s: string) => NAMES[s] ?? s;
const clean = (s: unknown) => String(s ?? "").replace(/[*\[\]{}]/g, "");

function kidLines(k: any): string[] {
  const n = clean(k.nickname);
  const mins = Number(k.mins || 0), goal = Number(k.goal || 60);
  const lines: string[] = [];
  if (!k.count) lines.push(`**${n}** heeft deze week niet geoefend. Een korte sprong van 10 minuten per dag maakt al verschil.`);
  else lines.push(`**${n}** oefende ${mins} ${mins === 1 ? "minuut" : "minuten"} deze week${mins >= goal ? " en haalde het weekdoel!" : "."}`);
  if (k.count) { lines.push(`- Vragen gemaakt: ${k.count}`); lines.push(`- Weekdoel: ${Math.min(mins, goal)} van ${goal} minuten`); }
  if (k.best) lines.push(`- Gaat goed: ${nm(k.best.skill)}`);
  if (k.weak && (!k.best || k.weak.skill !== k.best.skill)) lines.push(`- Oefent nog: ${nm(k.weak.skill)}`);
  const taken = ((k.tasks ?? []) as any[]).filter((t) => t && t.n);
  for (const t of taken.slice(0, 3)) {
    const tot = new Date(String(t.due) + "T12:00:00Z").toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Amsterdam" });
    lines.push(Number(t.v) >= Number(t.n) ? `- Huiswerk van de juf: ${clean(t.title)}, af!` : `- Huiswerk van de juf: ${clean(t.title)}, ${t.v} van ${t.n} (tot ${tot})`);
  }
  const open = taken.find((t) => Number(t.v) < Number(t.n) && t.kind === "skill" && TIPS[t.key]);
  const wk = Math.floor(Date.now() / (7 * 864e5));
  const tip = open ? TIPS[open.key] : k.weak && TIPS[k.weak.skill] ? TIPS[k.weak.skill] : ALG[wk % ALG.length];
  lines.push(`**Samen doen deze week:** ${tip} Tien minuten samen werkt beter dan een uur alleen.`);
  if (Number(k.guess) >= 3) lines.push(`Let op: ${n} klikte ${k.guess} keer heel snel een antwoord. Misschien wordt er gegokt. Zit er een keer bij.`);
  if (Number(k.afk) >= 1) lines.push(`${n} stopte ${k.afk} keer halverwege een ronde. Dat is niet erg.${Number(k.afk) >= 3 ? " Probeer een kortere ronde, of start samen en laat het laatste stukje zelf doen." : ""}`);
  return lines;
}

Deno.serve(async (req) => {
  const u = new URL(req.url);
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const unsub = u.searchParams.get("unsub");
  if (unsub) {
    if (!/^[0-9a-f-]{36}$/.test(unsub)) return new Response("Ongeldige link.", { status: 400 });
    await admin.rpc("sprong_unsubscribe", { p_token: unsub });
    if (req.method === "POST") return new Response("ok");
    return new Response(null, { status: 302, headers: { Location: `${SITE}/afgemeld/?account=1` } });
  }
  if (req.method !== "POST") return new Response("ok");
  const { data: cfg } = await admin.from("sprong_config").select("value").eq("key", "cron_secret").maybeSingle();
  if (!cfg || req.headers.get("x-cron-secret") !== cfg.value) return new Response("forbidden", { status: 403 });
  if (!Deno.env.get("RESEND_API_KEY")) return new Response("RESEND_API_KEY ontbreekt", { status: 503 });
  const T = await tpls(admin);
  let sent = 0, failed = 0, leraren = 0;
  if (allow(T.week_ouder, "ouder")) {
    const { data: rows, error } = await admin.rpc("sprong_weekly_digest");
    if (error) return new Response(error.message, { status: 500 });
    for (const r of (rows ?? []) as any[]) {
      const kids = (r.kids ?? []) as any[];
      if (!kids.length) continue;
      const kinderen = kids.length === 1 ? clean(kids[0].nickname) : kids.length === 2 ? `${clean(kids[0].nickname)} en ${clean(kids[1].nickname)}` : "je kinderen";
      const fb: Msg = { subject: "Zo oefende {kinderen} deze week", kop: "Weekoverzicht", knop: "Bekijk alles in de app", regels: [] };
      const m = fill(T.week_ouder, { kinderen }, fb);
      m.regels = [...m.regels, ...kids.flatMap(kidLines)];
      const ok = await send(admin, { key: "week_ouder", to: r.email, role: "ouder", ref: new Date().toISOString().slice(0, 10), msg: m, link: `${SITE}/app/#ouder`,
        footer: "Je krijgt dit omdat je een ouderaccount hebt bij Toetskikker.", unsub: `${URL_FN}?unsub=${r.unsub_token}` });
      if (ok) sent++; else failed++;
    }
  }
  if (allow(T.week_leraar, "leraar")) {
    const { data: klassen } = await admin.rpc("sprong_teacher_digest");
    for (const c of (klassen ?? []) as any[]) {
      const vars = { klas: clean(c.klas) || "je klas", geoefend: c.geoefend, totaal: c.totaal, minuten: c.minuten ?? 0, goed: c.goed ?? "", aandacht: c.aandacht ? clean(c.aandacht) : "", lastig: c.lastig ? nm(c.lastig) : "" };
      const fb: Msg = { subject: "Zo oefende {klas} deze week", kop: "Weekoverzicht van je klas", knop: "Open het klasoverzicht", regels: ["{geoefend} van de {totaal} leerlingen oefenden deze week, samen {minuten} minuten, {goed}% goed.", "Lastigste onderdeel van de klas: {lastig}.", "Aandacht nodig: {aandacht}."] };
      const ok = await send(admin, { key: "week_leraar", to: c.email, role: "leraar", account_id: c.account_id, ref: String(c.class_id), msg: fill(T.week_leraar, vars, fb), link: `${SITE}/app/`,
        footer: "Je krijgt dit omdat je een leraaraccount hebt bij Toetskikker.", unsub: `${URL_FN}?unsub=${c.unsub_token}` });
      if (ok) leraren++; else failed++;
    }
  }
  return new Response(JSON.stringify({ sent, leraren, failed }), { headers: { "Content-Type": "application/json" } });
});
