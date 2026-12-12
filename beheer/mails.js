/* Toetskikker beheer: tab Mails.
   Cijfers (verstuurd, geopend, geklikt), de nieuwsbrief (met AI, 1 knop, 3 voorstellen), alle mails aanpassen en aan/uit, en wie wat kreeg.
   Gebruikt de RPC's sprong_admin_mails, sprong_admin_mail_save, sprong_admin_mail_stats, sprong_admin_mail_sent, sprong_admin_newsletters,
   sprong_admin_newsletter_save, sprong_admin_newsletter_delete en de edge function sprong-nieuwsbrief.
   Scholen: sprong_admin_scholen en sprong_admin_school_save (conceptmails van de AI, ja / nee / aanpassen). */
(function () {
  const E = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nf = n => (+n || 0).toLocaleString('nl-NL');
  const pct = (a, b) => b ? Math.round(a / b * 100) + '%' : '–';
  const dt = d => d ? new Date(d).toLocaleString('nl-NL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';
  const DOEL = { leden: 'Ouders die lid zijn', gratis: 'Ouders zonder pas', leraren: 'Leraren', aanmelders: 'Aanmelders gratis materiaal' };
  let sb = null, root = null, T = [], ST = {}, NB = [], BEREIK = {}, open = null, nbOpen = null, busy = false, view = 'overzicht', SC = [], LEER = [], scOpen = null, scFilter = 'concept';

  const css = `
.ml-seg{display:flex;gap:4px;background:#ECE8DE;border-radius:999px;padding:4px;margin:4px 0 14px;}.ml-seg button{flex:1 1 auto;min-width:0;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;gap:5px;border:0;background:none;border-radius:999px;padding:9px 8px;font:800 14px Nunito,sans-serif;color:var(--soft);cursor:pointer;min-height:44px}.ml-seg .ml-n{font-style:normal;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:#E8590C;color:#fff;font:800 12px/20px Nunito,sans-serif}@media (max-width:420px){.ml-seg{gap:2px}.ml-seg button{font-size:13px;padding:9px 6px}}.ml-seg button[aria-pressed=true]{background:#fff;color:var(--ink);box-shadow:0 1px 3px rgba(14,42,51,.15)}
.ml-nb-hero input[type=text]{width:100%;font:15px Nunito,sans-serif;padding:12px 14px;border-radius:14px;border:0;background:#fff;color:var(--ink);margin-bottom:10px}
.ml-gsum{list-style:none;display:flex;align-items:center;gap:8px;cursor:pointer;padding:12px 4px;font:800 13px Nunito,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--soft)}.ml-gsum::-webkit-details-marker{display:none}.ml-gsum span{margin-left:auto;font-weight:700;letter-spacing:0;text-transform:none}.ml-gsum::after{content:"";width:9px;height:9px;border-right:2.5px solid currentColor;border-bottom:2.5px solid currentColor;transform:rotate(45deg);margin:0 6px 4px 10px;transition:transform .2s}details[open]>.ml-gsum::after{transform:rotate(-135deg);margin-bottom:-2px}
.ml-row{padding:10px 14px;margin-bottom:6px}.ml-row b{font-size:14.5px}.ml-row small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ml-st{flex:none;font:800 11px Nunito,sans-serif;border-radius:999px;padding:4px 9px;background:#F4F2EC;color:var(--soft)}.ml-st.on{background:#E3F4EA;color:#0F7438}.ml-st.off{background:#FDE7E0;color:#B93A1B}
.ml-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:6px}
.ml-tiles .k{background:#fff;border:1px solid var(--line);border-radius:18px;padding:12px 14px}.ml-tiles span{display:block;font:800 12px Nunito,sans-serif;color:var(--soft)}.ml-tiles b{display:block;font:800 26px "Baloo 2",Nunito,sans-serif;line-height:1.1;margin-top:2px}.ml-tiles small{display:block;color:var(--soft);font-weight:700;font-size:12px}
.ml-note{font-size:12.5px;color:var(--soft);font-weight:700;line-height:1.45;margin:6px 2px 0}
.ml-grp{font:800 12px Nunito,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--soft);margin:16px 4px 6px}
.ml-row{display:flex;align-items:center;gap:12px;padding:12px 14px;background:#fff;border:1px solid var(--line);border-radius:16px;margin-bottom:8px;cursor:pointer;text-align:left;width:100%;font:inherit;color:inherit}
.ml-row:hover{border-color:#C9C2B2}.ml-row .tx{flex:1;min-width:0}.ml-row b{display:block;font-weight:800;font-size:15px}.ml-row small{display:block;color:var(--soft);font-weight:700;font-size:12.5px;line-height:1.35}
.ml-row .nums{flex:none;text-align:right;font:800 12px Nunito,sans-serif;color:var(--soft)}.ml-row .nums b{font-size:15px;color:var(--ink)}
.ml-row.off{opacity:.62}.ml-lock{flex:none;font:800 11px Nunito,sans-serif;color:var(--soft);background:#F4F2EC;border-radius:999px;padding:4px 8px}
.ml-ed{background:#FBFAF6;border:1px solid var(--line);border-radius:18px;padding:14px;margin:-2px 0 12px}
.ml-ed label{display:block;font:800 13px Nunito,sans-serif;color:var(--ink);margin:12px 0 4px}.ml-ed label:first-child{margin-top:0}
.ml-ed input[type=text],.ml-ed input[type=datetime-local],.ml-ed textarea,.ml-ed select{width:100%;font:15px/1.45 Nunito,sans-serif;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:#fff;color:var(--ink)}
.ml-ed textarea{min-height:170px;resize:vertical}
.ml-help{font-size:12px;color:var(--soft);font-weight:700;line-height:1.45;margin-top:6px}
.ml-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}.ml-chips label{margin:0;display:inline-flex;align-items:center;gap:8px;border:1px solid var(--line);background:#fff;border-radius:999px;padding:8px 12px;font:800 13px Nunito,sans-serif;cursor:pointer}
.ml-chips input{width:18px;height:18px;margin:0;accent-color:var(--lily)}.ml-chips small{color:var(--soft);font-weight:700}
.ml-acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.ml-btn{border:1px solid var(--line);background:#fff;color:var(--ink);font:800 14px Nunito,sans-serif;border-radius:999px;padding:10px 16px;min-height:44px;cursor:pointer}
.ml-btn.pri{background:var(--pond);border-color:var(--pond);color:#fff}.ml-btn.go{background:var(--lily);border-color:var(--lily);color:#fff}.ml-btn.red{color:#B93A1B;border-color:#F2C7B8}.ml-btn:disabled{opacity:.55;cursor:default}
.ml-msg{min-height:18px;font-size:13px;font-weight:800;color:var(--soft);margin-top:8px}.ml-msg.ok{color:#0F7438}.ml-msg.bad{color:#B93A1B}
.ml-swr{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:12px;padding:10px 12px;background:#fff;border:1px solid var(--line);border-radius:14px}.ml-swr b{font-weight:800}.ml-swr small{display:block;color:var(--soft);font-weight:700;font-size:12px}
.ml-pv{margin-top:14px;border-radius:16px;overflow:hidden;border:1px solid var(--line);background:#fff}.ml-pv .h{background:#0B4A57;color:#FFE08A;font:800 16px Nunito,sans-serif;padding:12px 14px}.ml-pv .b{padding:12px 14px;font-size:14.5px;line-height:1.5}.ml-pv .b p{margin:0 0 10px}.ml-pv .fx{background:#F4F1EA;border-radius:10px;padding:8px 12px;margin:0 0 10px}.ml-pv .fx div{margin:2px 0}.ml-pv .fx span{color:var(--soft);font-size:12.5px;display:block}.ml-pv .btn{display:inline-block;background:#17964A;color:#fff;border-radius:999px;padding:8px 14px;font-weight:800;margin-top:4px}.ml-pv .sj{font:800 13px Nunito,sans-serif;color:var(--soft);padding:8px 14px;border-bottom:1px solid var(--line)}
.ml-nb-hero{background:#0B4A57;color:#fff;border-radius:22px;padding:16px}.ml-nb-hero b{font:800 19px "Baloo 2",Nunito,sans-serif;display:block}.ml-nb-hero p{margin:4px 0 12px;color:#CFE6E2;font-weight:700;font-size:13.5px;line-height:1.45}
.ml-nb-hero input[type=text]{background:#fff}.ml-nb-hero .ml-chips label{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.2);color:#fff}.ml-nb-hero .ml-chips small{color:#CFE6E2}
.ml-nb-hero .ml-btn.go{margin-top:12px;width:100%;font-size:16px;min-height:50px}
.ml-card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:12px 14px;margin-bottom:8px;cursor:pointer}.ml-card b{display:block;font-weight:800}.ml-card small{display:block;color:var(--soft);font-weight:700;font-size:12.5px;line-height:1.35}
.ml-pill{display:inline-block;font:800 11px Nunito,sans-serif;border-radius:999px;padding:3px 8px;margin-right:6px;background:#F4F2EC;color:var(--soft)}.ml-pill.g{background:#E3F4EA;color:#0F7438}.ml-pill.y{background:#FFF3D1;color:#8A5A00}.ml-pill.r{background:#FDE7E0;color:#B93A1B}.ml-pill.b{background:#E2EEF3;color:#0B4A57}
.ml-sent{display:grid;grid-template-columns:1fr auto;gap:2px 10px;padding:10px 12px;border-bottom:1px solid #EFEBE2}.ml-sent:last-child{border-bottom:0}.ml-sent b{font-weight:800;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ml-sent small{color:var(--soft);font-weight:700;font-size:12px}.ml-sent .st{text-align:right}
.ml-filter{display:flex;gap:8px;margin-bottom:8px}.ml-filter input,.ml-filter select{font:15px Nunito,sans-serif;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:#fff;min-height:44px}.ml-filter input{flex:1;min-width:0}.ml-filter select{max-width:46%}
.sc-f{display:flex;gap:6px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 0 12px}.sc-f::-webkit-scrollbar{display:none}.sc-f button{flex:none;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}.sc-n{font-style:normal;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:#E8590C;color:#fff;font:800 12px/20px Nunito,sans-serif;text-align:center}.sc-f button[aria-pressed=true] .sc-n{background:#fff;color:var(--pond)}.ml-card .sc-sub{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:2px}.sc-uitleg{margin:8px 2px 12px}.sc-uitleg summary{cursor:pointer;font:800 13px Nunito,sans-serif;color:var(--soft);list-style:none;display:inline-flex;align-items:center;gap:6px;min-height:32px}.sc-uitleg summary::-webkit-details-marker{display:none}.sc-uitleg summary::before{content:"?";display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;border:1.5px solid currentColor;font-size:12px}.sc-uitleg[open] summary{color:var(--ink)}.sc-uitleg p{font-size:12.5px;color:var(--soft);font-weight:700;line-height:1.45;margin:4px 0 0}.sc-f button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:8px 13px;font:800 13px Nunito,sans-serif;color:var(--soft);cursor:pointer;min-height:40px}.sc-f button[aria-pressed=true]{background:var(--pond);border-color:var(--pond);color:#fff}
.sc-prev{margin:12px 0 4px}.sc-prev iframe{width:100%;border:1px solid var(--line);border-radius:14px;background:#F7F5EF;display:block}.sc-prev .ml-help{margin:6px 2px 0}.sc-alt{font-size:12.5px;font-weight:800;color:var(--soft);text-decoration:underline;align-self:center;padding:0 4px}
.sc-meet{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}.sc-meet span{font-size:12px;font-weight:800;padding:4px 9px;border-radius:999px;background:#F1EEE6;color:var(--soft)}.sc-meet span.on{background:#E3F4E8;color:#11703A}.sc-meet span.uit{background:transparent;border:1px dashed #D8D2C4}.sc-meet span.let{background:#FFF0D6;color:#9A5B00}.sc-meet span.nee{background:#FBE7E1;color:#A23B1E}.sc-meet span.tijd{background:transparent;padding-left:0;color:var(--soft)}.sc-meet .sc-scan{background:transparent;border:1px dashed #D8D2C4;color:#8A9599;font-weight:700;cursor:help}
.sc-dag{font:800 13px Nunito,sans-serif;color:var(--soft);margin:16px 2px 6px;text-transform:none}
.sc-funnel{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;margin:0 0 10px}.sc-funnel>i{display:none}
.sc-fs{min-width:0;background:#fff;border:1px solid #E5E0D4;border-radius:12px;padding:8px 6px;display:flex;flex-direction:column;gap:2px}.sc-fs span{font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:800;color:var(--soft)}.sc-fs b{font:800 22px/1.1 "Baloo 2",Nunito,sans-serif}.sc-fs small{font-size:10.5px;line-height:1.25;color:var(--soft);font-weight:700}
.sc-fs.zwak{border-color:#E8A33D;background:#FFF8E8}.sc-zwak{margin:0 2px 12px}.sc-ongemeten{margin:6px 2px 4px}
.sc-terug{background:#FBE7E1;color:#7A2A14;border-radius:12px;padding:12px 14px;margin:0 0 12px;font-size:14px;line-height:1.45}.sc-terug label{display:block;margin-top:10px}.sc-terug .ml-btn{margin-top:8px}.sc-terug input{display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:11px 12px;border:1.5px solid #E2B5A6;border-radius:10px;font:600 15px Nunito,sans-serif;background:#fff;color:#0E2A33}.sc-terug input:focus{outline:none;border-color:#17964A}
.ml-nul{margin:12px 2px 0;color:#FFE08A;font-weight:700;font-size:14px;line-height:1.45}#nbMaak[disabled]{background:#3C6670;color:#A9C4C9;box-shadow:none;cursor:not-allowed}
.sc-vl{margin:6px 0 8px;padding-left:18px;font-size:13px;line-height:1.5}
.sc-zoek{display:flex;flex-direction:column;gap:6px;margin:0 0 14px}.sc-zbtn{align-self:flex-start;display:inline-flex;align-items:center;gap:8px}.sc-zbtn[disabled]{opacity:.85}.sc-zoek small{font-size:12.5px;color:var(--soft);font-weight:700}.sc-spin{width:14px;height:14px;border:2px solid rgba(255,255,255,.45);border-top-color:#fff;border-radius:50%;animation:scspin .8s linear infinite}@keyframes scspin{to{transform:rotate(360deg)}}
.sc-haak{background:#FFF6D6;border-radius:12px;padding:8px 12px;font-size:13.5px;line-height:1.45;margin:0 0 10px;font-weight:700}.sc-meta{font-size:12.5px;color:var(--soft);font-weight:700;line-height:1.5;margin:0 0 8px;word-break:break-word}
.sc-leerw{overflow-x:auto;max-width:100%;-webkit-overflow-scrolling:touch}.sc-leer{width:100%;border-collapse:collapse;font-size:13px;margin-top:6px;table-layout:fixed}.sc-leer th:first-child,.sc-leer td:first-child{width:30%}.sc-leer th:not(:first-child),.sc-leer td:not(:first-child){text-align:right}.sc-leer td small{display:block;font-size:11px;color:var(--soft);font-weight:700;margin-top:1px}.sc-leer th,.sc-leer td{text-align:left;padding:7px 4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;border-bottom:1px solid #EFEBE2;font-weight:700}.sc-leer th{color:var(--soft);font-size:12px}
.ml-btn.nee{color:#B93A1B;border-color:#F2C7B8}
@media(max-width:480px){.ml-tiles{gap:8px}.ml-tiles b{font-size:22px}.ml-tiles .k{padding:10px 12px}}`;

  function style() { if (document.getElementById('mlcss')) return; const s = document.createElement('style'); s.id = 'mlcss'; s.textContent = css; document.head.appendChild(s); }

  // ---------- voorbeeld van een mail (zelfde opmaakregels als de echte mail) ----------
  const VB = { naam: 'Sanne', kind: 'Noor', kinderen: 'Noor', bedrag: '€4,95', volgende: '8 januari 2027', dag: 8, nr: 'TK2026-00012', maand: '8 december', van: '8 december 2026', tot: '7 januari 2027', pas: 'Jaarpas', geldig: 'tot en met 7 december 2027', factuur: 'TK2026-00011', bedrag_van: ' van 4,95 euro', datum: '25 januari', weekzin: 'Noor maakte deze week 84 vragen in 52 minuten.', prijs: '4,95 euro', uitslag: 'Noor had 38 van de 50 vragen goed.', klas: 'Groep 8b', geoefend: 21, totaal: 26, minuten: 640, goed: 74, aandacht: 'Daan, Lotte', lastig: 'verhoudingen', nieuw: 'NL91 •••• •••• 4300', wat: 'Maandpas opgezegd', wie: 'ouder@voorbeeld.nl', wanneer: '8 december 2026 om 09:12' };
  const sub = (s, v) => String(s || '').replace(/\{([a-z_]+)\}/g, (_, k) => v[k] == null ? '' : String(v[k]));
  const inl = s => E(s).replace(/\[([^\]]{1,120})\]\((https:\/\/[^\s)]+)\)/g, '<u style="color:#17964A;font-weight:800">$1</u>').replace(/\*\*([^*]{1,80})\*\*/g, '<b>$1</b>');
  function preview(subject, kop, regels, knop, vars) {
    const lines = String(regels || '').split(/\r?\n/).filter(l => l.trim()).filter(l => !(l.match(/\{([a-z_]+)\}/g) || []).some(m => vars[m.slice(1, -1)] == null || vars[m.slice(1, -1)] === ''));
    let h = '', fx = [];
    const flush = () => { if (!fx.length) return; h += '<div class="fx">' + fx.map(f => { const i = f.indexOf(':'); return i > 0 && i < 40 ? `<div><span>${inl(f.slice(0, i))}</span><b>${inl(f.slice(i + 1).trim())}</b></div>` : `<div>${inl(f)}</div>`; }).join('') + '</div>'; fx = []; };
    lines.forEach(l0 => { const l = sub(l0, vars); if (/^- /.test(l)) fx.push(l.slice(2)); else { flush(); h += `<p>${inl(l)}</p>`; } }); flush();
    return `<div class="ml-pv"><div class="sj">Onderwerp: ${E(sub(subject, vars))}</div><div class="h">${E(sub(kop, vars))}</div><div class="b">${h}<span class="btn">${E(sub(knop, vars) || 'Open de app')}</span></div></div>`;
  }

  async function fn(body) {
    const { data, error } = await sb.functions.invoke('sprong-nieuwsbrief', { body });
    if (error) { let d = null; try { d = await error.context.json(); } catch (e) {} return d || { error: 'netwerk' }; }
    return data;
  }

  // ---------- laden ----------
  let mode = 'mails', geladen = 0;
  // Eén module voor twee schermen: Scholen (eigen knop onderin) en Mails (onder Mensen)
  function show(el, client, m) {
    mode = m === 'scholen' ? 'scholen' : 'mails';
    if (mode === 'scholen') view = 'scholen'; else if (view === 'scholen') view = 'overzicht';
    if (!geladen || Date.now() - geladen > 60000 || !sb) return load(el, client);
    root = el; draw();
  }
  async function load(el, client) {
    sb = client; root = el; style(); geladen = Date.now();
    root.innerHTML = '<div class="card"><div class="sk" aria-label="Laden"></div></div>';
    const [m, st, nb, sc] = await Promise.all([sb.rpc('sprong_admin_mails'), sb.rpc('sprong_admin_mail_stats', { p_days: 30 }), sb.rpc('sprong_admin_newsletters'), sb.rpc('sprong_admin_scholen')]);
    if (m.error || m.data?.error) { root.innerHTML = '<p class="empty">Mails laden lukte niet. Ververs de pagina.</p>'; return; }
    T = m.data.lijst || []; ST = st.data || {}; NB = (nb.data && nb.data.lijst) || []; BEREIK = (nb.data && nb.data.bereik) || {};
    SC = (sc.data && sc.data.lijst) || []; LEER = (sc.data && sc.data.leer) || [];
    draw();
  }

  function draw() {
    const tot = ST.totaal || { n: 0, open: 0, klik: 0 }, per = ST.per || {};
    const groepen = [...new Set(T.map(t => t.groep))];
    const seg = mode === 'scholen' ? '' : `<div class="ml-seg" role="group" aria-label="Soort mail">${[['overzicht', 'Nieuwsbrief'], ['aanmelders', 'Aanmelders'], ['mails', 'Automatisch'], ['verstuurd', 'Logboek']].map(([k, l]) => `<button type="button" data-v="${k}" aria-pressed="${view === k}">${l}</button>`).join('')}</div>`;
    const tiles = `<div class="ml-tiles"><div class="k"><span>Verstuurd</span><b>${nf(tot.n)}</b><small>laatste 30 dagen</small></div><div class="k"><span>Geopend</span><b>${pct(tot.open, tot.n)}</b><small>${nf(tot.open)} ${tot.open === 1 ? 'mail' : 'mails'}</small></div><div class="k"><span>Geklikt</span><b>${pct(tot.klik, tot.n)}</b><small>${nf(tot.klik)} ${tot.klik === 1 ? 'mail' : 'mails'}</small></div></div>
      <p class="ml-note">Alleen mails aan ouders, leraren en aanmelders. Geopend is een schatting (iPhones laden plaatjes soms vooraf), geklikt is betrouwbaar.</p>`;
    let body = '';
    if (view === 'overzicht') body = `${tiles}
      <div class="ml-nb-hero" style="margin-top:14px"><b>Maak een nieuwsbrief</b><p>Eén tik: je krijgt 3 voorstellen in jouw toon. Kies er één, pas aan en zet hem aan.</p>
        <input type="text" id="nbOnd" placeholder="Onderwerp (mag leeg, dan kiest hij zelf)" maxlength="400">
        <div class="ml-chips" id="nbDoel">${Object.keys(DOEL).map(k => `<label><input type="checkbox" value="${k}" ${k === 'leden' || k === 'gratis' ? 'checked' : ''}>${DOEL[k]} <small>${nf(BEREIK[k])}</small></label>`).join('')}</div>
        <p class="ml-help" style="color:#CFE6E2;margin:8px 2px 0">De getallen zijn wie hem echt krijgt: wie zelf ja zei, plus betalende ouders (die mogen tot ze zich afmelden).</p><p class="ml-nul" id="nbNul" hidden>Nog niemand om te mailen. Zodra ouders of leraren ja zeggen op de nieuwsbrief, kun je hier een mail maken.</p><button type="button" class="ml-btn go" id="nbMaak">Maak 3 voorstellen</button><div class="ml-msg" id="nbMsg" style="color:#CFE6E2"></div></div>
      <div id="nbList" style="margin-top:10px">${nbList()}</div>
      <details class="sec"><summary><h2 style="font-size:16px">Instructie voor de AI</h2></summary><div class="ml-ed" id="nbIns"><p class="ml-help" style="margin:0">Laden...</p></div></details>`;
    else if (view === 'scholen') body = scholenHtml();
    else if (view === 'aanmelders') body = tipsHtml();
    else if (view === 'mails') body = `<p class="ml-note" style="margin:0 2px 4px">Tik op een mail om de tekst aan te passen, te testen of te kiezen wie hem krijgt.</p>
      ${groepen.map(g => { const ts = T.filter(t => t.groep === g), n = ts.reduce((x, t) => x + ((per[t.key] || {}).n || 0), 0), hasOpen = ts.some(t => t.key === open);
        return `<details class="mlg" ${hasOpen || g === 'Betaling' ? 'open' : ''}><summary class="ml-gsum">${E(g)} <span>${ts.length} ${ts.length === 1 ? 'mail' : 'mails'}${n ? ' · ' + nf(n) + ' verstuurd' : ''}</span></summary>${ts.map(t => row(t, per[t.key])).join('')}</details>`; }).join('')}`;
    else body = `<div class="ml-filter"><input type="search" id="msQ" placeholder="Zoek op mailadres"><select id="msK"><option value="">Alle soorten</option>${T.filter(t => !t.extern).map(t => `<option value="${t.key}">${E(t.naam)}</option>`).join('')}<option value="test">Testmails</option></select></div>
      <div class="card" id="msList" style="padding:0"><div class="sk" aria-label="Laden"></div></div>`;
    root.innerHTML = seg + body;
    bind(); nbNul(); const dl = document.getElementById('nbDoel'); if (dl) dl.addEventListener('change', nbNul);
    if (view === 'verstuurd') loadSent(); if (view === 'overzicht') loadIns(); if (view === 'scholen' && !zoekTimer) zoekStatus();
  }

  function nbNul() {
    const b = document.getElementById('nbMaak'), p = document.getElementById('nbNul'); if (!b || !p) return;
    const som = [...document.querySelectorAll('#nbDoel input:checked')].reduce((s, i) => s + (+BEREIK[i.value] || 0), 0);
    const niemand = !Object.keys(DOEL).some(k => +BEREIK[k] > 0);
    b.disabled = !som; p.hidden = som > 0;
    p.textContent = niemand ? 'Nog niemand om te mailen. Zodra ouders of leraren ja zeggen op de nieuwsbrief, kun je hier een mail maken.' : 'Met deze keuze krijgt niemand hem. Vink een groep aan met mensen erin.';
  }
  const voorTekst = t => {
    if (t.extern) return 'ouders en leraren';
    if (t.key === 'admin_melding') return 'ons (hallo@toetskikker.nl)';
    const p = [t.kan_ouder && t.voor_ouder ? 'ouders' : null, t.kan_leraar && t.voor_leraar ? 'leraren' : null, t.kan_aanmelder ? 'aanmelders' : null].filter(Boolean);
    return p.length ? p.join(', ').replace(/, ([^,]*)$/, ' en $1') : 'niemand';
  };
  function row(t, s) {
    const n = s ? s.n : 0, intern = t.key === 'admin_melding';
    const info = ['voor ' + voorTekst(t), n ? `${nf(n)} verstuurd` : null, n && !intern ? pct(s.open, n) + ' geopend' : null, t.updated_at && (t.c.subject || t.c.regels || t.c.kop || t.c.knop) ? 'eigen tekst' : null].filter(Boolean).join(' · ');
    const st = t.extern ? '<span class="ml-st">Supabase</span>' : t.verplicht ? '<span class="ml-st on">Altijd aan</span>' : t.aan ? '<span class="ml-st on">Aan</span>' : '<span class="ml-st off">Uit</span>';
    return `<button type="button" class="ml-row ${t.aan || t.verplicht ? '' : 'off'}" data-k="${t.key}" aria-expanded="${open === t.key}"><span class="tx"><b>${E(t.naam)}</b><small>${E(t.wanneer)}</small><small>${E(info.charAt(0).toUpperCase() + info.slice(1))}</small></span>${st}</button>${open === t.key ? editor(t) : ''}`;
  }

  function editor(t) {
    if (t.extern) return `<div class="ml-ed"><p class="ml-help" style="margin:0">${E(t.d.regels)}</p></div>`;
    if (t.key === 'nieuwsbrief') return `<div class="ml-ed"><div class="ml-swr"><span><b>Nieuwsbrieven versturen</b><small>Uit = er gaat geen enkele nieuwsbrief meer uit, ook geen ingeplande.</small></span><input type="checkbox" class="sw" id="edAan" ${t.aan ? 'checked' : ''}></div>
      ${aud(t)}<div class="ml-acts"><button type="button" class="ml-btn pri" id="edSave">Opslaan</button></div><div class="ml-msg" id="edMsg"></div></div>`;
    const v = k => t.c[k] ?? t.d[k] ?? '';
    return `<div class="ml-ed">
      ${t.verplicht ? '<p class="ml-help" style="margin:0 0 4px">Deze mail is wettelijk nodig (bevestiging van een aankoop of opzegging) en staat daarom altijd aan. De tekst kun je wel aanpassen.</p>' : `<div class="ml-swr" style="margin-top:0"><span><b>Deze mail versturen</b><small>Uit = niemand krijgt hem.</small></span><input type="checkbox" class="sw" id="edAan" ${t.aan ? 'checked' : ''}></div>`}
      ${aud(t)}
      <label for="edSub">Onderwerp</label><input type="text" id="edSub" value="${E(v('subject'))}" maxlength="200">
      <label for="edKop">Kop in de mail</label><input type="text" id="edKop" value="${E(v('kop'))}" maxlength="120">
      <label for="edReg">Tekst</label><textarea id="edReg" maxlength="4000">${E(v('regels'))}</textarea>
      <p class="ml-help">Eén regel per alinea. ${E(t.vars || '')}</p>
      <label for="edKnop">Knop</label><input type="text" id="edKnop" value="${E(v('knop'))}" maxlength="60">
      <div id="edPv">${preview(v('subject'), v('kop'), v('regels'), v('knop'), VB)}</div>
      <div class="ml-acts"><button type="button" class="ml-btn pri" id="edSave">Opslaan</button><button type="button" class="ml-btn" id="edTest">Stuur test naar mij</button>${t.c.subject || t.c.kop || t.c.regels || t.c.knop ? '<button type="button" class="ml-btn red" id="edReset">Standaardtekst terug</button>' : ''}</div>
      <div class="ml-msg" id="edMsg"></div></div>`;
  }
  function aud(t) {
    if (!t.kan_ouder && !t.kan_leraar) return '';
    return `<label>Wie krijgt hem?</label><div class="ml-chips">${t.kan_ouder ? `<label><input type="checkbox" id="edOud" ${t.voor_ouder ? 'checked' : ''}>Ouders</label>` : ''}${t.kan_leraar ? `<label><input type="checkbox" id="edLer" ${t.voor_leraar ? 'checked' : ''}>Leraren</label>` : ''}</div>`;
  }

  function nbList() {
    if (!NB.length) return '<p class="ml-note">Nog geen nieuwsbrieven. Tik hierboven op "Maak 3 voorstellen".</p>';
    return NB.map(n => {
      const st = n.status === 'verstuurd' ? `<span class="ml-pill g">Verstuurd ${dt(n.sent_at)}</span>` : n.status === 'bezig' ? '<span class="ml-pill b">Wordt verstuurd</span>' : n.aan ? `<span class="ml-pill y">Aan · ${dt(n.gepland_op)}</span>` : '<span class="ml-pill">Concept</span>';
      const cijfers = n.status === 'verstuurd' || n.status === 'bezig' ? `<small>${nf(n.n_sent)} ontvangers · ${pct(n.open, n.n_sent)} geopend · ${pct(n.klik, n.n_sent)} geklikt</small>` : `<small>${(n.doel || []).map(d => DOEL[d]).join(', ')}</small>`;
      return `<div class="ml-card" data-nb="${n.id}" role="button" tabindex="0" aria-expanded="${nbOpen === n.id}">${st}<b style="margin-top:6px">${E(n.subject || n.titel)}</b>${cijfers}</div>${nbOpen === n.id ? nbEditor(n) : ''}`;
    }).join('');
  }
  function nbEditor(n) {
    const klaar = n.status === 'verstuurd' || n.status === 'bezig';
    const loc = n.gepland_op ? new Date(new Date(n.gepland_op).getTime() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16) : '';
    if (klaar) return `<div class="ml-ed">${preview(n.subject, n.kop, n.regels, n.knop, {})}</div>`;
    return `<div class="ml-ed">
      <label for="nbSub">Onderwerp</label><input type="text" id="nbSub" value="${E(n.subject)}" maxlength="200">
      <label for="nbKop">Kop</label><input type="text" id="nbKop" value="${E(n.kop)}" maxlength="120">
      <label for="nbReg">Tekst</label><textarea id="nbReg" maxlength="6000">${E(n.regels)}</textarea>
      <p class="ml-help">Eén regel per alinea. Een regel die met "- " begint komt in het grijze vak. Link: [tekst](https://toetskikker.nl/...).</p>
      <label for="nbKnop">Knop</label><input type="text" id="nbKnop" value="${E(n.knop || '')}" maxlength="60">
      <label for="nbLink">Knop gaat naar</label><input type="text" id="nbLink" value="${E(n.link || 'https://toetskikker.nl/app/')}">
      <label>Voor wie</label><div class="ml-chips" id="nbDoelE">${Object.keys(DOEL).map(k => `<label><input type="checkbox" value="${k}" ${(n.doel || []).includes(k) ? 'checked' : ''}>${DOEL[k]} <small>${nf(BEREIK[k])}</small></label>`).join('')}</div>
      <label for="nbWhen">Versturen op</label><input type="datetime-local" id="nbWhen" value="${loc}">
      <div class="ml-swr"><span><b>Aan</b><small>Aan = hij gaat vanzelf op de gekozen tijd. Uit = blijft concept.</small></span><input type="checkbox" class="sw" id="nbAan" ${n.aan ? 'checked' : ''}></div>
      <div id="nbPv">${preview(n.subject, n.kop, n.regels, n.knop, {})}</div>
      <div class="ml-acts"><button type="button" class="ml-btn pri" id="nbSave">Opslaan</button><button type="button" class="ml-btn" id="nbTest">Stuur test naar mij</button><button type="button" class="ml-btn go" id="nbNu">Nu versturen</button><button type="button" class="ml-btn red" id="nbDel">Verwijderen</button></div>
      <div class="ml-msg" id="nbMsgE"></div></div>`;
  }

  const msg = (id, t, k) => { const m = document.getElementById(id); if (m) { m.textContent = t; m.className = 'ml-msg' + (k ? ' ' + k : ''); } };

  /* Aanmelders voor de mailtips (startpagina): wie, wanneer, wat ze kregen. Pauzeren of weghalen, en de weektip die elke week vanzelf gaat.
     RPC's: sprong_admin_tips, sprong_admin_tip_set, sprong_admin_tips_auto. De weektip zelf maakt de edge function sprong-weektip (cron, dinsdag). */
  let TIPS = null, tipsBezig = false;
  async function loadTips() {
    if (tipsBezig) return; tipsBezig = true;
    const r = await sb.rpc('sprong_admin_tips'); tipsBezig = false;
    TIPS = r.error || !r.data || r.data.error ? { fout: true, lijst: [] } : r.data;
    if (view === 'aanmelders') draw();
  }
  function tipsHtml() {
    if (!TIPS) { loadTips(); return '<div class="card"><div class="sk" aria-label="Laden"></div></div>'; }
    if (TIPS.fout) return '<p class="empty">Aanmelders laden lukte niet. Ververs de pagina.</p>';
    const l = TIPS.lijst || [], actief = l.filter(x => !x.pauze).length, mails = l.reduce((n, x) => n + (+x.mails || 0), 0), klik = l.filter(x => +x.geklikt > 0).length;
    const v = TIPS.volgende;
    const straks = v ? `De volgende weektip staat klaar: <b>${E(v.subject)}</b>, ${dt(v.gepland_op)}. Aanpassen of stoppen kan bij Nieuwsbrief.` : TIPS.auto ? 'Elke dinsdag maakt de AI een weektip. Die gaat een dag later vanzelf naar alle aanmelders. Je krijgt een melding zodra hij klaarstaat, dan kun je hem nog aanpassen of stoppen.' : 'De weektip staat uit. Aanmelders krijgen alleen de welkomstmail en wat je zelf verstuurt bij Nieuwsbrief.';
    return `<div class="ml-tiles"><div class="k"><span>Aanmelders</span><b>${nf(actief)}</b><small>${l.length - actief ? nf(l.length - actief) + ' op pauze' : 'krijgen de mails'}</small></div><div class="k"><span>Verstuurd</span><b>${nf(mails)}</b><small>${mails === 1 ? 'mail' : 'mails'} aan hen</small></div><div class="k"><span>Geklikt</span><b>${pct(klik, l.length)}</b><small>${nf(klik)} van de ${nf(l.length)}</small></div></div>
      <div class="ml-ed" style="margin-top:14px"><div class="ml-swr" style="margin-top:0"><span><b>Weektip vanzelf versturen</b><small>Uit = er gaat geen automatische weektip meer uit.</small></span><input type="checkbox" class="sw" id="tipAuto" ${TIPS.auto ? 'checked' : ''}></div><p class="ml-help" style="margin:10px 2px 0">${straks}</p><div class="ml-msg" id="tipMsg"></div></div>
      <p class="ml-note" style="margin:14px 2px 6px">Nieuwe aanmelders krijgen meteen de welkomstmail (tekst bij Automatisch, "tips_welkom"). Wie zich afmeldt, wordt direct gewist.</p>
      <div id="tipList">${l.length ? l.map(x => `<div class="ml-sent" data-tiprow="${x.id}"><b>${E(x.email)}</b><span class="st">${x.pauze ? '<span class="ml-pill r">Pauze</span>' : +x.geklikt ? '<span class="ml-pill g">Geklikt</span>' : +x.geopend ? '<span class="ml-pill b">Geopend</span>' : x.welkom_at ? '<span class="ml-pill">Welkom verstuurd</span>' : '<span class="ml-pill r">Nog geen mail</span>'}</span><small>Aangemeld ${dt(x.created_at)} via ${E(x.bron || 'home')} · ${nf(+x.mails || 0)} ${+x.mails === 1 ? 'mail' : 'mails'}${x.laatste ? ', laatste ' + dt(x.laatste) : ''}</small><small class="st"><button type="button" class="ml-btn" data-tip="${x.pauze ? 'aan' : 'pauze'}" data-id="${x.id}" style="min-height:36px;padding:6px 12px;font-size:13px">${x.pauze ? 'Weer aan' : 'Pauze'}</button> <button type="button" class="ml-btn red" data-tip="weg" data-id="${x.id}" style="min-height:36px;padding:6px 12px;font-size:13px">Weghalen</button></small></div>`).join('') : '<p class="empty" style="padding:12px 14px;margin:0">Nog geen aanmelders. Ze komen binnen via het blok met de mailtips op de startpagina.</p>'}</div>`;
  }
  async function tipsKlik(e) {
    const a = e.target.closest('#tipAuto');
    if (a) { a.disabled = true; const r = await sb.rpc('sprong_admin_tips_auto', { p_aan: a.checked }); a.disabled = false;
      if (r.error || (r.data && r.data.error)) { a.checked = !a.checked; msg('tipMsg', 'Opslaan lukte niet.', 'bad'); return true; }
      TIPS.auto = a.checked; draw(); msg('tipMsg', a.checked ? 'De weektip gaat weer elke week vanzelf.' : 'De weektip staat uit.', 'ok'); return true; }
    const b = e.target.closest('[data-tip]'); if (!b) return false;
    const actie = b.dataset.tip, id = +b.dataset.id, x = (TIPS.lijst || []).find(t => t.id === id); if (!x) return true;
    if (actie === 'weg' && !confirm(`${x.email} weghalen? Dit adres krijgt dan niets meer en wordt gewist.`)) return true;
    b.disabled = true; const r = await sb.rpc('sprong_admin_tip_set', { p_id: id, p_actie: actie });
    if (r.error || (r.data && r.data.error)) { b.disabled = false; msg('tipMsg', 'Dat lukte niet. Probeer het nog een keer.', 'bad'); return true; }
    if (actie === 'weg') TIPS.lijst = TIPS.lijst.filter(t => t.id !== id); else x.pauze = actie === 'pauze';
    draw(); msg('tipMsg', actie === 'weg' ? 'Weggehaald.' : actie === 'pauze' ? 'Op pauze gezet. Dit adres krijgt geen mails tot je het weer aanzet.' : 'Staat weer aan.', 'ok'); return true;
  }

  function bind() {
    root.onclick = async e => {
      const sv = e.target.closest('.ml-seg button'); if (sv) { view = sv.dataset.v; open = null; nbOpen = null; if (view === 'aanmelders') TIPS = null; draw(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      if (view === 'aanmelders' && (e.target.closest('[data-tip]') || e.target.closest('#tipAuto'))) { await tipsKlik(e); return; }
      const r = e.target.closest('.ml-row'); if (r) { open = open === r.dataset.k ? null : r.dataset.k; redrawRows(); return; }
      const sf = e.target.closest('[data-scf]'); if (sf) { scFilter = sf.dataset.scf; scOpen = null; draw(); return; }
      const sa = e.target.closest('[data-sca]'); if (sa) return scSave(sa.dataset.sca);
      if (e.target.closest('[data-sczoek]')) return zoekStart();
      if (e.target.closest('[data-scp]')) return scPreview();
      if (e.target.closest('[data-scs]')) return scSend(e.target.closest('[data-scs]'));
      { const al = e.target.closest('.sc-alt'); if (al && /\{klaspas\}/.test((SC.find(r => r.id === scOpen) || {}).tekst || '')) { e.preventDefault(); return scGewoon(al); } }
      const sc = e.target.closest('[data-sc]'); if (sc) { scOpen = scOpen === +sc.dataset.sc ? null : +sc.dataset.sc; draw(); return; }
      if (e.target.closest('.ml-ed') && !e.target.closest('button')) return;
      const c = e.target.closest('.ml-card'); if (c) { nbOpen = nbOpen === +c.dataset.nb ? null : +c.dataset.nb; redrawNb(); return; }
      if (e.target.id === 'nbMaak') return maak();
      if (e.target.id === 'edSave') return saveTpl(false);
      if (e.target.id === 'edReset') return saveTpl(true);
      if (e.target.id === 'edTest') return testTpl();
      if (e.target.id === 'nbSave') return saveNb();
      if (e.target.id === 'nbTest') { if (await saveNb(true)) { msg('nbMsgE', 'Testmail versturen...'); const r2 = await fn({ action: 'test', id: nbOpen }); msg('nbMsgE', r2 && r2.ok ? `Testmail gestuurd naar ${r2.to}.` : 'Testmail lukte niet.', r2 && r2.ok ? 'ok' : 'bad'); } return; }
      if (e.target.id === 'nbNu') return nu();
      if (e.target.id === 'nbDel') { if (!confirm('Deze nieuwsbrief verwijderen?')) return; await sb.rpc('sprong_admin_newsletter_delete', { p_id: nbOpen }); NB = NB.filter(x => x.id !== nbOpen); nbOpen = null; redrawNb(); return; }
      if (e.target.id === 'insSave' || e.target.id === 'insReset') { const v = e.target.id === 'insReset' ? '' : document.getElementById('insTxt').value; const r3 = await fn({ action: 'instructie_set', instructie: v }); msg('insMsg', r3 && r3.ok ? 'Opgeslagen.' : 'Opslaan lukte niet.', r3 && r3.ok ? 'ok' : 'bad'); if (e.target.id === 'insReset') loadIns(); return; }
    };
    root.oninput = e => {
      if (['edSub', 'edKop', 'edReg', 'edKnop'].includes(e.target.id)) { const g = id => (document.getElementById(id) || {}).value || ''; document.getElementById('edPv').innerHTML = preview(g('edSub'), g('edKop'), g('edReg'), g('edKnop'), VB); }
      if (['nbSub', 'nbKop', 'nbReg', 'nbKnop'].includes(e.target.id)) { const g = id => (document.getElementById(id) || {}).value || ''; document.getElementById('nbPv').innerHTML = preview(g('nbSub'), g('nbKop'), g('nbReg'), g('nbKnop'), {}); }
      if (e.target.id === 'msQ') { clearTimeout(bind.t); bind.t = setTimeout(loadSent, 300); }
    };
    root.onchange = e => { if (e.target.id === 'msK') loadSent(); };
    root.onkeydown = e => { const c = e.target.closest('.ml-card'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); c.click(); } };
  }

  // ---------- scholen: conceptmails van de AI, ja / nee / aanpassen ----------
  const SCST = { concept: ['Nog te beoordelen', 'y'], goedgekeurd: ['Goedgekeurd', 'g'], afgewezen: ['Afgewezen', 'r'], verstuurd: ['Verstuurd', 'b'], teruggestuurd: ['Kwam niet aan', 'r'], afgemeld: ['Afgemeld', 'r'] };
  const SCANT = { geen: 'Nog geen reactie', reactie: 'Reactie gehad', klaspas: 'Klaspas aangevraagd', kinderen_oefenen: 'Kinderen oefenen', nee: 'Geen interesse' };
  const scN = st => SC.filter(x => x.status === st || (st === 'verstuurd' && x.status === 'teruggestuurd')).length;
  let ZOEK = null, zoekTimer = null;
  function zoekHtml() {
    if (ZOEK && ZOEK.status === 'bezig') return `<button type="button" class="ml-btn pri sc-zbtn" disabled><span class="sc-spin" aria-hidden="true"></span>Zoekt in ${E(ZOEK.plaatsen || 'Limburg')}…</button><small>Meestal binnen 2 tot 3 minuten. Je krijgt een melding als ze klaar staan.</small>`;
    const na = ZOEK && ZOEK.status === 'klaar' && ZOEK.klaar_at && Date.now() - new Date(ZOEK.klaar_at) < 15 * 6e4 ? `<small>${+ZOEK.gevonden ? `${ZOEK.gevonden} nieuwe ${+ZOEK.gevonden === 1 ? 'school' : 'scholen'} gevonden in ${E(ZOEK.plaatsen)}.` : 'Niets nieuws gevonden. Probeer het nog eens.'}</small>` : ZOEK && ZOEK.status === 'fout' ? '<small>Zoeken lukte niet. Probeer het nog eens.</small>' : '';
    return `<button type="button" class="ml-btn pri sc-zbtn" data-sczoek>Zoek 5 nieuwe scholen</button>${na}`;
  }
  async function zoekStatus() {
    const r = await sb.rpc('sprong_admin_school_zoek_status');
    const was = ZOEK && ZOEK.status; ZOEK = r.data && r.data.id ? r.data : null;
    const el = document.getElementById('scZoek'); if (el) el.innerHTML = zoekHtml();
    if (ZOEK && ZOEK.status === 'bezig') { clearTimeout(zoekTimer); zoekTimer = setTimeout(zoekStatus, 8000); }
    else if (was === 'bezig') { const sc = await sb.rpc('sprong_admin_scholen'); SC = (sc.data && sc.data.lijst) || SC; LEER = (sc.data && sc.data.leer) || LEER; if (view === 'scholen') { scFilter = 'concept'; draw(); } }
  }
  async function zoekStart() {
    const el = document.getElementById('scZoek'); ZOEK = { status: 'bezig', plaatsen: '' }; if (el) el.innerHTML = zoekHtml();
    const { data, error } = await sb.functions.invoke('sprong-scholen-zoek', { body: {} });
    if (error || !data || (data.error && data.error !== 'bezig')) { ZOEK = { status: 'fout' }; if (el) el.innerHTML = zoekHtml(); return; }
    zoekStatus();
  }
  function scholenHtml() {
    const lijst = SC.filter(x => x.status === scFilter || (scFilter === 'verstuurd' && x.status === 'teruggestuurd'));
    const tabs = [['concept', 'Te doen'], ['goedgekeurd', 'Ja'], ['verstuurd', 'Gemaild'], ['afgewezen', 'Nee']].map(([k, l]) => `<button type="button" data-scf="${k}" aria-pressed="${scFilter === k}" aria-label="${l}: ${scN(k)}">${l}${scN(k) ? `<i class="sc-n">${scN(k)}</i>` : ''}</button>`).join('');
    const dagKop = d => { if (!d) return 'Eerder'; const t = new Date(d), n = new Date(), y = new Date(n - 864e5); return t.toDateString() === n.toDateString() ? 'Vandaag' : t.toDateString() === y.toDateString() ? 'Gisteren' : t.toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' }); };
    const groep = scFilter === 'verstuurd' ? (() => { let kop = '', h = ''; const ongemeten = lijst.some(x => !gemeten(x)); lijst.forEach(x => { const k = dagKop(x.verstuurd_at); if (k !== kop) { kop = k; h += `<h3 class="sc-dag">${E(k)}</h3>`; } h += scCard(x); }); return (ongemeten ? '<p class="ml-note sc-ongemeten">Mails van vóór 8 december tellen geen kliks: die knoppen liepen nog niet via de klikteller.</p>' : '') + h; })() : null;
    const kaarten = lijst.length ? (groep || lijst.map(scCard).join('')) :`<p class="ml-note" style="margin:10px 2px">${scFilter === 'concept' ? 'Niets te beoordelen. Tik op Zoek 5 nieuwe scholen, of wacht op de AI: die zet elke werkdag tot 5 scholen klaar.' : 'Hier staat nog niets.'}</p>`;
    const tot = SC.filter(x => x.status === 'verstuurd' || x.status === 'teruggestuurd'), terug = SC.filter(x => x.status === 'teruggestuurd'), rea = SC.filter(x => ['reactie', 'klaspas', 'kinderen_oefenen'].includes(x.antwoord)), kp = SC.filter(x => ['klaspas', 'kinderen_oefenen'].includes(x.antwoord)), oef = SC.filter(x => x.antwoord === 'kinderen_oefenen');
    const gm = tot.filter(gemeten), kl = gm.filter(x => +x.klik > 0), lr = SC.filter(x => +x.leraren > 0), gez = SC.reduce((a, x) => a + (+x.gezinnen || 0), 0);
    const pasG = SC.filter(x => +x.gezinnen > 0);
    const pct = (a, b) => b ? Math.round(a / b * 100) + '%' : '';
    const stap = [['Gemaild', tot.length, terug.length ? nf(terug.length) + ' kwam niet aan' : ''], ['Geklikt', kl.length, gm.length ? pct(kl.length, gm.length) + ' van ' + nf(gm.length) + ' gemeten' : 'nog niet gemeten'], ['Leraar', lr.length, pct(lr.length, tot.length)], ['Klaspas', pasG.length, gez ? nf(gez) + ' gezinnen' : pct(pasG.length, tot.length)], ['Reactie', rea.length, pct(rea.length, tot.length)]];
    const zwak = tot.length >= 5 ? stap.slice(1).find(s => !s[1]) : null;
    const tiles = `<div class="sc-funnel" role="list">${stap.map(([l, n, s], i) => `<div class="sc-fs${zwak && zwak[0] === l ? ' zwak' : ''}" role="listitem"><span>${E(l)}</span><b>${nf(n)}</b><small>${E(s)}</small></div>${i < stap.length - 1 ? '<i aria-hidden="true">›</i>' : ''}`).join('')}</div>${zwak ? `<p class="ml-note sc-zwak">Hier stokt het nu: <b>${E(zwak[0].toLowerCase())}</b>. De versies hieronder (C t/m I) testen om en om wat beter werkt.</p>` : ''}`;
    const leer = LEER.filter(r => +r.verstuurd).length ? `<details class="sec" style="margin-top:14px"><summary><h2 style="font-size:16px">Wat werkt (haak en onderwerp)</h2></summary><div class="ml-ed"><div class="sc-leerw"><table class="sc-leer"><tr><th>Haak</th><th>Mails</th><th>Klik</th><th>Leraar</th><th>Gezin</th><th>Reactie</th></tr>${LEER.filter(r => +r.verstuurd).map(r => `<tr><td>${E(r.haak_soort)}<small>versie ${E(r.variant)}</small></td><td>${nf(r.verstuurd)}</td><td>${nf(r.geklikt || 0)}</td><td>${nf(r.leraren || 0)}</td><td>${nf(r.pas_gebruikt || 0)}</td><td>${nf(r.reacties)}</td></tr>`).join('')}</table></div><p class="ml-help">De AI kijkt hier elke dag naar en verandert per keer 1 ding.</p></div></details>` : '';
    return `${tiles}<details class="sc-uitleg"><summary>Hoe werkt dit?</summary><p>De AI zoekt scholen, schrijft de mail en zet hem hier klaar. Jij kiest ja, nee of past de tekst aan. Er gaat niets vanzelf weg: na Ja verstuur jij hem met 1 knop, opgemaakt in Toetskikker-stijl vanuit je eigen mailbox. Elke school krijgt dan meteen een eigen klaspas in de mail, zodat leraren direct gratis kunnen starten.</p><p>Er zijn 7 versies, elk met een eigen onderwerp, tekst en opzet. Ze gaan om en om: steeds de versie die het minst gebruikt is. Is elke versie 5 keer verstuurd, dan kiest het systeem vaker de versie die het meest oplevert (klik, klaspas of reactie).</p><ul class="sc-vl"><li><b>C</b> uitgebreid, kaarten</li><li><b>D</b> probleem eerst, kaarten</li><li><b>E</b> met digibordspellen, kaarten</li><li><b>F</b> kort en persoonlijk, gewone mail</li><li><b>G</b> klaspas voorop, 1 knop</li><li><b>H</b> ouders vragen erom, kaarten</li><li><b>I</b> één vraag, antwoord met ja, gewone mail</li></ul><p>Herinnering: heeft een school na 5 dagen niet geklikt, niet gereageerd en de klaspas niet gebruikt, dan gaat er op de volgende werkdag om 9 uur vanzelf 1 korte tweede mail. Daarna niets meer. Afgemelde scholen krijgen nooit iets.</p><p>Postvak: elk uur leest het systeem de mailbox. Komt een mail terug, dan staat er <b>Kwam niet aan</b> en gaat er geen herinnering. Een afwezigmelding laat zien dat de mail in de inbox kwam. Reageert een school, dan staat dat er vanzelf bij. Schrijven ze afmelden, dan krijgen ze nooit meer mail. Van alles krijg je een melding.</p></details><div class="sc-zoek" id="scZoek">${zoekHtml()}</div><div class="sc-f" role="group" aria-label="Filter">${tabs}</div><div id="scList">${kaarten}</div>${leer}`;
  }
  // trechter per school: verstuurd > geklikt > leraar > klas > klaspas > gezinnen. Scannerklikken tellen niet mee.
  const SCMEET = '2026-12-08T12:05'; // vanaf dit moment lopen knoppen via de klikteller
  const gemeten = x => !!x.verstuurd_at && x.verstuurd_at >= SCMEET;
  const wanneer = d => { if (!d) return ''; const t = new Date(d), n = new Date(), y = new Date(n - 864e5), hm = t.toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' }); return t.toDateString() === n.toDateString() ? 'vandaag ' + hm : t.toDateString() === y.toDateString() ? 'gisteren ' + hm : t.toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' }); };
  // trechter per school: verstuurd > geklikt > leraar > klas > gezinnen > reactie. Scannerklikken tellen niet mee.
  function scMeet(x) {
    const tijd = x.verstuurd_at ? new Date(x.verstuurd_at).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' }) : '';
    const st = [[(tijd ? tijd + ' · ' : '') + 'versie ' + (x.onderwerp_variant || '-'), 'tijd']];
    const k = +x.klik || 0, ka = +x.klik_app || 0, kl = +x.klik_leraren || 0;
    if (gemeten(x) && k) st.push([`Geklikt ${k}×${kl && ka ? ` (klas ${kl}, app ${ka})` : ka ? ' (app)' : ' (klas)'}`, 'on']);
    if (+x.leraren) st.push([+x.leraren === 1 ? 'Leraar aangemeld' : x.leraren + ' leraren', 'on']);
    if (+x.klassen) st.push([x.klassen + (+x.klassen === 1 ? ' klas' : ' klassen'), 'on']);
    if (+x.gezinnen) st.push([x.gezinnen + (+x.gezinnen === 1 ? ' gezin' : ' gezinnen') + ' met klaspas', 'on']); else if (+x.klaspas_leraar) st.push(['Klaspas gemaakt', 'on']); else if (x.klaspas) st.push(['Klaspas ' + x.klaspas + ' nog niet gebruikt', '']);
    if (x.antwoord && x.antwoord !== 'geen') st.push([SCANT[x.antwoord], x.antwoord === 'nee' ? 'nee' : 'on']);
    if (x.bezorging === 'teruggestuurd') st.push(['Kwam niet aan' + (x.bezorging_info ? ': ' + x.bezorging_info.slice(0, 60) : ''), 'nee']);
    else if (x.bezorging === 'aangekomen') st.push(['Aangekomen in de inbox', 'on']);
    if (x.status === 'teruggestuurd') {}
    else if (x.herinnering_at) st.push(['Herinnering verstuurd ' + wanneer(x.herinnering_at), '']);
    else if (!k && !+x.leraren && !+x.gezinnen && (!x.antwoord || x.antwoord === 'geen') && x.verstuurd_at) {
      const d = new Date(new Date(x.verstuurd_at).getTime() + 5 * 864e5); while ([0, 6].includes(d.getDay())) d.setDate(d.getDate() + 1);
      if (Date.now() - new Date(x.verstuurd_at) < 25 * 864e5) st.push(['Herinnering ' + d.toLocaleDateString('nl-NL', { weekday: 'short', day: 'numeric', month: 'short' }), 'let']);
    }
    const scan = +x.klik_scan ? `<span class="sc-scan" title="${x.klik_scan}× geopend door een virusscanner van de school. Telt niet mee.">scanner ${x.klik_scan}×</span>` : '';
    return `<div class="sc-meet">${st.map(([t, c]) => `<span class="${c}">${E(t)}</span>`).join('')}${scan}</div>`;
  }
  function scCard(x) {
    const opn = scOpen === x.id;
    return `<div class="ml-card" data-sc="${x.id}" role="button" tabindex="0" aria-expanded="${opn}"><b>${E(x.school)}${x.plaats ? ' · ' + E(x.plaats) : ''}</b><small class="sc-sub">${E(['verstuurd', 'teruggestuurd'].includes(x.status) ? x.email : (x.haak || x.provincie || x.onderwerp))}</small>${['verstuurd', 'teruggestuurd'].includes(x.status) ? scMeet(x) : ''}</div>${opn ? scEditor(x) : ''}`;
  }
  function scEditor(x) {
    const mailto = `mailto:${encodeURIComponent(x.email).replace('%40', '@')}?subject=${encodeURIComponent(x.onderwerp)}&body=${encodeURIComponent(x.tekst)}`;
    const dec = x.status === 'concept' || x.status === 'afgewezen' || x.status === 'goedgekeurd';
    return `<div class="ml-ed" data-sced="${x.id}">
      <p class="sc-meta">Aan: <b>${E(x.email)}</b>${x.email_bron ? ' · adres van <a href="' + E(x.email_bron) + '" target="_blank" rel="noopener">schoolsite</a>' : ''}${x.website ? ' · <a href="' + E(x.website) + '" target="_blank" rel="noopener">website</a>' : ''}${x.provincie ? ' · ' + E(x.provincie) : ''}</p>
      ${x.status === 'teruggestuurd' ? `<div class="sc-terug"><b>Deze mail kwam niet aan.</b>${x.bezorging_info ? ' ' + E(x.bezorging_info) : ''}<label for="scMail">Ander mailadres van deze school</label><input type="email" id="scMail" inputmode="email" autocomplete="off" placeholder="naam@school.nl"><button type="button" class="ml-btn go" data-sca="concept" data-mail>Opslaan en opnieuw beoordelen</button></div>` : ''}
      ${x.haak ? `<div class="sc-haak">Haak: ${E(x.haak)}</div>` : ''}
      <label for="scOnd">Onderwerp</label><input type="text" id="scOnd" value="${E(x.onderwerp)}" maxlength="200">
      <label for="scTxt">Tekst</label><textarea id="scTxt" maxlength="4000">${E(x.tekst)}</textarea>
      <p class="ml-help">Lege regel = nieuwe alinea. Regels die met "- " beginnen worden vinkjes. Regels "1. Label: tekst" worden keuzekaarten met een eigen knop: met toetskikker.nl/leraren een klas aanmaken, met "antwoord" een klascode vragen, met toetskikker.nl/app de app proberen, met toetskikker.nl/digibord de digibordspellen. {klaspas} wordt een vak met een eigen klaspas voor deze school: die wordt pas gemaakt als je verstuurt (30 dagen geldig, elk gezin 14 dagen gratis). De afmeldregel moet erin blijven staan.</p>
      <div class="sc-prev" id="scPrev"><button type="button" class="ml-btn" data-scp>Bekijk hoe de school hem ziet</button></div>
      ${x.status === 'verstuurd' ? `<label for="scAnt">Reactie van de school</label><select id="scAnt">${Object.keys(SCANT).map(k => `<option value="${k}" ${x.antwoord === k ? 'selected' : ''}>${SCANT[k]}</option>`).join('')}</select>` : ''}
      <div class="ml-acts">
        ${dec && x.status !== 'goedgekeurd' ? '<button type="button" class="ml-btn go" data-sca="goedgekeurd">Ja, goedkeuren</button>' : ''}
        ${x.status !== 'afgewezen' && x.status !== 'verstuurd' ? '<button type="button" class="ml-btn nee" data-sca="afgewezen">Nee</button>' : ''}
        ${x.status === 'goedgekeurd' ? `<button type="button" class="ml-btn pri" data-scs>Verstuur naar ${E(x.school)}</button><a class="sc-alt" href="${E(mailto)}">of open als gewone mail</a><button type="button" class="ml-btn" data-sca="verstuurd">Ik heb hem zelf verstuurd</button>` : ''}
        <button type="button" class="ml-btn" data-sca="${x.status}">Opslaan</button>
        ${x.status === 'verstuurd' ? '<button type="button" class="ml-btn nee" data-sca="afgemeld">School meldt af</button>' : ''}
      </div><div class="ml-msg" id="scMsg"></div></div>`;
  }
  async function scSave(st) {
    if (busy) return; const x = SC.find(r => r.id === scOpen); if (!x) return; busy = true;
    const g = id => (document.getElementById(id) || {}).value;
    const ant = document.getElementById('scAnt') ? g('scAnt') : null;
    const mail = x.status === 'teruggestuurd' && st === 'concept' ? (g('scMail') || '').trim() : '';
    if (x.status === 'teruggestuurd' && st === 'concept' && !mail) { busy = false; msg('scMsg', 'Vul eerst een ander mailadres in.', 'bad'); return; }
    const r = await sb.rpc('sprong_admin_school_save', { p_id: x.id, p_onderwerp: g('scOnd') || x.onderwerp, p_tekst: g('scTxt') || x.tekst, p_status: st, p_antwoord: ant, p_notitie: null, p_email: mail || null });
    busy = false;
    const f = r.error ? 'netwerk' : r.data && r.data.error;
    if (f) { msg('scMsg', { afmeldregel: 'Zet er een afmeldregel in (met het woord afmelden).', optout: 'Deze school heeft zich afgemeld. Niet mailen.', leeg: 'Onderwerp en tekst mogen niet leeg zijn.', email: 'Dit mailadres klopt niet.' }[f] || 'Opslaan lukte niet.', 'bad'); return; }
    Object.assign(x, { onderwerp: g('scOnd') || x.onderwerp, tekst: g('scTxt') || x.tekst, status: st, antwoord: ant || x.antwoord });
    if (mail) Object.assign(x, { email: mail.toLowerCase(), bezorging: null, bezorging_info: null, verstuurd_at: null, herinnering_at: null });
    if (mail) scFilter = 'concept';
    if (st === 'verstuurd' && !x.verstuurd_at) x.verstuurd_at = new Date().toISOString();
    if (st !== scFilter && ['goedgekeurd', 'afgewezen', 'verstuurd', 'afgemeld'].includes(st)) { if (st === 'afgemeld') scFilter = 'verstuurd'; else scFilter = st; }
    scOpen = st === 'goedgekeurd' ? x.id : null; draw();
  }
  async function scPreview() {
    const el = document.getElementById('scPrev'), x = SC.find(r => r.id === scOpen); if (!el || !x) return;
    el.innerHTML = '<p class="ml-help">Mail wordt opgemaakt…</p>';
    const { data, error } = await sb.functions.invoke('sprong-school-mail', { body: { actie: 'preview', id: x.id } });
    if (error || !data || data.error) { el.innerHTML = '<p class="ml-msg bad">Voorbeeld laden lukte niet.</p>'; return; }
    el.innerHTML = `<iframe title="Voorbeeld van de mail" sandbox="allow-same-origin" style="height:600px"></iframe><p class="ml-help">Onderwerp: <b>${E(data.subject)}</b> · van ${E(data.van)}${data.klaar ? '' : ' · versturen kan pas als de mailbox in Supabase staat'}. Sla eerst op als je de tekst hebt aangepast.</p>`;
    const f = el.querySelector('iframe'); f.srcdoc = data.html;
    f.onload = () => { try { f.style.height = (f.contentDocument.documentElement.scrollHeight + 4) + 'px'; } catch (_) {} };
  }
  // "open als gewone mail" met {klaspas}: eerst de klaspas maken, dan de mail openen met de code erin
  async function scGewoon(a) {
    if (busy) return; const x = SC.find(r => r.id === scOpen); if (!x) return;
    const ta = document.getElementById('scTxt'), on = document.getElementById('scOnd');
    if ((ta && ta.value !== x.tekst) || (on && on.value !== x.onderwerp)) { msg('scMsg', 'Je hebt de tekst aangepast. Tik eerst op Opslaan.', 'bad'); return; }
    busy = true; const was = a.textContent; a.textContent = 'Klaspas maken…';
    const { data, error } = await sb.functions.invoke('sprong-school-mail', { body: { actie: 'klaspas', id: x.id } });
    busy = false; a.textContent = was;
    if (error || !data || data.error) { msg('scMsg', data && data.error === 'optout' ? 'Deze school heeft zich afgemeld. Niet mailen.' : 'Klaspas maken lukte niet.', 'bad'); return; }
    x.klaspas = data.code || x.klaspas;
    msg('scMsg', `Klaspas ${data.code} staat in de mail. Tik na versturen op "Ik heb hem zelf verstuurd".`, 'ok');
    location.href = `mailto:${encodeURIComponent(x.email).replace('%40', '@')}?subject=${encodeURIComponent(data.onderwerp)}&body=${encodeURIComponent(data.tekst)}`;
  }
  async function scSend(btn) {
    if (busy) return; const x = SC.find(r => r.id === scOpen); if (!x) return;
    const ta = document.getElementById('scTxt'), on = document.getElementById('scOnd');
    if ((ta && ta.value !== x.tekst) || (on && on.value !== x.onderwerp)) { msg('scMsg', 'Je hebt de tekst aangepast. Tik eerst op Opslaan.', 'bad'); return; }
    if (!confirm(`Mail nu versturen naar ${x.email}?`)) return;
    busy = true; btn.disabled = true; btn.textContent = 'Versturen…';
    const { data, error } = await sb.functions.invoke('sprong-school-mail', { body: { actie: 'send', id: x.id } });
    busy = false;
    const f = error ? 'netwerk' : data && data.error;
    if (f) { btn.disabled = false; btn.textContent = 'Verstuur naar ' + x.school; msg('scMsg', { smtp: 'De mailbox staat nog niet in Supabase (SMTP_USER en SMTP_PASS). Gebruik tot die tijd "open als gewone mail".', optout: 'Deze school heeft zich afgemeld. Niet mailen.', afmeldregel: 'Zet er een afmeldregel in.', niet_goedgekeurd: 'Keur hem eerst goed.', klaspas: 'De klaspas maken lukte niet. Probeer het nog eens.', versturen: 'Versturen lukte niet: ' + ((data && data.detail) || 'onbekende fout') }[f] || 'Versturen lukte niet.', 'bad'); return; }
    Object.assign(x, { status: 'verstuurd', verstuurd_at: new Date().toISOString(), klaspas: (data && data.code) || x.klaspas });
    scFilter = 'verstuurd'; scOpen = null; draw();
  }
  function redrawRows() {
    const per = ST.per || {};
    root.querySelectorAll('.ml-row').forEach(r => { const nx = r.nextElementSibling; if (nx && nx.classList.contains('ml-ed')) nx.remove(); });
    root.querySelectorAll('.ml-row').forEach(r => { const t = T.find(x => x.key === r.dataset.k); const tmp = document.createElement('div'); tmp.innerHTML = row(t, per[t.key]); r.replaceWith(...tmp.childNodes); });
    if (open) { const el = root.querySelector(`.ml-row[data-k="${open}"]`); if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  }
  function redrawNb() { const l = document.getElementById('nbList'); if (l) l.innerHTML = nbList(); }

  async function saveTpl(reset) {
    if (busy) return; const t = T.find(x => x.key === open); if (!t) return; busy = true;
    const g = id => { const el = document.getElementById(id); return el ? el.value : null; }, c = id => { const el = document.getElementById(id); return el ? el.checked : null; };
    const r = await sb.rpc('sprong_admin_mail_save', { p_key: t.key, p_aan: c('edAan'), p_ouder: c('edOud'), p_leraar: c('edLer'),
      p_subject: reset ? '' : g('edSub'), p_kop: reset ? '' : g('edKop'), p_regels: reset ? '' : g('edReg'), p_knop: reset ? '' : g('edKnop') });
    busy = false;
    if (r.error || r.data?.error) { msg('edMsg', 'Opslaan lukte niet.', 'bad'); return; }
    const m = await sb.rpc('sprong_admin_mails'); if (m.data && m.data.lijst) T = m.data.lijst;
    redrawRows(); msg('edMsg', reset ? 'Standaardtekst staat er weer.' : 'Opgeslagen. Vanaf nu gaat de mail zo de deur uit.', 'ok');
  }
  async function testTpl() {
    const t = T.find(x => x.key === open); if (!t) return; msg('edMsg', 'Testmail versturen...');
    const g = id => (document.getElementById(id) || {}).value;
    const r = await fn({ action: 'tpl_test', key: t.key, subject: g('edSub'), kop: g('edKop'), regels: g('edReg'), knop: g('edKnop') });
    msg('edMsg', r && r.ok ? `Testmail met voorbeeldgegevens gestuurd naar ${r.to}.` : 'Testmail lukte niet.', r && r.ok ? 'ok' : 'bad');
  }
  async function maak() {
    if (busy) return; busy = true; const b = document.getElementById('nbMaak'); b.disabled = true; b.textContent = 'Even denken... (ongeveer 20 seconden)'; msg('nbMsg', '');
    const doel = [...document.querySelectorAll('#nbDoel input:checked')].map(x => x.value);
    const r = await fn({ action: 'maak', onderwerp: document.getElementById('nbOnd').value, doel });
    busy = false; b.disabled = false; b.textContent = 'Maak 3 voorstellen';
    if (!r || !r.ok) { msg('nbMsg', r && r.error === 'geen_ai_sleutel' ? 'De AI-sleutel ontbreekt in Supabase (ANTHROPIC_API_KEY).' : 'Maken lukte niet. Probeer het nog een keer.'); return; }
    const nb = await sb.rpc('sprong_admin_newsletters'); NB = (nb.data && nb.data.lijst) || NB; nbOpen = null; redrawNb();
    msg('nbMsg', '3 voorstellen klaar. Tik op een voorstel om te kiezen en aan te passen.');
    const l = document.getElementById('nbList'); if (l) l.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  async function saveNb(stil) {
    const n = NB.find(x => x.id === nbOpen); if (!n) return false;
    const g = id => (document.getElementById(id) || {}).value || '';
    const doel = [...document.querySelectorAll('#nbDoelE input:checked')].map(x => x.value);
    const aan = document.getElementById('nbAan').checked, w = g('nbWhen');
    const r = await sb.rpc('sprong_admin_newsletter_save', { p_id: n.id, p_titel: n.titel, p_subject: g('nbSub'), p_kop: g('nbKop'), p_regels: g('nbReg'), p_knop: g('nbKnop'), p_link: g('nbLink'), p_doel: doel, p_aan: aan, p_gepland: w ? new Date(w).toISOString() : null });
    const fout = r.error ? 'netwerk' : r.data && r.data.error;
    if (fout) { msg('nbMsgE', { datum: 'Kies eerst een datum en tijd.', leeg: 'Vul onderwerp, tekst en minstens 1 groep in.', link: 'De knop mag alleen naar toetskikker.nl.', al_verstuurd: 'Deze is al verstuurd.' }[fout] || 'Opslaan lukte niet.', 'bad'); return false; }
    Object.assign(n, { subject: g('nbSub'), kop: g('nbKop'), regels: g('nbReg'), knop: g('nbKnop'), link: g('nbLink'), doel, aan, gepland_op: w ? new Date(w).toISOString() : null, status: aan ? 'gepland' : 'concept' });
    if (!stil) { redrawNb(); msg('nbMsgE', aan ? `Staat aan. Gaat op ${dt(n.gepland_op)} naar ${doel.map(d => DOEL[d].toLowerCase()).join(', ')}.` : 'Opgeslagen als concept.', 'ok'); }
    return true;
  }
  async function nu() {
    const n = NB.find(x => x.id === nbOpen); if (!n) return;
    const doel = [...document.querySelectorAll('#nbDoelE input:checked')].map(x => x.value), aantal = doel.reduce((t, d) => t + (+BEREIK[d] || 0), 0);
    if (!confirm(`Nu versturen naar ongeveer ${aantal} ${aantal === 1 ? 'persoon' : 'mensen'}? Dit kan niet terug.`)) return;
    if (!(await saveNb(true))) return;
    msg('nbMsgE', 'Bezig met versturen...');
    const r = await fn({ action: 'nu', id: n.id });
    if (!r || !r.ok) { msg('nbMsgE', 'Versturen lukte niet.', 'bad'); return; }
    const nb = await sb.rpc('sprong_admin_newsletters'); NB = (nb.data && nb.data.lijst) || NB; redrawNb();
  }
  async function loadSent() {
    const el = document.getElementById('msList'); if (!el) return;
    const r = await sb.rpc('sprong_admin_mail_sent', { p_key: (document.getElementById('msK') || {}).value || null, p_q: (document.getElementById('msQ') || {}).value || null, p_limit: 150 });
    const l = (r.data && r.data.lijst) || [];
    if (!l.length) { el.innerHTML = '<p class="empty" style="padding:12px 14px;margin:0">Nog niets verstuurd.</p>'; return; }
    const naam = k => (T.find(t => t.key === k) || {}).naam || (k === 'test' ? 'Testmail' : k);
    el.innerHTML = l.map(s => `<div class="ml-sent"><b>${E(s.email)}</b><span class="st">${!s.ok ? '<span class="ml-pill r">Mislukt</span>' : s.clicked_at ? '<span class="ml-pill g">Geklikt</span>' : s.opened_at ? '<span class="ml-pill b">Geopend</span>' : '<span class="ml-pill">Verstuurd</span>'}</span><small>${E(naam(s.key))}${s.role ? ' · ' + E(s.role) : ''}</small><small class="st">${dt(s.sent_at)}</small></div>`).join('');
  }
  async function loadIns() {
    const el = document.getElementById('nbIns'); if (!el) return;
    const r = await fn({ action: 'instructie_get' });
    if (!r || r.error) { el.innerHTML = '<p class="ml-help" style="margin:0">Laden lukte niet.</p>'; return; }
    el.innerHTML = `<p class="ml-help" style="margin:0 0 8px">Dit leest de AI elke keer voordat hij schrijft. ${r.ai ? '' : '<b style="color:#B93A1B">De AI-sleutel ontbreekt nog in Supabase.</b>'}</p><textarea id="insTxt" style="min-height:260px">${E(r.instructie)}</textarea>
      <div class="ml-acts"><button type="button" class="ml-btn pri" id="insSave">Opslaan</button>${r.eigen ? '<button type="button" class="ml-btn red" id="insReset">Standaard terug</button>' : ''}</div><div class="ml-msg" id="insMsg"></div>`;
  }


  // ---------- facturen (tab Geld) ----------
  async function facturen(el, client) {
    sb = sb || client; style(); if (!el) return;
    const now = new Date(), q = Math.floor(now.getMonth() / 3);
    const opts = []; for (let i = 0; i < 6; i++) { const tq = now.getFullYear() * 4 + q - i; opts.push({ y: Math.floor(tq / 4), q: tq % 4 }); }
    el.innerHTML = `<div class="ml-filter"><select id="fqSel">${opts.map((o, i) => `<option value="${o.y}-${o.q}" ${i === 0 ? 'selected' : ''}>Kwartaal ${o.q + 1} ${o.y}</option>`).join('')}</select><button type="button" class="ml-btn" id="fqCsv">Download CSV</button></div><div id="fqList"><div class="sk" aria-label="Laden"></div></div>`;
    const FN = 'https://kkigybjlqkebbcwziqae.supabase.co/functions/v1/sprong-factuur?t=';
    let rows = [];
    const run = async () => {
      const [y, qq] = document.getElementById('fqSel').value.split('-').map(Number);
      const from = new Date(Date.UTC(y, qq * 3, 1)).toISOString().slice(0, 10), to = new Date(Date.UTC(y, qq * 3 + 3, 0)).toISOString().slice(0, 10);
      const r = await sb.rpc('sprong_admin_invoices', { p_from: from, p_to: to }); rows = (r.data && r.data.lijst) || [];
      const tot = rows.reduce((t, x) => t + Number(x.amount), 0), btw = rows.reduce((t, x) => t + Number(x.vat), 0);
      const eur = n => '€' + (+n || 0).toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      document.getElementById('fqList').innerHTML = rows.length ? `<p class="ml-note" style="margin:0 2px 8px">${rows.length} ${rows.length === 1 ? 'factuur' : 'facturen'} · totaal ${eur(tot)} · waarvan btw ${eur(btw)}</p>` + rows.map(x => `<div class="ml-sent"><b>${E(x.nr)} · ${eur(x.amount)}</b><span class="st"><a class="ml-pill b" href="${FN + x.token}" target="_blank" rel="noopener">Pdf</a></span><small>${E(x.email || 'cadeaubon')} · ${E(x.oms)}${x.kind === 'credit' ? ' · creditnota bij ' + E(x.ref) : ''}</small><small class="st">${dt(x.at)}${x.mail_error ? ' · <span style="color:#B93A1B">' + E(x.mail_error) + '</span>' : x.mailed ? ' · gemaild' : ''}</small></div>`).join('') : '<p class="empty" style="margin:0">Geen facturen in dit kwartaal.</p>';
    };
    el.onchange = e => { if (e.target.id === 'fqSel') run(); };
    el.onclick = e => {
      if (e.target.id !== 'fqCsv') return;
      const head = ['Factuurnummer', 'Soort', 'Datum', 'Klant', 'Omschrijving', 'Bedrag excl btw', 'Btw 21%', 'Bedrag incl btw', 'Hoort bij'];
      const c = v => '"' + String(v ?? '').replace(/"/g, '""') + '"', n = v => Number(v).toFixed(2).replace('.', ',');
      const csv = [head.map(c).join(';')].concat(rows.slice().reverse().map(x => [x.nr, x.kind === 'credit' ? 'Creditnota' : 'Factuur', new Date(x.at).toLocaleDateString('nl-NL'), x.email || 'cadeaubon', x.oms, n(x.excl), n(x.vat), n(x.amount), x.ref || ''].map(c).join(';'))).join('\r\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' })); a.download = 'toetskikker-facturen-' + document.getElementById('fqSel').value + '.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    };
    run();
  }

  window.TKMails = { load, show, facturen };
})();
