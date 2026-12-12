/* Toetskikker beheer: cijfers over site, app, kinderen, geld en reviews. */
(function () {
  // ?eigen: dit apparaat (bijvoorbeeld de tablet van je kind) telt vanaf nu niet mee in de cijfers
  try { if (/[?&]eigen\b/.test(location.search)) { localStorage.setItem('tk_nostat', '1'); localStorage.removeItem('tk_stat_self'); addEventListener('DOMContentLoaded', () => { const d = document.createElement('div'); d.setAttribute('role', 'status'); d.style.cssText = 'position:fixed;left:12px;right:12px;top:12px;z-index:99;background:#17964A;color:#fff;border-radius:16px;padding:14px 16px;font:800 16px Nunito,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.2)'; d.textContent = 'Klaar: dit apparaat telt niet meer mee in de cijfers. Je hoeft hier niet in te loggen.'; document.body.appendChild(d); setTimeout(() => d.remove(), 8000); }); } } catch (e) {}
  const sb = supabase.createClient('https://kkigybjlqkebbcwziqae.supabase.co', 'sb_publishable_WAt4lMh8TB8kU1tTePtjLg_LMV0SvIM', { auth: { persistSession: true, autoRefreshToken: true } });
  const $ = s => document.querySelector(s), main = $('#main');
  const E = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nf = n => (+n || 0).toLocaleString('nl-NL');
  const eur = n => '€' + (+n || 0).toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pct = (a, b) => b ? Math.round(a / b * 100) + '%' : '–';
  const LOWN = 20; // onder dit aantal geen percentage: dat zegt nog niets
  let days = 1, timer = null, lastLive = 0;
  const selfOff = () => { try { return !!localStorage.getItem('tk_nostat'); } catch (e) { return false; } };
  const since = v => v ? new Date(v).toLocaleString('nl-NL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';

  const PAGE = { '/': 'Homepage', '/app/': 'App', '/groep-7/': 'Groep 7', '/groep-8/': 'Groep 8', '/doorstroomtoets/': 'Doorstroomtoets', '/leraren/': 'Leraren', '/oefenen/': 'Uitleg' };
  const EV = { groep_gekozen: 'Groep gekozen bij kikker maken', eerste_intro: 'Eerste sprong: uitleg gezien', eerste_start: 'Eerste sprong: op Start getikt', start_eerste: 'Eerste sprong gestart', klaar_eerste: 'Eerste sprong afgemaakt', gratis_demo: 'Gratis-pagina: demo gespeeld', gratis_balk_zien: 'Gratis-pagina: app-balk gezien', gratis_passen_open: 'Gratis-pagina: passen bekeken',  kid_new: 'Kind aangemaakt', round_done: 'Sprong afgerond', instap_done: 'Instaptoets gedaan', proef_done: 'Proeftoets gedaan', signup: 'Account aangemaakt', spellen: 'Spellen geopend', verkeer: 'Verkeersexamen geopend', install: 'App geïnstalleerd', mini_start: 'Mini-sprong gestart (site)', mini_done: 'Mini-sprong afgemaakt (site)', 'pay_maand': 'Betalen: maandpas', 'pay_toetspas': 'Betalen: toetspas', 'pay_jaar': 'Betalen: jaarpas', 'pay_cadeau': 'Betalen: cadeaubon', sub_start: 'Abonnement gestart', sub_pause: 'Abonnement gepauzeerd', sub_cancel: 'Abonnement opgezegd', sub_resume: 'Abonnement hervat', gift_redeem: 'Cadeaubon ingewisseld', lid_zien: 'Lid worden bekeken', join_klik: 'Word lid getikt', akkoord_mist: 'Akkoord vergeten', koop_klik_jaar: 'Jaarpas getikt', koop_klik_toetspas: 'Toetspas getikt', koop_klik_extra: 'Uitbreiding getikt', proef_dag5: 'Proefweek dag 5 bereikt', proef_voorbij: 'Proefweek voorbij' };
  const nice = n => { if (PAGE[n]) return PAGE[n]; const seg = String(n || '').split('/').filter(Boolean).pop() || String(n || ''); const t = seg.replace(/-/g, ' ').trim(); return t ? t.charAt(0).toUpperCase() + t.slice(1) : n; };
  const SUB = { rekenen: 'Rekenen', taal: 'Taal', lezen: 'Lezen', proef: 'Proeftoets', instap: 'Instaptoets', tafels: 'Tafels', brugklas: 'Brugklas', zomer: 'Zomer', fout: 'Lastige vragen', thema: 'Maandthema' };

  // ---------- tweestapsverificatie (TOTP) ----------
  let MFA_SKIP = false;
  async function mfa(msg) {
    $('#seg').hidden = true; const tn = $('#tabs'); if (tn) tn.hidden = true;
    main.innerHTML = '<div class="login"><div class="sk" aria-label="Laden"></div></div>';
    const { data: fl } = await sb.auth.mfa.listFactors();
    const all = (fl && fl.all) || [], ok = all.find(f => f.factor_type === 'totp' && f.status === 'verified');
    const box = main.querySelector('.login');
    const codeForm = (title, intro, extra) => `<h2 style="margin-top:0">${title}</h2>${intro}${extra || ''}
      <label for="mc">Code van 6 cijfers</label><input id="mc" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required style="font:800 24px/1 'Baloo 2',Nunito,sans-serif;letter-spacing:6px;text-align:center">
      <button class="btn" id="mgo">Bevestigen</button><div class="msg" id="mm" role="status">${E(msg || '')}</div>`;
    const verify = async fid => {
      const v = ($('#mc').value || '').replace(/\D/g, ''); if (v.length !== 6) { $('#mm').textContent = 'Vul de 6 cijfers in.'; return; }
      $('#mgo').disabled = true; $('#mm').textContent = 'Controleren...';
      const { error } = await sb.auth.mfa.challengeAndVerify({ factorId: fid, code: v });
      $('#mgo').disabled = false;
      if (error) { $('#mm').textContent = 'Deze code klopt niet of is verlopen. Probeer de nieuwe code.'; $('#mc').select(); return; }
      start();
    };
    if (ok) {
      box.innerHTML = codeForm('Code invullen', '<p class="empty">Open je app voor codes (bijvoorbeeld Google Authenticator) en vul de code voor Toetskikker in.</p>');
      $('#mgo').onclick = () => verify(ok.id); $('#mc').onkeydown = e => { if (e.key === 'Enter') verify(ok.id); }; $('#mc').focus();
      return;
    }
    // nog niet ingesteld: oude, half ingestelde pogingen opruimen en een nieuwe maken
    for (const f of all.filter(f => f.status !== 'verified')) { try { await sb.auth.mfa.unenroll({ factorId: f.id }); } catch (e) {} }
    const { data: en, error } = await sb.auth.mfa.enroll({ factorType: 'totp', friendlyName: 'Toetskikker beheer ' + new Date().toISOString().slice(0, 10) });
    if (error || !en) {
      const { data: tmp } = await sb.rpc('sprong_is_admin');
      box.innerHTML = '<h2 style="margin-top:0">Tweestapsverificatie</h2><p>Instellen lukte nu niet. Ververs de pagina en probeer het opnieuw.</p>' + (tmp === true ? '<p class="empty">Je kunt tot 10 december nog zonder. Daarna is de code verplicht.</p><button class="btn" id="mskip">Nu even zonder verder</button>' : '');
      const sk = $('#mskip'); if (sk) sk.onclick = () => { MFA_SKIP = true; start(); };
      return;
    }
    const qr = String(en.totp.qr_code || ''), ci = qr.indexOf(','), safeQr = /^data:image\/svg\+xml/.test(qr) && ci > 0 ? 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(decodeURIComponent(qr.slice(ci + 1).replace(/%(?![0-9A-Fa-f]{2})/g, '%25'))) : '';
    box.innerHTML = codeForm('Beheer extra beveiligen', `<p class="empty">Eenmalig instellen. Daarna vraagt beheer bij inloggen om een code uit je telefoon. Zo kan niemand erin met alleen je wachtwoord.</p>
      <ol class="mfasteps"><li>Installeer een app voor codes, bijvoorbeeld <b>Google Authenticator</b> of <b>Microsoft Authenticator</b>.</li><li>Scan deze QR-code met die app.</li><li>Vul de code in die de app laat zien.</li></ol>
      ${safeQr ? `<img class="mfaqr" src="${E(safeQr)}" alt="QR-code om te scannen" width="200" height="200">` : ''}
      <details class="more"><summary>Scannen lukt niet? Typ deze sleutel over</summary><p class="mfakey" style="user-select:all">${E(en.totp.secret)}</p></details>
      <p class="empty note">Bewaar deze sleutel in je wachtwoordmanager. Ben je je telefoon kwijt, dan kom je daarmee weer binnen.</p>`);
    $('#mgo').onclick = () => verify(en.id); $('#mc').onkeydown = e => { if (e.key === 'Enter') verify(en.id); };
  }
  function login(msg) {
    $('#seg').hidden = true; $('#out').hidden = true; { const cg = $('#cfg'); if (cg) cg.hidden = true; } const tn = $('#tabs'); if (tn) tn.hidden = true;
    main.innerHTML = `<form class="login" id="lf"><h2 style="margin-top:0">Inloggen voor beheer</h2><p class="empty">Gebruik je ouderaccount van Toetskikker.</p>
      <label for="em">E-mail</label><input id="em" type="email" autocomplete="email" required><label for="pw">Wachtwoord</label><input id="pw" type="password" autocomplete="current-password" required>
      <button class="btn">Inloggen</button><div class="msg" id="lm">${E(msg || '')}</div></form>`;
    $('#lf').onsubmit = async e => { e.preventDefault(); const { error } = await sb.auth.signInWithPassword({ email: $('#em').value.trim(), password: $('#pw').value }); if (error) { $('#lm').textContent = 'Inloggen lukt niet. Klopt je e-mail en wachtwoord?'; return; } start(); };
  }

  function claim() {
    const tn = $('#tabs'); if (tn) tn.hidden = true;
    main.innerHTML = `<div class="login"><h2 style="margin-top:0">Geen toegang</h2><p>Dit deel is alleen voor de beheerder van Toetskikker.</p><p><a href="/app/">Terug naar de app</a></p></div>`;
  }

  const bars = (rows, label, val, fmt = nf, max) => {
    if (!rows || !rows.length) return '<p class="empty">Nog geen gegevens.</p>';
    const m = max || Math.max(...rows.map(r => +r[val] || 0), 1);
    return '<div class="bars">' + rows.map(r => `<div class="bar"><span class="t" title="${E(label(r))}"><i style="width:${Math.max(2, (+r[val] || 0) / m * 100)}%"></i>${E(label(r))}</span><b>${fmt(r[val])}</b></div>`).join('') + '</div>';
  };

  function chart(rows) {
    if (!rows || !rows.length) return '';
    const W = window.innerWidth < 640 ? 340 : 760, H = 220, P = { l: 34, r: 12, t: 16, b: 26 };
    const mx = Math.max(4, ...rows.map(r => Math.max(r.bezoekers, r.app, r.sprongen)));
    const x = i => P.l + (rows.length === 1 ? (W - P.l - P.r) / 2 : i * (W - P.l - P.r) / (rows.length - 1));
    const y = v => H - P.b - v / mx * (H - P.t - P.b);
    const line = (k, c) => `<polyline fill="none" stroke="${c}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${rows.map((r, i) => x(i) + ',' + y(r[k])).join(' ')}"/>`;
    const bw = Math.max(2, (W - P.l - P.r) / rows.length * .55);
    const grid = [0, .5, 1].map(f => `<line x1="${P.l}" x2="${W - P.r}" y1="${y(mx * f)}" y2="${y(mx * f)}" stroke="#ECE7DC"/><text x="${P.l - 6}" y="${y(mx * f) + 4}" text-anchor="end" font-size="13" fill="#8A9BA0">${Math.round(mx * f)}</text>`).join('');
    const step = Math.ceil(rows.length / (W < 400 ? 4 : 8));
    const showL = i => i === rows.length - 1 || (i % step === 0 && rows.length - 1 - i >= Math.max(1, step * .6));
    const xl = rows.map((r, i) => !showL(i) ? '' : `<text x="${x(i)}" y="${H - 8}" text-anchor="${i === rows.length - 1 && rows.length > 2 ? 'end' : i === 0 && rows.length > 2 ? 'start' : 'middle'}" font-size="13" fill="#8A9BA0">${new Date(r.dag).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' })}</text>`).join('');
    const sp = rows.map((r, i) => `<rect x="${x(i) - bw / 2}" y="${y(r.sprongen)}" width="${bw}" height="${H - P.b - y(r.sprongen)}" rx="2" fill="#FFC531" opacity=".55"><title>${r.dag}: ${r.sprongen} sprongen</title></rect>`).join('');
    const pts = rows.map((r, i) => [x(i), y(r.bezoekers)]), base = H - P.b;
    const area = rows.length > 1 ? `<path d="M${pts[0][0]},${base} ${pts.map(p => 'L' + p[0] + ',' + p[1]).join(' ')} L${pts[pts.length - 1][0]},${base}Z" fill="url(#ga)"/>` : '';
    const dots = rows.map((r, i) => `<circle cx="${x(i)}" cy="${y(r.bezoekers)}" r="3" fill="#0B4A57"><title>${r.dag}: ${r.bezoekers} bezoekers, ${r.app} in de app</title></circle>`).join('');
    const last = rows[rows.length - 1], lx = x(rows.length - 1), ly = y(last.bezoekers);
    const tip = `<circle cx="${lx}" cy="${ly}" r="7" fill="#0B4A57" opacity=".15"/><text x="${lx}" y="${Math.max(11, ly - 11)}" text-anchor="${rows.length > 1 ? 'end' : 'middle'}" font-size="13" font-weight="800" fill="#0B4A57">${last.bezoekers}</text>`;
    const filled = rows.filter(r => r.bezoekers || r.app || r.sprongen).length;
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bezoekers, app en sprongen per dag"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B4A57" stop-opacity=".22"/><stop offset="1" stop-color="#0B4A57" stop-opacity="0"/></linearGradient></defs>${grid}${sp}${area}${line('app', '#17964A')}${line('bezoekers', '#0B4A57')}${dots}${tip}${xl}</svg>
      <div class="legend"><span><i style="background:#0B4A57"></i>Bezoekers</span><span><i style="background:#17964A"></i>In de app</span><span><i style="background:#FFC531"></i>Sprongen</span></div>${filled < 3 ? '<p class="empty note">Nog maar weinig dagen met bezoek. De lijn wordt rustiger zodra er meer data is.</p>' : ''}`;
  }

  // ---------- staat, tabs, meldingen op de tabs ----------
  const TABS = ['vandaag', 'gebruik', 'mensen', 'scholen', 'geld'];
  const ALLE = [...TABS, 'mails', 'partners', 'beheer']; // mails valt onder Mensen, partners onder Scholen, beheer (Instellingen) zit achter het tandwiel
  const OUDER = { mails: 'mensen', partners: 'scholen' };
  const LBL = { vandaag: 'Vandaag', gebruik: 'Gebruik', mensen: 'Mensen', scholen: 'Scholen', geld: 'Geld', mails: 'Mails', partners: 'Partners', beheer: 'Instellingen' };
  const ICON = {
    vandaag: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    gebruik: '<path d="M5 20v-8M12 20V4M19 20v-6"/>',
    mensen: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3c2.2.7 3.5 2.6 3.5 5.7"/>',
    geld: '<path d="M17.5 6.5a6.5 6.5 0 1 0 0 11M4.5 10h9M4.5 14h9"/>',
    mails: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/>',
    scholen: '<path d="M3 10.5L12 5l9 5.5"/><path d="M5.5 9.5V19h13V9.5"/><path d="M10 19v-4.5h4V19"/>',
    beheer: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>',
  };
  const reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches);
  let tab = ALLE.includes((location.hash || '').slice(1)) ? location.hash.slice(1) : 'vandaag';
  let S = null, PREV = null, ACCALL = null, accP = null;
  const SIG = { fail: 0, fb: 0, rev: 0, herr: 0, teach: 0, use: null, scTodo: 0, scTerug: 0, scRea: 0, scKlik: 0, scSent: 0 };

  function nav() {
    let n = $('#tabs'); if (n) return n;
    n = document.createElement('nav'); n.id = 'tabs'; n.setAttribute('role', 'tablist'); n.setAttribute('aria-label', 'Onderdelen van beheer');
    n.innerHTML = TABS.map(t => `<button type="button" role="tab" data-t="${t}" aria-selected="${t === tab}"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[t]}</svg></span><span class="tl">${LBL[t]}</span><i class="nb" hidden></i></button>`).join('');
    n.onclick = e => { const b = e.target.closest('button[data-t]'); if (b) setTab(b.dataset.t, true); };
    document.body.insertBefore(n, main); return n;
  }
  // alleen ophalen wat je ziet: elke tab laadt zijn eigen gegevens bij de eerste keer openen
  const LZ = new Set();
  const LAZY = { gebruik: () => [loadUse(), loadItems(), loadHerh(), loadDl(), loadLinks()], mensen: () => [loadAcc(), loadPv(), loadKikkers(), loadKids(), loadKlaspassen(), cfgOnce()], geld: () => [geldOnce(), window.TKMails && TKMails.facturen($('#factBox'), sb)], mails: () => [window.TKMails && TKMails.show($('#mailsRoot'), sb, 'mails')], scholen: () => [window.TKMails && TKMails.show($('#scholenRoot'), sb, 'scholen')], partners: () => [window.TKPartners && TKPartners.show($('#partnersRoot'), sb)], beheer: () => [loadLog(), loadAdmins(), cfgOnce(), geldOnce()] };
  let cfgP = null, geldP = null;
  const cfgOnce = () => cfgP || (cfgP = loadReviewCfg().finally(() => setTimeout(() => { cfgP = null; }, 0)));
  const geldOnce = () => geldP || (geldP = loadGeldExtra().finally(() => setTimeout(() => { geldP = null; }, 0)));
  function lazy(t) { if (!LAZY[t] || LZ.has(t)) return; LZ.add(t); LAZY[t](); }
  function setTab(t, scroll) {
    if (!ALLE.includes(t)) t = 'vandaag';
    // Mails en Scholen delen één module: steeds opnieuw tekenen in het scherm dat je opent
    if (t === 'mails' || t === 'scholen' || t === 'partners') LZ.delete(t);
    tab = t; lazy(t); try { history.replaceState(null, '', '#' + t); } catch (e) {}
    document.querySelectorAll('#tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.t === (OUDER[t] || t)));
    document.querySelectorAll('.msub button').forEach(b => b.setAttribute('aria-pressed', b.dataset.st === t));
    const cg = $('#cfg'); if (cg) cg.setAttribute('aria-pressed', t === 'beheer');
    document.querySelectorAll('.pane').forEach(p => { p.hidden = p.dataset.pane !== t; });
    const sg = $('#seg'); if (sg) sg.classList.toggle('off', t === 'mensen' || t === 'beheer' || t === 'geld' || t === 'mails' || t === 'scholen' || t === 'partners');
    if (scroll) window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }
  const BT = { mensen: ['fb'], scholen: ['scTodo', 'scTerug'], geld: ['fail', 'rev', 'herr'] };
  function badges() {
    document.querySelectorAll('#tabs button').forEach(b => {
      const keys = BT[b.dataset.t], i = b.querySelector('.nb'); if (!keys || !i) return;
      const n = keys.reduce((t, x) => t + (SIG[x] || 0), 0); i.hidden = !n; i.textContent = n > 9 ? '9+' : n;
    });
  }

  // ---------- eigen en testaccounts apart houden ----------
  const lsGet = k => { try { return JSON.parse(localStorage.getItem(k) || '[]'); } catch (e) { return []; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const INTERN_RE = /@bouwmijnshop\.nl$|^davitsio@gmail\.com$/i;
  const isIntern = em => { em = String(em || '').toLowerCase(); if (lsGet('tk_intern_not').includes(em)) return false; return INTERN_RE.test(em) || lsGet('tk_intern_extra').includes(em); };
  const setIntern = (em, on) => {
    em = String(em || '').toLowerCase();
    const ex = lsGet('tk_intern_extra').filter(v => v !== em), no = lsGet('tk_intern_not').filter(v => v !== em);
    if (on) ex.push(em); else no.push(em);
    lsSet('tk_intern_extra', ex); lsSet('tk_intern_not', no);
  };
  const internKidSet = () => { const s = new Set(); (ACCALL || []).forEach(a => { if (isIntern(a.email)) (a.kids || []).forEach(n => s.add(String(n).toLowerCase())); }); return s; };
  const kidIntern = n => /^testkikker$/i.test(n) || internKidSet().has(String(n).toLowerCase());
  const accAll = force => { if (force || !accP) accP = sb.rpc('sprong_admin_accounts', { p_q: '' }).then(r => (ACCALL = (r.data && r.data.lijst) || [])); return accP; };
  function internStats() {
    if (!S || !ACCALL) return;
    const ia = ACCALL.filter(a => isIntern(a.email)).length, ik = internKidSet().size;
    const ea = $('#kAccReal'); if (ea) ea.textContent = ` · ${Math.max(0, S.accounts.totaal - ia)} echt`;
    const ek = $('#kKidReal'); if (ek) ek.textContent = ` · ${Math.max(0, S.kinderen.totaal - ik)} echt`;
    renderTips();
  }

  // ---------- pijltjes en tellers ----------
  const trend = (cur, prev, fmt) => {
    if (prev == null || cur == null || isNaN(prev) || isNaN(cur)) return '';
    if (days === 1) return ` <em class="tr nt" title="Gisteren, hele dag">gisteren ${(fmt || nf)(prev)}</em>`;
    const d = cur - prev;
    if (!d) return ` <em class="tr nt">gelijk aan ervoor</em>`;
    if (!prev) return ` <em class="tr up">▲ nieuw</em>`;
    return ` <em class="tr ${d > 0 ? 'up' : 'dn'}" title="Ten opzichte van de ${days} dagen ervoor">${d > 0 ? '▲' : '▼'} ${Math.abs(Math.round(d / prev * 100))}%</em>`;
  };
  function countUp(el) {
    const to = +el.dataset.n, eurm = el.dataset.f === 'eur', plus = el.dataset.plus ? '+' : '', fm = eurm ? eur : nf;
    if (reduce || !isFinite(to) || !to) return;
    const t0 = performance.now(), D = 700;
    const stepf = t => { const p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 3); el.textContent = plus + fm(eurm ? to * e : Math.round(to * e)); if (p < 1) requestAnimationFrame(stepf); };
    requestAnimationFrame(stepf);
  }

  let DONE = new Set(); const doneLoad = () => sb.rpc('sprong_admin_done_list').then(r => { DONE = new Set(((r && r.data) || []).map(x => x.kind + ':' + x.ref)); }).catch(() => {});
  const deelUrl = c => 'https://toetskikker.nl/klas/?c=' + encodeURIComponent(c.code) + '&n=' + encodeURIComponent(c.name || '');
  const leegKl = kl => { const lg = (kl || []).filter(c => !(c.leerlingen || []).length); return lg.length ? lg : (kl || []); };
  const codeBody = (naam, kl) => {
    const vn = String(naam || '').trim().split(/\s+/)[0], ks = leegKl(kl);
    return `Hoi${vn && !vn.includes('@') ? ' ' + vn : ''},\n\nTop dat ${ks.length === 1 ? 'je klas ' + ks[0].name + ' in Toetskikker staat' : 'je klassen in Toetskikker staan'}! Er zitten nog geen leerlingen in. Die komen erbij zodra ouders meedoen.\n\nIk heb het bericht voor de ouders al voor je klaargezet, met de klascode erin. Tik op de knop hieronder. Daar kopieer je het met één tik, of stuur je het meteen door via WhatsApp of mail.\n\n` + (ks.length > 1 ? ks.map(c => `[Bericht voor ${c.name}](${deelUrl(c)})`).join('\n\n') + '\n\n' : '') + `Wil je dat ouders 14 dagen gratis alles kunnen gebruiken? Antwoord op deze mail, dan maak ik een klaspas voor je.\n\nGroet, Michael`;
  };
  const TIPBODY = 'Hoi,\n\nLeuk dat je een leraaraccount hebt bij Toetskikker. Een klas maken duurt een minuut:\n\n1. Open toetskikker.nl/app en log in.\n2. Ga naar Account en maak een klas aan.\n3. Deel de klascode met de ouders. Zij koppelen hun kind zelf.\n\nDaarna zie je per leerling wat goed gaat en wat nog lastig is, en krijg je elke zondag een kort overzicht. Het is gratis. Ook handig: de gratis digibordspellen op toetskikker.nl/digibord.\n\nVragen? Antwoord gewoon op deze mail.\n\nGroet,\nMichael\nToetskikker';
  function composeMail(to, subject, body, kind, kn) {
    const old = document.getElementById('mcMod'); if (old) old.remove();
    const d = document.createElement('div'); d.id = 'mcMod'; d.className = 'mcbg';
    d.innerHTML = `<div class="mcbox" role="dialog" aria-modal="true" aria-label="Mail versturen"><div class="mchd"><b>Mail versturen</b><button type="button" class="mcx" aria-label="Sluiten">✕</button></div><div class="mcl">Aan</div><div class="mcto">${to.map(e => `<span>${E(e)}</span>`).join('')}</div><label class="mcl" for="mcS">Onderwerp</label><input id="mcS" class="mcin" maxlength="140" value="${E(subject)}"><label class="mcl" for="mcB">Bericht</label><textarea id="mcB" class="mcin" rows="12">${E(body)}</textarea>${kn ? `<p class="mcknop"><span>Knop in de mail</span><b>${E(kn.knop)}</b><a href="${E(kn.link)}" target="_blank" rel="noopener">Bekijk</a></p>` : ''}<p class="mcnote">De mail gaat vanaf Toetskikker in onze eigen opmaak. Antwoorden komen binnen op hallo@toetskikker.nl.</p><div class="mcact"><button type="button" class="mcgo">Versturen</button><button type="button" class="mcno">Annuleren</button></div></div>`;
    document.body.appendChild(d);
    const close = () => d.remove();
    d.querySelector('.mcx').onclick = close; d.querySelector('.mcno').onclick = close; d.onclick = e => { if (e.target === d) close(); };
    d.querySelector('.mcgo').onclick = async ev => {
      const b = ev.currentTarget, sj = d.querySelector('#mcS').value.trim(), bd = d.querySelector('#mcB').value.trim();
      if (!sj || !bd) { alertMsg('Vul een onderwerp en een bericht in.'); return; }
      b.disabled = true; b.textContent = 'Versturen...';
      const { data, error } = await sb.functions.invoke('sprong-admin-mail', { body: { to, subject: sj, body: bd, ...(kn || {}) } });
      const res = (data && data.res) || {}; const ok = to.filter(e => res[e] === 'verstuurd');
      if (error || !ok.length) { b.disabled = false; b.textContent = 'Versturen'; alertMsg('Versturen lukte niet. Probeer het nog eens.'); return; }
      await Promise.all(ok.map(e => sb.rpc('sprong_admin_done_set', { p_kind: kind, p_ref: e, p_how: 'gemaild' })));
      ok.forEach(e => DONE.add(kind + ':' + e.toLowerCase()));
      close(); alertMsg(ok.length === to.length ? 'Verstuurd. De taak is afgevinkt.' : `${ok.length} van ${to.length} verstuurd.`); renderTips(); try { loadAcc(); } catch (e) { }
    };
    setTimeout(() => { const t = d.querySelector('#mcB'); if (t) t.focus(); }, 60);
  }
  const alertMsg = t => { let n = document.getElementById('mcToast'); if (!n) { n = document.createElement('div'); n.id = 'mcToast'; n.className = 'mctoast'; document.body.appendChild(n); } n.textContent = t; n.classList.add('on'); clearTimeout(n._t); n._t = setTimeout(() => n.classList.remove('on'), 3200); };
  const tipMail = () => {
    const to = (SIG.teachMail || []);
    const body = 'Hoi,\n\nLeuk dat je een leraaraccount hebt bij Toetskikker. Een klas maken duurt een minuut:\n\n1. Open toetskikker.nl/app en log in.\n2. Ga naar Account en maak een klas aan.\n3. Deel de klascode met de ouders. Zij koppelen hun kind zelf.\n\nDaarna zie je per leerling wat goed gaat en wat nog lastig is, en krijg je elke zondag een kort overzicht. Het is gratis. Ook handig: de gratis digibordspellen op toetskikker.nl/digibord.\n\nVragen? Antwoord gewoon op deze mail.\n\nGroet,\nMichael\nToetskikker';
    return 'mailto:' + (to.length === 1 ? encodeURIComponent(to[0]) : '') + '?' + (to.length > 1 ? 'bcc=' + encodeURIComponent(to.join(',')) + '&' : '') + 'subject=' + encodeURIComponent('Je klas in Toetskikker: zo werkt het') + '&body=' + encodeURIComponent(body);
  };
  // ---------- scholen: wat wacht er op jou ----------
  async function loadScholenSig() {
    try {
      const r = await sb.rpc('sprong_admin_scholen'); const L = (r.data && r.data.lijst) || [];
      const recent = d => d && Date.now() - new Date(d) < 3 * 864e5;
      SIG.scTodo = L.filter(x => x.status === 'concept').length;
      SIG.scTerug = L.filter(x => x.status === 'teruggestuurd').length;
      SIG.scRea = L.filter(x => x.antwoord === 'reactie' && recent(x.bezorging_at)).length;
      SIG.scSent = L.filter(x => ['verstuurd', 'teruggestuurd'].includes(x.status)).length;
      SIG.scKlik = L.filter(x => +x.klik > 0).length;
      badges(); renderTips();
    } catch (e) { }
  }
  // ---------- wat valt op ----------
  const openTeach = () => (SIG.teachMail || []).filter(e => !DONE.has('leraar_zonder_klas:' + String(e).toLowerCase()));
  function renderTips() {
    const el = $('#tipsBox'); if (!el || !S) return; const s = S, L = [];
    const add = (lv, t) => L.push({ lv, t });
    const n1 = (n, een, meer) => n === 1 ? een : meer;
    if (SIG.fail) add('bad', `${SIG.fail} ${n1(SIG.fail, 'betaling is', 'betalingen zijn')} mislukt. Zie de kaart hieronder.`);
    if (SIG.herr) add('bad', `${SIG.herr} ${n1(SIG.herr, 'herroeping is', 'herroepingen zijn')} nog niet terugbetaald (tab Geld).`);
    if (SIG.rev) add('warn', `${SIG.rev} ${n1(SIG.rev, 'review wacht', 'reviews wachten')} op goedkeuring (tab Mensen).`);
    if (SIG.scTerug) add('warn', `${SIG.scTerug} ${n1(SIG.scTerug, 'schoolmail kwam', 'schoolmails kwamen')} niet aan (tab Scholen).`);
    if (SIG.scTodo) add('warn', `${SIG.scTodo} ${n1(SIG.scTodo, 'school wacht', 'scholen wachten')} op je ja of nee (tab Scholen).`);
    if (SIG.scSent >= 5) add(SIG.scKlik ? 'ok' : 'info', SIG.scKlik ? `${SIG.scKlik} van ${SIG.scSent} gemailde scholen klikten door.` : `Nog geen klik van de ${SIG.scSent} gemailde scholen. De versies wisselen vanzelf om te leren wat werkt.`);
    if (SIG.fb) add('warn', `${SIG.fb} ${n1(SIG.fb, 'bericht van ouders staat', 'berichten van ouders staan')} open (tab Mensen).`);
    if (ACCALL) { const real = Math.max(0, s.accounts.totaal - ACCALL.filter(a => isIntern(a.email)).length); if (!real) add('info', `Nog geen echte accounts. De ${nf(s.accounts.totaal)} bestaande zijn van jou of van tests.`); }
    const mob = (s.apparaten || []).find(a => a.dev === 'mobiel'), tot = (s.apparaten || []).reduce((a, b) => a + b.n, 0);
    if (mob && tot > 20 && mob.n / tot > .6) add('info', `${pct(mob.n, tot)} komt op een telefoon. Check nieuwe dingen altijd eerst op mobiel.`);
    if (s.oefenen && s.oefenen.antwoorden > 50 && s.oefenen.gokken / s.oefenen.antwoorden > .15) add('info', 'Veel snelle antwoorden. Kinderen gokken vaak; misschien zijn de vragen te moeilijk of de beloning te snel.');
    if (s.lastig && s.lastig[0] && s.lastig[0].goed < 50) add('info', `Lastigste onderdeel: ${s.lastig[0].skill} (${s.lastig[0].goed}% goed). Er is uitleg en een filmpje; kijk of de vragen niet te moeilijk zijn.`);
    if (days === 1 && s.today && s.today.bezoekers < 10 && new Date().getHours() >= 18) add('info', `Rustig: ${s.today.bezoekers} ${n1(s.today.bezoekers, 'bezoeker', 'bezoekers')} vandaag.`);
    if (PREV && days > 1 && PREV.spr != null && s.oefenen && s.oefenen.sprongen > PREV.spr) add('ok', `Sprongen: ${nf(s.oefenen.sprongen - PREV.spr)} meer dan de ${days} dagen ervoor.`);
    const bezig = !!(SIG.fail || SIG.herr || SIG.fb || SIG.rev || SIG.scTerug || SIG.scTodo || SIG.scRea || openTeach().length);
    if (!L.some(x => x.lv === 'bad' || x.lv === 'warn') && !bezig) add('ok', 'Niets mislukt en niets dat op jou wacht.');
    const ord = { bad: 0, warn: 1, info: 2, ok: 3 };
    L.sort((a, b) => ord[a.lv] - ord[b.lv]);
    const lz = s.lastig && s.lastig[0];
    const dag = new Date().toLocaleDateString('sv-SE');
    const C = [];
    if (SIG.fail) C.push(['fail', 'Kijk naar de mislukte betaling hieronder.', null]);
    if (SIG.herr) C.push(['herr', 'Betaal de herroeping terug.', 'geld']);
    if (SIG.scTerug) C.push(['scterug', `${SIG.scTerug === 1 ? 'Een mail aan een school kwam' : SIG.scTerug + ' mails aan scholen kwamen'} niet aan. Zoek een ander adres.`, 'scholen']);
    if (SIG.scRea) C.push(['screa', `${SIG.scRea === 1 ? 'Een school heeft' : SIG.scRea + ' scholen hebben'} gereageerd. Antwoord vanuit hallo@toetskikker.nl.`, 'scholen']);
    if (SIG.scTodo) C.push(['sctodo', `${SIG.scTodo === 1 ? 'Een school wacht' : SIG.scTodo + ' scholen wachten'} op je ja of nee. Daarna gaat de mail weg.`, 'scholen']);
    if (SIG.fb) C.push(['fb', 'Beantwoord het bericht van een ouder.', 'mensen']);
    if (SIG.rev) C.push(['rev', 'Keur de nieuwe review goed of af.', 'mensen']);
    if (openTeach().length) C.push(['teach', `${openTeach().length === 1 ? 'Een leraar heeft' : openTeach().length + ' leraren hebben'} een account maar nog geen klas. Stuur een korte mail met hoe het werkt.`, 'mailto']);
    if (lz && lz.goed < 50) C.push(['post_' + lz.skill, `Plan een post over ${lz.skill}. Daar worstelen kinderen nu het meest mee.`, 'post', `Vind jouw kind ${lz.skill} lastig? Je bent niet de enige. In Toetskikker oefent je kind het rustig, met uitleg en een filmpje van de kikker. Elke dag één sprong is genoeg. toetskikker.nl`]);
    C.push(['post_rustig', 'Plan een post voor ouders over rustig oefenen voor de doorstroomtoets.', 'post', 'Spanning voor de doorstroomtoets? Elke dag 10 minuten rustig oefenen werkt beter dan een uur stampen. Zonder reclame, met uitleg bij elke fout. toetskikker.nl']);
    const pick = C.find(c => c[2] === 'mailto' || !DONE.has('dag:' + dag + ':' + c[0]));
    const todo = pick ? [pick[1], pick[2], pick[0], pick[3]] : null;
    if (todo && /^post_/.test(todo[2]) && lz) { for (let i = L.length - 1; i >= 0; i--) if (L[i].t.indexOf('Lastigste onderdeel') === 0) L.splice(i, 1); }
    el.innerHTML = (todo ? `<div class="todo"><small>Doe dit vandaag</small><b>${E(todo[0])}</b>${todo[1] === 'mailto' ? `<span class="todobtns"><button type="button" class="todogo" data-mc="1">Mail schrijven</button><button type="button" class="todook" data-ok="1">Afvinken</button></span><span class="todonote">De mail gaat hier vanuit het beheer weg. Al zelf gemaild? Vink hem dan af.</span>` : todo[1] ? `<span class="todobtns">${todo[1] === 'post' ? '<button type="button" class="todogo" data-copy="1">Kopieer een idee</button>' : `<a href="#${todo[1]}" class="todogo">Naar ${LBL[todo[1]]}</a>`}<button type="button" class="todook" data-dag="1">Afvinken</button></span>${todo[1] === 'post' ? `<span class="todonote">Idee: ${E(todo[3] || '')}</span>` : ''}` : `<span class="todobtns"><button type="button" class="todook" data-dag="1">Afvinken</button></span>`}</div>` : `<div class="todo klaar"><small>Doe dit vandaag</small><b>Alles gedaan voor vandaag. Lekker bezig!</b></div>`) + `<h3>Wat valt op</h3><ul class="tpl">${L.slice(0, 3).map(x => `<li class="${x.lv}"><i></i><span>${E(x.t)}</span></li>`).join('')}</ul>`;
    { const tg = el.querySelector('a.todogo'); if (tg && todo && todo[1] && todo[1] !== 'mailto' && todo[1] !== 'post') tg.onclick = e => { e.preventDefault(); setTab(todo[1], true); }; }
    { const cp = el.querySelector('[data-copy]'); if (cp) cp.onclick = async () => { try { await navigator.clipboard.writeText(todo[3] || ''); alertMsg('Idee gekopieerd. Plak het in Blotato of je socials.'); } catch (e) { alertMsg('Kopiëren lukte niet.'); } }; }
    { const dg = el.querySelector('[data-dag]'); if (dg) dg.onclick = async () => { dg.disabled = true; const ref = dag + ':' + todo[2]; await sb.rpc('sprong_admin_done_set', { p_kind: 'dag', p_ref: ref }); DONE.add('dag:' + ref); alertMsg('Afgevinkt voor vandaag.'); renderTips(); }; }
    { const mc = el.querySelector('[data-mc]'); if (mc) mc.onclick = () => composeMail(openTeach(), 'Je klas in Toetskikker: zo werkt het', TIPBODY, 'leraar_zonder_klas'); }
    { const ok = el.querySelector('[data-ok]'); if (ok) ok.onclick = async () => { const l = openTeach(); ok.disabled = true; await Promise.all(l.map(e => sb.rpc('sprong_admin_done_set', { p_kind: 'leraar_zonder_klas', p_ref: e }))); l.forEach(e => DONE.add('leraar_zonder_klas:' + String(e).toLowerCase())); alertMsg('Afgevinkt.'); renderTips(); }; }
  }

  async function load() {
    const [r1, r2, r3, r4, r5] = await Promise.all([
      sb.rpc('sprong_admin_stats', { p_days: days }),
      sb.rpc('sprong_admin_stats', { p_days: days === 1 ? 7 : days * 2 }),
      days === 1 ? sb.rpc('sprong_admin_stats', { p_days: 2 }) : Promise.resolve(null),
      sb.rpc('sprong_admin_retention', { p_days: Math.max(days, 30) }),
      sb.rpc('sprong_admin_goals', { p_days: days, p_extra: lsGet('tk_intern_extra'), p_not: lsGet('tk_intern_not') }),
    ]);
    const { data: s, error } = r1;
    if (error || !s) { main.innerHTML = '<p class="msg">Cijfers ophalen lukte niet.</p>'; return; }
    if (s.error === 'forbidden') return claim();
    const okd = r => r && r.data && !r.data.error ? r.data : null;
    const w = okd(r2), s2 = days === 1 ? okd(r3) : w, rt = r4 && r4.data;
    let reeks = s.reeks; if (days === 1 && w && w.reeks) reeks = w.reeks;
    S = s;
    const f = s.trechter, g = s.geld, o = s.oefenen || {}, k = s.kinderen, a = s.accounts;
    // vorige periode, voor de pijltjes
    PREV = null;
    if (s2 && s2.accounts && s2.oefenen && s2.geld) {
      const rr = s2.reeks || [], now = rr.slice(-days), pre = rr.slice(-2 * days, -days), sum = (l, key) => l.reduce((t, r) => t + (+r[key] || 0), 0);
      PREV = { spr: s2.oefenen.sprongen - o.sprongen, acc: s2.accounts.nieuw - a.nieuw, omz: s2.geld.omzet_periode - g.omzet_periode, bez: pre.length === days ? sum(pre, 'bezoekers') : null, bezNow: sum(now, 'bezoekers') };
    }
    const pv = key => PREV ? PREV[key] : null;
    const G = r5 && r5.data && !r5.data.error ? r5.data : null;
    const omzLeeg = !(+g.omzet_periode) && !(+g.mrr);
    const lbl = days === 1 ? 'vandaag' : `${days} dagen`;
    const steps = [['Site bekeken', f.site], ['App geopend', f.app], ['Kikker gemaakt', f.kind], ['Eerste sprong klaar', f.sprong], ['Account gemaakt', f.account], ['Betaald', f.betaald]];
    const fm = Math.max(1, ...steps.map(x => x[1]));
    let leakI = -1, lr = 2; steps.forEach((x, i) => { if (i && steps[i - 1][1] >= 5 && x[1] <= steps[i - 1][1]) { const r = x[1] / steps[i - 1][1]; if (r < lr) { lr = r; leakI = i; } } }); if (lr >= .6) leakI = -1;
    const OPEN = window.innerWidth >= 760 ? 'open' : '';
    main.innerHTML = `
      <div class="pane" data-pane="vandaag">
      <div class="tips" id="tipsBox"></div>
      <div id="failWrap"></div>
      ${G ? `<div class="goal"><div><span>Jaarpassen deze maand</span><b>${nf(G.jaar_maand)} <small>van ${nf(G.doel)}</small></b></div><div class="gbar" role="img" aria-label="${G.jaar_maand} van ${G.doel} Jaarpassen"><i style="width:${Math.min(100, Math.round(G.jaar_maand / G.doel * 100))}%"></i></div><small>${G.jaar_maand >= G.doel ? 'Doel gehaald!' : 'Nog ' + nf(G.doel - G.jaar_maand) + ' te gaan.'}${+G.proef_lopend ? ` ${nf(G.proef_lopend)} ${+G.proef_lopend === 1 ? 'ouder zit' : 'ouders zitten'} nu in de proefweek.` : ' Nu niemand in de proefweek.'} Jouw tests tellen niet mee.</small></div>` : ''}
      <div class="kpis hero">
        <div class="k"><span>Sprongen ${lbl}</span><b data-n="${+o.sprongen || 0}">${nf(o.sprongen)}</b><small>${+o.antwoorden ? nf(o.antwoorden) + ' antwoorden' : days === 1 ? 'nog niemand vandaag' : 'geen antwoorden'}${trend(o.sprongen, pv('spr'))}</small></div>
        ${G ? `<div class="k"><span>Nieuwe accounts ${lbl}</span><b data-n="${+G.nieuw_echt || 0}" data-plus="1">${+G.nieuw_echt ? '+' + nf(G.nieuw_echt) : '0'}</b><small>${nf(G.accounts_echt)} in totaal, zonder jouw tests</small></div>` : `<div class="k"><span>Nieuwe accounts ${lbl}</span><b data-n="${+a.nieuw || 0}" data-plus="1">${+a.nieuw ? '+' + nf(a.nieuw) : '0'}</b><small>${nf(a.totaal)} in totaal<span id="kAccReal"></span>${trend(a.nieuw, pv('acc'))}</small></div>`}
        ${omzLeeg ? '' : `<div class="k"><span>Omzet ${lbl}</span><b data-n="${+g.omzet_periode || 0}" data-f="eur">${eur(g.omzet_periode)}</b><small>${nf(g.actief)} leden · ${eur(g.mrr)} per maand${trend(g.omzet_periode, pv('omz'), eur)}</small></div>`}
      </div>
      <div class="kpis small">
        ${days === 1 ? `<div class="k wide kbez" id="kToday"><div class="kbtop"><div class="kbm"><span>Bezoekers vandaag</span><b>${nf(s.today.bezoekers)}</b><small><span class="pv">${nf(s.today.views)} pagina's</span>${trend(s.today.bezoekers, pv('bez'))}</small></div><button type="button" class="kon" id="kLive" aria-expanded="false" aria-controls="whoWrap"><em><i></i><b>${nf(s.online)}</b> online</em><small>${nf(s.online_app)} in de app</small><span class="konm">Wie is er?</span></button></div><div class="who" id="whoWrap" hidden><div id="whoList"><div class="sk" aria-label="Laden"></div></div></div></div>` : `<div class="k wide kbez"><div class="kbtop"><div class="kbm"><span>Bezoekers ${lbl}</span><b>${nf(s.periode.bezoekers)}</b><small>${nf(s.periode.app_bezoekers)} in de app${trend(pv('bezNow'), pv('bez'))}</small></div><button type="button" class="kon" id="kLive" aria-expanded="false" aria-controls="whoWrap"><em><i></i><b>${nf(s.online)}</b> online</em><small>${nf(s.online_app)} in de app</small><span class="konm">Wie is er?</span></button></div><div class="who" id="whoWrap" hidden><div id="whoList"><div class="sk" aria-label="Laden"></div></div></div></div>`}
        ${G && !G.kids_echt ? `<p class="kidnul"><i aria-hidden="true">i</i><span>Nog geen kinderen met een ouderaccount. Kinderen zonder account tellen wel mee bij Sprongen.</span></p>` : G ? `<div class="k"><span>Actieve kinderen</span><b>${nf(G.kids_actief7)}</b><small>met ouderaccount, laatste 7 dagen, van ${nf(G.kids_echt)}</small></div>
        <div class="k"><span>Komt terug</span><b>${G.terug_n >= LOWN ? pct(G.terug, G.terug_n) : G.terug_n ? nf(G.terug) + '/' + nf(G.terug_n) : '–'}</b><small>${G.terug_n ? nf(G.terug) + ' van ' + nf(G.terug_n) + ' kinderen oefende op een tweede dag' : 'nog geen kinderen met account'}</small></div>` : `<div class="k"><span>Actieve kinderen</span><b>${nf(k.actief7)}</b><small>laatste 7 dagen, van ${nf(k.totaal)}<span id="kKidReal"></span></small></div>
        <div class="k"><span>Terug na een dag</span><b>${rt && rt.dag1_n >= LOWN ? pct(rt.dag1_terug, rt.dag1_n) : rt && rt.dag1_n ? nf(rt.dag1_terug) + '/' + nf(rt.dag1_n) : '–'}</b><small>${rt && rt.dag1_n ? nf(rt.dag1_terug) + ' van ' + nf(rt.dag1_n) + ' kinderen' : 'nog te weinig data'}</small></div>`}
      </div>
      ${days === 1 && new Date().getHours() < 6 && PREV ? `<p class="night">Het is nacht, vandaag is net begonnen. <b>Gisteren:</b> ${nf(PREV.spr)} sprongen${PREV.bez != null ? ' · ' + nf(PREV.bez) + ' bezoekers' : ''}${PREV.acc != null ? ' · +' + nf(PREV.acc) + ' accounts' : ''}${PREV.omz ? ' · ' + eur(PREV.omz) : ''}</p>` : ''}
      <div class="livebar">
        <span class="lv"><i></i><span id="upd">Live</span></span>
        <span class="where" id="where"></span>
        <span class="sp"></span>
      </div>

      ${G && G.proef_eindigt.length ? `<h2>Proefweek eindigt binnen 2 dagen</h2><div class="card">${G.proef_eindigt.length ? '<div class="bars">' + G.proef_eindigt.map(x => `<div class="bar"><span class="t">${E(x.name || x.email)}<small style="display:block;color:#5B7178">${E(x.email)} · ${nf(x.kids)} ${x.kids === 1 ? 'kind' : 'kinderen'} · ${nf(x.sprongen7)} sprongen deze week</small></span><b>${new Date(x.trial_until).toLocaleDateString('nl-NL', { weekday: 'short', day: 'numeric', month: 'short' })}</b></div>`).join('') + '</div><p class="empty note">Veel sprongen en bijna klaar: die ouders twijfelen. De automatische mail gaat vlak voor het einde.</p>' : '<p class="empty">Nu niemand. Hier zie je ouders van wie de proefweek bijna afloopt.</p>'}</div>` : ''}
      </div>

      <div class="pane" data-pane="gebruik" hidden>
      <div class="ghd"><h2>Gebruik</h2><span class="per">${days === 1 ? 'vandaag' : 'laatste ' + days + ' dagen'}</span></div>
      <div class="dlk" id="useKpi"><div class="sk" aria-label="Laden"></div></div>
      <div class="card gchart"><div class="ghd sm"><h3>${days === 1 ? 'Laatste 7 dagen' : 'Per dag'}</h3></div>${chart(reeks)}</div>
      <div id="useLek"></div>
      <div class="ghd"><h2>Hoever komen mensen</h2><span class="per">${days === 1 ? 'vandaag' : days + ' dagen'}</span></div>
      <div class="card" id="useBox"><div class="sk" aria-label="Laden"></div></div>
      <div class="ghd"><h2>In de app</h2><span class="per">${days === 1 ? 'vandaag' : days + ' dagen'}</span></div>
      <div class="card" id="useApp"><div class="sk" aria-label="Laden"></div></div>
      <details class="sec"><summary><h2>Waar komen ze vandaan</h2><span class="sum">${E(((s.bronnen || [])[0] || {}).bron ? 'vooral ' + (((s.bronnen || [])[0].bron === 'direct') ? 'direct' : s.bronnen[0].bron) : '')}</span></summary>
      <div class="grid2">
        <div class="card"><h3>Bronnen <span class="per">${days === 1 ? 'vandaag' : days + ' dagen'}</span></h3>${bars(s.bronnen, r => r.bron === 'direct' ? 'Direct of app' : r.bron, 'n')}</div>
        <div class="card"><h3>Apparaat</h3>${bars(s.apparaten, r => r.dev, 'n')}<h3 style="margin-top:14px">Accounts per bron</h3>${bars(rt && rt.bron, r => r.bron === 'direct' ? 'Direct of app' : r.bron, 'n')}</div>
      </div></details>
      <details class="sec" open><summary><h2>Meetbare links</h2><span class="sum" id="sumLk"></span></summary><div class="card" id="lkBox"><div class="sk" aria-label="Laden"></div></div></details>
      <details class="sec"><summary><h2>Downloads</h2><span class="sum" id="sumDl"></span></summary><div class="card" id="dlBox"><div class="sk" aria-label="Laden"></div></div></details>
      <details class="sec"><summary><h2>Pagina's en knoppen</h2><span class="sum">${(s.paginas || [])[0] ? E('top: ' + nice(s.paginas[0].name)) : ''}</span></summary>
      <div class="grid2">
        <div class="card"><h3>Meest bekeken pagina's <span class="per">${days === 1 ? 'vandaag' : days + ' dagen'}</span></h3>${bars(s.paginas, r => nice(r.name), 'n')}</div>
        <div class="card"><h3>Waar wordt op geklikt</h3>${klikGroep(s.klikken)}</div>
      </div></details>
      <details class="sec"><summary><h2>Bezoeken en routes</h2><span class="sum" id="sumVis"></span></summary><div class="card" id="visList"><div class="sk" aria-label="Laden"></div></div></details>
      <details class="sec"><summary><h2>Kwaliteit van de vragen</h2><span class="sum">${(s.lastig || []).length ? E((s.lastig || []).length + ' lastige vaardigheden') : ''}</span></summary>
      <div class="grid2">
        <div class="card"><h3>Oefenen</h3><div class="bars">
          <div class="bar"><span class="t">Antwoorden</span><b>${nf(o.antwoorden)}</b></div><div class="bar"><span class="t">Goed</span><b>${o.goed ?? '–'}%</b></div>
          <div class="bar"><span class="t">Snel gegokt</span><b>${nf(o.gokken)}</b></div><div class="bar"><span class="t">Minuten geoefend</span><b>${nf(o.min)}</b></div></div>
          <h3 style="margin-top:14px">Populairste onderdelen</h3>${bars(s.onderdelen, r => SUB[r.sub] || r.sub, 'n')}</div>
        <div class="card"><h3>Lastigste vaardigheden</h3>${bars(s.lastig, r => r.skill + ' (' + r.n + ' antwoorden)', 'goed', v => v + '% goed', 100)}</div>
      </div>
      <div class="card" style="margin-top:14px"><div id="herhBox"></div></div>
      <h3 class="sub" style="margin:18px 4px 8px">Wat de app leert van de antwoorden</h3><div class="card" id="items"><div class="sk" aria-label="Laden"></div></div>
      </details>
      </div>

      <div class="pane" data-pane="mensen" hidden>
      <div class="msub" role="group" aria-label="Mensen of mails"><button type="button" data-st="mensen">Mensen</button><button type="button" data-st="mails">Mails</button></div>
      <h2>Accounts</h2><div class="card" id="accBox"><input class="t" id="accQ" type="search" placeholder="Zoek op mail, naam of kind" autocomplete="off" style="width:100%;margin-bottom:10px"><div class="accf" id="accF" role="group" aria-label="Filter"><button type="button" data-f="" aria-pressed="true">Alle</button><button type="button" data-f="ouder" aria-pressed="false">Ouders</button><button type="button" data-f="leraar" aria-pressed="false">Leraren</button><button type="button" data-f="actie" aria-pressed="false">Actie<i id="accFn" hidden></i></button></div><div id="accList"></div></div>
      <section id="secRev"><h2>Reviews</h2><div class="card"><div id="revTop"><div class="sk" aria-label="Laden"></div></div><div id="revs" class="revin"></div></div></section>
      <section id="secCodes"><h2>Codes voor gezinnen en klassen</h2>
      <div class="card codes"><div class="crow"><b>Meespringpas voor een gezin</b><p class="empty" style="margin:2px 0 10px">Gratis Jaarpas voor een gezin dat erom vraagt. Ziet eruit als een gewone cadeaubon.</p><button class="btn2" id="meeBtn">Maak een code</button> <b id="meeCode" style="font-size:20px;letter-spacing:1px;margin-left:10px;user-select:all"></b> <button class="btn2 ghost" id="meeCopy" hidden>Kopieer</button></div>
      <div class="crow"><b>Klaspas</b><p class="empty" style="margin:2px 0 10px">Eén code voor een hele klas: 14 dagen gratis, voor maximaal 40 gezinnen. Mail hem naar de leraar.</p><input id="kpNaam" placeholder="School en groep, bijvoorbeeld Pius X groep 8" class="fld" style="width:min(380px,100%);margin-bottom:8px"> <button class="btn2" id="kpBtn">Maak klascode</button> <b id="kpCode" style="font-size:20px;letter-spacing:1px;margin-left:10px;user-select:all"></b></div>
      <div class="crow"><b>Gemaakte klaspassen</b><div id="kpList" style="margin-top:6px"><div class="sk" aria-label="Laden"></div></div></div></div></section>
      <section id="secKik"><h2>Kikkers</h2><div class="card" id="kikBox"><div class="sk" aria-label="Laden"></div></div></section>
      <section id="secKids"><h2>Kinderen met een ouderaccount</h2><div class="card" id="kidList"><div class="sk" aria-label="Laden"></div></div></section>
      <section id="secKl"><h2>Kinderen en leraren</h2><div class="grid2"><div class="card"><div class="bars">
          <div class="bar"><span class="t">Kinderen gekoppeld aan een account</span><b>${nf(k.totaal)}</b></div><div class="bar"><span class="t">Groep 7 / groep 8</span><b>${nf(k.groep7)} / ${nf(k.groep8)}</b></div>
          <div class="bar"><span class="t">In een klas</span><b>${nf(k.in_klas)}</b></div><div class="bar"><span class="t">Leraren / klassen</span><b>${nf(a.leraren)} / ${nf(s.overig.klassen)}</b></div>
          <div class="bar"><span class="t">Meldingen aan</span><b>${nf(s.overig.push)}</b></div><div class="bar"><span class="t">Weekoverzicht per mail</span><b>${nf(s.overig.weekmail)}</b></div></div></div>
        <div class="card"><h3>Vraag om meldingen (zonder account)</h3><div id="pvBox"><div class="sk" aria-label="Laden"></div></div></div></div></section>
      <section id="secNk"><h2>Stof laten nakijken door een leerkracht</h2><div class="card"><p class="empty" style="margin:0 0 8px">Een printbare lijst met vijf vragen per onderwerp, met het goede antwoord en de uitleg. Een leerkracht zet per vraag een kruisje (klopt of fout) en schrijft opmerkingen erbij. Print hem of bewaar hem als pdf.</p><a class="btn" href="/app/#nakijklijst" target="_blank" rel="noopener">Open de nakijklijst</a></div></section>
      <section id="secFb"><h2>Wat ouders missen</h2><div class="card" id="fbList"><div class="sk" aria-label="Laden"></div></div></section>
      <p class="empty leeg" id="leegLine" hidden></p>
      </div>

      <div class="pane" data-pane="geld" hidden>
      <div class="kpis hero gtiles">
        <div class="k" id="kOmz"><span>Omzet deze maand</span><b>…</b><small>${eur(g.mrr)} per maand aan abonnementen</small></div>
        <div class="k"><span>Actieve leden</span><b>${nf(g.actief)}</b><small>${nf(g.opgezegd)} opgezegd · ${nf(g.toetspas)} toetspassen</small></div>
        <div class="k" id="kHerr"><span>Herroepingen</span><b>…</b><small>laden</small></div>
      </div>
      <h2>Omzet per maand</h2><div class="card" id="omzMaand"><div class="sk" aria-label="Laden"></div></div>
      <h2>Waarom mensen opzeggen</h2><div class="card" id="opzRed"><div class="sk" aria-label="Laden"></div></div>
      <details class="sec"><summary><h2>Leden en omzet per product</h2></summary>
      <div class="grid2">
        <div class="card"><h3>Leden</h3><div class="bars">
          <div class="bar"><span class="t">Actief</span><b>${nf(g.actief)}</b></div><div class="bar"><span class="t">Gepauzeerd</span><b>${nf(g.gepauzeerd)}</b></div>
          <div class="bar"><span class="t">Opgezegd</span><b>${nf(g.opgezegd)}</b></div><div class="bar"><span class="t">Toetspassen</span><b>${nf(g.toetspas)}</b></div>
          <div class="bar"><span class="t">Terugbetaald</span><b>${nf(g.terugbetaald)}</b></div></div></div>
        <div class="card"><h3>Omzet per product (laatste ${lbl})</h3>${bars(g.per_product, r => r.product + ' · ' + r.n + 'x', 'bedrag', eur)}</div>
      </div>
      </details>
      <details class="sec"><summary><h2>Herroepingen</h2></summary><div class="card" id="herr"><div class="sk" aria-label="Laden"></div></div></details>
      <h2>Facturen</h2><div class="card" id="factBox"><div class="sk" aria-label="Laden"></div></div>
      </div>

      <div class="pane" data-pane="beheer" hidden>
      <h1 class="pgt">Instellingen</h1>
      <h2>Lanceeractie</h2><div class="card" id="lnBox"><div class="sk" aria-label="Laden"></div></div>
      <h2>Downloads voor je boekhouding</h2><div class="card" id="btwBox"></div>
      <h2>Beveiliging, apparaat en meldingen</h2><div class="card"><div class="setrow" id="mfaRow"></div><div class="setrow"><div><b>Telt dit apparaat mee?</b><small>Zet hem op "telt niet mee" op je eigen telefoon en laptop.</small></div><button type="button" class="tg" id="selfBtn" aria-pressed="false"></button></div><div class="setrow"><div><b>Meldingen</b><small>Kies welke meldingen je krijgt en wanneer het stil is.</small></div><button type="button" class="btn2 ghost" id="toBell">Instellen</button></div>
      <details class="how" style="margin-top:10px"><summary>Hoe tellen we?</summary><p class="empty note">Bots en voorvertoningen tellen niet mee: een bezoek telt pas na een tik, scroll of 15 seconden kijken. Nu online is wie de pagina in de laatste 50 seconden open had.</p></details>
      </div>
      <details class="sec"><summary><h2>Reviewvraag instellen</h2></summary><div class="card" id="revCfg"><div class="sk" aria-label="Laden"></div></div></details>
      <details class="sec" id="admSec"><summary><h2>Beheerders</h2></summary><div class="card" id="admList"><div class="sk" aria-label="Laden"></div></div></details>
      <details class="sec" id="logSec"><summary><h2>Logboek van beheer</h2></summary><div class="card" id="logList"><div class="sk" aria-label="Laden"></div></div></details>
      <div class="card outrow"><div><b>Uitloggen</b><small>Op dit apparaat. Je meldingen blijven aan.</small></div><button type="button" class="btn2 ghost" id="out2">Uitloggen</button></div>
      <details class="sec"><summary><h2>Cijfers resetten</h2></summary><div class="card"><p class="empty" id="sinceChip" style="margin:0 0 8px" hidden></p><p class="empty" style="margin:0 0 10px">Begin opnieuw met tellen. Alle bezoekcijfers tot nu toe worden dan niet meer getoond. Dit kan niet ongedaan worden.</p><button type="button" class="tg warn" id="resetBtn">Cijfers resetten</button></div></details>
      </div>

      <div class="pane" data-pane="mails" hidden><div class="msub" role="group" aria-label="Mensen of mails"><button type="button" data-st="mensen">Mensen</button><button type="button" data-st="mails">Mails</button></div><div id="mailsRoot"></div></div>
      <div class="pane" data-pane="scholen" hidden><div class="msub" role="group" aria-label="Scholen of partners"><button type="button" data-st="scholen">Scholen</button><button type="button" data-st="partners">Partners</button></div><div id="scholenRoot"></div></div>
      <div class="pane" data-pane="partners" hidden><div class="msub" role="group" aria-label="Scholen of partners"><button type="button" data-st="scholen">Scholen</button><button type="button" data-st="partners">Partners</button></div><div id="partnersRoot"></div></div>`;
    LZ.clear(); setTab(tab, false); badges(); renderTips();
    main.querySelectorAll('.msub').forEach(m => m.onclick = e => { const b = e.target.closest('button[data-st]'); if (b) setTab(b.dataset.st, true); });
    { const o2 = $('#out2'); if (o2) o2.onclick = () => $('#out').click(); }
    loadScholenSig();
    { const kl = $('#kLive'), ww = $('#whoWrap'); if (kl && ww) kl.onclick = () => { const op = ww.hidden; ww.hidden = !op; kl.setAttribute('aria-expanded', op); if (op) loadWho(); }; }
    document.querySelectorAll('[data-n]').forEach(countUp);
    loadReviews(); loadHerr(); btwBox(); secRow(); { const tb = $('#toBell'); if (tb) tb.onclick = () => { const b = $('#bell'); if (b) b.click(); }; } loadFeedback(); loadTeachers(); loadFailed(); bar(); live();
    $('#kpBtn').onclick = async e => { const nm = $('#kpNaam').value.trim(); if (!nm) { $('#kpCode').textContent = 'Vul eerst school en groep in.'; return; } e.target.disabled = true; const { data, error } = await sb.rpc('sprong_admin_klaspas_create', { p_naam: nm, p_max: 40 }); e.target.disabled = false; $('#kpCode').textContent = error || !data ? 'Lukt niet. Ben je ingelogd als beheerder?' : data; loadKlaspassen(); };
    $('#meeBtn').onclick = async e => { e.target.disabled = true; const { data, error } = await sb.rpc('sprong_admin_gift_create'); e.target.disabled = false; $('#meeCode').textContent = error || !data ? 'Lukt niet. Ben je ingelogd als beheerder?' : data; $('#meeCopy').hidden = !data; };
    $('#meeCopy').onclick = async e => { try { await navigator.clipboard.writeText($('#meeCode').textContent); e.target.textContent = 'Gekopieerd'; setTimeout(() => e.target.textContent = 'Kopieer', 1500); } catch (x) {} };
  }

  const REVST = { nieuw: 'Wacht op keuring', goedgekeurd: 'Op site en in app', afgewezen: 'Afgewezen', verborgen: 'Verborgen' };
  const revStatus = r => r.status || (r.approved ? 'goedgekeurd' : 'nieuw');
  async function loadReviews() {
    const { data } = await sb.rpc('sprong_admin_reviews'); const el = $('#revs'); if (!el) return;
    const list = Array.isArray(data) ? data : [];
    SIG.rev = list.filter(r => revStatus(r) === 'nieuw').length; badges(); renderTips();
    if (!list.length) { el.innerHTML = '<p class="empty">Nog geen reviews. Ouders en leraren krijgen na een paar dagen een vraag in de app. Instellen doe je onder Beheer.</p>'; return; }
    const who = r => (r.rol === 'leraar' ? 'Leraar' : 'Ouder') + (r.groep ? ' groep ' + r.groep : '');
    const btns = r => {
      const st = revStatus(r), id = ' data-id="' + r.id + '"';
      const b = (v, t, cls) => '<button' + id + ' data-v="' + v + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + t + '</button>';
      return (st === 'nieuw' ? b('goedgekeurd', 'Goedkeuren') + b('afwijzen', 'Afwijzen')
        : st === 'goedgekeurd' ? b('verborgen', 'Verbergen')
        : b('goedgekeurd', 'Toch goedkeuren')) + b('x', 'Verwijderen');
    };
    const rrow = r => { const st = revStatus(r);
        return `<div class="rev" style="flex-wrap:wrap"><div style="flex:1 1 260px"><span class="st">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</span> <b>${E(r.display_name || 'Anoniem')}</b> <small class="empty">${E(who(r))} · ${new Date(r.created_at).toLocaleDateString('nl-NL')} · <b>${E(REVST[st] || st)}</b>${r.stars <= 3 ? ' · lage score' : ''}</small>`
        + (r.text ? `<p style="margin:4px 0 0">${E(r.text)}</p>` : '')
        + ((r.chips || []).length ? `<p class="empty" style="margin:4px 0 0">${(r.chips || []).map(E).join(' · ')}</p>` : '')
        + (r.reden ? `<p class="empty" style="margin:4px 0 0">Reden: ${E(r.reden)}</p>` : '')
        + `<div class="revwhy" hidden style="margin-top:8px"><input class="fld" maxlength="200" placeholder="Reden, alleen voor jou (bijvoorbeeld: naam van kind)" aria-label="Reden van afwijzen" style="width:min(420px,100%)"> <button data-id="${r.id}" data-v="afwijzen-ok">Afwijzen bevestigen</button></div></div><div style="flex:0 0 auto;display:flex;gap:6px;flex-wrap:wrap">${btns(r)}</div></div>`; };
    const nw = list.filter(r => revStatus(r) === 'nieuw'), rest = list.filter(r => revStatus(r) !== 'nieuw');
    el.innerHTML = (nw.length ? `<h3 style="margin:0 0 2px">Wacht op keuring (${nw.length})</h3><p class="empty" style="margin:0 0 6px;font-size:13.5px">Keur op inhoud, niet op toon. Weiger spam, scheldwoorden en namen van kinderen. Kritische reviews horen er ook bij.</p>${nw.map(rrow).join('')}` : '')
      + (rest.length ? `<details class="more"${nw.length ? ' style="margin-top:8px"' : ''}><summary>${nw.length ? 'Eerdere reviews' : 'Niets te keuren · eerdere reviews'} (${rest.length})</summary>${rest.map(rrow).join('')}</details>` : '');
    el.hidden = !el.innerHTML.trim(); el.classList.toggle('slim', !nw.length);
    el.onclick = async e => {
      const b = e.target.closest('button'); if (!b) return; const v = b.dataset.v, id = +b.dataset.id;
      if (v === 'afwijzen') { const w = b.closest('.rev').querySelector('.revwhy'); w.hidden = !w.hidden; if (!w.hidden) w.querySelector('input').focus(); return; }
      if (v === 'x' && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Zeker? Dit wist de review echt'; return; }
      b.disabled = true;
      if (v === 'x') await sb.rpc('sprong_admin_review_set', { p_id: id, p_ok: null });
      else if (v === 'afwijzen-ok') await sb.rpc('sprong_admin_review_status', { p_id: id, p_status: 'afgewezen', p_reden: b.closest('.revwhy').querySelector('input').value });
      else await sb.rpc('sprong_admin_review_status', { p_id: id, p_status: v, p_reden: null });
      loadReviews(); loadReviewCfg();
    };
  }

  // ---------- reviewvraag: aan/uit, drempels, teksten en keuzewoorden ----------
  async function loadReviewCfg() {
    const el = $('#revCfg'); if (!el) return;
    const { data } = await sb.rpc('sprong_admin_review_cfg');
    if (!data || data.error || !data.cfg) { el.innerHTML = '<p class="empty">Instellingen ophalen lukte niet. Is de reviewmigratie al uitgevoerd?</p>'; return; }
    const c = data.cfg, st = data.stats || {}, o = c.ouder || {}, l = c.leraar || {}, t = c.teksten || {}, ch = c.chips || {};
    const chk = (id, label, on) => `<label style="display:flex;gap:8px;align-items:center;font-weight:800;margin:6px 0"><input type="checkbox" id="${id}" ${on ? 'checked' : ''} style="width:20px;height:20px"> ${label}</label>`;
    const num = (id, label, v, min, max) => `<label class="nl"><span>${label}</span><input class="fld" type="number" inputmode="numeric" id="${id}" min="${min}" max="${max}" value="${+v || min}"></label>`;
    const txt = (id, label, v, max) => `<label style="display:block;font-weight:700;font-size:14px;margin-top:8px">${label}<br><input class="fld" id="${id}" maxlength="${max}" value="${E(v)}" style="width:100%;margin-top:4px"></label>`;
    const area = (id, label, arr) => `<label style="display:block;font-weight:700;font-size:14px;margin-top:8px">${label} (één per regel, maximaal 12)<br><textarea class="fld" id="${id}" rows="6" style="width:100%;margin-top:4px">${E((arr || []).join('\n'))}</textarea></label>`;
    const conv = st.gevraagd ? Math.round(st.ingestuurd / st.gevraagd * 100) + '%' : '–';
    const top = $('#revTop');
    if (top) top.innerHTML = `<div class="rtiles"><div><b>${S && S.overig && S.overig.sterren ? S.overig.sterren + ' ★' : '–'}</b><small>gemiddeld</small></div><div><b>${nf(st.ingestuurd)}${st.gevraagd && st.gevraagd < LOWN ? '<i class="vd">/' + nf(st.gevraagd) + '</i>' : ''}</b><small>ingestuurd${st.gevraagd >= LOWN ? ' (' + conv + ')' : ''}</small></div><div class="${st.nieuw ? 'hot' : ''}"><b>${nf(st.nieuw)}</b><small>te keuren</small></div><div><b>${nf(st.goedgekeurd)}</b><small>op de site</small></div></div>
      <div class="setrow"><div><b>Reviewvraag in de app</b><small>${nf(st.later)} later · ${nf(st.nee)} nee · ${nf(st.afgewezen)} afgewezen</small></div><input type="checkbox" class="sw" id="rcAan" ${c.aan ? 'checked' : ''} aria-label="Reviewvraag aan"></div>
      <div class="setrow"><div><b>Tonen op site en in app</b><small>pas vanaf ${nf(c.site_min)} goedgekeurde reviews</small></div><input type="checkbox" class="sw" id="rcSite" ${c.site_tonen ? 'checked' : ''} aria-label="Reviews tonen"></div><span id="rcTopMsg" class="empty" role="status" style="font-size:13px"></span>`;
    el.innerHTML = `<p class="empty" style="margin:0 0 6px">Wanneer en hoe de app om een review vraagt. Aan of uit zet je bij Mensen, onder Reviews.</p>
      <div class="grid2"><div><h3 class="sub">Ouders</h3>${chk('rcOAan', 'Vraag aan ouders', o.aan)}
        <div class="ngrid">${num('rcOd', 'Na dagen', o.min_dagen, 1, 60)}${num('rcOg', 'Dagen geoefend', o.min_dagen_geoefend, 1, 30)}${num('rcOa', 'Of antwoorden', o.min_antwoorden, 1, 1000)}</div></div>
        <div><h3 class="sub">Leraren</h3>${chk('rcLAan', 'Vraag aan leraren', l.aan)}
        <div class="ngrid">${num('rcLd', 'Na dagen', l.min_dagen, 1, 60)}${num('rcLk', 'Kinderen in klas', l.min_kinderen, 1, 100)}</div></div></div>
      <h3 class="sub">Hoe vaak</h3><div class="ngrid">${num('rcMax', 'Max. keer vragen', c.max_vragen, 1, 5)}${num('rcLater', 'Wachten na Later', c.later_dagen, 3, 90)}${num('rcMin', 'Tonen vanaf', c.site_min, 1, 20)}${num('rcSiteMax', 'Max. op site', c.max_site, 1, 50)}</div>
      <details class="more"><summary>Teksten en keuzewoorden</summary><div class="grid2"><div><h3 class="sub">Tekst voor ouders</h3>${txt('rcOT', 'Kop', (t.ouder || {}).titel, 70)}${txt('rcOX', 'Uitleg', (t.ouder || {}).tekst, 240)}${area('rcOC', 'Keuzewoorden voor ouders', ch.ouder)}</div>
        <div><h3 class="sub">Tekst voor leraren</h3>${txt('rcLT', 'Kop', (t.leraar || {}).titel, 70)}${txt('rcLX', 'Uitleg', (t.leraar || {}).tekst, 240)}${area('rcLC', 'Keuzewoorden voor leraren', ch.leraar)}</div></div></details>
      <p style="margin-top:14px"><button class="btn2" id="rcSave">Opslaan</button> <span id="rcMsg" class="empty" role="status"></span></p>
      <p class="empty" style="margin:14px 0 6px;font-size:13.5px">Bekijk hoe de vraag eruitziet. Er wordt niets verstuurd.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn2 ghost" style="text-decoration:none;display:inline-block" href="../app/?reviewtest=ouder" target="_blank" rel="noopener">Test als ouder</a><a class="btn2 ghost" style="text-decoration:none;display:inline-block" href="../app/?reviewtest=leraar" target="_blank" rel="noopener">Test als leraar</a></div>`;
    const lines = id => $('#' + id).value.split('\n').map(x => x.trim()).filter(Boolean);
    const v = id => $('#' + id).value, n = id => +$('#' + id).value, on = id => $('#' + id).checked;
    const save = async (msgEl) => {
      const btn = $('#rcSave'); btn.disabled = true; msgEl.textContent = 'Bezig...';
      const { data: r, error } = await sb.rpc('sprong_admin_review_cfg_set', { p_cfg: {
        aan: on('rcAan'), site_tonen: on('rcSite'), max_vragen: n('rcMax'), later_dagen: n('rcLater'), site_min: n('rcMin'), max_site: n('rcSiteMax'),
        ouder: { aan: on('rcOAan'), min_dagen: n('rcOd'), min_dagen_geoefend: n('rcOg'), min_antwoorden: n('rcOa') },
        leraar: { aan: on('rcLAan'), min_dagen: n('rcLd'), min_kinderen: n('rcLk') },
        teksten: { ouder: { titel: v('rcOT'), tekst: v('rcOX') }, leraar: { titel: v('rcLT'), tekst: v('rcLX') } },
        chips: { ouder: lines('rcOC'), leraar: lines('rcLC') } } });
      btn.disabled = false;
      if (error || !r || r.error) { msgEl.textContent = 'Opslaan lukte niet.'; return; }
      msgEl.textContent = 'Opgeslagen.'; setTimeout(() => { msgEl.textContent = ''; }, 2500);
    };
    $('#rcSave').onclick = () => save($('#rcMsg'));
    ['rcAan', 'rcSite'].forEach(id => { const x = $('#' + id); if (x) x.onchange = () => save($('#rcTopMsg')); });
  }

  // ---------- Geld: omzet per maand en opzegredenen ----------
  const REDEN = { te_duur: 'Te duur', weinig_gebruikt: 'Wordt weinig gebruikt', toets_voorbij: 'De toets is voorbij', anders: 'Iets anders' };
  let GX = null;
  async function loadGeldExtra() {
    const { data } = await sb.rpc('sprong_admin_geld_extra', { p_days: Math.max(days, 90) }); GX = data && !data.error ? data : null;
    const om = $('#omzMaand'), op = $('#opzRed');
    if (!GX) { if (om) om.innerHTML = '<p class="empty">Ophalen lukte niet.</p>'; if (op) op.innerHTML = ''; return; }
    const ms = GX.maanden || [], mx = Math.max(1, ...ms.map(m => +m.bedrag)), MN = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
    const tot = ms.reduce((t, m) => t + (+m.bedrag || 0), 0), yr = String(new Date().getFullYear()), jr = ms.filter(m => m.m.startsWith(yr)).reduce((t, m) => t + (+m.bedrag || 0), 0), dm = ms.length ? +ms[ms.length - 1].bedrag || 0 : 0;
    const ko = $('#kOmz'); if (ko) { ko.querySelector('b').textContent = eur(dm); ko.querySelector('small').textContent = `dit jaar ${eur(jr)} · ${ko.querySelector('small').textContent}`; }
    if (om) om.innerHTML = tot ? `<div class="mbars">${ms.map(m => { const v = +m.bedrag || 0, mm = MN[+m.m.slice(5) - 1]; return `<div class="mb" title="${mm}: ${eur(v)}"><b>${v ? eur(v).replace(',00', '') : ''}</b><i style="height:${Math.max(v ? 4 : 1, v / mx * 100)}%"></i><span>${mm}</span></div>`; }).join('')}</div><p class="empty note">Laatste 12 maanden, zonder terugbetalingen. Totaal ${eur(tot)}.</p>` : '<p class="empty">Nog geen betalingen. Zodra er betaald wordt, zie je hier per maand of het groeit.</p>';
    const rd = GX.redenen || [], rn = rd.reduce((t, r) => t + r.n, 0), rx = Math.max(1, ...rd.map(r => r.n));
    if (op) op.innerHTML = rn ? rd.map(r => `<div class="ubar"><span>${E(REDEN[r.reason] || r.reason)}</span><i style="width:${Math.max(2, r.n / rx * 100)}%"></i><b>${nf(r.n)}${rn >= LOWN ? ` <small class="upct">${pct(r.n, rn)}</small>` : ''}</b></div>`).join('') + '<p class="empty note">Laatste 90 dagen. Ouders kiezen dit bij opzeggen, het hoeft niet.</p>' : '<p class="empty">Nog niemand opgezegd. Wie opzegt, kan kort kiezen waarom (hoeft niet).</p>';
    loadLaunchBox();
  }
  async function loadLaunchBox() {
    const el = $('#lnBox'); if (!el) return;
    const cfg = (GX && GX.launch) || { total: 100, open: true };
    const { data: L } = await sb.rpc('sprong_launch'); const taken = L ? L.taken : 0;
    el.innerHTML = `<div class="setrow"><div><b>Lanceeractie staat ${cfg.open ? 'aan' : 'uit'}</b><small>${cfg.open ? `${nf(taken)} van ${nf(cfg.total)} plekken bezet. Daarna geldt vanzelf de gewone prijs.` : 'Iedereen betaalt de gewone prijs.'} Wie al een lanceerprijs heeft, houdt die.</small></div><input type="checkbox" class="sw" id="lnOpen" ${cfg.open ? 'checked' : ''} aria-label="Lanceeractie aan"></div>
      <div class="setrow"><div><b>Aantal plekken</b><small>De teller op de site verschijnt pas onder de 40 plekken over.</small></div><input class="fld" type="number" inputmode="numeric" id="lnTotal" min="${taken}" max="10000" value="${cfg.total}" style="width:90px"></div>
      <p style="margin:10px 0 0"><button class="btn2" id="lnSave">Opslaan</button> <span id="lnMsg" class="empty" role="status"></span></p>`;
    $('#lnSave').onclick = async e => {
      const t = +$('#lnTotal').value, o = $('#lnOpen').checked;
      if (!(t >= 0)) { $('#lnMsg').textContent = 'Vul een aantal in.'; return; }
      if (!o && cfg.open && !await ask('Lanceeractie stoppen?', 'Nieuwe leden betalen dan meteen de gewone prijs. Wie al lid is, houdt zijn prijs.', 'Ja, stoppen', true)) return;
      e.target.disabled = true; const { data: r } = await sb.rpc('sprong_admin_launch_set', { p_total: t, p_open: o }); e.target.disabled = false;
      if (r && r.ok) { $('#lnMsg').textContent = 'Opgeslagen. De site past zich vanzelf aan.'; cfg.total = t; cfg.open = o; GX && (GX.launch = cfg); setTimeout(loadLaunchBox, 1500); loadLog(); } else $('#lnMsg').textContent = 'Opslaan lukte niet.';
    };
  }
  async function secRow() {
    const el = $('#mfaRow'); if (!el) return;
    const { data } = await sb.auth.mfa.listFactors(); const f = ((data && data.totp) || []).find(x => x.status === 'verified');
    el.innerHTML = `<div><b>Tweestapsverificatie ${f ? 'staat aan' : 'staat nog uit'}</b><small>${f ? 'Ingesteld op ' + dag(f.created_at) + '. Telefoon kwijt? Gebruik de sleutel uit je wachtwoordmanager, of laat de code-app via de database resetten.' : 'Log opnieuw in om hem in te stellen.'}</small></div><span class="itag" style="${f ? 'background:#E6F5EC;color:#0F6B38' : ''}">${f ? 'aan' : 'uit'}</span>`;
  }
  // ---------- btw-overzicht per kwartaal (CSV voor de boekhouding) ----------
  function btwBox() {
    const el = $('#btwBox'); if (!el) return;
    const now = new Date(), qs = []; let y = now.getFullYear(), q = Math.floor(now.getMonth() / 3) + 1;
    for (let i = 0; i < 6; i++) { qs.push([y, q]); q--; if (!q) { q = 4; y--; } }
    el.innerHTML = `<div class="setrow"><div><b>Btw-overzicht per kwartaal</b><small>Alle betalingen als CSV, te openen in Excel. Zonder namen of mailadressen.</small></div></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><select class="fld" id="btwQ" aria-label="Kwartaal">${qs.map(([y, q], i) => `<option value="${y}-${q}"${i === (now.getMonth() % 3 === 2 ? 0 : 1) ? ' selected' : ''}>Q${q} ${y}${i === 0 ? ' (loopt nog)' : ''}</option>`).join('')}</select><button class="btn2" id="btwGo">Download CSV</button> <span id="btwMsg" class="empty" role="status"></span></div>
      <p class="empty note">Bedragen zijn inclusief 21% btw. Gebruik je de kleineondernemersregeling (KOR)? Dan reken je geen btw: check het met je boekhouder.</p>`;
    $('#btwGo').onclick = async e => {
      const [y, q] = $('#btwQ').value.split('-').map(Number), from = `${y}-${String(q * 3 - 2).padStart(2, '0')}-01`, to = new Date(y, q * 3, 0), toS = `${to.getFullYear()}-${String(to.getMonth() + 1).padStart(2, '0')}-${String(to.getDate()).padStart(2, '0')}`;
      e.target.disabled = true; $('#btwMsg').textContent = 'Bezig...';
      const { data } = await sb.rpc('sprong_admin_btw', { p_from: from, p_to: toS }); e.target.disabled = false;
      if (!data || data.error) { $('#btwMsg').textContent = 'Ophalen lukte niet.'; return; }
      const l = data.lijst || [], f = n => (Math.round(n * 100) / 100).toFixed(2).replace('.', ',');
      let ti = 0, tb = 0, rows = [['Datum', 'Product', 'Bedrag incl. btw', 'Btw 21%', 'Bedrag excl. btw', 'Terugbetaald', 'Betaling (Mollie)']];
      l.forEach(p => { const inc = p.refunded ? 0 : +p.amount, ex = inc / 1.21; ti += inc; tb += inc - ex; rows.push([new Date(p.created_at).toLocaleDateString('nl-NL'), p.product_id || '', f(+p.amount), f(p.refunded ? 0 : +p.amount - +p.amount / 1.21), f(p.refunded ? 0 : +p.amount / 1.21), p.refunded ? 'ja' : 'nee', p.id]); });
      rows.push([]); rows.push(['Totaal', '', f(ti), f(tb), f(ti - tb), '', '']);
      const csv = '\ufeff' + rows.map(r => r.map(c => /[;"\n]/.test(String(c)) ? '"' + String(c).replace(/"/g, '""') + '"' : c).join(';')).join('\r\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); a.download = `toetskikker-btw-Q${q}-${y}.csv`; document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      $('#btwMsg').textContent = l.length ? `${l.length} betalingen, ${eur(ti)} omzet, ${eur(tb)} btw.` : 'Geen betalingen in dit kwartaal.';
    };
  }

  async function loadItems() {
    const { data } = await sb.rpc('sprong_admin_items', { p_days: 30 }); const el = $('#items'); if (!el) return;
    if (!data || data.error) { el.innerHTML = '<p class="empty">Ophalen lukte niet.</p>'; return; }
    const rij = (r, extra) => `<div class="rev"><div><b>${E(r.vorm)}</b><br><small class="empty">${E(r.skill || r.sub || '')} · ${nf(r.n)} keer gemaakt${r.kids ? ' door ' + nf(r.kids) + ' kinderen' : ''} · ${r.pct}% goed · ${r.sec} sec${extra ? ' · ' + extra : ''}</small></div></div>`;
    const blok = (titel, uitleg, lijst, f) => `<h3 style="margin:14px 0 2px">${titel}</h3><p class="empty" style="margin:0 0 6px">${uitleg}</p>${lijst.length ? lijst.map(f).join('') : '<p class="empty">Niets gevonden.</p>'}`;
    if (!data.antwoorden) { el.innerHTML = '<p class="empty">Nog geen antwoorden van kinderen met een account. Zodra er geoefend wordt, zie je hier welke vragen te moeilijk of te makkelijk zijn. Een vraag telt mee vanaf 8 antwoorden van 3 kinderen. Gokken telt niet mee.</p>'; return; }
    el.innerHTML = `<p class="empty" style="margin:0">Laatste ${data.days} dagen, ${nf(data.antwoorden)} antwoorden. De cijfers in een vraag zijn vervangen door #, zodat dezelfde soort som bij elkaar staat.</p>`
      + blok('Te moeilijk of onduidelijk', 'Minder dan 40% goed. Kijk of de vraag klopt en of de uitleg helpt.', data.moeilijk, r => rij(r, r.fout ? 'meest gekozen fout: ' + E(r.fout) : ''))
      + blok('Te makkelijk', '97% of meer goed. Deze vraag leert een kind weinig.', data.makkelijk, r => rij(r))
      + blok('Kost veel tijd', 'Gemiddeld een minuut of langer.', data.traag, r => rij(r))
      + blok('Per onderdeel, moeilijkste eerst', 'Hoeveel procent goed over alle kinderen.', data.skills, r => `<div class="rev"><div><b>${E(r.skill)}</b> <small class="empty">${E(r.sub || '')} · ${nf(r.n)} antwoorden · ${r.pct}% goed</small></div></div>`);
  }

  async function loadHerr() {
    const { data } = await sb.rpc('sprong_admin_withdrawals'); const el = $('#herr'); if (!el) return;
    SIG.herr = Array.isArray(data) ? data.filter(r => !r.handled).length : 0; badges(); renderTips();
    const kh = $('#kHerr'); if (kh) { const tot = Array.isArray(data) ? data.length : 0; kh.classList.toggle('alert', SIG.herr > 0); kh.querySelector('b').textContent = SIG.herr ? SIG.herr + ' open' : nf(tot); kh.querySelector('small').textContent = SIG.herr ? 'nog terugbetalen, zie onder' : tot ? 'alles afgehandeld' : 'nog geen herroepingen'; if (SIG.herr) { const d = el.closest('details'); if (d) d.open = true; } }
    if (!Array.isArray(data) || !data.length) { el.innerHTML = '<p class="empty">Nog geen herroepingen.</p>'; return; }
    el.innerHTML = data.map(r => `<div class="rev"><div><b>${E(r.ref)}</b> · ${E(r.product)} · ${E(r.name)} · <a href="mailto:${E(r.email)}">${E(r.email)}</a> <small class="empty">${new Date(r.created_at).toLocaleString('nl-NL', { dateStyle: 'short', timeStyle: 'short' })}${r.bought_on ? ' · gekocht ' + new Date(r.bought_on).toLocaleDateString('nl-NL') : ''}</small>${r.note ? `<p style="margin:4px 0 0">${E(r.note)}</p>` : ''}</div>
      <button data-id="${r.id}" data-v="${r.handled ? 0 : 1}">${r.handled ? 'Terugbetaald, ongedaan maken' : 'Markeer als terugbetaald'}</button></div>`).join('');
    el.onclick = async e => { const b = e.target.closest('button'); if (!b) return; await sb.rpc('sprong_admin_withdrawal_set', { p_id: +b.dataset.id, p_done: b.dataset.v === '1' }); loadHerr(); };
  }

  // knoppen onder de tegels: eigen bezoek aan of uit, en opnieuw beginnen met tellen
  function bar() {
    const sb1 = $('#selfBtn'), rb = $('#resetBtn'); if (!sb1) return;
    const paint = () => { const off = selfOff(); sb1.setAttribute('aria-pressed', off); sb1.textContent = off ? 'Telt niet mee' : 'Telt mee'; };
    paint();
    sb1.onclick = () => { try { if (selfOff()) { localStorage.removeItem('tk_nostat'); localStorage.setItem('tk_stat_self', '1'); } else { localStorage.setItem('tk_nostat', '1'); localStorage.removeItem('tk_stat_self'); } } catch (e) {} paint(); };
    let t = null;
    rb.onclick = async () => {
      if (!rb.dataset.sure) { rb.dataset.sure = 1; rb.textContent = 'Zeker? Tellen begint opnieuw'; t = setTimeout(() => { delete rb.dataset.sure; rb.textContent = 'Cijfers resetten'; }, 4000); return; }
      clearTimeout(t); rb.disabled = true; rb.textContent = 'Bezig...';
      const { data, error } = await sb.rpc('sprong_admin_reset_stats');
      if (error || !data || data.error) { rb.disabled = false; delete rb.dataset.sure; rb.textContent = 'Resetten lukte niet'; return; }
      load();
    };
  }

  const setNum = (el, v) => { if (!el) return; const t = nf(v); if (el.textContent === t) return; el.textContent = t; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); };

  async function live() {
    const { data } = await sb.rpc('sprong_admin_online');
    if (!data || data.error) return;
    lastLive = Date.now();
    const k = $('#kLive'), d = $('#kToday');
    if (k) { setNum(k.querySelector('b'), data.online); k.querySelector('small').textContent = nf(data.online_app) + ' in de app'; }
    if (d) { setNum(d.querySelector('b'), data.today.bezoekers); const pvEl = d.querySelector('.pv'); if (pvEl) pvEl.textContent = nf(data.today.views) + " pagina's"; }
    const wh = $('#where'); if (wh) wh.innerHTML = (data.waar || []).map(r => `<span class="chip on">${E(nice(r.name))}${r.n > 1 ? ' · ' + nf(r.n) : ''}</span>`).join('');
    const sc = $('#sinceChip'); if (sc) { sc.hidden = !data.since; sc.textContent = data.since ? 'Telt vanaf ' + since(data.since) : ''; }
    loadWho();
    tick();
  }
  const ask = (title, body, okText, danger) => new Promise(res => {
    const o = document.createElement('div'); o.className = 'cfm'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true');
    o.innerHTML = `<div class="cfmb"><h3>${E(title)}</h3><p>${body}</p><div class="cfmr"><button type="button" data-x="0">Annuleren</button><button type="button" data-x="1" class="${danger ? 'bad' : 'ok'}" disabled>${E(okText)}</button></div></div>`;
    const done = v => { o.remove(); document.removeEventListener('keydown', kd); res(v); };
    const kd = e => { if (e.key === 'Escape') done(false); };
    o.onclick = e => { const x = e.target.dataset && e.target.dataset.x; if (x === '1') done(true); else if (x === '0' || e.target === o) done(false); };
    document.addEventListener('keydown', kd); document.body.appendChild(o);
    const ok = o.querySelector('[data-x="1"]'); setTimeout(() => { ok.disabled = false; }, 700); o.querySelector('[data-x="0"]').focus();
  });
  const askForm = (title, fieldsHtml, okText, read) => new Promise(res => {
    const o = document.createElement('div'); o.className = 'cfm'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true');
    o.innerHTML = `<div class="cfmb"><h3>${E(title)}</h3><div class="cfmf">${fieldsHtml}</div><div class="cfmr"><button type="button" data-x="0">Annuleren</button><button type="button" data-x="1" class="ok">${E(okText)}</button></div></div>`;
    const done = v => { o.remove(); document.removeEventListener('keydown', kd); res(v); };
    const kd = e => { if (e.key === 'Escape') done(null); };
    o.onclick = e => { const x = e.target.dataset && e.target.dataset.x; if (x === '1') done(read(o)); else if (x === '0' || e.target === o) done(null); };
    document.addEventListener('keydown', kd); document.body.appendChild(o);
    const f = o.querySelector('input,select'); if (f) f.focus();
  });
  const dag = d => d ? new Date(d).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' }) : '';
  async function loadFailed() {
    const { data } = await sb.rpc('sprong_admin_failed'); const el = $('#failWrap'); if (!el || !data || data.error) return;
    const l = data.lijst || []; SIG.fail = l.length; badges(); renderTips();
    if (!l.length) { el.innerHTML = ''; return; }
    el.innerHTML = `<h2>Betaling mislukt (${l.length})</h2><div class="card failcard"><p class="empty note">De app blijft 7 dagen gewoon werken. Daarna wordt het account gepauzeerd. Mails gaan automatisch op dag 0, 3 en 6.</p><div class="klist">${l.map(r => `<div class="kcard" data-acc="${E(r.id)}"><div class="kh"><span class="av" style="background:#FFF1CC;color:#8A5A00" aria-hidden="true">!</span><div class="pt"><b>${E(r.name || r.email)}</b><small>${E(r.email)} · ${r.price ? eur(r.price) + ' p/m' : ''}</small></div><span class="wacht">${r.status === 'unpaid' ? 'gepauzeerd' : r.dagen_over > 0 ? 'nog ' + r.dagen_over + (r.dagen_over === 1 ? ' dag' : ' dagen') : 'sluit vandaag'}</span></div><div class="ka"><button data-ac="toegang" data-d="7">Toegang +7 dagen</button><button data-ac="toegang" data-d="30">Toegang +30 dagen</button></div></div>`).join('')}</div></div>`;
    el.onclick = accClick;
  }
  async function accClick(e) {
    const b = e.target.closest('button[data-ac]'); if (!b) return; const card = b.closest('[data-acc]'), id = card.dataset.acc, a = b.dataset.ac, d = +b.dataset.d || 7;
    const nm = '<b>' + E(card.dataset.name || card.querySelector('.pt b').textContent) + '</b>';
    if (a === 'intern') { setIntern(card.dataset.email, b.dataset.on === '1'); loadAcc(); loadKids(); return; }
    if (a === 'edit') {
      const cur = card.dataset.name || '', role = b.dataset.role;
      const v = await askForm('Account wijzigen', `<label>Naam<input class="t" id="fN" maxlength="60" value="${E(cur)}"></label><label>Soort account<select class="t" id="fR"><option value="ouder"${role === 'ouder' ? ' selected' : ''}>Ouder</option><option value="leraar"${role === 'leraar' ? ' selected' : ''}>Leraar</option></select></label><p class="empty" style="margin:6px 0 0">Het mailadres kan hier niet veranderd worden.</p>`, 'Opslaan', o => ({ n: o.querySelector('#fN').value, r: o.querySelector('#fR').value }));
      if (!v) return; b.disabled = true; const { data: r } = await sb.rpc('sprong_admin_account_edit', { p_account: id, p_name: v.n, p_role: v.r });
      b.disabled = false; if (r && r.ok) { loadAcc(); loadLog(); loadAdmins(); } else { b.textContent = 'Mislukt'; } return;
    }
    if (a === 'del') {
      if (['active', 'pending', 'unpaid', 'paused'].includes(b.dataset.st)) { await ask('Nog niet te verwijderen', `${nm} heeft nog een lopend abonnement. Zeg dat eerst op in Mollie, wacht tot de status op opgezegd staat en probeer het dan opnieuw.`, 'Begrepen', false); return; }
      const go2 = await ask('Account verwijderen?', `${nm} wordt gewist, met alle kinderen, cijfers en vliegjes. Betalingen blijven bewaard voor de boekhouding. Dit kan niet ongedaan worden gemaakt.`, 'Ja, verwijder alles', true);
      if (!go2) return; b.disabled = true; const { data: r } = await sb.rpc('sprong_admin_account_delete', { p_account: id });
      if (r && r.ok) { loadAcc(); loadKids(); loadFailed(); loadLog(); } else { b.disabled = false; b.textContent = r && r.error === 'beheerder' ? 'Is beheerder' : 'Mislukt'; } return;
    }
    const go = a === 'toegang'
      ? await ask('Extra toegang geven?', `${nm} krijgt <b>${d} dagen</b> extra toegang, ook zonder betaling.`, `Ja, ${d} dagen erbij`, false)
      : await ask('Extra toegang stoppen?', `De extra toegang van ${nm} wordt weggehaald. Daarna geldt alleen wat er echt betaald is.`, 'Ja, stoppen', true);
    if (!go) return;
    b.disabled = true; const { data: r } = await sb.rpc('sprong_admin_account_set', { p_account: id, p_action: a, p_days: d });
    if (r && r.ok) { loadFailed(); loadAcc(); loadLog(); } else { b.disabled = false; b.textContent = 'Mislukt'; }
  }
  // lege blokken op Mensen: verbergen en samen in één regel noemen
  const LEEG = {};
  function leeg(id, txt) {
    const sec = $('#' + id); if (!sec) return; sec.hidden = !!txt; if (txt) LEEG[id] = txt; else delete LEEG[id];
    const l = $('#leegLine'), v = ['secKids', 'secFb'].filter(k => LEEG[k]).map(k => LEEG[k]);
    if (l) { l.hidden = !v.length; l.textContent = v.length ? 'Nog leeg: ' + v.join(', ') + '.' : ''; }
  }
  async function loadFeedback() {
    const el = $('#fbList'); if (!el) return;
    const { data } = await sb.rpc('sprong_admin_feedback');
    if (!data || data.error) { el.innerHTML = '<p class="empty">Laden lukte niet.</p>'; return; }
    const l = data.lijst || []; const open = l.filter(x => !x.done); SIG.fb = open.length; badges(); renderTips();
    leeg('secFb', l.length ? '' : 'berichten van ouders'); if (!l.length) return;
    const tel = {}; open.forEach(x => { tel[x.type] = (tel[x.type] || 0) + 1; });
    const top = Object.entries(tel).sort((a, b) => b[1] - a[1]).map(([t, n]) => `${E(t)}: ${n}`).join(' · ');
    el.innerHTML = `<p class="empty" style="margin:0 0 6px"><b>${open.length} open</b>${top ? ' · ' + top : ''}</p>` + l.map(x => `<div style="padding:10px 0;border-top:1px solid #e6e0d0${x.done ? ';opacity:.55' : ''}"><small>${dag(x.created_at)} · <b>${E(x.type)}</b>${x.role ? ' · ' + E(x.role) : ''}${x.email ? ' · ' + E(x.email) : ''}</small><div style="margin:4px 0 6px">${E(x.msg)}</div>${x.plaatje ? `<div data-img="${x.id}" style="margin:0 0 6px"><button data-iid="${x.id}">Bekijk screenshot</button></div>` : ''}<button data-fid="${x.id}" data-d="${x.done ? 0 : 1}">${x.done ? 'Weer openen' : 'Afvinken'}</button></div>`).join('');
    el.onclick = async e => { const ib = e.target.closest('[data-iid]'); if (ib) { ib.disabled = true; const { data: im } = await sb.rpc('sprong_admin_feedback_img', { p_id: +ib.dataset.iid }); if (typeof im === 'string' && im.startsWith('data:image/jpeg;base64,')) { const i = document.createElement('img'); i.src = im; i.alt = 'Screenshot'; i.style.cssText = 'max-width:100%;border-radius:8px;border:1px solid #e6e0d0'; ib.replaceWith(i); } else { ib.disabled = false; ib.textContent = 'Laden lukte niet'; } return; } const b = e.target.closest('[data-fid]'); if (!b) return; b.disabled = true; await sb.rpc('sprong_admin_feedback_set', { p_id: +b.dataset.fid, p_done: b.dataset.d === '1' }); loadFeedback(); };
  }
  async function loadKlaspassen() {
    const el = $('#kpList'); if (!el) return;
    const { data } = await sb.rpc('sprong_admin_klaspassen');
    if (!data || data.error) { el.innerHTML = '<p class="empty">Laden lukte niet.</p>'; return; }
    const l = data.lijst || [];
    if (!l.length) { el.innerHTML = '<p class="empty">Nog geen klaspassen gemaakt.</p>'; return; }
    el.innerHTML = `<p class="empty" style="margin:0 0 6px"><b>${l.length}</b> klaspassen · ${l.filter(x => x.door_leraar).length} door leraren zelf gemaakt</p>` + l.map(x => `<div style="padding:10px 0;border-top:1px solid #e6e0d0"><b>${E(x.naam)}</b> <small>${E(x.code)}</small><br><small>${x.gebruikt} van ${x.max_gebruik} gezinnen · tot ${dag(x.valid_until)} · ${x.door_leraar ? 'door leraar ' + E(x.leraar || '') : 'door jou'}</small></div>`).join('');
  }

  let TCH = null;
  const tchAll = force => { if (force || !TCH) TCH = Promise.all([sb.rpc('sprong_admin_teachers'), doneLoad()]).then(([r]) => { const l = (r.data && r.data.leraren) || [], m = {}; l.forEach(t => { if (t.email) m[String(t.email).toLowerCase()] = t; }); const zk = l.filter(t => !(t.klassen || []).length && !isIntern(t.email)); SIG.teach = zk.length; SIG.teachMail = zk.map(t => t.email).filter(Boolean); renderTips(); return m; }); return TCH; };
  async function loadTeachers() { await tchAll(true); }
  async function loadTeachersOld() {
    const el = $('#teachList'); if (!el) return;
    const { data } = await sb.rpc('sprong_admin_teachers');
    if (!data || data.error) { el.innerHTML = '<p class="empty">Laden lukte niet.</p>'; return; }
    const l = data.leraren || [];
    if (!l.length) { el.innerHTML = '<p class="empty">Nog geen leraren met een account.</p>'; return; }
    el.innerHTML = l.map(t => {
      const kl = (t.klassen || []).map(c => `<div style="margin:10px 0 0;padding:10px 12px;background:var(--tint,#f4efe3);border-radius:12px"><b>${E(c.name)}</b> <small>code ${E(c.code)}${c.race ? ' · klasrace aan' : ''}${c.klas_on ? ' · klasvijver aan' : ''}${c.stickers_on === false ? ' · stickers uit' : ''}</small>
        ${(c.leerlingen || []).length ? `<ul class="empty" style="margin:6px 0 0;padding-left:18px">${c.leerlingen.map(k => `<li>${E(k.nickname)}${k.groep ? ' (groep ' + E(k.groep) + ')' : ''} · ${k.sprongen} sprongen${k.laatst ? ' · laatst ' + dag(k.laatst) : ''}</li>`).join('')}</ul>` : '<p class="empty" style="margin:6px 0 0">Nog geen leerlingen.</p>'}</div>`).join('');
      return `<div style="padding:12px 0;border-top:1px solid #e6e0d0"><b>${E(t.name || t.email || 'Leraar')}</b><br><small>${E(t.email || '')} · sinds ${dag(t.created_at)} · ${(t.klassen || []).length} ${(t.klassen || []).length === 1 ? 'klas' : 'klassen'}</small>${kl || '<p class="empty" style="margin:6px 0 0">Nog geen klas gemaakt.</p>'}<div class="ka" style="margin-top:8px"><button data-find="${E(t.email || '')}">Zoek dit account</button></div></div>`;
    }).join('');
    el.onclick = e => { const b = e.target.closest('[data-find]'); if (!b) return; const q = $('#accQ'); if (!q) return; q.value = b.dataset.find; q.dispatchEvent(new Event('input')); q.scrollIntoView({ block: 'center' }); };
  }
  let accT = null; const MD = {};
  async function loadAcc() {
    const q = $('#accQ'); const el = $('#accList'); if (!el) return;
    if (q && !q._b) { q._b = 1; q.addEventListener('input', () => { clearTimeout(accT); accT = setTimeout(loadAcc, 300); }); }
    const qv = q ? q.value.trim() : '';
    let l;
    if (qv) { const { data } = await sb.rpc('sprong_admin_accounts', { p_q: q.value }); l = (data && data.lijst) || []; }
    else { l = await accAll(true); internStats(); }
    const TM = await tchAll().catch(() => ({}));
    if (!l.length) { el.innerHTML = '<p class="empty">Geen accounts gevonden.</p>'; return; }
    const ST = { active: 'lid', paused: 'gepauzeerd', canceled: 'opgezegd', pending: 'bezig met starten', unpaid: 'betaling mislukt, gepauzeerd' };
    const klBlok = t => (t.klassen || []).map(c => { const n = (c.leerlingen || []).length; return n ? `<details class="kkl"><summary><b>${E(c.name)}</b> <small>${E(c.code)} · ${n} ${n === 1 ? 'leerling' : 'leerlingen'}</small></summary><ul class="empty">${c.leerlingen.map(k => `<li>${E(k.nickname)}${k.groep ? ' (groep ' + E(k.groep) + ')' : ''} · ${k.sprongen} sprongen${k.laatst ? ' · laatst ' + dag(k.laatst) : ''}</li>`).join('')}</ul></details>` : `<div class="kkl"><b>${E(c.name)}</b> <small>${E(c.code)} · nog geen leerlingen</small></div>`; }).join('');
    const card = a => {
      const extra = a.access_until && new Date(a.access_until) > new Date(), intern = isIntern(a.email), lr = a.role === 'leraar', t = lr ? (TM[String(a.email || '').toLowerCase()] || { klassen: [] }) : null;
      const nk = t ? (t.klassen || []).length : 0, nl = t ? (t.klassen || []).reduce((n, c) => n + (c.leerlingen || []).length, 0) : 0, iets = a.status || a.sub_paid_until || extra || (a.betalingen || []).length;
      if (lr) MD[String(a.email || '').toLowerCase()] = { naam: a.name || (t && t.name) || '', kl: (t && t.klassen) || [] };
      const mk = (k, txt) => { const em = String(a.email || '').toLowerCase(), gd = DONE.has(k + ':' + em); return gd ? `<p class="kgd">✓ Al gemaild</p>` : `<button type="button" class="kmail" data-mailt="${k}" data-em="${E(a.email)}">${txt}</button>`; };
      const lact = lr && !intern ? (!nk ? mk('leraar_zonder_klas', 'Stuur uitleg: zo maak je een klas') : !nl ? mk('leraar_zonder_leerlingen', 'Stuur het bericht voor ouders') : '') : '';
      a._actie = !!lact && !/kgd/.test(lact);
      const tegels = lr ? (nk ? klBlok(t) : '<p class="kniets">Nog geen klas gemaakt</p>') + lact
        : iets ? `<div class="kn" style="grid-template-columns:1fr 1fr"><div><b style="font-size:15px">${E(ST[a.status] || 'geen abonnement')}</b><small>${a.maanden ? a.maanden + ' maanden betaald' : a.price ? 'maandpas' : 'los gekocht'}${a.price ? ' · ' + eur(a.price) : ''}</small></div><div><b style="font-size:15px">${a.sub_paid_until ? 'tot ' + dag(a.sub_paid_until) : extra ? 'tot ' + dag(a.access_until) : '-'}</b><small>${a.sub_paid_until ? 'betaald tot' : extra ? 'extra toegang' : 'niet betaald'}${a.pay_failed_at ? ' · mislukt ' + dag(a.pay_failed_at) : ''}${extra && a.sub_paid_until ? ' · extra tot ' + dag(a.access_until) : ''}</small></div></div>`
        : `<p class="kniets">Nog niets gekocht</p>`;
      const bet = (a.betalingen || []).map(p => `<li>${dag(p.created_at)} · ${eur(p.amount)} · ${E(p.product_id || '')} · ${p.refunded ? 'terugbetaald' : E(p.status)}</li>`).join('');
      return `<div class="kcard" data-acc="${E(a.id)}" data-name="${E(a.name || a.email)}" data-email="${E(a.email)}"><div class="kh"><span class="av named" aria-hidden="true">${E((a.name || a.email || '?').charAt(0).toUpperCase())}</span><div class="pt"><b>${E(a.name || a.email)} <i class="rtag ${lr ? 'l' : 'o'}">${lr ? 'Leraar' : 'Ouder'}</i></b><small class="km">${E(a.email)}</small><small class="km">Sinds ${dag(a.created_at)}</small></div>${intern ? '<span class="itag">intern</span>' : ''}</div>
      ${tegels}
      ${(a.kids || []).length ? `<p class="empty" style="margin:0">Kinderen: ${a.kids.map(E).join(', ')}</p>` : ''}${bet ? `<ul class="empty" style="margin:0;padding-left:18px">${bet}</ul>` : ''}
      <details class="more"><summary>Meer</summary><div class="ka">${lr ? '' : '<button data-ac="toegang" data-d="7">Toegang +7 dagen</button>'}<button data-ac="toegang" data-d="30">Toegang +30 dagen</button>${extra ? '<button data-ac="toegang_stop" class="warn">Extra toegang stoppen</button>' : ''}<button data-ac="edit" data-role="${E(a.role || 'ouder')}">Wijzigen</button><button data-ac="intern" data-on="${intern ? 0 : 1}">${intern ? 'Niet meer intern' : 'Markeer als intern'}</button><button data-ac="del" class="warn" data-st="${E(a.status || '')}">Account verwijderen</button></div></details></div>`;
    };
    const AF = window.__accF || '';
    const list = x => { const ks = x.filter(a => !AF || (AF === 'leraar' ? a.role === 'leraar' : AF === 'ouder' ? a.role !== 'leraar' : true)); const hs = ks.map(a => [a, card(a)]).filter(([a]) => AF !== 'actie' || a._actie).map(z => z[1]); return '<div class="klist">' + (hs.join('') || '<p class="empty">Niemand in deze lijst.</p>') + '</div>'; };
    { const f = $('#accF'); if (f && !f._b) { f._b = 1; f.onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; window.__accF = b.dataset.f; f.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); loadAcc(); }; } }
    l.forEach(card); { const n = l.filter(a => a._actie).length, fn = $('#accFn'); if (fn) { fn.hidden = !n; fn.textContent = n; } }
    if (qv) el.innerHTML = list(l);
    else {
      const real = l.filter(a => !isIntern(a.email)), own = l.filter(a => isIntern(a.email));
      const rl = real.filter(a => a.role === 'leraar'), ro = real.filter(a => a.role !== 'leraar');
      el.innerHTML = (real.length ? (ro.length ? `<h3 class="sub">Ouders (${ro.length})</h3>${list(ro)}` : '') + (rl.length ? `<h3 class="sub">Leraren (${rl.length})</h3>${list(rl)}` : '') : '<p class="empty">Nog geen echte accounts. Alleen jouw eigen en testaccounts.</p>') + (own.length ? `<details class="more"><summary>Eigen en testaccounts (${own.length})</summary>${list(own)}</details>` : '');
    }
    el.onclick = e => { const m = e.target.closest('[data-mailt]'); if (m) { const em = m.dataset.em, k = m.dataset.mailt; composeMail([em], k === 'leraar_zonder_klas' ? 'Je klas in Toetskikker: zo werkt het' : 'Het bericht voor de ouders van je klas staat klaar', k === 'leraar_zonder_klas' ? TIPBODY : codeBody((MD[em.toLowerCase()] || {}).naam, (MD[em.toLowerCase()] || {}).kl), k, k === 'leraar_zonder_klas' ? null : (() => { const ks = leegKl((MD[em.toLowerCase()] || {}).kl); return ks.length ? { knop: 'Bericht voor de ouders', link: deelUrl(ks[0]) } : null; })()); return; } accClick(e); };
  }
  const ACT = { vliegjes_zet: 'Vliegjes gezet', vliegjes_nul: 'Vliegjes op 0', reset_cijfers: 'Cijfers gereset', account_toegang: 'Extra toegang gegeven', account_toegang_stop: 'Extra toegang gestopt', account_gewijzigd: 'Account gewijzigd', account_verwijderd: 'Account verwijderd', kind_gewijzigd: 'Kind gewijzigd', kind_verwijderd: 'Kind verwijderd', beheerder_toegevoegd: 'Beheerder toegevoegd', beheerder_verwijderd: 'Beheerder verwijderd' };
  async function loadLog() {
    const { data } = await sb.rpc('sprong_admin_log_list'); const el = $('#logList'); if (!el || !data || data.error) return;
    const l = data.lijst || [];
    if (!l.length) { el.innerHTML = '<p class="empty">Nog niets gewijzigd.</p>'; return; }
    el.innerHTML = '<div class="plist">' + l.map(r => `<div class="prow"><div class="pt"><b>${E(ACT[r.action] || r.action)}</b><small>${E(r.target || '')}${r.detail ? ' · ' + E(/^\d+$/.test(r.detail) ? r.detail + ' dagen' : r.detail) : ''}</small></div><span class="ago" style="color:var(--soft)">${new Date(r.t).toLocaleString('nl-NL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span></div>`).join('') + '</div>';
  }
  const CAP = t => t ? t.charAt(0).toUpperCase() + t.slice(1) : t;
  const VIJ = { album: 'Ruilen', aan: 'Aankleden', kamer: 'Jouw eiland', coll: 'Verzameling', shirt: 'Shirt', kleur: 'Kleur' };
  const VIEW = { home: 'Beginscherm', welkom: 'Welkomstscherm', nieuw: 'Nieuwe kikker maken', res: 'Uitslag na een sprong', admin: 'Ouderdeel', quiz: 'Oefenen' };
  const wlabel = w => {
    w = String(w || ''); if (!w) return 'Onbekend';
    if (w.startsWith('oefenen:')) return 'Oefenen: ' + CAP(w.slice(8) || 'sprong');
    if (w.startsWith('spel:')) return 'Spel: ' + w.slice(5);
    if (w.startsWith('vijver:')) return 'De Vijver: ' + (VIJ[w.slice(7)] || w.slice(7));
    if (VIEW[w]) return VIEW[w];
    if (w.startsWith('/')) return w === '/app/' ? 'App' : w === '/' ? 'Site: homepage' : 'Site: ' + nice(w);
    return CAP(w);
  };
  const mm = sec => sec < 90 ? sec + ' sec' : Math.round(sec / 60) + ' min';
  async function loadPv() {
    const el = $('#pvBox'); if (!el) return;
    const { data: d } = await sb.rpc('sprong_admin_push_vraag', { p_days: 30 }); if (!d || d.error) { el.innerHTML = '<p class="empty">Laden lukte niet.</p>'; return; }
    const pc = (a, b) => b ? Math.round(a / b * 100) + '%' : '–';
    el.innerHTML = d.gezien ? `<div class="bars"><div class="bar"><span class="t">Schermpje gezien</span><b>${nf(d.gezien)}</b></div><div class="bar"><span class="t">Ouder zei ja</span><b>${nf(d.ja)} · ${pc(d.ja, d.gezien)}</b></div><div class="bar"><span class="t">Telefoon toegestaan</span><b>${nf(d.toegestaan)} · ${pc(d.toegestaan, d.gezien)}</b></div><div class="bar"><span class="t">Eerst naar beginscherm (iPhone)</span><b>${nf(d.ios)}</b></div><div class="bar"><span class="t">Telefoon geweigerd</span><b>${nf(d.geweigerd)}</b></div><div class="bar"><span class="t">Apparaten met seintjes nu</span><b>${nf(d.apparaten)}</b></div></div><p class="empty note">Laatste 30 dagen. Het schermpje komt na de eerste sprong, en nog één keer bij een reeks van 3 dagen als er toen "Nu niet" kwam.</p>` : `<p class="empty">Nog niemand heeft het schermpje gezien. Het verschijnt na de eerste sprong van een kind zonder account.${d.apparaten ? ' ' + nf(d.apparaten) + ' apparaten hebben seintjes aan.' : ''}</p>`;
  }
  // klikken leesbaar en per pagina gegroepeerd
  function klikGroep(rows) {
    if (!rows || !rows.length) return '<p class="empty">Nog geen klikken.</p>';
    const g = {};
    rows.forEach(r => { const p = String(r.name).split(' | '); const pg = p.length > 1 ? p[0].trim() : '?'; const lb = (p.length > 1 ? p.slice(1).join(' | ') : p[0]).replace(/^(Gratis|Kerst|Werkblad|Werkbladen|Groep\d) /, '').trim(); (g[pg] = g[pg] || { n: 0, l: [] }).n += r.n; g[pg].l.push({ name: lb, n: r.n }); });
    const pages = Object.entries(g).sort((x, y) => y[1].n - x[1].n);
    return pages.map(([pg, v], i) => `<details class="kg" ${i < 2 ? 'open' : ''}><summary><span>${E(pg === '/' ? 'Homepage' : pg === '?' ? 'Overig' : nice(pg))}</span><b>${nf(v.n)}</b></summary>${bars(v.l.sort((x, y) => y.n - x.n).slice(0, 10), r => r.name, 'n')}</details>`).join('');
  }
  const pctx = (a, b) => b ? Math.round(a / b * 100) + '%' : '–';
  async function loadUse() {
    const el = $('#useBox'); if (!el) return; const vl = $('#visList');
    const dd = days === 1 ? 1 : days;
    const [{ data: u }, { data: v }, { data: ah }] = await Promise.all([sb.rpc('sprong_admin_usage', { p_days: dd }), sb.rpc('sprong_admin_visits', { p_days: dd }), sb.rpc('sprong_admin_afhaak', { p_days: dd })]);
    if (!u || u.error) { el.innerHTML = '<p class="empty">Gebruik ophalen lukte niet.</p>'; return; }
    const T = u.trechter || {};
    const on = (u.onderdelen || []).filter(x => x.app || String(x.w).includes(':') || VIEW[x.w]);
    const nieuw = (on.find(x => x.w === 'nieuw') || {}).bezoekers || 0;
    const begon = Math.max(nieuw, T.kikker || 0);
    const steps = [['Site bekeken', T.site, 'site'], ['App geopend', T.app, 'app'], ['Begon aan een kikker', begon, 'begon'], ['Kikker gemaakt', T.kikker, 'kikker'], ['Eerste sprong klaar', T.ronde, 'ronde'], ['Drie sprongen klaar', T.ronde3, 'ronde3'], ['Terug na een dag', T.dag2, 'dag2'], ['Account gemaakt', T.account, 'account'], ['Betaald', T.betaald, 'betaald']];
    // grootste lek in de eerste stappen (ook bij kleine aantallen)
    const ACT = {
      app: 'De knop naar de app kan beter opvallen op de site.',
      begon: 'Kinderen openen de app maar beginnen niet. Maak het welkomstscherm korter en duidelijker.',
      kikker: 'Kinderen haken af bij kikker maken. Maak die stap korter, met minder keuzes.',
      ronde: 'De eerste sprong wordt niet afgemaakt. Kijk hieronder bij welke vraag ze stoppen.',
      ronde3: 'Na de eerste sprong stoppen veel kinderen. Maak het einde van een sprong uitnodigender.' };
    let lk = null;
    // stap 1 (site naar app) staat al als kerncijfer bovenaan; hier gaat het om het lek in de app. Score = kinderen kwijt × hoe groot het verlies is.
    for (let i = 2; i <= 5; i++) { const pr = steps[i - 1][1] || 0, c = steps[i][1] || 0; if (pr >= 2 && c < pr) { const lost = pr - c, r = c / pr, sc = lost * (1 - r); if (!lk || sc > lk.sc) lk = { i, r, lost, pr, c, sc }; } }
    if (!lk && (steps[0][1] || 0) >= 10 && (steps[1][1] || 0) / steps[0][1] < .25) lk = { i: 1, lost: steps[0][1] - (steps[1][1] || 0), pr: steps[0][1], c: steps[1][1] || 0, r: 0, sc: 0 };
    const LE = $('#useLek');
    if (LE) LE.innerHTML = lk ? `<div class="tips lek"><h3>Grootste lek ${days === 1 ? 'vandaag' : 'deze periode'}</h3><p><b>${nf(lk.lost)} van de ${nf(lk.pr)}</b> stoppen tussen <b>${E(steps[lk.i - 1][0].toLowerCase())}</b> en <b>${E(steps[lk.i][0].toLowerCase())}</b>.</p><p>${E(ACT[steps[lk.i][2]] || '')}</p>${lk.pr < LOWN ? '<small>Nog weinig data, kijk morgen opnieuw.</small>' : ''}</div>` : '';
    // kerncijfers
    const K = $('#useKpi');
    if (K) K.innerHTML = `<div class="k"><span>Bezoekers</span><b>${nf(T.site)}</b><small>${days === 1 ? 'vandaag' : days + ' dagen'}</small></div>
      <div class="k"><span>Naar de app</span><b>${pctx(T.app || 0, T.site)}</b><small>${nf(T.app)} van ${nf(T.site)}</small></div>
      <div class="k ${(T.ronde || 0) === 0 && (T.kikker || 0) > 0 ? 'bad' : 'hl'}"><span>Eerste sprong af</span><b>${nf(T.ronde)}<small class="of"> van ${nf(begon)}</small></b><small>van wie begon aan een kikker</small></div>`;
    // trechter: % per stap, nul grijs
    const top = Math.max(1, ...steps.map(x => x[1] || 0));
    el.innerHTML = steps.map(([n, c, key], i) => {
      const pr = i ? steps[i - 1][1] || 0 : 0, isLk = lk && lk.i === i, z = !(c || 0);
      return `<div class="fstep${z ? ' z' : ''}${isLk ? ' lk' : ''}"><span>${E(n)}</span><i style="width:${z ? 0 : Math.max(3, c / top * 100)}%"></i><b>${nf(c)}</b><em>${i && pr ? pctx(c || 0, pr) : ''}</em></div>`;
    }).join('') + '<p class="empty note" style="margin-top:10px">Percentage = hoeveel van de stap erboven doorging. Je eigen apparaten tellen niet mee (tablet van je kind: open één keer toetskikker.nl/beheer/?eigen).</p>';
    // In de app: één tabel per onderdeel
    const st = {}; (u.starts || []).forEach(x => { const m = /^(start|klaar|spel)_(.+)$/.exec(x.name); if (!m) return; (st[m[2]] = st[m[2]] || {})[m[1]] = x.n; });
    const rows = {};
    on.forEach(x => { if (['nieuw', 'home', 'welkom', 'res', 'admin', 'spel:Spellen'].includes(x.w) || !x.app) return; rows[wlabel(x.w)] = { b: x.bezoekers, s: x.secs }; });
    Object.entries(st).forEach(([kk, o]) => { const lb = o.spel && !o.start ? 'Spel: ' + kk : 'Oefenen: ' + CAP(kk); const r = rows[lb] = rows[lb] || {}; if (o.start) { r.st = o.start; r.af = o.klaar || 0; } if (o.spel) r.sp = o.spel; });
    const list = Object.entries(rows).sort((x, y) => (y[1].st || y[1].sp || y[1].b || 0) - (x[1].st || x[1].sp || x[1].b || 0) || (y[1].s || 0) - (x[1].s || 0));
    const scr = ['welkom', 'nieuw', 'home', 'res'].map(w => on.find(x => x.w === w)).filter(Boolean);
    const AH = ah && !ah.error ? ah : null, pv2 = (AH && AH.per_vraag) || [], pmx = Math.max(1, ...pv2.map(x => x.n)), topQ = pv2.slice().sort((x, y) => y.n - x.n)[0];
    const UA = $('#useApp');
    if (UA) UA.innerHTML = (list.length ? `<div class="atab"><div class="ath"><span>Onderdeel</span><span>Gestart</span><span>Af</span><span>Tijd</span></div>${list.slice(0, 10).map(([n, r]) => {
        const pct = r.st ? Math.round((r.af || 0) / r.st * 100) : null;
        return `<div class="atr"><span>${E(n)}</span><span>${r.st ? nf(r.st) : r.sp ? nf(r.sp) + 'x' : r.b ? nf(r.b) : '–'}</span><span class="${pct !== null && pct < 60 ? 'low' : ''}">${r.st ? nf(r.af || 0) + ' <small>' + pct + '%</small>' : '–'}</span><span>${r.s ? mm(Math.round(r.s / Math.max(1, r.b))) : '–'}</span></div>`; }).join('')}</div>` : '<p class="empty">Nog niemand gestart in deze periode.</p>')
      + (scr.length ? `<h3 class="sub">Schermen voor het oefenen</h3>${scr.map(x => `<div class="ubar u2"><span>${E(wlabel(x.w))}</span><em>${x.bezoekers} ${x.bezoekers === 1 ? 'bezoeker' : 'bezoekers'} · gemiddeld ${mm(Math.round(x.secs / x.bezoekers))}</em><i style="width:${Math.max(2, x.secs / Math.max(1, ...scr.map(y => y.secs)) * 100)}%"></i><b>${mm(x.secs)}</b></div>`).join('')}` : '')
      + (AH && AH.totaal ? `<h3 class="sub">Waar stoppen kinderen in een sprong?</h3>${pv2.map(x => `<div class="ubar"><span>Gestopt bij vraag ${x.vraag}</span><i class="${topQ && x.vraag === topQ.vraag ? 'low' : ''}" style="width:${Math.max(2, x.n / pmx * 100)}%"></i><b>${nf(x.n)}</b></div>`).join('')}` : '')
      + `<details class="more"><summary>Alle gebeurtenissen</summary>${bars(S && S.gebeurtenissen, r => EV[r.name] || r.name, 'n')}</details>`
      + `<p class="empty note" style="margin-top:12px">${!(AH && AH.totaal) ? 'Komt vanzelf zodra er data is: waar kinderen stoppen in een sprong. ' : ''}Totaal ${mm((u.totaal || {}).secs || 0)} bij ${nf((u.totaal || {}).bezoekers || 0)} bezoekers. Anoniem geteld, 90 dagen bewaard.</p>`;
    SIG.use = Object.entries(st).filter(([kk, o]) => o.start).map(([kk, o]) => ({ name: CAP(kk), start: o.start, klaar: o.klaar || 0, pct: Math.round((o.klaar || 0) / o.start * 100) })); renderTips();
    // routes
    if (!vl) return; const l = (v && v.lijst) || [];
    const sv = $('#sumVis'); if (sv) sv.textContent = l.length ? l.length + ' bezoeken' : '';
    if (!l.length) { vl.innerHTML = '<p class="empty">Nog geen bezoeken met route. Dit vult zich vanaf nu.</p>'; return; }
    const vrow = r => {
      const ev = {}; (r.events || []).forEach(n => ev[n] = (ev[n] || 0) + 1);
      const evs = Object.entries(ev).filter(([n]) => n !== 'spellen' && !/^dl:/.test(n)).map(([n, c]) => (EV[n] || n) + (c > 1 ? ' x' + c : '')).slice(0, 6).join(', ');
      const route = (r.route || []).slice(-10).map(x => `<span class="chip">${E(wlabel(x.w))} <em>${mm(x.s)}</em></span>`).join('');
      return `<div class="vrow"><div class="pt"><b>${r.nick ? E(r.nick) : 'Bezoeker ' + E(String(r.sid).slice(0, 4))}</b><small>${E(plaats(r.place))} · ${r.app ? 'app' : 'site'} · ${mm(r.secs)} · laatst ${new Date(r.laatst).toLocaleString('nl-NL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</small></div><div class="route">${route}</div>${evs ? `<small class="evs">${E(evs)}</small>` : ''}</div>`;
    };
    vl.innerHTML = '<div class="plist">' + l.slice(0, 10).map(vrow).join('') + '</div>' + (l.length > 10 ? `<details class="more"><summary>Meer bezoeken (${l.length - 10})</summary><div class="plist">${l.slice(10).map(vrow).join('')}</div></details>` : '');
  }
  /* herhalingsmeter: per onderdeel hoeveel vragen een herhaling waren (de app vond geen nieuwe meer). Boven 20% is er te weinig stof. */
  async function loadHerh() {
    const el = $('#herhBox'); if (!el) return;
    el.innerHTML = '<h3 class="sub">Herhalingsmeter</h3><p class="empty">Laden...</p>';
    const { data, error } = await sb.rpc('sprong_admin_herh', { p_days: 30 });
    if (error || !Array.isArray(data)) { el.innerHTML = '<h3 class="sub">Herhalingsmeter</h3><p class="empty">Ophalen lukte niet.</p>'; return; }
    const NM = { rekenen: 'Rekenen (gemengd)', taal: 'Taal (gemengd)', lezen: 'Lezen', breukkomma: 'Breuk, kommagetal en procent', vooraanzicht: 'Aanzichten', woordkeus: 'Het goede woord', klanken: 'Lastige klanken', dt: 'd, t of dt' };
    const lbl = k => NM[k] || (k.charAt(0).toUpperCase() + k.slice(1));
    const rows = data.filter(x => x.n >= 10);
    if (!rows.length) { el.innerHTML = '<h3 class="sub">Herhalingsmeter</h3><p class="empty">Nog te weinig gegevens. Dit vult zich vanzelf zodra kinderen oefenen (vanaf 10 vragen per onderdeel).</p>'; return; }
    const hoog = rows.filter(x => x.pct >= 20 && x.n >= 30);
    const bar = x => `<div class="ubar u2"><span>${E(lbl(x.skill))}${x.groep ? ' · groep ' + x.groep : ''}</span><em>${nf(x.herh)} van ${nf(x.n)} vragen waren een herhaling</em><i class="${x.pct >= 20 ? 'low' : ''}" style="width:${Math.max(2, Math.min(100, x.pct))}%"></i><b>${String(x.pct).replace('.', ',')}%</b></div>`;
    el.innerHTML = `<h3 class="sub">Herhalingsmeter</h3>${hoog.length ? `<div class="tips"><h3>Hier is te weinig stof</h3><ul class="tpl">${hoog.slice(0, 6).map(x => `<li class="warn"><i></i><span>${E(lbl(x.skill))}${x.groep ? ' (groep ' + x.groep + ')' : ''}: ${String(x.pct).replace('.', ',')}% herhaling. Vraag Claude om dit onderdeel aan te vullen.</span></li>`).join('')}</ul></div>` : '<p class="empty">Overal genoeg nieuwe vragen: nergens meer dan 20% herhaling.</p>'}
      ${rows.slice(0, 8).map(bar).join('')}${rows.length > 8 ? `<details class="more"><summary>Alle onderdelen (${rows.length})</summary>${rows.slice(8).map(bar).join('')}</details>` : ''}
      <p class="empty note">Laatste 30 dagen, anoniem. Een herhaling is een vraag die een kind al eerder kreeg, omdat de app geen nieuwe meer kon vinden. Boven 20% (bij minstens 30 vragen) is het tijd om aan te vullen.</p>`;
  }
  async function loadAdmins() {
    const { data } = await sb.rpc('sprong_admin_admins'); const el = $('#admList'); if (!el || !data || data.error) return;
    const l = data.lijst || [], own = !!data.owner;
    el.innerHTML = `<p class="empty note">${own ? 'Jij bent hoofdbeheerder. Alleen jij kunt beheerders toevoegen of weghalen.' : 'Alleen de hoofdbeheerder kan beheerders toevoegen of weghalen.'} Een beheerder ziet alles en kan gebruikers wijzigen en verwijderen. Alles wordt in het logboek bewaard.</p><div class="plist">${l.map(a => `<div class="prow" data-adm="${E(a.id)}" data-em="${E(a.email)}"><span class="av named" aria-hidden="true">${E((a.name || a.email).charAt(0).toUpperCase())}</span><div class="pt"><b>${E(a.name || a.email)}</b><small>${E(a.email)} · ${a.owner ? 'hoofdbeheerder' : 'beheerder'}</small></div>${own && !a.owner ? '<button type="button" class="tg warn" data-rm="1">Weghalen</button>' : ''}</div>`).join('')}</div>${own ? '<div class="addadm"><input class="t" id="admMail" type="email" placeholder="Mailadres van het account" autocomplete="off"><button type="button" class="btn2" id="admAdd">Beheerder toevoegen</button><p class="empty" id="admMsg" style="margin:6px 0 0">De ander maakt eerst zelf een account op toetskikker.nl en bevestigt het mailadres.</p></div>' : ''}`;
    el.onclick = async e => {
      const rm = e.target.closest('[data-rm]');
      if (rm) { const row = rm.closest('[data-adm]'); if (!await ask('Beheerder weghalen?', `<b>${E(row.dataset.em)}</b> kan daarna niet meer in beheer. Het account zelf blijft bestaan.`, 'Ja, weghalen', true)) return; rm.disabled = true; const { data: r } = await sb.rpc('sprong_admin_admin_remove', { p_id: row.dataset.adm }); if (r && r.ok) { loadAdmins(); loadLog(); } else { rm.disabled = false; rm.textContent = 'Mislukt'; } return; }
      if (e.target.closest('#admAdd')) {
        const em = $('#admMail').value.trim(), msg = $('#admMsg'); if (!/^\S+@\S+\.\S+$/.test(em)) { msg.textContent = 'Vul een geldig mailadres in.'; return; }
        if (!await ask('Beheerder toevoegen?', `<b>${E(em)}</b> krijgt volledige toegang tot beheer: alle gebruikers, cijfers en betalingen. Doe dit alleen voor iemand die je vertrouwt.`, 'Ja, toevoegen', true)) return;
        const { data: r } = await sb.rpc('sprong_admin_admin_add', { p_email: em });
        if (r && r.ok) { loadAdmins(); loadLog(); } else msg.textContent = r && r.error === 'geen_account' ? 'Dit mailadres heeft nog geen bevestigd account.' : r && r.error === 'al_beheerder' ? 'Dit is al een beheerder.' : 'Toevoegen lukte niet.';
      }
    };
  }
  const LAND = (() => { try { return new Intl.DisplayNames(['nl'], { type: 'region' }); } catch (e) { return null; } })();
  const plaats = p => { if (!p) return 'Plaats onbekend'; if (/^[A-Za-z]{2}$/.test(p)) { try { return (LAND && LAND.of(p.toUpperCase())) || p; } catch (e) { return p; } } return p; };
  const ago = n => n < 5 ? 'nu' : n < 60 ? n + 's geleden' : Math.round(n / 60) + ' min geleden';
  const dur = (sec, kort) => { sec = Math.max(0, Math.round(sec)); if (sec < 3600) { const m = Math.floor(sec / 60), x = sec % 60; return kort ? (m ? m + ' min' : sec + 's') : m + ':' + String(x).padStart(2, '0'); } const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60); return h + 'u ' + m + 'm'; };
  let whoT = null;
  const whoTick = () => { if (whoT) return; whoT = setInterval(() => { const el = $('#whoList'); if (!el || !el.isConnected) { clearInterval(whoT); whoT = null; return; } if (document.hidden) return; el.querySelectorAll('[data-t0]').forEach(n => { n.textContent = dur((Date.now() - +n.dataset.t0) / 1000, n.dataset.k); }); }, 1000); };
  async function loadWho() {
    const { data } = await sb.rpc('sprong_admin_online_list'); const el = $('#whoList'); if (!el || !data || data.error) return;
    const l = data.lijst || [];
    if (!l.length) { el.innerHTML = '<p class="empty wnone">Nu niemand online. Zodra iemand de site of app opent, zie je hier wie en waar.</p>'; return; }
    const okPath = x => typeof x === 'string' && /^\/[A-Za-z0-9\-_.\/]*$/.test(x) && !x.includes('..');
    const lbl = x => !x ? '' : x.charAt(0) === '/' ? nice(x) : x;
    el.innerHTML = '<div class="plist">' + l.map(r => {
      const path = r.pagina || (r.app ? '/app/' : '/'), naam = r.app ? (r.scherm || 'App') : lbl(path);
      const href = okPath(path) ? 'https://toetskikker.nl' + path : '';
      const now = Date.now(), ps = +r.pagina_sec || 0, bs = Math.max(+r.bezoek_sec || 0, ps);
      const rt = (r.route || []).map(lbl).filter(Boolean); if (rt.length && rt[rt.length - 1] === naam) rt.pop(); const route = rt.slice(-3);
      const sub = [r.app ? 'In de app' : 'Op de site']; if (r.place) sub.push(E(plaats(r.place)));
      return `<div class="prow wrow"><span class="av ${r.nick ? 'named' : 'anon'}" aria-hidden="true">${r.nick ? E(r.nick.charAt(0).toUpperCase()) : '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.8 20a7.2 7.2 0 0 1 14.4 0"/></svg>'}</span><div class="pt"><b class="${r.nick ? '' : 'anon'}">${r.nick ? E(r.nick) : 'Bezoeker'}</b><small>${sub.join(' · ')}</small>`
        + (href ? `<a class="wpage" href="${E(href)}" target="_blank" rel="noopener" title="${E(path)}"><span>${E(naam)}</span><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></a>` : `<span class="wpage nolink"><span>${E(naam)}</span></span>`)
        + (route.length ? `<span class="wroute"><em>Eerder</em>${route.map(E).join('<i aria-hidden="true">›</i>')}</span>` : '')
        + `</div><div class="wtime"><b data-t0="${now - ps * 1000}">${dur(ps)}</b><small>op pagina</small><small class="wses">bezoek <span data-t0="${now - bs * 1000}" data-k="1">${dur(bs, 1)}</span></small></div></div>`;
    }).join('') + '</div>';
    whoTick();
  }

  // Downloads: wat, wanneer, door wie (anoniem apparaat, plaats, kikkernaam als bekend)
  const FN = b => { let t = String(b || '').replace(/\.pdf$/i, '').replace(/^(Werkblad|Kerst|Gratis) /i, '').replace(/-werkblad/g, '').replace(/-/g, ' ');
    t = t.replace(/\bgroep (\d) (\d)\b/g, 'groep $1/$2'); return t.charAt(0).toUpperCase() + t.slice(1); };
  const BRON = b => { const x = String(b || 'direct').toLowerCase(); if (x === 'instagram-bio') return 'Instagram bio-link'; if (/facebook|^fb$|^meta$/.test(x)) return 'Facebook'; if (/instagram|^ig$/.test(x)) return 'Instagram'; if (/tiktok|^tt$/.test(x)) return 'TikTok';
    if (/google/.test(x)) return 'Google'; if (/bing|duckduckgo|ecosia/.test(x)) return 'Zoekmachine'; if (x === 'direct') return 'Direct of app'; if (/^werkblad-|^kerst-/.test(x)) return 'QR op werkblad'; if (/na.download|gratis-/.test(x)) return 'Eigen site'; return x; };
  // Meetbare links: iedereen die via een link met ?bron=... binnenkwam, en wat ze daarna deden.
  const LINK = { 'instagram-bio': ['Instagram bio-link', 'toetskikker.nl/insta'], 'kerst-doeboekje': ['QR-code in het kerstdoeboekje', ''],
    'fb-spel': ['Kerstspel: link in privébericht Facebook', ''], 'ig-spel': ['Kerstspel: link in privébericht Instagram', ''],
    'fb-spel-reactie': ['Kerstspel: link in reactie Facebook', ''], 'fb-groep-ef': ['Kerstspel: Facebookgroep executieve functies', ''] };
  async function loadLinks() {
    const el = $('#lkBox'); if (!el) return;
    const { data: d } = await sb.rpc('sprong_admin_links', { p_days: days });
    if (!d || d.error) { el.innerHTML = '<p class="empty">Links ophalen lukte niet.</p>'; return; }
    const per = days === 1 ? 'vandaag' : 'laatste ' + days + ' dagen';
    const rows = Array.isArray(d) ? d.slice() : [];
    if (!rows.some(r => r.bron === 'instagram-bio')) rows.unshift({ bron: 'instagram-bio', bezoekers: 0, downloads: 0, naar_app: 0, kikkers: 0, accounts: 0 });
    const bio = rows.find(r => r.bron === 'instagram-bio');
    const sl = $('#sumLk'); if (sl) sl.textContent = `Instagram bio: ${nf(bio.bezoekers)} bezoekers`;
    const st = (n, t, hl) => `<div class="lks${hl && n ? ' hl' : ''}"><b>${nf(n)}</b><span>${t}</span></div>`;
    const row = r => {
      const k = String(r.bron || '').toLowerCase(), nm = LINK[k] ? LINK[k][0] : /^werkblad-|^kerst-/.test(k) ? 'QR op werkblad: ' + k.replace(/^werkblad-/, '') : BRON(r.bron), url = LINK[k] && LINK[k][1];
      return `<div class="lkr${k === 'instagram-bio' ? ' top' : ''}"><div class="lkh"><b>${E(nm)}</b>${url ? `<button type="button" class="lkc" data-copy="https://${E(url)}">${E(url)} · kopieer</button>` : `<small>bron: ${E(k)}</small>`}</div>
        <div class="lkg">${st(r.bezoekers, 'bezoekers')}${st(r.downloads, 'download')}${st(r.naar_app, 'naar de app')}${st(r.kikkers, 'kikker gemaakt', 1)}${st(r.accounts, 'account', 1)}</div>
        ${r.bezoekers ? `<details class="more lkw" data-bron="${E(k)}"><summary>Wie klikte erop (${nf(r.bezoekers)})</summary><div class="plist lkwl"><p class="empty">Laden...</p></div></details>` : ''}</div>`;
    };
    el.innerHTML = rows.map(row).join('') + `<p class="empty note" style="margin-top:12px">Periode: ${per}. Een bezoeker telt bij de link waarmee die binnenkwam. De kolommen daarna tellen wat diezelfde bezoeker in dat bezoek nog deed. Zet <b>toetskikker.nl/insta</b> in je Instagram-bio. Een eigen link meten? Zet <b>?bron=naam</b> achter de link.</p>`;
    el.querySelectorAll('details.lkw').forEach(dt => dt.addEventListener('toggle', async () => {
      if (!dt.open || dt.dataset.done) return; dt.dataset.done = '1';
      const box = dt.querySelector('.lkwl');
      const { data: w } = await sb.rpc('sprong_admin_link_wie', { p_days: days, p_bron: dt.dataset.bron });
      if (!Array.isArray(w) || !w.length) { box.innerHTML = '<p class="empty">Niemand gevonden.</p>'; return; }
      box.innerHTML = w.map(v => {
        const wat = [v.download && 'Downloadde', v.naar_app && 'Opende de app', v.kikker && 'Maakte een kikker', v.account && 'Maakte een account'].filter(Boolean);
        const t = new Date(v.t0).toLocaleString('nl-NL', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
        const wie = v.nick ? E(v.nick) : 'Bezoeker ' + E(String(v.sid).slice(0, 4));
        return `<div class="vrow"><div class="pt"><b>${wie}</b> ${wat.length ? `<span class="dltag g">${E(wat.join(' · '))}</span>` : '<span class="dltag">Alleen gekeken</span>'}<small class="dlm">${E(t)} · ${E(plaats(v.place))} · ${E(v.dev || '')}</small></div></div>`;
      }).join('') + '<p class="empty note" style="margin-top:8px">Anoniem per apparaat, zonder cookies. Een naam zie je alleen als het kind in de app een kikker heeft.</p>';
    }));
    el.onclick = e => { const b = e.target.closest('[data-copy]'); if (!b) return; const t = b.textContent; (navigator.clipboard ? navigator.clipboard.writeText(b.dataset.copy) : Promise.reject()).then(() => { b.textContent = 'Gekopieerd'; setTimeout(() => { b.textContent = t; }, 1600); }).catch(() => {}); };
  }
  const SC = { Werkblad: '#17964A', Kerst: '#D7263D', Account: '#2B7DE9' };
  async function loadDl() {
    const el = $('#dlBox'); if (!el) return;
    const per = days === 1 ? 7 : days;
    const { data: d } = await sb.rpc('sprong_admin_downloads', { p_days: per });
    if (!d || d.error) { el.innerHTML = '<p class="empty">Downloads ophalen lukte niet.</p>'; return; }
    const sd = $('#sumDl'); if (sd) sd.textContent = d.totaal ? `${d.totaal} · ${d.naar_app} naar de app` : '';
    if (!d.totaal) { el.innerHTML = `<p class="empty">Nog geen downloads in de laatste ${per} dagen. Elke pdf telt mee, met het bestand erbij.</p>`; return; }
    const tr = d.vorige ? (() => { const df = d.totaal - d.vorige; return `<small class="dlt ${df >= 0 ? 'up' : 'dn'}">${df >= 0 ? '▲' : '▼'} ${Math.abs(df)} t.o.v. de ${per} dagen ervoor</small>`; })() : `<small class="dlt">${per} dagen</small>`;
    const ap = d.bezoekers ? Math.round(d.naar_app / d.bezoekers * 100) : 0;
    const so = d.soorten || {};
    const pd = d.per_dag || [], mx = Math.max(1, ...pd.map(x => x.n));
    const dl = x => new Date(x.dag + 'T12:00');
    const cols = pd.map(x => `<div class="dlc" title="${E(dl(x).toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' }))}: ${x.n} downloads door ${x.mensen} ${x.mensen === 1 ? 'persoon' : 'mensen'}"><b>${x.n || ''}</b><i style="height:${x.n ? Math.max(8, x.n / mx * 100) : 3}%" class="${x.n ? '' : 'z'}"></i><span>${E(dl(x).toLocaleDateString('nl-NL', { weekday: 'short' }).slice(0, 2))}<br>${dl(x).getDate()}</span></div>`).join('');
    const top = d.top || [], tm = Math.max(1, ...top.map(r => r.n));
    const topRow = r => `<div class="dlr"><span class="dlt1"><i class="dot" style="background:${SC[r.soort] || '#8A9BA0'}"></i>${E(FN(r.bestand))}</span><span class="dlbar"><i style="width:${Math.max(4, r.n / tm * 100)}%;background:${SC[r.soort] || '#8A9BA0'}"></i></span><b>${r.n}</b></div>`;
    const topHtml = top.slice(0, 8).map(topRow).join('') + (top.length > 8 ? `<details class="more"><summary>Alle bestanden (${top.length})</summary>${top.slice(8).map(topRow).join('')}</details>` : '');
    const bm = {}; (d.bronnen || []).forEach(b => { const k = BRON(b.bron); bm[k] = bm[k] || { n: 0, app: 0 }; bm[k].n += b.n; bm[k].app += b.app; });
    const bl = Object.entries(bm).sort((a, b) => b[1].n - a[1].n), bmx = Math.max(1, ...bl.map(x => x[1].n));
    const bronHtml = bl.map(([k, v]) => `<div class="dlr"><span class="dlt1">${E(k)}</span><span class="dlbar"><i style="width:${Math.max(4, v.n / bmx * 100)}%;background:#0B4A57"></i></span><b>${v.n}${v.app ? ` <em class="dlapp">${v.app} app</em>` : ''}</b></div>`).join('');
    const row = r => {
      const wat = (r.wat || []).map(x => `<span class="chip"><i class="dot" style="background:${SC[x.s] || '#8A9BA0'}"></i>${E(FN(x.b))}${x.n > 1 ? ' <em>×' + x.n + '</em>' : ''}</span>`).join(' ');
      const wie = r.nick ? E(r.nick) : 'Bezoeker ' + E(String(r.sid).slice(0, 4));
      const t = new Date(r.laatst).toLocaleString('nl-NL', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
      const tag = r.kikker ? '<span class="dltag g">Maakte een kikker</span>' : r.naar_app ? '<span class="dltag g">Opende de app</span>' : '';
      return `<div class="vrow"><div class="pt"><b>${wie}</b> ${tag}<small class="dlm">${E(t)} · ${E(plaats(r.place))} · ${E(r.dev || '')}${r.bron ? ' · via ' + E(BRON(r.bron)) : ''}</small></div><div class="dlw">${wat}</div></div>`;
    };
    const L = d.lijst || [];
    el.innerHTML = `
      <div class="dlk">
        <div class="k"><span>Downloads</span><b>${nf(d.totaal)}</b>${tr}</div>
        <div class="k"><span>Mensen</span><b>${nf(d.bezoekers)}</b><small>${(d.totaal / Math.max(1, d.bezoekers)).toLocaleString('nl-NL', { maximumFractionDigits: 1 })} per persoon</small></div>
        <div class="k hl"><span>Daarna naar de app</span><b>${nf(d.naar_app)}<small class="of"> van ${nf(d.bezoekers)}</small></b><small>${ap}%${d.kikker ? ' · ' + nf(d.kikker) + ' maakte een kikker' : ''}</small></div>
      </div>
      <div class="dlsplit">${Object.entries(so).map(([k, v]) => `<span><i class="dot" style="background:${SC[k] || '#8A9BA0'}"></i>${E(k === 'Werkblad' ? 'Werkbladen' : k === 'Kerst' ? 'Kerstpakket' : 'Accountpakketten')} <b>${v}</b></span>`).join('')}</div>
      <h3 class="sub">Per dag</h3><div class="dlch" role="img" aria-label="Downloads per dag">${cols}</div>
      <h3 class="sub">Meest gedownload</h3>${topHtml}
      ${bronHtml ? `<h3 class="sub">Waar komen ze vandaan</h3>${bronHtml}` : ''}
      <h3 class="sub">Wie downloadde wat</h3><div class="plist">${L.slice(0, 8).map(row).join('')}</div>${L.length > 8 ? `<details class="more"><summary>Meer bezoekers (${L.length - 8})</summary><div class="plist">${L.slice(8).map(row).join('')}</div></details>` : ''}
      <p class="empty note" style="margin-top:12px">Laatste ${per} dagen. Anoniem per apparaat, zonder cookies. Een naam zie je alleen als het kind in de app een kikker heeft. Groen = werkblad, rood = kerst, blauw = accountpakket.</p>`;
  }

  // Kikkers: alle gemaakte kikkers, ook zonder ouderaccount
  const WAT = n => ({ proef_done: 'Proeftoets', verhaal: 'Verhaal', instap_done: 'Instaptoets', signup: 'Account gemaakt', lid_zien: 'Prijzen bekeken' }[n] || String(n).replace(/^start_/, 'Oefenen: ').replace(/^spel_/, 'Spel: ').replace(/^Oefenen: mix$/, 'Oefenen: mix'));
  const agoK = t => { const h = (Date.now() - new Date(t)) / 36e5; return h < 1 ? Math.max(1, Math.round(h * 60)) + ' min' : h < 48 ? Math.round(h) + ' uur' : Math.round(h / 24) + ' dagen'; };
  async function loadKikkers() {
    const el = $('#kikBox'); if (!el) return;
    const { data: d } = await sb.rpc('sprong_admin_kikkers', { p_days: 90 });
    if (!d || d.error) { el.innerHTML = '<p class="empty">Kikkers ophalen lukte niet.</p>'; return; }
    const L = d.lijst || [];
    const rowA = L.map(r => {
      const wat = (r.wat || []).filter(n => n !== 'spellen').map(n => `<span class="chip">${E(WAT(n))}</span>`).join(' ') || '<span class="chip" style="opacity:.6">Nog niets gestart</span>';
      const mins = Math.max(1, Math.round((new Date(r.laatst) - new Date(r.aangemaakt)) / 60000));
      const wie = r.nick ? E(r.nick) : 'Kikker ' + E(String(r.sid).slice(0, 4));
      return `<div class="vrow"><div class="pt"><b>${wie}</b> <small style="color:var(--soft);font-weight:700">bestaat ${agoK(r.aangemaakt)} · laatst actief ${agoK(r.laatst)} geleden · ${r.dagen > 1 ? '<b style="color:#17964A">' + r.dagen + ' dagen geoefend</b>' : 'één dag, ' + mins + ' min'} · ${E(plaats(r.place))}${r.bron ? ' · via ' + E(BRON[r.bron] || r.bron) : ''}</small></div><div>${wat}</div></div>`;
    });
    const rows = rowA.join('');
    const acc = (d.met_account || []).map(k => `<div class="vrow"><div class="pt"><b>${E(k.nickname)}</b> <small style="color:var(--soft);font-weight:700">groep ${E(k.groep || '?')} · bestaat ${agoK(k.created_at)} · ${nf(k.sprongen)} sprongen · ${nf(k.antwoorden)} antwoorden${k.goed != null ? ' · ' + k.goed + '% goed' : ''}${k.laatst ? ' · laatst ' + agoK(k.laatst) + ' geleden' : ''}</small></div><div>${(k.vakken || []).map(v => `<span class="chip">${E(SUB[v.sub] || v.sub)} ${nf(v.n)}</span>`).join(' ')}</div></div>`).join('');
    el.innerHTML = `<div class="kpis small" style="margin:0 0 6px"><div class="k"><span>Kikkers gemaakt</span><b>${nf(d.totaal)}</b><small>laatste 90 dagen</small></div><div class="k"><span>Kwam terug</span><b>${nf(d.terug)}</b><small>oefende op meer dan één dag</small></div></div>
      ${acc ? `<h3 class="sub">Met ouderaccount (met antwoorden)</h3><div class="plist">${acc}</div>` : ''}
      <h3 class="sub">Alle kikkers</h3>${rows ? `<div class="plist">${rowA.slice(0, 12).join('')}</div>${L.length > 12 ? `<details class="more"><summary>Meer kikkers (${L.length - 12})</summary><div class="plist">${rowA.slice(12).join('')}</div></details>` : ''}` : '<p class="empty">Nog geen kikkers.</p>'}
      <p class="empty note" style="margin-top:12px">Zonder ouderaccount zie je wat een kikker heeft gestart en hoe lang hij bestaat, maar geen losse antwoorden. Die worden alleen bewaard bij een account. Naam zie je als het kind online was sinds de naam wordt meegestuurd.</p>`;
  }

  async function loadKids() {
    const [{ data }] = await Promise.all([sb.rpc('sprong_admin_kids'), accAll()]); const el = $('#kidList'); if (!el) return;
    const l = (data && data.kids) || [];
    internStats();
    if (!l.length) { leeg('secKids', 'kinderen met een ouderaccount'); return; }
    const kc = k => `<div class="kcard" data-kid="${E(k.id)}">
      <div class="kh"><span class="av named" aria-hidden="true">${E((k.nickname || '?').charAt(0).toUpperCase())}</span><div class="pt"><b>${E(k.nickname)}</b><small>Groep ${k.groep}${k.laatst ? ' · laatst ' + new Date(k.laatst).toLocaleDateString('nl-NL') : ' · nog niet geoefend'}</small></div>${kidIntern(k.nickname) ? '<span class="itag">intern</span>' : ''}${k.wacht ? '<span class="wacht">wacht op kind</span>' : ''}</div>
      <div class="kn"><div><b>${nf(k.sprongen)}</b><small>sprongen</small></div><div><b>${nf(k.antwoorden)}</b><small>antwoorden</small></div><div><b>${nf(k.sterren)}</b><small>sterren</small></div><div class="vl"><b>${nf(k.vliegjes)}</b><small>vliegjes</small></div></div>
      <div class="ka"><button data-a="vliegjes_zet">Vliegjes zetten</button><button data-a="vliegjes_nul">Vliegjes naar 0</button></div>
      <details class="more"><summary>Meer</summary><div class="ka"><button data-a="edit">Naam of groep</button><button data-a="reset_cijfers" class="warn">Cijfers resetten</button><button data-a="del" class="warn">Kind verwijderen</button></div></details></div>`;
    const real = l.filter(k => !kidIntern(k.nickname)), own = l.filter(k => kidIntern(k.nickname));
    leeg('secKids', real.length ? '' : 'kinderen met een ouderaccount');
    el.innerHTML = '<p class="empty note">Alleen kinderen met een ouder- of leraaraccount. Kinderen zonder account bewaren alles op hun eigen apparaat. Een aanpassing komt aan zodra het kind de app opent.</p>'
      + (real.length ? '<div class="klist">' + real.map(kc).join('') + '</div>' : '<p class="empty">Nog geen echte kinderen met een account. Alleen jouw eigen en testkinderen.</p>')
      + (own.length ? `<details class="more"><summary>Eigen en testkinderen (${own.length})</summary><div class="klist">${own.map(kc).join('')}</div></details>` : '');
    el.onclick = async e => {
      const b = e.target.closest('button[data-a]'); if (!b) return; const card = b.closest('[data-kid]'), id = card.dataset.kid, a = b.dataset.a;
      const k = l.find(x => x.id === id) || {}, naam = '<b>' + E(k.nickname || 'dit kind') + '</b>'; let n = 0, go = false;
      if (a === 'edit') {
        const v = await askForm('Kind wijzigen', `<label>Naam<input class="t" id="fN" maxlength="14" value="${E(k.nickname || '')}"></label><label>Groep<select class="t" id="fG">${[1, 2, 3, 4, 5, 6, 7, 8].map(g => `<option${g === k.groep ? ' selected' : ''}>${g}</option>`).join('')}</select></label>`, 'Opslaan', o => ({ n: o.querySelector('#fN').value, g: +o.querySelector('#fG').value }));
        if (!v || !v.n.trim()) return; b.disabled = true; const { data: r } = await sb.rpc('sprong_admin_kid_edit', { p_kid: id, p_nick: v.n, p_groep: v.g });
        b.disabled = false; if (r && r.ok) { loadKids(); loadAcc(); loadLog(); } else b.textContent = 'Mislukt'; return;
      }
      if (a === 'del') {
        if (!await ask('Kind verwijderen?', `${naam} wordt gewist, met alle <b>${nf(k.sprongen)}</b> sprongen en <b>${nf(k.vliegjes)}</b> vliegjes. Dit kan niet ongedaan worden gemaakt.`, 'Ja, verwijder', true)) return;
        b.disabled = true; const { data: r } = await sb.rpc('sprong_admin_kid_delete', { p_kid: id });
        if (r && r.ok) { loadKids(); loadAcc(); loadLog(); } else { b.disabled = false; b.textContent = 'Mislukt'; } return;
      }
      if (a === 'vliegjes_zet') {
        const v = prompt('Hoeveel vliegjes moet ' + (k.nickname || 'dit kind') + ' hebben? Nu: ' + nf(k.vliegjes)); if (v === null) return; n = parseInt(v, 10); if (!(n >= 0)) return;
        go = await ask('Vliegjes aanpassen?', `${naam} gaat van <b>${nf(k.vliegjes)}</b> naar <b>${nf(n)}</b> vliegjes.`, 'Ja, aanpassen', false);
      } else if (a === 'vliegjes_nul') {
        go = await ask('Vliegjes op 0 zetten?', `${naam} heeft nu <b>${nf(k.vliegjes)}</b> vliegjes. Die zijn daarna weg.`, 'Ja, op 0 zetten', true);
      } else {
        go = await ask('Cijfers resetten?', `Alle <b>${nf(k.sprongen)}</b> sprongen en <b>${nf(k.antwoorden)}</b> antwoorden van ${naam} worden gewist. Dit kan niet ongedaan worden gemaakt.`, 'Ja, wis alles', true);
      }
      if (!go) return;
      b.disabled = true; const { data: r } = await sb.rpc('sprong_admin_kid_set', { p_kid: id, p_action: a, p_n: n });
      if (r && r.ok) { loadKids(); loadLog(); } else { b.disabled = false; b.textContent = 'Mislukt, probeer opnieuw'; }
    };
  }
  function tick() {
    const u = $('#upd'); if (!u || !lastLive) return;
    const s = Math.round((Date.now() - lastLive) / 1000);
    u.textContent = s < 2 ? 'Live, zojuist bijgewerkt' : `Live, ${s} seconden geleden bijgewerkt`;
  }

  async function start() {
    const { data: { session } } = await sb.auth.getSession();
    if (!session) return login();
    $('#out').hidden = false;
    // tweestapsverificatie: beheer werkt pas met een code uit een app (de database dwingt dit ook af)
    const { data: mem } = await sb.rpc('sprong_is_admin_member');
    if (mem !== true) return claim();
    const { data: aal } = await sb.auth.mfa.getAuthenticatorAssuranceLevel();
    if ((!aal || aal.currentLevel !== 'aal2') && !MFA_SKIP) return mfa();
    const { data: isA } = await sb.rpc('sprong_is_admin');
    if (!isA) return mfa();
    $('#seg').hidden = false; nav().hidden = false; $('#out').hidden = true; { const cg = $('#cfg'); if (cg) { cg.hidden = false; cg.onclick = () => setTab(tab === 'beheer' ? 'vandaag' : 'beheer', true); } }
    if (window.tkMeldingen) window.tkMeldingen.init(sb);
    // eigen bezoek van de beheerder telt standaard niet mee, tenzij je dat hier zelf aanzet
    try { if (!localStorage.getItem('tk_stat_self')) localStorage.setItem('tk_nostat', '1'); } catch (e) {}
    await load();
    let n = 0;
    clearInterval(timer); timer = setInterval(() => { if (document.hidden) return; tick(); if (++n % 10 === 0) live(); }, 1000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) live(); });
  }
  $('#seg').onclick = e => { const b = e.target.closest('button'); if (!b) return; days = +b.dataset.d; document.querySelectorAll('#seg button').forEach(x => x.setAttribute('aria-pressed', x === b)); load(); };
  $('#out').onclick = async () => { await sb.auth.signOut(); clearInterval(timer); if (window.tkMeldingen) window.tkMeldingen.hide(); login(); };
  start();
})();
