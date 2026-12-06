/* Toetskikker beheer: cijfers over site, app, kinderen, geld en reviews. */
(function () {
  const sb = supabase.createClient('https://kkigybjlqkebbcwziqae.supabase.co', 'sb_publishable_WAt4lMh8TB8kU1tTePtjLg_LMV0SvIM', { auth: { persistSession: true, autoRefreshToken: true } });
  const $ = s => document.querySelector(s), main = $('#main');
  const E = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nf = n => (+n || 0).toLocaleString('nl-NL');
  const eur = n => '€' + (+n || 0).toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pct = (a, b) => b ? Math.round(a / b * 100) + '%' : '–';
  let days = 1, timer = null, lastLive = 0;
  const selfOff = () => { try { return !!localStorage.getItem('tk_nostat'); } catch (e) { return false; } };
  const since = v => v ? new Date(v).toLocaleString('nl-NL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';

  const PAGE = { '/': 'Homepage', '/app/': 'App', '/groep-7/': 'Groep 7', '/groep-8/': 'Groep 8', '/doorstroomtoets/': 'Doorstroomtoets', '/leraren/': 'Leraren', '/oefenen/': 'Uitleg' };
  const EV = { kid_new: 'Kind aangemaakt', round_done: 'Sprong afgerond', instap_done: 'Instaptoets gedaan', proef_done: 'Proeftoets gedaan', signup: 'Account aangemaakt', spellen: 'Spellen geopend', verkeer: 'Verkeersexamen geopend', install: 'App geïnstalleerd', mini_start: 'Mini-sprong gestart (site)', mini_done: 'Mini-sprong afgemaakt (site)', 'pay_maand': 'Betalen: maandpas', 'pay_toetspas': 'Betalen: toetspas', 'pay_jaar': 'Betalen: jaarpas', 'pay_cadeau': 'Betalen: cadeaubon', sub_start: 'Abonnement gestart', sub_pause: 'Abonnement gepauzeerd', sub_cancel: 'Abonnement opgezegd', sub_resume: 'Abonnement hervat', gift_redeem: 'Cadeaubon ingewisseld', lid_zien: 'Lid worden bekeken', join_klik: 'Word lid getikt', akkoord_mist: 'Akkoord vergeten', koop_klik_jaar: 'Jaarpas getikt', koop_klik_toetspas: 'Toetspas getikt', koop_klik_extra: 'Uitbreiding getikt', proef_dag5: 'Proefweek dag 5 bereikt', proef_voorbij: 'Proefweek voorbij' };
  const nice = n => { if (PAGE[n]) return PAGE[n]; const seg = String(n || '').split('/').filter(Boolean).pop() || String(n || ''); const t = seg.replace(/-/g, ' ').trim(); return t ? t.charAt(0).toUpperCase() + t.slice(1) : n; };
  const SUB = { rekenen: 'Rekenen', taal: 'Taal', lezen: 'Lezen', proef: 'Proeftoets', instap: 'Instaptoets', tafels: 'Tafels', brugklas: 'Brugklas', zomer: 'Zomer', fout: 'Lastige vragen', thema: 'Maandthema' };

  function login(msg) {
    $('#seg').hidden = true; $('#out').hidden = true;
    main.innerHTML = `<form class="login" id="lf"><h2 style="margin-top:0">Inloggen voor beheer</h2><p class="empty">Gebruik je ouderaccount van Toetskikker.</p>
      <label for="em">E-mail</label><input id="em" type="email" autocomplete="email" required><label for="pw">Wachtwoord</label><input id="pw" type="password" autocomplete="current-password" required>
      <button class="btn">Inloggen</button><div class="msg" id="lm">${E(msg || '')}</div></form>`;
    $('#lf').onsubmit = async e => { e.preventDefault(); const { error } = await sb.auth.signInWithPassword({ email: $('#em').value.trim(), password: $('#pw').value }); if (error) { $('#lm').textContent = 'Inloggen lukt niet. Klopt je e-mail en wachtwoord?'; return; } start(); };
  }

  function claim() {
    main.innerHTML = `<div class="login"><h2 style="margin-top:0">Geen toegang</h2><p>Dit deel is alleen voor de beheerder van Toetskikker.</p><p><a href="/app/">Terug naar de app</a></p></div>`;
  }

  const bars = (rows, label, val, fmt = nf, max) => {
    if (!rows || !rows.length) return '<p class="empty">Nog geen gegevens.</p>';
    const m = max || Math.max(...rows.map(r => +r[val] || 0), 1);
    return '<div class="bars">' + rows.map(r => `<div class="bar"><span class="t" title="${E(label(r))}"><i style="width:${Math.max(2, (+r[val] || 0) / m * 100)}%"></i>${E(label(r))}</span><b>${fmt(r[val])}</b></div>`).join('') + '</div>';
  };

  function chart(rows) {
    if (!rows || !rows.length) return '';
    const W = window.innerWidth < 640 ? 340 : 760, H = 220, P = { l: 34, r: 10, t: 10, b: 26 };
    const mx = Math.max(4, ...rows.map(r => Math.max(r.bezoekers, r.app, r.sprongen)));
    const x = i => P.l + (rows.length === 1 ? (W - P.l - P.r) / 2 : i * (W - P.l - P.r) / (rows.length - 1));
    const y = v => H - P.b - v / mx * (H - P.t - P.b);
    const line = (k, c) => `<polyline fill="none" stroke="${c}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${rows.map((r, i) => x(i) + ',' + y(r[k])).join(' ')}"/>`;
    const bw = Math.max(2, (W - P.l - P.r) / rows.length * .55);
    const grid = [0, .5, 1].map(f => `<line x1="${P.l}" x2="${W - P.r}" y1="${y(mx * f)}" y2="${y(mx * f)}" stroke="#ECE7DC"/><text x="${P.l - 6}" y="${y(mx * f) + 4}" text-anchor="end" font-size="13" fill="#8A9BA0">${Math.round(mx * f)}</text>`).join('');
    const step = Math.ceil(rows.length / 8);
    const xl = rows.map((r, i) => i % step ? '' : `<text x="${x(i)}" y="${H - 8}" text-anchor="${i === rows.length - 1 && rows.length > 2 ? 'end' : i === 0 && rows.length > 2 ? 'start' : 'middle'}" font-size="13" fill="#8A9BA0">${new Date(r.dag).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' })}</text>`).join('');
    const sp = rows.map((r, i) => `<rect x="${x(i) - bw / 2}" y="${y(r.sprongen)}" width="${bw}" height="${H - P.b - y(r.sprongen)}" rx="2" fill="#FFC531" opacity=".55"><title>${r.dag}: ${r.sprongen} sprongen</title></rect>`).join('');
    const dots = rows.map((r, i) => `<circle cx="${x(i)}" cy="${y(r.bezoekers)}" r="3" fill="#0B4A57"><title>${r.dag}: ${r.bezoekers} bezoekers, ${r.app} in de app</title></circle>`).join('');
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bezoekers, app en sprongen per dag">${grid}${sp}${line('app', '#17964A')}${line('bezoekers', '#0B4A57')}${dots}${xl}</svg>
      <div class="legend"><span><i style="background:#0B4A57"></i>Bezoekers</span><span><i style="background:#17964A"></i>In de app</span><span><i style="background:#FFC531"></i>Sprongen</span></div>`;
  }

  function tips(s) {
    const t = [], f = s.trechter;
    if (f.site > 30 && f.app / f.site < .15) t.push(`Maar ${pct(f.app, f.site)} van de bezoekers opent de app. Test een andere kop of knoptekst bovenaan.`);
    if (f.app > 20 && f.kind / f.app < .4) t.push(`Van wie de app opent, maakt ${pct(f.kind, f.app)} een kind aan. Maak die eerste stap korter.`);
    if (f.account > 5 && f.betaald / f.account < .1) t.push(`${pct(f.betaald, f.account)} van de nieuwe accounts betaalt. Herinner ouders op dag 5 van de proefweek.`);
    const mob = (s.apparaten || []).find(a => a.dev === 'mobiel'), tot = (s.apparaten || []).reduce((a, b) => a + b.n, 0);
    if (mob && tot > 20 && mob.n / tot > .6) t.push(`${pct(mob.n, tot)} komt op een telefoon. Check nieuwe dingen altijd eerst op mobiel.`);
    if (s.oefenen && s.oefenen.antwoorden > 50 && s.oefenen.gokken / s.oefenen.antwoorden > .15) t.push('Veel snelle antwoorden. Kinderen gokken vaak; misschien zijn de vragen te moeilijk of de beloning te snel.');
    if (s.lastig && s.lastig[0] && s.lastig[0].goed < 50) t.push(`Lastigste onderdeel: ${s.lastig[0].skill} (${s.lastig[0].goed}% goed). Goed onderwerp voor een uitlegpagina of filmpje.`);
    if (s.overig.reviews_wachten) t.push(`${s.overig.reviews_wachten} review(s) wachten op goedkeuring, onderaan deze pagina.`);
    if (!t.length) t.push('Nog te weinig gegevens voor tips. Na een paar dagen bezoek verschijnen hier aanwijzingen.');
    return '<ul>' + t.map(x => `<li>${E(x)}</li>`).join('') + '</ul>';
  }

  async function load() {
    const { data: s, error } = await sb.rpc('sprong_admin_stats', { p_days: days });
    if (error || !s) { main.innerHTML = '<p class="msg">Cijfers ophalen lukte niet.</p>'; return; }
    if (s.error === 'forbidden') return claim();
    let reeks = s.reeks; if (days === 1) { const { data: w } = await sb.rpc('sprong_admin_stats', { p_days: 7 }); if (w && w.reeks) reeks = w.reeks; }
    const { data: rt } = await sb.rpc('sprong_admin_retention', { p_days: Math.max(days, 30) });
    const f = s.trechter, g = s.geld, o = s.oefenen || {}, k = s.kinderen, a = s.accounts;
    const lbl = days === 1 ? 'vandaag' : `${days} dagen`;
    const steps = [['Bezoek site', f.site], ['Opent app', f.app], ['Maakt kind', f.kind], ['Maakt sprong', f.sprong], ['Account', f.account], ['Betaalt', f.betaald]];
    const fm = Math.max(1, ...steps.map(x => x[1]));
    const OPEN = window.innerWidth >= 760 ? 'open' : '';
    main.innerHTML = `
      <div class="kpis hero">
        <div class="k"><span>Sprongen ${lbl}</span><b>${nf(o.sprongen)}</b><small>${nf(o.antwoorden)} antwoorden</small></div>
        <div class="k"><span>Nieuwe accounts ${lbl}</span><b>+${nf(a.nieuw)}</b><small>${nf(a.totaal)} in totaal</small></div>
        <div class="k"><span>Omzet ${lbl}</span><b>${eur(g.omzet_periode)}</b><small>${nf(g.actief)} leden · ${eur(g.mrr)} per maand</small></div>
      </div>
      <div class="kpis small">
        <div class="k live" id="kLive"><span>Nu online</span><b>${nf(s.online)}</b><small>${nf(s.online_app)} in de app</small></div>
        ${days === 1 ? `<div class="k" id="kToday"><span>Bezoekers vandaag</span><b>${nf(s.today.bezoekers)}</b><small>${nf(s.today.views)} pagina's</small></div>` : `<div class="k"><span>Bezoekers ${lbl}</span><b>${nf(s.periode.bezoekers)}</b><small>${nf(s.periode.app_bezoekers)} in de app</small></div>`}
        <div class="k"><span>Actieve kinderen</span><b>${nf(k.actief7)}</b><small>laatste 7 dagen, van ${nf(k.totaal)}</small></div>
        <div class="k"><span>Terug na een dag</span><b>${rt && rt.dag1_n ? pct(rt.dag1_terug, rt.dag1_n) : '–'}</b><small>${rt && rt.dag1_n ? nf(rt.dag1_terug) + ' van ' + nf(rt.dag1_n) + ' kinderen' : 'nog te weinig data'}</small></div>
      </div>
      <div class="livebar">
        <span class="lv"><i></i><span id="upd">Live</span></span>
        <span class="where" id="where"></span>
        <span class="sp"></span>
        <span class="chip" id="sinceChip" hidden></span>
        <button type="button" class="tg" id="selfBtn" aria-pressed="false"></button>
      </div>
      <p class="empty note">Bots en voorvertoningen tellen niet mee: een bezoek telt pas na een tik, scroll of 15 seconden kijken. Nu online is wie de pagina in de laatste 50 seconden open had.</p>

      <div id="failWrap"></div>
      <h2>Wie is er online</h2><div class="card" id="whoList"><p class="empty">Laden...</p></div>
      <h2>Gebruik</h2><div class="card" id="useBox"><p class="empty">Laden...</p></div>
      <details class="sec"><summary><h2>Bezoeken en routes</h2></summary><div class="card" id="visList"><p class="empty">Laden...</p></div></details>
      <h2>Kinderen met een account</h2><div class="card" id="kidList"><p class="empty">Laden...</p></div>
      <h2>Wat ouders missen</h2><div class="card" id="fbList"><p class="empty">Laden...</p></div>
      <h2>Klaspassen</h2><div class="card" id="kpList"><p class="empty">Laden...</p></div>
      <h2>Leraren en klassen</h2><div class="card" id="teachList"><p class="empty">Laden...</p></div>
      <h2>Accounts zoeken</h2><div class="card" id="accBox"><input class="t" id="accQ" type="search" placeholder="Zoek op mailadres, naam of bijnaam van een kind" autocomplete="off" style="width:100%;margin-bottom:10px"><div id="accList"></div></div>

      <h2>${days === 1 ? 'Laatste 7 dagen' : 'Per dag'}</h2><div class="card">${chart(reeks)}</div>

      <h2>Van bezoek naar betalen</h2>
      <div class="card"><div class="funnel">${steps.map((x, i) => `<div class="fs"><span>${x[0]}</span><div><div class="fb" style="width:${Math.max(.5, x[1] / fm * 100)}%"></div></div><small>${nf(x[1])}${i ? ' · ' + pct(x[1], steps[i - 1][1]) : ''}</small></div>`).join('')}</div>
      <p class="empty" style="margin:10px 0 0">Elke stap telt unieke bezoekers per dag. Het percentage is ten opzichte van de stap erboven.</p></div>

      <div class="tips" style="margin-top:14px"><h3>Wat valt op</h3>${tips(s)}</div>

      <details class="sec" ${OPEN}><summary><h2>Bezoekers</h2></summary>
      <div class="grid2">
        <div class="card"><h3>Meest bekeken pagina's</h3>${bars(s.paginas, r => nice(r.name), 'n')}</div>
        <div class="card"><h3>Waar komen ze vandaan</h3>${bars(s.bronnen, r => r.bron === 'direct' ? 'Direct of app' : r.bron, 'n')}</div>
        <div class="card"><h3>Apparaat</h3>${bars(s.apparaten, r => r.dev, 'n')}</div>
        <div class="card"><h3>Waar wordt op geklikt</h3>${bars(s.klikken, r => r.name, 'n')}</div>
      </div>

      </details><details class="sec" ${OPEN}><summary><h2>In de app</h2></summary>
      <div class="grid2">
        <div class="card"><h3>Wat doen ze</h3>${bars(s.gebeurtenissen, r => EV[r.name] || r.name, 'n')}</div>
        <div class="card"><h3>Oefenen</h3><div class="bars">
          <div class="bar"><span class="t">Antwoorden</span><b>${nf(o.antwoorden)}</b></div><div class="bar"><span class="t">Goed</span><b>${o.goed ?? '–'}%</b></div>
          <div class="bar"><span class="t">Snel gegokt</span><b>${nf(o.gokken)}</b></div><div class="bar"><span class="t">Minuten geoefend</span><b>${nf(o.min)}</b></div></div>
          <h3 style="margin-top:14px">Populairste onderdelen</h3>${bars(s.onderdelen, r => SUB[r.sub] || r.sub, 'n')}</div>
        <div class="card"><h3>Lastigste vaardigheden</h3>${bars(s.lastig, r => r.skill + ' (' + r.n + ' antwoorden)', 'goed', v => v + '% goed', 100)}</div>
        <div class="card"><h3>Terugkomen</h3><div class="bars">
          <div class="bar"><span class="t">Terug de dag erna</span><b>${rt && rt.dag1_n ? pct(rt.dag1_terug, rt.dag1_n) + ' (' + nf(rt.dag1_n) + ')' : '–'}</b></div>
          <div class="bar"><span class="t">Terug na een week</span><b>${rt && rt.dag7_n ? pct(rt.dag7_terug, rt.dag7_n) + ' (' + nf(rt.dag7_n) + ')' : '–'}</b></div></div>
          <p class="empty" style="margin:10px 0 0">Van kinderen met een account. Tussen haakjes: hoeveel kinderen meetellen.</p>
          <h3 style="margin-top:14px">Accounts per bron</h3>${bars(rt && rt.bron, r => r.bron === 'direct' ? 'Direct of app' : r.bron, 'n')}</div>
        <div class="card"><h3>Kinderen en leraren</h3><div class="bars">
          <div class="bar"><span class="t">Kinderen gekoppeld aan een account</span><b>${nf(k.totaal)}</b></div><div class="bar"><span class="t">Groep 7 / groep 8</span><b>${nf(k.groep7)} / ${nf(k.groep8)}</b></div>
          <div class="bar"><span class="t">In een klas</span><b>${nf(k.in_klas)}</b></div><div class="bar"><span class="t">Leraren / klassen</span><b>${nf(a.leraren)} / ${nf(s.overig.klassen)}</b></div>
          <div class="bar"><span class="t">Meldingen aan</span><b>${nf(s.overig.push)}</b></div><div class="bar"><span class="t">Weekoverzicht per mail</span><b>${nf(s.overig.weekmail)}</b></div></div></div>
      </div>

      </details><details class="sec" ${OPEN}><summary><h2>Geld</h2></summary>
      <div class="grid2">
        <div class="card"><h3>Leden</h3><div class="bars">
          <div class="bar"><span class="t">Actief</span><b>${nf(g.actief)}</b></div><div class="bar"><span class="t">Gepauzeerd</span><b>${nf(g.gepauzeerd)}</b></div>
          <div class="bar"><span class="t">Opgezegd</span><b>${nf(g.opgezegd)}</b></div><div class="bar"><span class="t">Toetspassen</span><b>${nf(g.toetspas)}</b></div>
          <div class="bar"><span class="t">Terugbetaald</span><b>${nf(g.terugbetaald)}</b></div></div></div>
        <div class="card"><h3>Omzet per product (${lbl})</h3>${bars(g.per_product, r => r.product + ' · ' + r.n + 'x', 'bedrag', eur)}</div>
      </div>

      </details><details class="sec" ${OPEN}><summary><h2>Reviews ${s.overig.sterren ? '· gemiddeld ' + s.overig.sterren + ' sterren' : ''}</h2></summary><div class="card" id="revs"><p class="empty">Laden...</p></div></details>
      <details class="sec"><summary><h2>Codes voor gezinnen en klassen</h2></summary>
      <h3 class="sub">Meespringpas</h3><div class="card"><p style="margin:0 0 10px">Maak een Jaarpas-code voor een gezin dat erom vraagt. De code is niet te onderscheiden van een gekochte cadeaubon. Stuur hem per mail en gooi de aanvraag daarna weg.</p><button class="btn2" id="meeBtn">Maak een code</button> <b id="meeCode" style="font-size:20px;letter-spacing:1px;margin-left:10px;user-select:all"></b> <button class="btn2 ghost" id="meeCopy" hidden>Kopieer</button></div>
      <h3 class="sub">Klaspas</h3><div class="card"><p style="margin:0 0 10px">Een gratis klaspas voor een hele klas: 14 dagen gratis per gezin, de code werkt 14 dagen. Eén code, ouders vullen hem zelf in (zelfde plek als een cadeaucode). Maximaal 40 gezinnen per code. Mail de code naar de leraar.</p><input id="kpNaam" placeholder="School en groep, bijvoorbeeld Pius X groep 8" class="fld" style="width:min(380px,100%);margin-bottom:8px"> <button class="btn2" id="kpBtn">Maak klascode</button> <b id="kpCode" style="font-size:20px;letter-spacing:1px;margin-left:10px;user-select:all"></b></div>
      </details><details class="sec"><summary><h2>Herroepingen</h2></summary><div class="card" id="herr"><p class="empty">Laden...</p></div></details>
      <details class="sec" id="admSec"><summary><h2>Beheerders</h2></summary><div class="card" id="admList"><p class="empty">Laden...</p></div></details>
      <details class="sec" id="logSec"><summary><h2>Logboek van beheer</h2></summary><div class="card" id="logList"><p class="empty">Laden...</p></div></details>
      <details class="sec"><summary><h2>Wat de app leert van de antwoorden</h2></summary><div class="card" id="items"><p class="empty">Laden...</p></div></details>
      <details class="sec"><summary><h2>Tellen beheren</h2></summary><div class="card"><p class="empty" style="margin:0 0 10px">Begin opnieuw met tellen. Alle bezoekcijfers tot nu toe worden dan niet meer getoond. Dit kan niet ongedaan worden.</p><button type="button" class="tg warn" id="resetBtn">Cijfers resetten</button></div></details>`;
    loadReviews(); loadHerr(); loadItems(); loadUse(); loadKids(); loadFeedback(); loadKlaspassen(); loadTeachers(); loadFailed(); loadAcc(); loadLog(); loadAdmins(); bar(); live();
    $('#kpBtn').onclick = async e => { const nm = $('#kpNaam').value.trim(); if (!nm) { $('#kpCode').textContent = 'Vul eerst school en groep in.'; return; } e.target.disabled = true; const { data, error } = await sb.rpc('sprong_admin_klaspas_create', { p_naam: nm, p_max: 40 }); e.target.disabled = false; $('#kpCode').textContent = error || !data ? 'Lukt niet. Ben je ingelogd als beheerder?' : data; loadKlaspassen(); };
    $('#meeBtn').onclick = async e => { e.target.disabled = true; const { data, error } = await sb.rpc('sprong_admin_gift_create'); e.target.disabled = false; $('#meeCode').textContent = error || !data ? 'Lukt niet. Ben je ingelogd als beheerder?' : data; $('#meeCopy').hidden = !data; };
    $('#meeCopy').onclick = async e => { try { await navigator.clipboard.writeText($('#meeCode').textContent); e.target.textContent = 'Gekopieerd'; setTimeout(() => e.target.textContent = 'Kopieer', 1500); } catch (x) {} };
  }

  async function loadReviews() {
    const { data } = await sb.rpc('sprong_admin_reviews'); const el = $('#revs'); if (!el) return;
    if (!Array.isArray(data) || !data.length) { el.innerHTML = '<p class="empty">Nog geen reviews. Ouders kunnen een review geven in het ouderdeel van de app.</p>'; return; }
    el.innerHTML = data.map(r => `<div class="rev"><div><span class="st">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</span> <b>${E(r.display_name || 'Anoniem')}</b> <small class="empty">${new Date(r.created_at).toLocaleDateString('nl-NL')}</small><p style="margin:4px 0 0">${E(r.text)}</p></div>
      ${r.approved ? '<button data-id="' + r.id + '" data-v="0">Verbergen</button>' : '<button data-id="' + r.id + '" data-v="1">Tonen op site</button>'}<button data-id="${r.id}" data-v="x">Verwijderen</button></div>`).join('');
    el.onclick = async e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.v === 'x' && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Zeker?'; return; } await sb.rpc('sprong_admin_review_set', { p_id: +b.dataset.id, p_ok: b.dataset.v === 'x' ? null : b.dataset.v === '1' }); loadReviews(); };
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
    if (!Array.isArray(data) || !data.length) { el.innerHTML = '<p class="empty">Nog geen herroepingen.</p>'; return; }
    el.innerHTML = data.map(r => `<div class="rev"><div><b>${E(r.ref)}</b> · ${E(r.product)} · ${E(r.name)} · <a href="mailto:${E(r.email)}">${E(r.email)}</a> <small class="empty">${new Date(r.created_at).toLocaleString('nl-NL', { dateStyle: 'short', timeStyle: 'short' })}${r.bought_on ? ' · gekocht ' + new Date(r.bought_on).toLocaleDateString('nl-NL') : ''}</small>${r.note ? `<p style="margin:4px 0 0">${E(r.note)}</p>` : ''}</div>
      <button data-id="${r.id}" data-v="${r.handled ? 0 : 1}">${r.handled ? 'Terugbetaald, ongedaan maken' : 'Markeer als terugbetaald'}</button></div>`).join('');
    el.onclick = async e => { const b = e.target.closest('button'); if (!b) return; await sb.rpc('sprong_admin_withdrawal_set', { p_id: +b.dataset.id, p_done: b.dataset.v === '1' }); loadHerr(); };
  }

  // knoppen onder de tegels: eigen bezoek aan of uit, en opnieuw beginnen met tellen
  function bar() {
    const sb1 = $('#selfBtn'), rb = $('#resetBtn'); if (!sb1) return;
    const paint = () => { const off = selfOff(); sb1.setAttribute('aria-pressed', off); sb1.textContent = off ? 'Dit apparaat telt niet mee' : 'Dit apparaat telt mee'; };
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
    if (d) { setNum(d.querySelector('b'), data.today.bezoekers); d.querySelector('small').textContent = nf(data.today.views) + " pagina's"; }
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
    const l = data.lijst || [];
    if (!l.length) { el.innerHTML = ''; return; }
    el.innerHTML = `<h2>Betaling mislukt (${l.length})</h2><div class="card failcard"><p class="empty note">De app blijft 7 dagen gewoon werken. Daarna wordt het account gepauzeerd. Mails gaan automatisch op dag 0, 3 en 6.</p><div class="klist">${l.map(r => `<div class="kcard" data-acc="${E(r.id)}"><div class="kh"><span class="av" style="background:#FFF1CC;color:#8A5A00" aria-hidden="true">!</span><div class="pt"><b>${E(r.name || r.email)}</b><small>${E(r.email)} · ${r.price ? eur(r.price) + ' p/m' : ''}</small></div><span class="wacht">${r.status === 'unpaid' ? 'gepauzeerd' : r.dagen_over > 0 ? 'nog ' + r.dagen_over + (r.dagen_over === 1 ? ' dag' : ' dagen') : 'sluit vandaag'}</span></div><div class="ka"><button data-ac="toegang" data-d="7">Toegang +7 dagen</button><button data-ac="toegang" data-d="30">Toegang +30 dagen</button></div></div>`).join('')}</div></div>`;
    el.onclick = accClick;
  }
  async function accClick(e) {
    const b = e.target.closest('button[data-ac]'); if (!b) return; const card = b.closest('[data-acc]'), id = card.dataset.acc, a = b.dataset.ac, d = +b.dataset.d || 7;
    const nm = '<b>' + E(card.dataset.name || card.querySelector('.pt b').textContent) + '</b>';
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
  async function loadFeedback() {
    const el = $('#fbList'); if (!el) return;
    const { data } = await sb.rpc('sprong_admin_feedback');
    if (!data || data.error) { el.innerHTML = '<p class="empty">Laden lukte niet.</p>'; return; }
    const l = data.lijst || []; const open = l.filter(x => !x.done);
    if (!l.length) { el.innerHTML = '<p class="empty">Nog geen berichten.</p>'; return; }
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
    if (!l.length) { el.innerHTML = '<p class="empty">Nog geen klaspassen.</p>'; return; }
    el.innerHTML = `<p class="empty" style="margin:0 0 6px"><b>${l.length}</b> klaspassen · ${l.filter(x => x.door_leraar).length} door leraren zelf gemaakt</p>` + l.map(x => `<div style="padding:10px 0;border-top:1px solid #e6e0d0"><b>${E(x.naam)}</b> <small>${E(x.code)}</small><br><small>${x.gebruikt} van ${x.max_gebruik} gezinnen · tot ${dag(x.valid_until)} · ${x.door_leraar ? 'door leraar ' + E(x.leraar || '') : 'door jou'}</small></div>`).join('');
  }
  async function loadTeachers() {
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
  let accT = null;
  async function loadAcc() {
    const q = $('#accQ'); const el = $('#accList'); if (!el) return;
    if (q && !q._b) { q._b = 1; q.addEventListener('input', () => { clearTimeout(accT); accT = setTimeout(loadAcc, 300); }); }
    const { data } = await sb.rpc('sprong_admin_accounts', { p_q: q ? q.value : null });
    const l = (data && data.lijst) || [];
    if (!l.length) { el.innerHTML = '<p class="empty">Geen accounts gevonden.</p>'; return; }
    const ST = { active: 'lid', paused: 'gepauzeerd', canceled: 'opgezegd', pending: 'bezig met starten', unpaid: 'betaling mislukt, gepauzeerd' };
    el.innerHTML = '<div class="klist">' + l.map(a => {
      const extra = a.access_until && new Date(a.access_until) > new Date();
      const bet = (a.betalingen || []).map(p => `<li>${dag(p.created_at)} · ${eur(p.amount)} · ${E(p.product_id || '')} · ${p.refunded ? 'terugbetaald' : E(p.status)}</li>`).join('');
      return `<div class="kcard" data-acc="${E(a.id)}" data-name="${E(a.name || a.email)}"><div class="kh"><span class="av named" aria-hidden="true">${E((a.name || a.email || '?').charAt(0).toUpperCase())}</span><div class="pt"><b>${E(a.name || a.email)}</b><small>${E(a.email)} · ${a.role === 'leraar' ? 'leraar' : 'ouder'} · sinds ${dag(a.created_at)}</small></div></div>
      <div class="kn" style="grid-template-columns:1fr 1fr"><div><b style="font-size:15px">${E(ST[a.status] || 'geen abonnement')}</b><small>${a.maanden ? a.maanden + ' maanden betaald' : 'maandpas'}${a.price ? ' · ' + eur(a.price) : ''}</small></div><div><b style="font-size:15px">${a.sub_paid_until ? 'tot ' + dag(a.sub_paid_until) : '-'}</b><small>betaald tot${a.pay_failed_at ? ' · mislukt ' + dag(a.pay_failed_at) : ''}${extra ? ' · extra tot ' + dag(a.access_until) : ''}</small></div></div>
      ${(a.kids || []).length ? `<p class="empty" style="margin:0">Kinderen: ${a.kids.map(E).join(', ')}</p>` : ''}${bet ? `<ul class="empty" style="margin:0;padding-left:18px">${bet}</ul>` : ''}
      <div class="ka"><button data-ac="toegang" data-d="7">Toegang +7 dagen</button><button data-ac="toegang" data-d="30">Toegang +30 dagen</button>${extra ? '<button data-ac="toegang_stop" class="warn">Extra toegang stoppen</button>' : ''}</div>
      <div class="ka"><button data-ac="edit" data-role="${E(a.role || 'ouder')}">Wijzigen</button><button data-ac="del" class="warn" data-st="${E(a.status || '')}">Account verwijderen</button></div></div>`;
    }).join('') + '</div>';
    el.onclick = accClick;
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
  async function loadUse() {
    const el = $('#useBox'); if (!el) return; const vl = $('#visList');
    const dd = days === 1 ? 1 : days;
    const [{ data: u }, { data: v }] = await Promise.all([sb.rpc('sprong_admin_usage', { p_days: dd }), sb.rpc('sprong_admin_visits', { p_days: dd })]);
    if (!u || u.error) { el.innerHTML = '<p class="empty">Gebruik ophalen lukte niet.</p>'; return; }
    const T = u.trechter || {}, steps = [['Site bekeken', T.site], ['App geopend', T.app], ['Kikker gemaakt', T.kikker], ['Eerste sprong klaar', T.ronde], ['Drie sprongen klaar', T.ronde3], ['Terug na een dag', T.dag2], ['Account gemaakt', T.account], ['Betaald', T.betaald]];
    const top = Math.max(1, ...steps.map(x => x[1] || 0));
    const tr = steps.map(([n, c]) => `<div class="ubar"><span>${E(n)}</span><i style="width:${Math.max(2, (c || 0) / top * 100)}%"></i><b>${nf(c || 0)}</b></div>`).join('');
    const on = (u.onderdelen || []).filter(x => x.app || String(x.w).includes(':') || VIEW[x.w]);
    const tmax = Math.max(1, ...on.map(x => x.secs));
    const tl = on.length ? on.slice(0, 14).map(x => `<div class="ubar"><span>${E(wlabel(x.w))}<small>${x.bezoekers} ${x.bezoekers === 1 ? 'bezoeker' : 'bezoekers'} · gem. ${mm(Math.round(x.secs / x.bezoekers))}</small></span><i style="width:${Math.max(2, x.secs / tmax * 100)}%"></i><b>${mm(x.secs)}</b></div>`).join('') : '<p class="empty">Nog geen tijd gemeten. Vanaf nu wordt per onderdeel bijgehouden hoe lang kinderen bezig zijn.</p>';
    const st = {}; (u.starts || []).forEach(x => { const m = /^(start|klaar|spel)_(.+)$/.exec(x.name); if (!m) return; (st[m[2]] = st[m[2]] || {})[m[1]] = x.n; });
    const af = Object.entries(st).filter(([k, o]) => o.start).map(([k, o]) => { const kl = o.klaar || 0, pct = Math.round(kl / o.start * 100); return `<div class="ubar"><span>${E(CAP(k))}<small>${o.start} gestart · ${kl} af</small></span><i class="${pct < 60 ? 'low' : ''}" style="width:${Math.max(2, pct)}%"></i><b>${pct}%</b></div>`; }).join('');
    const sp = Object.entries(st).filter(([k, o]) => o.spel).sort((a, b) => b[1].spel - a[1].spel).slice(0, 8).map(([k, o]) => `<div class="ubar"><span>${E(k)}</span><i style="width:${Math.max(2, o.spel / Math.max(1, ...Object.values(st).map(z => z.spel || 0)) * 100)}%"></i><b>${o.spel}x</b></div>`).join('');
    el.innerHTML = `<p class="empty note">Totaal ${mm((u.totaal || {}).secs || 0)} bij ${nf((u.totaal || {}).bezoekers || 0)} bezoekers. Tijd wordt per 20 seconden geteld en 90 dagen bewaard. Alleen een anoniem nummer, geen namen.</p>
      <h3 class="sub">Hoever komen mensen</h3>${tr}
      <h3 class="sub">Tijd per onderdeel</h3>${tl}
      ${af ? `<h3 class="sub">Afgemaakt of gestopt</h3>${af}` : '<h3 class="sub">Afgemaakt of gestopt</h3><p class="empty">Dit vult zich zodra kinderen sprongen starten.</p>'}
      ${sp ? `<h3 class="sub">Spellen gestart</h3>${sp}` : ''}`;
    if (!vl) return; const l = (v && v.lijst) || [];
    if (!l.length) { vl.innerHTML = '<p class="empty">Nog geen bezoeken met route. Dit vult zich vanaf nu.</p>'; return; }
    vl.innerHTML = '<div class="plist">' + l.map(r => {
      const ev = {}; (r.events || []).forEach(n => ev[n] = (ev[n] || 0) + 1);
      const evs = Object.entries(ev).filter(([n]) => n !== 'spellen').map(([n, c]) => n + (c > 1 ? ' x' + c : '')).slice(0, 6).join(', ');
      const route = (r.route || []).slice(-10).map(x => `<span class="chip">${E(wlabel(x.w))} <em>${mm(x.s)}</em></span>`).join('');
      return `<div class="vrow"><div class="pt"><b>${r.nick ? E(r.nick) : 'Bezoeker ' + E(String(r.sid).slice(0, 4))}</b><small>${E(plaats(r.place))} · ${r.app ? 'app' : 'site'} · ${mm(r.secs)} · laatst ${new Date(r.laatst).toLocaleString('nl-NL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</small></div><div class="route">${route}</div>${evs ? `<small class="evs">${E(evs)}</small>` : ''}</div>`;
    }).join('') + '</div>';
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
  async function loadWho() {
    const { data } = await sb.rpc('sprong_admin_online_list'); const el = $('#whoList'); if (!el || !data || data.error) return;
    const l = data.lijst || [];
    if (!l.length) { el.innerHTML = '<p class="empty">Nu niemand online.</p>'; return; }
    el.innerHTML = '<div class="plist">' + l.map(r => {
      const pg = nice(r.pagina || '/'), where = r.app ? 'In de app' : 'Op de site';
      return `<div class="prow"><span class="av ${r.nick ? 'named' : ''}" aria-hidden="true">${r.nick ? E(r.nick.charAt(0).toUpperCase()) : '?'}</span><div class="pt"><b>${r.nick ? E(r.nick) : 'Nog geen naam'}</b><small>${E(plaats(r.place))} · ${where}${pg && pg !== 'App' && pg !== 'Homepage' ? ' · ' + E(pg) : ''}</small></div><span class="ago"><i></i>${ago(r.sec)}</span></div>`;
    }).join('') + '</div>';
  }
  async function loadKids() {
    const { data } = await sb.rpc('sprong_admin_kids'); const el = $('#kidList'); if (!el) return;
    const l = (data && data.kids) || [];
    if (!l.length) { el.innerHTML = '<p class="empty">Nog geen kinderen met een account.</p>'; return; }
    el.innerHTML = '<p class="empty note">Alleen kinderen met een ouder- of leraaraccount. Kinderen zonder account bewaren alles op hun eigen apparaat. Een aanpassing komt aan zodra het kind de app opent.</p><div class="klist">' + l.map(k => `<div class="kcard" data-kid="${E(k.id)}">
      <div class="kh"><span class="av named" aria-hidden="true">${E((k.nickname || '?').charAt(0).toUpperCase())}</span><div class="pt"><b>${E(k.nickname)}</b><small>Groep ${k.groep}${k.laatst ? ' · laatst ' + new Date(k.laatst).toLocaleDateString('nl-NL') : ' · nog niet geoefend'}</small></div>${k.wacht ? '<span class="wacht">wacht op kind</span>' : ''}</div>
      <div class="kn"><div><b>${nf(k.sprongen)}</b><small>sprongen</small></div><div><b>${nf(k.antwoorden)}</b><small>antwoorden</small></div><div><b>${nf(k.sterren)}</b><small>sterren</small></div><div class="vl"><b>${nf(k.vliegjes)}</b><small>vliegjes</small></div></div>
      <div class="ka"><button data-a="vliegjes_zet">Vliegjes zetten</button><button data-a="vliegjes_nul">Vliegjes naar 0</button><button data-a="reset_cijfers" class="warn">Cijfers resetten</button></div>
      <div class="ka"><button data-a="edit">Naam of groep</button><button data-a="del" class="warn">Kind verwijderen</button></div></div>`).join('') + '</div>';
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
    const { data: isA } = await sb.rpc('sprong_is_admin');
    $('#out').hidden = false;
    if (!isA) return claim();
    $('#seg').hidden = false;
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
