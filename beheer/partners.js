/* Toetskikker beheer: Partners (meesters en juffen met volgers).
   Lijst met status, klaargezette berichten voor DM en mail met de eigen code erin, en alles gemeten per partner en per berichtversie.
   Er gaat niets vanzelf weg: Michael kopieert of opent het bericht en zet daarna zelf de status.
   RPC's: sprong_admin_partners, sprong_admin_partner_save, sprong_admin_partner_status, sprong_admin_partner_klaspas,
   sprong_admin_partner_uitbetaald, sprong_admin_partner_cfg_set, sprong_admin_partner_delete. */
(function () {
  const E = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nf = n => (+n || 0).toLocaleString('nl-NL');
  const eur = n => '€' + (+n || 0).toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const kort = n => { n = +n || 0; return n >= 1e6 ? (n / 1e6).toFixed(1).replace('.', ',').replace(',0', '') + ' mln' : n >= 1e4 ? Math.round(n / 1e3) + 'K' : n >= 1e3 ? (n / 1e3).toFixed(1).replace('.', ',').replace(',0', '') + 'K' : String(n); };
  const dag = d => d ? new Date(d).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' }) : '';
  const vandaag = d => !!d && new Date(d).toDateString() === new Date().toDateString();
  const SITE = 'https://toetskikker.nl';
  const link = p => `${SITE}/welkom/?van=${String(p.code || '').toLowerCase()}`;
  const dash = p => `${SITE}/partner/?t=${p.token}`;
  const MAXDAG = 8, WACHTDAGEN = 5;
  const PROFIEL = { instagram: h => `https://www.instagram.com/${h}/`, tiktok: h => `https://www.tiktok.com/@${h}`, facebook: h => `https://www.facebook.com/${h}`, youtube: h => `https://www.youtube.com/@${h}`, linkedin: h => `https://www.linkedin.com/in/${h}/` };
  // link naar het profiel: de ingevulde link, of anders gemaakt van kanaal en accountnaam
  const profiel = p => { if (p.url) return p.url; const h = String(p.handle || '').replace(/^@/, '').trim(); return h && PROFIEL[p.platform] && /^[A-Za-z0-9._-]+$/.test(h) ? PROFIEL[p.platform](h) : ''; };
  const dagenSinds = d => d ? (Date.now() - new Date(d)) / 864e5 : 0;
  const herinnerNu = p => p.status === 'verstuurd' && !p.herinnering_at && dagenSinds(p.verstuurd_at) >= WACHTDAGEN;
  const PLAT = { instagram: ['Instagram', '#C13584'], tiktok: ['TikTok', '#0E2A33'], facebook: ['Facebook', '#1877F2'], youtube: ['YouTube', '#D93025'], linkedin: ['LinkedIn', '#0A66C2'], website: ['Website', '#0B4A57'], anders: ['Anders', '#5B7178'] };
  const ST = { nieuw: ['Te doen', 'y'], verstuurd: ['Verstuurd', 'b'], gereageerd: ['Reactie', 'g'], partner: ['Partner', 'g'], nee: ['Nee', 'r'] };
  let sb = null, root = null, P = [], CFG = { pct: 25, maanden: 12, dagen: 14 }, LAUNCH = {}, LEER = [], filter = 'nieuw', openId = null, kan = {}, busy = false, geladen = 0, flash = null, wacht = null;

  const css = `
#partnersRoot *,.pt-ed *,.pt-new *{box-sizing:border-box}
.pt-start{background:#0B4A57;color:#fff;border-radius:22px;padding:16px 16px 14px;margin:0 0 14px;position:relative;overflow:hidden}
.pt-start::after{content:"";position:absolute;right:-40px;top:-40px;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle,rgba(255,197,49,.28),rgba(255,197,49,0) 70%);pointer-events:none}
.pt-start b{display:block;font:800 19px/1.15 "Baloo 2",Nunito,sans-serif}.pt-start p{margin:6px 0 0;color:#CFE6E2;font-weight:700;font-size:13.5px;line-height:1.45}
.pt-bar{height:8px;border-radius:999px;background:rgba(255,255,255,.16);margin:12px 0 0;overflow:hidden}.pt-bar i{display:block;height:100%;border-radius:999px;background:#FFC531;transition:width .9s cubic-bezier(.2,.8,.2,1)}
.pt-fun{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;margin:0 0 12px}
.pt-fs{min-width:0;background:#fff;border:1px solid var(--line);border-radius:14px;padding:9px 8px 8px;display:flex;flex-direction:column;gap:1px}
.pt-fs span{font:800 11px Nunito,sans-serif;color:var(--soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pt-fs b{font:800 23px/1.1 "Baloo 2",Nunito,sans-serif}.pt-fs small{font:700 10.5px/1.25 Nunito,sans-serif;color:var(--soft);min-height:13px}
@media(max-width:560px){.pt-fun{grid-template-columns:repeat(3,minmax(0,1fr))}}
.pt-dag{display:flex;align-items:center;gap:10px;background:#FFF6D6;border-radius:14px;padding:10px 12px;margin:0 0 12px;font:700 13px/1.4 Nunito,sans-serif;color:#5C4300}
.pt-dag .pt-dots{flex:none;display:flex;gap:3px}.pt-dag .pt-dots i{width:9px;height:9px;border-radius:50%;background:#EAD9A0}.pt-dag .pt-dots i.on{background:#E8590C}
.pt-dag.vol{background:#FDE7E0;color:#7A2A14}
.pt-f{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 0 12px}.pt-f::-webkit-scrollbar{display:none}
.pt-f button{flex:none;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;border:1px solid var(--line);background:#fff;border-radius:999px;padding:8px 13px;font:800 13px Nunito,sans-serif;color:var(--soft);cursor:pointer;min-height:40px;transition:background .15s,color .15s,border-color .15s}
.pt-f button[aria-pressed=true]{background:var(--pond);border-color:var(--pond);color:#fff}
.pt-f i{font-style:normal;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:#ECE8DE;color:var(--soft);font:800 12px/20px Nunito,sans-serif;text-align:center}.pt-f button[aria-pressed=true] i{background:#fff;color:var(--pond)}
.pt-card{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:4px 12px;width:100%;text-align:left;font:inherit;color:inherit;background:#fff;border:1px solid var(--line);border-radius:18px;padding:12px 14px;margin:0 0 8px;cursor:pointer;transition:border-color .15s,box-shadow .15s,transform .15s}
.pt-card:hover{border-color:#C9C2B2}.pt-card:active{transform:scale(.995)}.pt-card[aria-expanded=true]{border-color:var(--pond);box-shadow:0 6px 18px rgba(11,74,87,.1);border-radius:18px 18px 0 0;margin-bottom:0}
.pt-av{grid-row:span 2;width:42px;height:42px;border-radius:14px;display:grid;place-items:center;color:#fff;font:800 18px "Baloo 2",Nunito,sans-serif}
.pt-card b{font-weight:800;font-size:15.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pt-card small{grid-column:2;color:var(--soft);font-weight:700;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pt-pill{grid-row:span 2;flex:none;font:800 11px Nunito,sans-serif;border-radius:999px;padding:4px 9px;background:#F4F2EC;color:var(--soft);white-space:nowrap}.pt-pill.g{background:#E3F4EA;color:#0F7438}.pt-pill.y{background:#FFF3D1;color:#8A5A00}.pt-pill.r{background:#FDE7E0;color:#B93A1B}.pt-pill.b{background:#E2EEF3;color:#0B4A57}
.pt-meet{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}.pt-meet span{font:800 12px Nunito,sans-serif;padding:4px 9px;border-radius:999px;background:#F1EEE6;color:var(--soft)}.pt-meet span.on{background:#E3F4E8;color:#11703A}.pt-meet span.geld{background:#FFF0D6;color:#9A5B00}
.pt-ed{background:#FBFAF6;border:1px solid var(--pond);border-top:0;border-radius:0 0 18px 18px;padding:14px;margin:0 0 12px;animation:ptin .22s ease-out}
@keyframes ptin{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.pt-ed{animation:none}.pt-bar i{transition:none}}
.pt-ed label{display:block;font:800 13px Nunito,sans-serif;color:var(--ink);margin:12px 0 4px}
.pt-ed input[type=text],.pt-ed input[type=email],.pt-ed input[type=url],.pt-ed input[type=number],.pt-ed textarea,.pt-ed select,.pt-new input,.pt-new select{width:100%;font:15px/1.45 Nunito,sans-serif;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:#fff;color:var(--ink);min-height:44px}
.pt-ed textarea{min-height:210px;resize:vertical}.pt-ed input:focus,.pt-ed textarea:focus,.pt-new input:focus{outline:none;border-color:var(--lily);box-shadow:0 0 0 3px rgba(23,150,74,.14)}
.pt-seg{display:flex;gap:4px;background:#ECE8DE;border-radius:999px;padding:4px;margin:0 0 10px}.pt-seg button{flex:1;border:0;background:none;border-radius:999px;padding:8px 10px;font:800 13.5px Nunito,sans-serif;color:var(--soft);cursor:pointer;min-height:40px}.pt-seg button[aria-pressed=true]{background:#fff;color:var(--ink);box-shadow:0 1px 3px rgba(14,42,51,.15)}
.pt-kop{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0 0 8px}.pt-kop b{font:800 15px Nunito,sans-serif}.pt-kop span{font:700 12px Nunito,sans-serif;color:var(--soft)}
.pt-acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.pt-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:1px solid var(--line);background:#fff;color:var(--ink);font:800 14px Nunito,sans-serif;border-radius:999px;padding:10px 16px;min-height:44px;cursor:pointer;text-decoration:none;transition:transform .12s,background .15s,border-color .15s}
.pt-btn:active{transform:scale(.97)}.pt-btn.pri{background:var(--pond);border-color:var(--pond);color:#fff}.pt-btn.go{background:var(--lily);border-color:var(--lily);color:#fff}.pt-btn.nee{color:#B93A1B;border-color:#F2C7B8}.pt-btn.ok{background:#E3F4EA;border-color:#BFE3CC;color:#0F7438}.pt-btn:disabled{opacity:.55;cursor:default}
.pt-help{font:700 12px/1.45 Nunito,sans-serif;color:var(--soft);margin:6px 2px 0}
.pt-msg:empty{display:none}.pt-msg{min-height:18px;font:800 13px Nunito,sans-serif;color:var(--soft);margin-top:8px}.pt-msg.ok{color:#0F7438}.pt-msg.bad{color:#B93A1B}
.pt-box{background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:12px 0 0}.pt-box>b{display:block;font:800 14px Nunito,sans-serif;margin:0 0 6px}
.pt-kv{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:6px 10px;align-items:center;font-size:13.5px}.pt-kv span{color:var(--soft);font-weight:700}.pt-kv code{font:800 13.5px ui-monospace,Menlo,monospace;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ink)}
.pt-mini{border:1px solid var(--line);background:#fff;border-radius:999px;padding:5px 11px;font:800 12px Nunito,sans-serif;color:var(--pond);cursor:pointer;min-height:32px}.pt-mini.ok{background:#E3F4EA;border-color:#BFE3CC;color:#0F7438}
.pt-geld{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.pt-geld b{font:800 22px "Baloo 2",Nunito,sans-serif}.pt-geld small{display:block;color:var(--soft);font-weight:700;font-size:12px}
.pt-det{margin:12px 0 0}.pt-det>summary{cursor:pointer;font:800 13px Nunito,sans-serif;color:var(--soft);list-style:none;display:inline-flex;align-items:center;gap:6px;min-height:36px}.pt-det>summary::-webkit-details-marker{display:none}.pt-det>summary::after{content:"";width:7px;height:7px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);margin:0 0 3px 2px;transition:transform .2s}.pt-det[open]>summary{color:var(--ink)}.pt-det[open]>summary::after{transform:rotate(-135deg);margin-bottom:-3px}
.pt-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}.pt-grid .vol{grid-column:1/-1}@media(max-width:480px){.pt-grid{grid-template-columns:1fr}}
.pt-new{background:#fff;border:1px dashed #C9C2B2;border-radius:18px;padding:0 14px;margin:0 0 12px}.pt-new[open]{border-style:solid;padding-bottom:14px}.pt-new>summary{list-style:none;cursor:pointer;font:800 14px Nunito,sans-serif;color:var(--pond);display:flex;align-items:center;min-height:48px}.pt-new>summary::-webkit-details-marker{display:none}.pt-new label{display:block;font:800 13px Nunito,sans-serif;margin:10px 0 4px}
.pt-leerw{overflow-x:auto}.pt-leer{width:100%;border-collapse:collapse;font-size:13px}.pt-leer th,.pt-leer td{text-align:right;padding:7px 4px;border-bottom:1px solid #EFEBE2;font-weight:700;white-space:nowrap}.pt-leer th:first-child,.pt-leer td:first-child{text-align:left}.pt-leer th{color:var(--soft);font-size:12px}.pt-leer tr.best td{color:#0F7438}
.pt-leeg{text-align:center;padding:26px 16px;color:var(--soft);font-weight:700;font-size:14px;line-height:1.5;background:#fff;border:1px dashed #C9C2B2;border-radius:18px}
.pt-tl{display:flex;align-items:flex-start;margin:0 0 14px;padding:0;list-style:none}.pt-tl li{flex:1;position:relative;text-align:center;font:800 11.5px/1.25 Nunito,sans-serif;color:#9AA8AC;padding-top:22px}
.pt-tl li::before{content:"";position:absolute;top:3px;left:50%;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:#fff;border:2px solid #D9D3C4;z-index:1}.pt-tl li::after{content:"";position:absolute;top:9px;left:-50%;width:100%;height:2px;background:#E5E0D4}.pt-tl li:first-child::after{display:none}
.pt-tl li.aan{color:var(--ink)}.pt-tl li.aan::before{background:var(--lily);border-color:var(--lily)}.pt-tl li.aan::after{background:var(--lily)}.pt-tl li.nu{color:#8A5A00}.pt-tl li.nu::before{border-color:#E8A200;background:#FFF3D1;box-shadow:0 0 0 4px rgba(255,197,49,.3)}
.pt-tl li small{display:block;font-weight:700;color:var(--soft);font-size:11px}
.pt-wacht{background:#E3F4EA;border:1px solid #BFE3CC;border-radius:14px;padding:12px 14px;margin:0 0 12px;animation:ptin .22s ease-out}.pt-wacht b{display:block;font:800 15px Nunito,sans-serif;color:#0F7438}.pt-wacht p{margin:2px 0 0;font:700 13px/1.4 Nunito,sans-serif;color:#2D5A3C}
.pt-box.tip{background:#FFF8E1;border-color:#F0DFA6}.pt-voorb{white-space:pre-wrap;font:15px/1.5 Nunito,sans-serif;background:#F6F3EA;border-radius:12px;padding:10px 12px;margin:6px 0 0;color:var(--ink)}
.pt-ed textarea.pt-kort{min-height:70px}.pt-meet span.kijk{background:#E3F4EA;color:#0F7438}.pt-meet span.tijd{background:#FFF3D1;color:#8A5A00}
.pt-btn.groot{flex:1 1 100%;min-height:52px;font-size:15.5px}
.pt-uitleg p{font:700 12.5px/1.5 Nunito,sans-serif;color:var(--soft);margin:4px 0 8px}
.pt-cfg{display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap}.pt-cfg label{margin:0 0 4px}.pt-cfg>div{flex:1;min-width:110px}`;
  function style() { if (document.getElementById('ptcss')) return; const s = document.createElement('style'); s.id = 'ptcss'; s.textContent = css; document.head.appendChild(s); }

  // ---------- berichten: 3 versies, elk voor DM en mail. Eigen tekst per partner gaat voor. ----------
  const haak = p => p.bekend_van ? ` Ik kwam bij je uit door ${String(p.bekend_van).replace(/\.$/, '')}.` : '';
  const TPL = {
    A: { naam: 'klas voorop', onderwerp: 'Gratis Toetskikker voor jouw klas',
      dm: p => `Hoi ${p.naam}, ik ben Michael, de maker van Toetskikker. Dat is een rustige oefenapp voor de doorstroomtoets, voor groep 6, 7 en 8. Zonder reclame.${haak(p)}\n\nIk zoek een paar meesters en juffen die hem willen proberen, en hem delen als ze hem goed vinden. Jouw klas mag er gratis in. Je volgers krijgen via jouw link 14 dagen gratis in plaats van 7.\n\nWil je even kijken? ${link(p)}`,
      mail: p => `Hoi ${p.naam},\n\nIk ben Michael, de maker van Toetskikker. Dat is een rustige oefenapp voor de doorstroomtoets, voor groep 6, 7 en 8. Kinderen oefenen op hun eigen niveau en er zit geen reclame in.${haak(p)}\n\nIk zoek een paar meesters en juffen die hem willen proberen, en hem delen als ze hem goed vinden.\n\nWat je krijgt:\n- Jouw klas mag er gratis in. Ik stuur je een klaspas.\n- Je volgers krijgen via jouw link 14 dagen gratis in plaats van 7.\n- Je eigen code is ${p.code}.\n\nKijken kan hier: ${link(p)}\n\nHeb je interesse of een vraag? Antwoord gerust op deze mail.` },
    B: { naam: 'eerlijk over geld', onderwerp: 'Wil je partner worden van Toetskikker?',
      dm: p => `Hoi ${p.naam}, Michael hier van Toetskikker, een oefenapp voor de doorstroomtoets (groep 6 tot en met 8).${haak(p)}\n\nIk wil je vragen of je partner wilt worden. Wat je krijgt:\n- gratis toegang voor je eigen klas\n- een eigen code (${p.code}) waarmee je volgers 14 dagen gratis oefenen\n- zodra we 100 gezinnen hebben: ${pctVan(p)}% van elke nieuwe klant via jouw code, ${CFG.maanden} maanden lang\n\nWe zijn net begonnen, dus ik beloof geen bedragen. Kijk gerust eerst zelf: ${link(p)}`,
      mail: p => `Hoi ${p.naam},\n\nIk ben Michael, de maker van Toetskikker, een rustige oefenapp voor de doorstroomtoets (groep 6 tot en met 8).${haak(p)}\n\nIk wil je vragen of je partner wilt worden.\n\nWat je krijgt:\n- Gratis toegang voor je eigen klas.\n- Een eigen code (${p.code}) waarmee je volgers 14 dagen gratis oefenen in plaats van 7.\n- Zodra we 100 gezinnen hebben: ${pctVan(p)}% van elke nieuwe klant via jouw code, ${CFG.maanden} maanden lang.\n\nWe zijn net begonnen, dus ik beloof geen bedragen. Je zit nergens aan vast en je bepaalt zelf of en hoe je deelt.\n\nKijk gerust eerst zelf: ${link(p)}\n\nLijkt het je wat? Antwoord op deze mail, dan zet ik alles voor je klaar.` },
    C: { naam: 'een vraag', onderwerp: 'Korte vraag over de doorstroomtoets',
      dm: p => `Hoi ${p.naam}, een korte vraag. Ik heb Toetskikker gemaakt, een rustige oefenapp voor de doorstroomtoets.${haak(p)} Mag ik je een gratis klaspas sturen, zodat je hem met je klas kunt proberen?\n\nBevalt hij, dan heb ik ook een code voor je volgers: 14 dagen gratis. Meer zien kan hier: ${link(p)}`,
      mail: p => `Hoi ${p.naam},\n\nEen korte vraag. Ik heb Toetskikker gemaakt, een rustige oefenapp voor de doorstroomtoets, voor groep 6, 7 en 8.${haak(p)}\n\nMag ik je een gratis klaspas sturen, zodat je hem met je klas kunt proberen?\n\nBevalt hij, dan heb ik ook een code voor je volgers: 14 dagen gratis in plaats van 7. Meer zien kan hier: ${link(p)}\n\nEen kort ja of nee is genoeg.` },
  };
  const VOET = '\n\nGroet,\nMichael van den Hoven\nToetskikker\nhallo@toetskikker.nl\n\nWil je geen mail meer van mij? Laat het weten, dan hoor je niets meer.';
  const pctVan = p => String(p.pct != null ? +p.pct : +CFG.pct).replace('.', ',');
  const tpl = p => TPL[p.variant] || TPL.A;
  const tekstDm = p => p.tekst_dm || tpl(p).dm(p);
  const tekstMail = p => p.tekst_mail || (tpl(p).mail(p) + VOET);
  const onderwerp = p => p.onderwerp || tpl(p).onderwerp;
  const welkom = p => `Hoi ${p.naam}, wat leuk dat je meedoet! Hier staat alles op een rij.\n\nJouw link voor volgers: ${link(p)}\nJouw code: ${p.code} (14 dagen gratis in plaats van 7)\n${p.klaspas ? `Klaspas voor je eigen klas: ${p.klaspas} (voor 40 gezinnen, elk 14 dagen gratis)\n` : ''}Jouw eigen pagina met cijfers: ${dash(p)}\n\nDeel je de link? Zet er dan bij dat het een samenwerking is, bijvoorbeeld met #samenwerking. Dat is verplicht en wel zo eerlijk.\n\nVragen? Stuur me gerust een bericht.`;
  const herinnering = p => `Hoi ${p.naam}, nog even kort. Heb je mijn bericht over Toetskikker gezien? Geen interesse is ook prima, dan stoor ik je niet meer. Wil je wel kijken, dan staat de klaspas voor je klas klaar: ${link(p)}`;
  const vraagReactie = p => `Hoi ${p.naam}, je klas oefent nu een paar weken met Toetskikker. Hoe bevalt het? Ik hoor graag je eerlijke mening, ook wat beter kan.\n\nMag ik een paar zinnen van je op de site zetten, met je naam erbij en de vermelding dat je partner bent? Alleen als je dat wilt.`;

  // ---------- laden ----------
  function show(el, client) {
    sb = client; root = el; style();
    if (geladen && Date.now() - geladen < 60000) return draw();
    return load();
  }
  async function load(stil) {
    if (!stil) root.innerHTML = '<div class="card"><div class="sk" aria-label="Laden"></div></div>';
    const { data, error } = await sb.rpc('sprong_admin_partners');
    if (error || !data || data.error) { root.innerHTML = '<p class="empty">Partners laden lukte niet. Ververs de pagina.</p>'; return; }
    geladen = Date.now(); P = data.lijst || []; CFG = data.cfg || CFG; LAUNCH = data.launch || {}; LEER = data.leer || [];
    draw();
  }

  const n = st => P.filter(x => x.status === st).length;
  const sorteer = l => l.slice().sort((a, b) => filter === 'verstuurd' ? ((+b.kliks > 0) - (+a.kliks > 0)) || (herinnerNu(b) - herinnerNu(a)) || new Date(b.verstuurd_at || 0) - new Date(a.verstuurd_at || 0) : filter === 'nieuw' ? (+b.volgers || 0) - (+a.volgers || 0) : filter === 'partner' ? (+b.gezinnen || 0) - (+a.gezinnen || 0) || (+b.kliks || 0) - (+a.kliks || 0) : new Date(b.reactie_at || b.verstuurd_at || b.created_at) - new Date(a.reactie_at || a.verstuurd_at || a.created_at));

  function draw() {
    if (!root) return;
    const benaderd = P.filter(x => x.verstuurd_at), rea = P.filter(x => x.reactie_at && x.status !== 'nee'), par = P.filter(x => x.status === 'partner');
    const som = k => P.reduce((a, x) => a + (+x[k] || 0), 0), pc = (a, b) => b ? Math.round(a / b * 100) + '%' : '';
    const stap = [['Benaderd', benaderd.length, n('nieuw') ? nf(n('nieuw')) + ' te doen' : ''], ['Reactie', rea.length, pc(rea.length, benaderd.length)], ['Partner', par.length, pc(par.length, benaderd.length)], ['Kliks', som('kliks'), 'op hun link'], ['Gezinnen', som('gezinnen'), som('proef') ? nf(som('proef')) + ' in proef' : 'met code'], ['Lid', som('lid'), som('tegoed') ? eur(som('tegoed')) + ' tegoed' : pc(som('lid'), som('gezinnen'))]];
    const tot = +LAUNCH.total || 100, over = LAUNCH.left == null ? tot : +LAUNCH.left, startfase = LAUNCH.open !== false && over > 0;
    const start = `<div class="pt-start"><b>${startfase ? `Startfase: nog ${nf(over)} van ${nf(tot)} plekken` : `Na de start: ${pctVan({})}% voor partners`}</b><p>${startfase
      ? `Partners krijgen nu een klaspas en 14 dagen gratis voor hun volgers. Over gezinnen met de startersprijs betaal je niets. Daarna start vanzelf ${pctVan({})}% over elke nieuwe klant, ${nf(CFG.maanden)} maanden lang.`
      : `Elke partner krijgt ${pctVan({})}% van betalingen (zonder btw) van nieuwe klanten via zijn code, ${nf(CFG.maanden)} maanden lang. Terugboekingen vervallen vanzelf.`}</p>${startfase ? `<div class="pt-bar" role="img" aria-label="${nf(tot - over)} van ${nf(tot)} plekken bezet"><i style="width:${Math.max(2, Math.round((tot - over) / tot * 100))}%"></i></div>` : ''}</div>`;
    const vd = P.filter(x => vandaag(x.verstuurd_at)).length;
    const dagbalk = n('nieuw') || vd ? `<div class="pt-dag${vd >= MAXDAG ? ' vol' : ''}"><span class="pt-dots" aria-hidden="true">${Array.from({ length: MAXDAG }, (_, i) => `<i class="${i < vd ? 'on' : ''}"></i>`).join('')}</span><span>${vd >= MAXDAG ? `Vandaag ${vd} verstuurd. Dat is meer dan genoeg. Wacht tot morgen, anders zien Instagram en TikTok het als spam.` : `Vandaag ${vd} van ${MAXDAG} verstuurd. Houd het bij ${MAXDAG} per dag en maak elk bericht een beetje persoonlijk.`}</span></div>` : '';
    const tabs = Object.keys(ST).map(k => `<button type="button" data-pf="${k}" aria-pressed="${filter === k}">${ST[k][0]}<i>${n(k)}</i></button>`).join('');
    const lijst = sorteer(P.filter(x => x.status === filter));
    const kaarten = lijst.length ? lijst.map(card).join('') : `<div class="pt-leeg">${{ nieuw: 'Niemand meer te doen. Voeg hieronder een meester of juf toe.', verstuurd: 'Nog geen bericht verstuurd. Begin bij Te doen.', gereageerd: 'Nog geen reacties. Die zet je hier zodra iemand antwoordt.', partner: 'Nog geen partners. Zodra iemand ja zegt, staat hij hier met zijn cijfers.', nee: 'Niemand zei nee.' }[filter]}</div>`;
    const beste = LEER.slice().sort((a, b) => (+b.reacties / Math.max(1, +b.verstuurd)) - (+a.reacties / Math.max(1, +a.verstuurd)))[0];
    const leer = LEER.length ? `<details class="sec" style="margin-top:14px"><summary><h2 style="font-size:16px">Wat werkt (versie en kanaal)</h2></summary><div class="pt-box" style="margin-top:8px"><div class="pt-leerw"><table class="pt-leer"><tr><th>Versie</th><th>Verstuurd</th><th>Reactie</th><th>Partner</th><th>Kliks</th><th>Gezinnen</th></tr>${LEER.map(r => `<tr class="${beste === r && +r.reacties ? 'best' : ''}"><td>${E(r.variant)} · ${E((TPL[r.variant] || {}).naam || '')} · ${r.kanaal === 'dm' ? 'DM' : r.kanaal === 'mail' ? 'mail' : '-'}</td><td>${nf(r.verstuurd)}</td><td>${nf(r.reacties)}${+r.verstuurd ? ' <small>(' + pc(+r.reacties, +r.verstuurd) + ')</small>' : ''}</td><td>${nf(r.partners)}</td><td>${nf(r.kliks)}</td><td>${nf(r.gezinnen)}</td></tr>`).join('')}</table></div><p class="pt-help">Nieuwe leraren krijgen om en om versie A, B of C. Is elke versie 5 keer verstuurd, dan krijgt de versie met de meeste reacties voorrang.</p></div></details>` : '';
    root.innerHTML = `${start}<div class="pt-fun" role="list">${stap.map(([l, v, s]) => `<div class="pt-fs" role="listitem"><span>${l}</span><b>${nf(v)}</b><small>${E(s)}</small></div>`).join('')}</div>
      ${dagbalk}<div class="pt-f" role="group" aria-label="Filter">${tabs}</div><div id="ptList">${kaarten}</div>
      ${nieuwForm()}${leer}
      <details class="sec" style="margin-top:8px"><summary><h2 style="font-size:16px">Instelling en uitleg</h2></summary><div class="pt-box pt-uitleg" style="margin-top:8px">
        <div class="pt-cfg"><div><label for="ptPct">Percentage</label><input type="number" id="ptPct" min="0" max="50" step="1" value="${E(CFG.pct)}"></div><div><label for="ptMnd">Aantal maanden</label><input type="number" id="ptMnd" min="1" max="36" step="1" value="${E(CFG.maanden)}"></div><button type="button" class="pt-btn pri" data-pa="cfg">Opslaan</button></div><div class="pt-msg" id="ptCfgMsg"></div>
        <p><b>Zo werkt het.</b> Elke meester of juf heeft een eigen code en link. Een ouder die via de link komt of de code invult bij Account, krijgt 14 dagen gratis in plaats van 7. De code hangt aan het ouderaccount, nooit aan een kind.</p>
        <p><b>Beloning.</b> Betaalt zo'n gezin, dan boekt het systeem het percentage van het bedrag zonder btw. Niet over gezinnen met de startersprijs. Wordt een betaling teruggeboekt, dan vervalt de beloning. Uitbetalen doe je zelf, bijvoorbeeld per kwartaal vanaf €25. Daarna tik je op Markeer als uitbetaald.</p>
        <p><b>Versturen.</b> Er gaat niets vanzelf weg. Jij kopieert het bericht of opent het in je mail en verstuurt het zelf. Daarna tik je op Verstuurd, dan telt het mee.</p>
        <p><b>Wat de partner ziet.</b> Op zijn eigen pagina staan alleen aantallen: kliks, gezinnen, leden en tegoed. Geen namen of mailadressen.</p>
        <p><b>Reclame.</b> Deelt een partner de link, dan moet erbij staan dat het een samenwerking is. Dat staat in het welkomstbericht en op zijn pagina.</p></div></details>`;
    bind();
    if (flash) { const m = document.getElementById('ptMsg'); if (m) { m.textContent = flash[0]; m.className = 'pt-msg ' + flash[1]; } flash = null; }
  }

  function card(p) {
    const pl = PLAT[p.platform] || PLAT.anders, opn = openId === p.id, st = ST[p.status];
    const sub = [pl[0], p.handle ? '@' + String(p.handle).replace(/^@/, '') : null, +p.volgers ? kort(p.volgers) + ' volgers' : null, !p.handle && !p.url && p.email ? p.email : null].filter(Boolean).join(' · ');
    const m = [];
    if (p.verstuurd_at) m.push([`${dag(p.verstuurd_at)} · ${p.kanaal === 'mail' ? 'mail' : 'DM'} · versie ${p.variant}`, '']);
    if (+p.kliks && p.status === 'verstuurd') m.push([`keek op de link (${nf(p.kliks)}×)`, 'kijk']); else if (+p.kliks) m.push([`${nf(p.kliks)} ${+p.kliks === 1 ? 'klik' : 'kliks'}`, 'on']);
    if (herinnerNu(p)) m.push(['tijd voor een herinnering', 'tijd']); else if (p.status === 'verstuurd' && p.herinnering_at) m.push(['herinnerd ' + dag(p.herinnering_at), '']);
    if (+p.gezinnen) m.push([`${nf(p.gezinnen)} ${+p.gezinnen === 1 ? 'gezin' : 'gezinnen'}`, 'on']);
    if (+p.lid) m.push([`${nf(p.lid)} lid`, 'on']);
    if (+p.klaspas_gebruikt) m.push([`klaspas ${nf(p.klaspas_gebruikt)}×`, 'on']);
    if (+p.tegoed) m.push([`${eur(p.tegoed)} tegoed`, 'geld']);
    return `<button type="button" class="pt-card" data-po="${p.id}" aria-expanded="${opn}"><span class="pt-av" style="background:${pl[1]}" aria-hidden="true">${E((p.naam || '?').replace(/^(juf|meester|mr\.?|ms\.?)\s+/i, '').charAt(0).toUpperCase())}</span><b>${E(p.naam)}</b><span class="pt-pill ${st[1]}">${st[0]}</span><small>${E(sub || 'Nog geen kanaal ingevuld')}</small>${m.length ? `<span class="pt-meet">${m.map(([t, c]) => `<span class="${c}">${E(t)}</span>`).join('')}</span>` : ''}</button>${opn ? editor(p) : ''}`;
  }

  function editor(p) {
    const k = kan[p.id] || (p.kanaal || (p.email && !profiel(p) ? 'mail' : 'dm')), pu = profiel(p);
    const voorstel = `<div class="pt-kop"><b>Voorstel</b><span>versie ${E(p.variant)}: ${E(tpl(p).naam)}</span></div>
      <div class="pt-seg" role="group" aria-label="Kanaal"><button type="button" data-pk="dm" aria-pressed="${k === 'dm'}">DM</button><button type="button" data-pk="mail" aria-pressed="${k === 'mail'}">Mail</button></div>
      ${k === 'mail' ? `<label for="ptOnd" style="margin-top:0">Onderwerp</label><input type="text" id="ptOnd" maxlength="200" value="${E(onderwerp(p))}"><label for="ptTxt">Tekst</label>` : ''}
      <textarea id="ptTxt" maxlength="${k === 'mail' ? 4000 : 2000}" aria-label="Bericht">${E(k === 'mail' ? tekstMail(p) : tekstDm(p))}</textarea>
      <p class="pt-help">${k === 'mail' ? (p.email ? 'Aan: ' + E(p.email) : 'Nog geen mailadres. Vul het in bij Gegevens.') : 'Pas gerust een zin aan zodat het persoonlijk is. De link en code staan er al in.'}</p>
      <div class="pt-acts">
        ${p.status === 'nieuw' && k === 'dm' && pu ? '<button type="button" class="pt-btn pri groot" data-pa="go">Kopieer en open profiel</button>' : ''}
        ${p.status === 'nieuw' && k === 'mail' && p.email ? '<button type="button" class="pt-btn pri groot" data-pa="mailto">Open in mail</button>' : ''}
        <button type="button" class="pt-btn${p.status === 'nieuw' && ((k === 'dm' && pu) || (k === 'mail' && p.email)) ? '' : ' pri'}" data-pa="copy">Kopieer bericht</button>
        ${p.status !== 'nieuw' && k === 'dm' && pu ? `<a class="pt-btn" href="${E(pu)}" target="_blank" rel="noopener">Open profiel</a>` : ''}
        ${p.status !== 'nieuw' && k === 'mail' && p.email ? '<button type="button" class="pt-btn" data-pa="mailto">Open in mail</button>' : ''}
        ${p.status === 'nieuw' ? `<button type="button" class="pt-btn go" data-pa="sent">Verstuurd via ${k === 'mail' ? 'mail' : 'DM'}</button><button type="button" class="pt-btn nee" data-pa="nee">Overslaan</button>` : ''}
      </div>${p.status === 'nieuw' && k === 'dm' && !pu ? '<p class="pt-help">Vul bij Gegevens de accountnaam in. Dan komt hier een knop die het bericht kopieert en het profiel opent.</p>' : ''}`;
    const wachtbox = wacht === p.id && p.status === 'nieuw' ? `<div class="pt-wacht"><b>Bericht gekopieerd</b><p>Plak het in een DM aan ${E(p.naam)} en verstuur het. Terug hier? Tik dan op Ja.</p><div class="pt-acts" style="margin-top:8px"><button type="button" class="pt-btn go" data-pa="sent">Ja, verstuurd</button><button type="button" class="pt-btn" data-pa="nogniet">Nog niet</button></div></div>` : '';
    const dv = dagenSinds(p.verstuurd_at), gekeken = +p.kliks > 0;
    const tl = p.status === 'verstuurd' ? `<ol class="pt-tl"><li class="aan">Verstuurd<small>${dag(p.verstuurd_at)} · ${p.kanaal === 'mail' ? 'mail' : 'DM'}</small></li><li class="${gekeken ? 'aan' : ''}">Gekeken<small>${gekeken ? nf(p.kliks) + '× op de link' : 'nog niet'}</small></li><li class="${p.herinnering_at ? 'aan' : herinnerNu(p) ? 'nu' : ''}">Herinnering<small>${p.herinnering_at ? dag(p.herinnering_at) : herinnerNu(p) ? 'nu sturen' : 'over ' + Math.max(1, Math.ceil(WACHTDAGEN - dv)) + (Math.ceil(WACHTDAGEN - dv) === 1 ? ' dag' : ' dagen')}</small></li><li>Antwoord<small>wacht</small></li></ol>` : '';
    const herinner = herinnerNu(p) ? `<div class="pt-box tip"><b>${Math.floor(dv)} dagen geen antwoord: stuur één korte herinnering</b><p class="pt-help" style="margin:0">${gekeken ? 'Er is wel op de link gekeken. Een goed moment.' : 'Daarna laat je het rusten.'}</p><div class="pt-voorb">${E(herinnering(p))}</div><div class="pt-acts">${pu && p.kanaal !== 'mail' ? '<button type="button" class="pt-btn pri" data-pa="goherinnering">Kopieer en open profiel</button>' : '<button type="button" class="pt-btn pri" data-pa="copyherinnering">Kopieer herinnering</button>'}<button type="button" class="pt-btn go" data-pa="herinnerd">Herinnering verstuurd</button></div></div>` : '';
    const stappen = p.status === 'verstuurd' ? `<div class="pt-box"><b>Al antwoord gehad?</b><div class="pt-acts" style="margin-top:4px"><button type="button" class="pt-btn" data-pa="gereageerd">Reactie gehad</button><button type="button" class="pt-btn go" data-pa="partner">Wordt partner</button><button type="button" class="pt-btn nee" data-pa="nee">Zegt nee</button></div></div>` : '';
    const dagenPartner = p.partner_at ? (Date.now() - new Date(p.partner_at)) / 864e5 : 0;
    const welk = p.status === 'gereageerd' || p.status === 'partner' ? `<div class="pt-box"><b>${p.status === 'partner' ? 'Welkomstbericht' : 'Zegt hij of zij ja? Stuur dan dit'}</b>
        <div class="pt-kv"><span>Link</span><code>${E(link(p).replace('https://', ''))}</code><button type="button" class="pt-mini" data-pc="${E(link(p))}">Kopieer</button>
          <span>Code</span><code>${E(p.code)}</code><button type="button" class="pt-mini" data-pc="${E(p.code)}">Kopieer</button>
          <span>Klaspas</span><code>${p.klaspas ? E(p.klaspas) : 'nog niet gemaakt'}</code>${p.klaspas ? `<button type="button" class="pt-mini" data-pc="${E(p.klaspas)}">Kopieer</button>` : '<button type="button" class="pt-mini" data-pa="klaspas">Maak</button>'}
          <span>Pagina</span><code>${E(dash(p).replace('https://', ''))}</code><button type="button" class="pt-mini" data-pc="${E(dash(p))}">Kopieer</button></div>
        <div class="pt-acts"><button type="button" class="pt-btn pri" data-pa="copywelkom">Kopieer welkomstbericht</button>${p.status === 'gereageerd' ? '<button type="button" class="pt-btn go" data-pa="partner">Wordt partner</button><button type="button" class="pt-btn nee" data-pa="nee">Zegt nee</button>' : ''}</div>
        ${p.klaspas ? '' : '<p class="pt-help">Maak eerst de klaspas, dan staat hij in het welkomstbericht.</p>'}</div>` : '';
    const reactie = p.status === 'partner' && dagenPartner >= 14 && !p.reactie_gevraagd_at ? `<div class="pt-box"><b>Twee weken partner: vraag om een eerlijke reactie</b><p class="pt-help" style="margin:0 0 4px">Vrijwillig en zonder beloning. Op de site zet je erbij dat het een partner is.</p><div class="pt-acts"><button type="button" class="pt-btn pri" data-pa="copyreactie">Kopieer vraag</button><button type="button" class="pt-btn" data-pa="reactie_gevraagd">Gevraagd</button></div></div>` : '';
    const geld = p.status === 'partner' || +p.tegoed || +p.uitbetaald ? `<div class="pt-box pt-geld"><div><b>${eur(p.tegoed)}</b><small>tegoed${+p.uitbetaald ? ' · al uitbetaald ' + eur(p.uitbetaald) : ''}${+p.omzet ? ' · omzet via deze partner ' + eur(p.omzet) : ''}</small></div>${+p.tegoed ? '<button type="button" class="pt-btn" data-pa="uitbetaald">Markeer als uitbetaald</button>' : ''}</div>` : '';
    const vast = p.verstuurd_at || +p.gezinnen;
    const geg = `<details class="pt-det"><summary>Gegevens</summary><div class="pt-grid">
        <div><label for="ptNaam">Naam (zoals in het bericht)</label><input type="text" id="ptNaam" maxlength="60" value="${E(p.naam)}"></div>
        <div><label for="ptCode">Code</label><input type="text" id="ptCode" maxlength="16" value="${E(p.code)}" ${vast ? 'disabled' : ''} autocapitalize="characters"></div>
        <div><label for="ptPlat">Kanaal</label><select id="ptPlat">${Object.keys(PLAT).map(x => `<option value="${x}" ${p.platform === x ? 'selected' : ''}>${PLAT[x][0]}</option>`).join('')}</select></div>
        <div><label for="ptHandle">Accountnaam</label><input type="text" id="ptHandle" maxlength="60" value="${E(p.handle || '')}" placeholder="@naam" autocapitalize="off"></div>
        <div class="vol"><label for="ptUrl">Link naar profiel</label><input type="url" id="ptUrl" value="${E(p.url || '')}" placeholder="${E(PROFIEL[p.platform] ? PROFIEL[p.platform]('naam') : 'https://')}" inputmode="url"><p class="pt-help" style="margin-top:4px">${PROFIEL[p.platform] ? 'Mag leeg blijven: met alleen de accountnaam maak ik de link zelf.' : 'Begin met https://'}</p></div>
        <div><label for="ptMail">Mailadres</label><input type="email" id="ptMail" value="${E(p.email || '')}" inputmode="email" autocapitalize="off"></div>
        <div><label for="ptVolg">Volgers</label><input type="number" id="ptVolg" min="0" value="${p.volgers ?? ''}" inputmode="numeric"></div>
        <div class="vol"><label for="ptHaak">Bekend van (komt in het bericht na "Ik kwam bij je uit door ...")</label><input type="text" id="ptHaak" maxlength="300" value="${E(p.bekend_van || '')}" placeholder="je lesideeën voor groep 8"></div>
        <div class="vol"><label for="ptNote">Notitie (alleen voor jou)</label><textarea id="ptNote" class="pt-kort" maxlength="1000">${E(p.notitie || '')}</textarea></div>
        <div><label for="ptEigen">Eigen percentage</label><input type="number" id="ptEigen" min="0" max="50" value="${p.pct ?? ''}" placeholder="standaard ${E(CFG.pct)}"></div></div>
        ${vast ? '<p class="pt-help">De code staat vast: hij is al verstuurd of gebruikt.</p>' : ''}
        <div class="pt-acts"><button type="button" class="pt-btn pri" data-pa="save">Opslaan</button>${p.status !== 'nieuw' ? '<button type="button" class="pt-btn" data-pa="nieuw">Terug naar Te doen</button>' : ''}<button type="button" class="pt-btn nee" data-pa="del">Verwijderen</button></div></details>`;
    return `<div class="pt-ed" data-pe="${p.id}">${p.notitie ? `<p class="pt-help" style="margin:0 0 10px">Notitie: ${E(p.notitie)}</p>` : ''}${tl}${wachtbox}${p.status === 'nieuw' ? voorstel : ''}${herinner}${stappen}${p.status === 'verstuurd' ? `<details class="pt-det"><summary>Bekijk je bericht</summary><div style="margin-top:8px">${voorstel}</div></details>` : ''}${welk}${reactie}${geld}${p.status === 'nee' ? '<p class="pt-help" style="margin:0">Deze leraar zei nee of is overgeslagen. De code blijft werken als iemand hem toch gebruikt.</p>' : ''}${geg}<div class="pt-msg" id="ptMsg"></div></div>`;
  }

  function nieuwForm() {
    return `<details class="pt-new" id="ptNew"><summary>+ Meester of juf toevoegen</summary>
      <div class="pt-grid"><div><label for="pnNaam">Naam (zoals in het bericht)</label><input type="text" id="pnNaam" maxlength="60" placeholder="Juf Celine"></div>
      <div><label for="pnPlat">Kanaal</label><select id="pnPlat">${Object.keys(PLAT).map(x => `<option value="${x}">${PLAT[x][0]}</option>`).join('')}</select></div>
      <div><label for="pnHandle">Accountnaam</label><input type="text" id="pnHandle" maxlength="60" placeholder="@naam" autocapitalize="off"></div>
      <div><label for="pnVolg">Volgers</label><input type="number" id="pnVolg" min="0" inputmode="numeric"></div>
      <div class="vol"><label for="pnUrl">Link naar profiel</label><input type="url" id="pnUrl" placeholder="https://www.instagram.com/naam/" inputmode="url"></div>
      <div><label for="pnMail">Mailadres (mag leeg)</label><input type="email" id="pnMail" inputmode="email" autocapitalize="off"></div>
      <div><label for="pnHaak">Bekend van (mag leeg)</label><input type="text" id="pnHaak" maxlength="300" placeholder="je lesideeën voor groep 8"></div></div>
      <div class="pt-acts"><button type="button" class="pt-btn go" data-pa="add">Toevoegen</button></div><p class="pt-help">De code maakt het systeem zelf van de naam, bijvoorbeeld JUFCELINE. Je kunt hem aanpassen tot je het bericht verstuurt.</p><div class="pt-msg" id="pnMsg"></div></details>`;
  }

  const g = id => { const el = document.getElementById(id); return el ? el.value.trim() : ''; };
  const msg = (t, k, id) => { const m = document.getElementById(id || 'ptMsg'); if (m) { m.textContent = t; m.className = 'pt-msg' + (k ? ' ' + k : ''); } };
  const FOUT = { naam: 'Vul een naam in.', email: 'Dit mailadres klopt niet.', url: 'De link moet met https:// beginnen.', code: 'De code moet 4 tot 16 letters of cijfers zijn en mag niet met KIK of KLAS beginnen.', code_bezet: 'Deze code bestaat al. Kies een andere.', code_vast: 'De code is al verstuurd of gebruikt en kan niet meer anders.', pct: 'Het percentage moet tussen 0 en 50 liggen.', waarde: 'Vul een percentage (0 tot 50) en een aantal maanden (1 tot 36) in.', forbidden: 'Je bent niet meer ingelogd als beheerder.' };
  async function kopieer(t, btn, klaar) {
    try { await navigator.clipboard.writeText(t); } catch (e) { const ta = document.createElement('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (_) {} ta.remove(); }
    if (!btn) return; const oud = btn.textContent; btn.textContent = klaar || 'Gekopieerd'; btn.classList.add('ok'); setTimeout(() => { if (btn.isConnected) { btn.textContent = oud; btn.classList.remove('ok'); } }, 1600);
  }
  // wat nu in het tekstvak staat (ook als het nog niet is opgeslagen)
  const huidig = p => { const k = kan[p.id] || (p.kanaal || (p.email && !p.url ? 'mail' : 'dm')); return { k, tekst: g('ptTxt') || (k === 'mail' ? tekstMail(p) : tekstDm(p)), ond: g('ptOnd') || onderwerp(p) }; };
  // eigen tekst alleen bewaren als hij afwijkt van de standaard
  async function bewaarTekst(p) {
    const h = huidig(p), std = h.k === 'mail' ? tpl(p).mail(p) + VOET : tpl(p).dm(p), body = { id: p.id, naam: p.naam };
    if (h.k === 'mail') { body.tekst_mail = h.tekst === std ? '' : h.tekst; body.onderwerp = h.ond === tpl(p).onderwerp ? '' : h.ond; } else body.tekst_dm = h.tekst === std ? '' : h.tekst;
    await sb.rpc('sprong_admin_partner_save', { p: body });
  }

  function bind() {
    root.onclick = async e => {
      const f = e.target.closest('[data-pf]'); if (f) { filter = f.dataset.pf; openId = null; draw(); return; }
      const pk = e.target.closest('[data-pk]'); if (pk) { kan[openId] = pk.dataset.pk; draw(); return; }
      const pc = e.target.closest('[data-pc]'); if (pc) return kopieer(pc.dataset.pc, pc, 'Gekopieerd');
      const a = e.target.closest('[data-pa]'); if (a) return actie(a.dataset.pa, a);
      const c = e.target.closest('[data-po]'); if (c) { openId = openId === +c.dataset.po ? null : +c.dataset.po; draw(); if (openId) { const el = root.querySelector(`[data-po="${openId}"]`); if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start', behavior: 'smooth' }); } }
    };
  }

  async function actie(wat, btn) {
    if (busy) return;
    const p = P.find(x => x.id === openId);
    if (wat === 'cfg') {
      busy = true; const r = await sb.rpc('sprong_admin_partner_cfg_set', { p_pct: +g('ptPct'), p_maanden: +g('ptMnd') }); busy = false;
      const f = r.error ? 'x' : r.data && r.data.error;
      if (f) return msg(FOUT[f] || 'Opslaan lukte niet.', 'bad', 'ptCfgMsg');
      await load(true); const d = root.querySelector('details.sec:last-of-type'); if (d) d.open = true; return msg('Opgeslagen.', 'ok', 'ptCfgMsg');
    }
    if (wat === 'add') {
      busy = true; btn.disabled = true;
      const r = await sb.rpc('sprong_admin_partner_save', { p: { naam: g('pnNaam'), platform: g('pnPlat'), handle: g('pnHandle').replace(/^@/, ''), url: g('pnUrl'), email: g('pnMail'), volgers: g('pnVolg'), bekend_van: g('pnHaak') } });
      busy = false; btn.disabled = false;
      const f = r.error ? 'x' : r.data && r.data.error;
      if (f) return msg(FOUT[f] || 'Toevoegen lukte niet.', 'bad', 'pnMsg');
      filter = 'nieuw'; openId = r.data.id; flash = ['Toegevoegd met code ' + r.data.code + '. Het bericht staat klaar.', 'ok']; return load(true);
    }
    if (!p) return;
    if (wat === 'go') { const h = huidig(p); await kopieer(h.tekst); bewaarTekst(p); wacht = p.id; const u = profiel(p); if (u) window.open(u, '_blank', 'noopener'); draw(); return; }
    if (wat === 'nogniet') { wacht = null; draw(); return; }
    if (wat === 'copyherinnering') return kopieer(herinnering(p), btn, 'Gekopieerd');
    if (wat === 'goherinnering') { await kopieer(herinnering(p), btn, 'Gekopieerd'); const u = profiel(p); if (u) window.open(u, '_blank', 'noopener'); return; }
    if (wat === 'copy') { const h = huidig(p); await kopieer(h.k === 'mail' ? h.tekst : h.tekst, btn, 'Gekopieerd'); bewaarTekst(p); return; }
    if (wat === 'mailto') { const h = huidig(p); bewaarTekst(p); location.href = `mailto:${encodeURIComponent(p.email).replace('%40', '@')}?subject=${encodeURIComponent(h.ond)}&body=${encodeURIComponent(h.tekst)}`; return; }
    if (wat === 'copywelkom') return kopieer(welkom(p), btn, 'Gekopieerd');
    if (wat === 'copyreactie') return kopieer(vraagReactie(p), btn, 'Gekopieerd');
    busy = true; btn.disabled = true; let r = null, ok = '';
    try {
      if (wat === 'sent') { wacht = null; const h = huidig(p); await bewaarTekst(p); r = await sb.rpc('sprong_admin_partner_status', { p_id: p.id, p_status: 'verstuurd', p_kanaal: h.k }); ok = 'Staat bij Verstuurd.'; if (!r.error && !(r.data && r.data.error)) { openId = null; } }
      else if (['gereageerd', 'partner', 'nee', 'nieuw', 'reactie_gevraagd', 'herinnerd'].includes(wat)) {
        if (wat === 'nee' && p.status !== 'nieuw' && !confirm(p.naam + ' op Nee zetten?')) return;
        r = await sb.rpc('sprong_admin_partner_status', { p_id: p.id, p_status: wat, p_kanaal: null });
        if (!r.error && !(r.data && r.data.error) && wat !== 'reactie_gevraagd' && wat !== 'herinnerd') { filter = wat; if (wat === 'nee' || wat === 'nieuw') openId = wat === 'nieuw' ? p.id : null; }
        ok = { partner: p.naam + ' is nu partner. Maak de klaspas en stuur het welkomstbericht.', gereageerd: 'Staat bij Reactie.', reactie_gevraagd: 'Genoteerd.', herinnerd: 'Herinnering genoteerd. Daarna laat je het rusten.' }[wat] || '';
      }
      else if (wat === 'klaspas') { r = await sb.rpc('sprong_admin_partner_klaspas', { p_id: p.id }); ok = 'Klaspas gemaakt. Hij staat nu in het welkomstbericht.'; }
      else if (wat === 'uitbetaald') { if (!confirm(`${eur(p.tegoed)} aan ${p.naam} als uitbetaald markeren? Doe dit pas als het geld echt is overgemaakt.`)) return; r = await sb.rpc('sprong_admin_partner_uitbetaald', { p_id: p.id }); ok = 'Gemarkeerd als uitbetaald.'; }
      else if (wat === 'save') { r = await sb.rpc('sprong_admin_partner_save', { p: { id: p.id, naam: g('ptNaam'), code: document.getElementById('ptCode').disabled ? '' : g('ptCode'), platform: g('ptPlat'), handle: g('ptHandle').replace(/^@/, ''), url: g('ptUrl'), email: g('ptMail'), volgers: g('ptVolg'), bekend_van: g('ptHaak'), notitie: g('ptNote'), pct: g('ptEigen') } }); ok = 'Opgeslagen.'; }
      else if (wat === 'del') { if (!confirm(p.naam + ' verwijderen uit de lijst?')) return; r = await sb.rpc('sprong_admin_partner_delete', { p_id: p.id }); if (!r.error && !(r.data && r.data.error)) openId = null; ok = ''; }
      const f = r && (r.error ? 'x' : r.data && r.data.error);
      if (f) return msg(FOUT[f] || 'Dat lukte niet. Probeer het opnieuw.', 'bad');
      if (ok) flash = [ok, 'ok'];
      await load(true);
    } finally { busy = false; if (btn.isConnected) btn.disabled = false; }
  }

  window.TKPartners = { show };
})();
