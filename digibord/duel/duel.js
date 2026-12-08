/* Vijverduel: touwtrekken over de vijver (team tegen team) of samen de reiger verjagen (hele klas). Eigen spel van Toetskikker. */
(function () {
  const $ = s => document.querySelector(s), D = document, G = () => window.gsap, V = window.TKVragen;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const KEY = 'tk_duel';
  let cfg = { mode: 'touw', groep: '8', ond: 'tafels', tijd: '5', beweeg: '1' }; try { Object.assign(cfg, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { }
  // #oefen=skill:breuken of #oefen=sub:rekenen: vragen over de weektaak van de klas
  const OEFEN = (() => { const m = location.hash.match(/^#oefen=(sub|skill):([a-z0-9_]{2,30})$/); if (!m) return null; return { kind: m[1], key: m[2] }; })();
  const OEFNM = { procenten: 'procenten', breuken: 'breuken', delen: 'delen', afronden: 'afronden', negatief: 'negatieve getallen', geld: 'rekenen met geld', tijd: 'rekenen met tijd', klok: 'klokkijken', vermenigvuldigen: 'vermenigvuldigen', tafels: 'de tafels', werkwoorden: 'werkwoordspelling', spelling: 'spelling', woordenschat: 'woordenschat', grammatica: 'grammatica', rekenen: 'rekenen', taal: 'taal' };
  if (OEFEN) { if (OEFEN.kind === 'sub' && (OEFEN.key === 'rekenen' || OEFEN.key === 'taal')) cfg.ond = OEFEN.key; else if (OEFEN.kind === 'skill' && !(V && V.heeftSkill && V.heeftSkill(OEFEN.key))) cfg.ond = 'mix'; }
  const oefSkill = () => OEFEN && OEFEN.kind === 'skill' && V.heeftSkill && V.heeftSkill(OEFEN.key) ? OEFEN.key : null;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (e) { } };
  const frog = (c, s, m, acc) => (window.Kikker ? Kikker.svg(c, s, m || 'blij', acc || '') : '');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const BEWEEG = [['Kikkersprongen', 'Iedereen doet 10 kikkersprongen op de plek'], ['Reiger', 'Sta 15 tellen op één been, net als een reiger'], ['Zwemmen', 'Zwem 10 slagen door de lucht'], ['Vliegjes vangen', 'Klap 5 keer boven je hoofd en vang de vliegjes'], ['Kwaak-hurken', 'Zak 8 keer door je knieën en zeg zacht kwaak'], ['Touwtrekken', 'Trek 10 keer aan een onzichtbaar touw'], ['Uitschudden', 'Schud je armen en benen los, alsof je uit het water komt']];
  const recKey = () => KEY + '_rec_' + cfg.groep + '_' + cfg.ond;
  const recGet = () => { try { return +localStorage.getItem(recKey()) || 0; } catch (e) { return 0; } };
  const tijdS = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  /* ---------- geluid ---------- */
  let ac = null; const tone = (f, d, type = 'sine', v = .12, slide = 0) => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(f * slide, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); } catch (e) { } };
  let kw = null; const kwaak = () => { try { kw = kw || new Audio('../../sfx/kwaak.mp3'); kw.currentTime = 0; kw.play().catch(() => { }); } catch (e) { } };
  const S = { goed: (hi) => { tone(hi ? 700 : 600, .1, 'triangle'); setTimeout(() => tone(hi ? 1050 : 900, .16, 'triangle'), 80); }, fout: () => tone(200, .28, 'sawtooth', .06, .6), tik: () => tone(900, .04, 'square', .03), win: () => { kwaak(); [523, 659, 784, 1046, 1318].forEach((f, i) => setTimeout(() => tone(f, .3, 'triangle', .11), 120 + i * 130)); }, plons: () => tone(160, .5, 'sine', .15, .3) };

  /* ---------- instellingen ---------- */
  function paint() {
    D.querySelectorAll('.ch').forEach(c => c.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(cfg[c.dataset.k] === b.dataset.v))));
    D.querySelectorAll('.mode').forEach(b => b.setAttribute('aria-pressed', String(cfg.mode === b.dataset.m)));
    $('#rTijd').hidden = cfg.mode !== 'touw'; $('#go').textContent = cfg.mode === 'touw' ? 'Start het duel' : 'Verjaag de reiger';
    const r = recGet(); $('#sRec').innerHTML = cfg.mode === 'reiger' && r ? `<span class="rec">Klasrecord groep ${cfg.groep}: ${tijdS(r)}</span>` : '';
  }
  D.querySelectorAll('.ch').forEach(c => c.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; cfg[c.dataset.k] = b.dataset.v; save(); paint(); S.tik(); }));
  D.querySelectorAll('.mode').forEach(b => b.addEventListener('click', () => { cfg.mode = b.dataset.m; save(); paint(); S.tik(); }));
  $('#f1').innerHTML = frog('#2FC468', 130, 'blij', 'muts'); $('#f2').innerHTML = frog('#FFC531', 130, 'blij', 'sjaal'); paint();
  $('#bFs').onclick = () => { try { D.fullscreenElement ? D.exitFullscreen() : D.documentElement.requestFullscreen(); } catch (e) { } };

  /* ---------- spelstaat ---------- */
  let st = null;
  const niveau = () => V.niveauVoorGroep(cfg.groep) + (cfg.groep === '8' && st && st.goedTot > 30 ? 1 : 0);
  const nieuweVraag = () => V.vraag({ niveau: niveau(), onderwerp: cfg.ond, seen: st.seen, skill: oefSkill(), alleenGetal: !oefSkill() && (cfg.ond === 'tafels' || cfg.ond === 'rekenen') });

  function panelHTML(cls, titel) { return `<div class="pn ${cls}"><span class="pt">${titel}</span><div class="q"></div><div class="ans"></div><div class="pad"></div><div class="fb"></div></div>`; }
  function maakPanel(el, team) {
    const P = { el, team, q: null, inv: '', lock: false };
    const qEl = el.querySelector('.q'), aEl = el.querySelector('.ans'), pad = el.querySelector('.pad'), fb = el.querySelector('.fb');
    P.nieuw = () => { P.q = nieuweVraag(); P.inv = ''; P.lock = false; qEl.textContent = P.q.q; qEl.classList.toggle('lang', P.q.q.length > 22); aEl.textContent = '';
      if (P.q.num) { aEl.style.display = ''; pad.className = 'pad'; pad.innerHTML = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'wis', '0', 'ok'].map(k => `<button type="button" data-k="${k}" class="${k === 'wis' ? 'wis' : k === 'ok' ? 'ok' : ''}">${k === 'wis' ? 'wissen' : k === 'ok' ? 'OK' : k}</button>`).join(''); }
      else { aEl.style.display = 'none'; pad.className = 'mc'; pad.innerHTML = P.q.o.map(o => `<button type="button" data-o="${esc(o)}">${esc(o)}</button>`).join(''); }
      if (G() && !reduce) G().fromTo(qEl, { scale: .85, opacity: 0 }, { scale: 1, opacity: 1, duration: .3, ease: 'back.out(2)' }); };
    const toon = (txt, ok) => { fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.textContent = txt; void fb.offsetWidth; fb.classList.add('on'); setTimeout(() => fb.classList.remove('on'), ok ? 550 : 1300); };
    P.check = given => { if (P.lock || !st || st.pauze || st.klaar) return; P.lock = true; const ok = String(given) === String(P.q.ok); { const sk = P.q.skill; if (sk) { st.nk[sk] = (st.nk[sk] || 0) + 1; if (!ok) st.fk[sk] = (st.fk[sk] || 0) + 1; } }
      if (ok) { toon(['Goed!', 'Top!', 'Yes!', 'Knap!'][Math.floor(Math.random() * 4)], true); S.goed(team === 1); goed(team); setTimeout(() => { if (st && !st.klaar) P.nieuw(); }, 600); }
      else { toon('Goed was: ' + P.q.ok, false); S.fout(); el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); pad.querySelectorAll('[data-o]').forEach(b => { if (b.dataset.o === String(P.q.ok)) b.classList.add('goed'); else if (b.dataset.o === String(given)) b.classList.add('fout'); }); setTimeout(() => { if (st && !st.klaar) P.nieuw(); }, 1400); } };
    pad.addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (!b || P.lock || !st || st.pauze) return; e.preventDefault(); b.classList.add('dn'); setTimeout(() => b.classList.remove('dn'), 120);
      if (b.dataset.o != null) return P.check(b.dataset.o); const k = b.dataset.k; S.tik();
      if (k === 'wis') P.inv = P.inv.slice(0, -1); else if (k === 'ok') { if (P.inv) P.check(P.inv); return; } else if (P.inv.length < 5) P.inv += k; aEl.textContent = P.inv; });
    return P;
  }

  /* ---------- arena-tekeningen ---------- */
  const scnTouw = `<svg class="scn" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true"><path d="M0 210 Q250 190 500 205 T1000 200 V300 H0Z" fill="#F4FAFC"/><ellipse cx="500" cy="262" rx="150" ry="30" fill="#4FA9C9"/><ellipse cx="500" cy="258" rx="128" ry="22" fill="#77C3DD"/><path d="M420 256 q20-8 40 0 M520 262 q20-8 40 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/><ellipse cx="160" cy="262" rx="120" ry="20" fill="#2E8B57" opacity=".9"/><ellipse cx="840" cy="262" rx="120" ry="20" fill="#2E8B57" opacity=".9"/><line id="rope" x1="180" y1="200" x2="820" y2="200" stroke="#B07A3E" stroke-width="7" stroke-linecap="round"/><line x1="500" y1="150" x2="500" y2="235" stroke="#0E2A33" stroke-width="3" stroke-dasharray="8 8" opacity=".35"/><g id="flag"><line x1="0" y1="200" x2="0" y2="160" stroke="#0E2A33" stroke-width="4"/><path d="M0 160 L34 170 L0 182 Z" fill="#E5484D"/></g></svg>`;
  const reigerSVG = `<svg viewBox="0 0 220 300" aria-hidden="true"><ellipse cx="110" cy="288" rx="80" ry="10" fill="rgba(0,0,0,.12)"/><path d="M95 200 L88 286 M125 200 L132 286" stroke="#E0A040" stroke-width="6" stroke-linecap="round"/><path d="M88 286 l-14 4 M88 286 l6 6 M132 286 l14 4 M132 286 l-6 6" stroke="#E0A040" stroke-width="5" stroke-linecap="round"/><ellipse cx="112" cy="168" rx="58" ry="40" fill="#8FA9BF"/><path d="M60 160 Q40 190 70 205 Q100 200 112 186" fill="#6E8EA8"/><g id="rg"><path d="M140 150 Q170 120 150 90 Q132 64 152 44" stroke="#9DB8CC" stroke-width="20" fill="none" stroke-linecap="round"/><ellipse cx="160" cy="40" rx="22" ry="17" fill="#B5CADB"/><path d="M178 38 L222 46 L178 48 Z" fill="#F2B233"/><circle cx="164" cy="35" r="4.5" fill="#0E2A33"/><circle cx="165.5" cy="33.5" r="1.4" fill="#fff"/><path d="M150 26 Q128 18 112 30 Q130 28 148 34" fill="#2B3A47"/></g><path d="M80 150 Q112 130 150 152" stroke="#B5CADB" stroke-width="6" fill="none" opacity=".7"/></svg>`;

  function start() {
    save(); D.body.classList.add('speelt'); $('#set').hidden = true; $('#spel').hidden = false; $('#ov').hidden = true;
    const touw = cfg.mode === 'touw', STEPS = 7, veren = { 6: 20, 7: 25, 8: 30 }[cfg.groep] || 25;
    st = { touw, pos: 0, sc: [0, 0], goedTot: 0, sinds: 0, tijd: touw ? +cfg.tijd * 60 : 0, pauze: false, klaar: false, seen: new Set(), veren, max: veren, t0: Date.now(), timer: null, beweegs: 0, nk: {}, fk: {} };
    $('#tNaam').textContent = touw ? 'Touwtrekken over de vijver' : 'Samen tegen de Reiger'; $('#tTijd').textContent = tijdS(st.tijd); $('#bPauze').textContent = 'Pauze';
    const ar = $('#arena'), pn = $('#panels');
    if (touw) {
      ar.innerHTML = scnTouw + `<span class="nm l">Team Groen<i id="s0">0</i></span><span class="nm r">Team Geel<i id="s1">0</i></span><div class="tf" id="fl" style="left:18%">${frog('#2FC468', 170, 'blij', 'muts')}</div><div class="tf" id="fr" style="left:82%">${frog('#FFC531', 170, 'blij', 'sjaal')}</div>`;
      pn.className = 'panels'; pn.innerHTML = panelHTML('g', 'Team Groen') + panelHTML('y', 'Team Geel');
      st.P = [maakPanel(pn.children[0], 0), maakPanel(pn.children[1], 1)];
    } else {
      ar.innerHTML = `<svg class="scn" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true"><path d="M0 220 Q300 200 520 215 T1000 205 V300 H0Z" fill="#F4FAFC"/><ellipse cx="760" cy="270" rx="230" ry="26" fill="#77C3DD"/><path d="M640 268 q20-8 40 0 M780 274 q20-8 40 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/></svg><span class="nm l">Onze klas<i id="s0">0</i></span><div class="tf" style="left:14%">${frog('#2FC468', 160, 'blij', 'muts')}</div><div class="tf" style="left:27%;width:clamp(70px,8vw,120px)">${frog('#FFC531', 120, 'blij', 'sjaal')}</div><div class="tf" id="rgr" style="left:70%;width:clamp(110px,12vw,190px);bottom:2%">${reigerSVG}</div><div class="feer"><span id="vN">${veren} veren</span><span class="bar"><i id="vB" style="width:100%"></i></span></div>`;
      pn.className = 'panels een'; pn.innerHTML = panelHTML('k', 'Hele klas'); st.P = [maakPanel(pn.children[0], 0)];
    }
    st.P.forEach(p => p.nieuw()); posUpd();
    clearInterval(st.timer); st.timer = setInterval(() => { if (!st || st.pauze || st.klaar) return; if (st.touw) { st.tijd--; $('#tTijd').textContent = tijdS(Math.max(0, st.tijd)); if (st.tijd <= 10 && st.tijd > 0) tone(700, .05, 'square', .03); if (st.tijd <= 0) einde(); } else { st.tijd++; $('#tTijd').textContent = tijdS(st.tijd); } }, 1000);
  }
  function posUpd() { if (!st || !st.touw) return; const sh = st.pos * 3.4; $('#fl').style.left = Math.max(7, 18 + sh) + '%'; $('#fr').style.left = Math.min(93, 82 + sh) + '%'; const fx = 500 + st.pos * (300 / 7); const fl = D.getElementById('flag'); if (fl) { if (G() && !reduce) G().to(fl, { attr: { transform: `translate(${fx},0)` }, duration: .45, ease: 'back.out(2)' }); else fl.setAttribute('transform', `translate(${fx},0)`); } const r = D.getElementById('rope'); if (r) { r.setAttribute('x1', 180 + sh * 10); r.setAttribute('x2', 820 + sh * 10); } }
  function goed(team) {
    st.goedTot++; st.sinds++; st.sc[team]++; const s = D.getElementById('s' + team); if (s) { s.textContent = st.sc[team]; G() && !reduce && G().fromTo(s, { scale: 1.6 }, { scale: 1, duration: .35, ease: 'back.out(3)' }); }
    if (st.touw) { st.pos += team === 0 ? -1 : 1; posUpd(); const f = D.getElementById(team === 0 ? 'fl' : 'fr'); if (f && G() && !reduce) G().fromTo(f, { y: 0 }, { y: -18, duration: .15, yoyo: true, repeat: 1 }); if (Math.abs(st.pos) >= 7) return later(() => einde(team), 500); }
    else { st.veren--; veerWeg(); const vn = $('#vN'), vb = $('#vB'); if (vn) vn.textContent = st.veren + (st.veren === 1 ? ' veer' : ' veren'); if (vb) vb.style.width = (st.veren / st.max * 100) + '%'; if (st.veren <= 0) return later(() => einde(0), 700); }
    const elk = st.touw ? 8 : 6; if (cfg.beweeg === '1' && st.sinds >= elk) { st.sinds = 0; later(beweeg, 700); }
  }
  function veerWeg() { const r = $('#rgr'); if (!r) return; const b = r.getBoundingClientRect(), v = D.createElement('div'); v.className = 'veer'; v.innerHTML = '<svg viewBox="0 0 30 12"><path d="M1 6 Q15 -2 29 6 Q15 14 1 6Z" fill="#B5CADB" stroke="#6E8EA8"/><line x1="1" y1="6" x2="29" y2="6" stroke="#6E8EA8"/></svg>'; v.style.left = (b.left + b.width * .5) + 'px'; v.style.top = (b.top + b.height * .5) + 'px'; v.style.position = 'fixed'; D.body.appendChild(v);
    const rg = D.getElementById('rg'); if (G() && !reduce) { G().to(v, { x: (Math.random() - .3) * 260, y: -120 - Math.random() * 80, rotation: 360 + Math.random() * 360, opacity: 0, duration: 1.3, ease: 'power1.out', onComplete: () => v.remove() }); if (rg) G().fromTo(rg, { rotation: -6, transformOrigin: '140px 150px' }, { rotation: 0, duration: .4, ease: 'elastic.out(1,.4)' }); } else setTimeout(() => v.remove(), 600); }
  const later = (f, ms) => setTimeout(() => { if (st && !st.klaar) f(); }, ms);
  function beweeg() {
    if (!st || st.klaar) return; st.pauze = true; st.beweegs++; const [naam, wat] = BEWEEG[(st.beweegs * 3 + Math.floor(Math.random() * 3)) % BEWEEG.length]; let n = 15;
    const ov = $('#ov'); ov.hidden = false; $('#ovc').innerHTML = `<p style="opacity:.8;margin:0">${st.touw ? 'Beweegpauze voor beide teams' : 'De reiger valt aan! Iedereen bewegen'}</p><div class="fr">${frog('#2FC468', 200, 'blij', 'muts')}</div><h2>${esc(naam)}</h2><p>${esc(wat)}</p><div class="n" id="ovN">${n}</div><div class="bt"><button class="start" id="ovGo" type="button">Klaar, verder!</button></div>`;
    S.tik(); const done = () => { clearInterval(t); ov.hidden = true; if (st) st.pauze = false; }; $('#ovGo').onclick = done;
    const t = setInterval(() => { n--; const e = $('#ovN'); if (e) e.textContent = Math.max(0, n); if (n <= 3 && n > 0) tone(600, .08, 'sine', .06); if (n <= 0) { tone(880, .25, 'triangle', .1); clearInterval(t); setTimeout(done, 700); } }, 1000);
  }
  const SKN = { afronden: 'afronden', breuken: 'breuken', delen: 'delen', geld: 'rekenen met geld', grammatica: 'grammatica', hoofdrekenen: 'hoofdrekenen', negatief: 'negatieve getallen', procenten: 'procenten', spelling: 'spelling', tabel: 'tabellen', tafels: 'de tafels', tijd: 'rekenen met tijd', vermenigvuldigen: 'vermenigvuldigen', werkwoorden: 'werkwoordspelling', woordenschat: 'woordenschat', woordkeus: 'woordkeus' };
  const TAAK = { hoofdrekenen: 'sub:rekenen', tafels: 'sub:rekenen', woordkeus: 'sub:taal' };
  function huiswerk() {
    const l = Object.keys(st.fk).filter(k => st.fk[k] >= 2).sort((a, b) => st.fk[b] / st.nk[b] - st.fk[a] / st.nk[a]);
    if (!l.length) return '';
    const k = l[0], key = TAAK[k] || 'skill:' + k;
    return `<div class="hw"><b>Lastig voor de klas: ${esc(SKN[k] || k)}</b><span>${st.fk[k]} van de ${st.nk[k]} keer fout. Zet het klaar als oefentaak voor thuis. Leerlingen zien de taak bovenaan in de app.</span><a class="start alt" href="../../app/#taak=${encodeURIComponent(key).replace(/%3A/g, ':')}" target="_blank" rel="noopener">Zet klaar als huiswerk</a></div>`;
  }
  function einde(winTeam) {
    if (!st || st.klaar) return; st.klaar = true; clearInterval(st.timer); S.win();
    let h = '', p = '', fr = frog('#2FC468', 200, 'blij', 'muts');
    if (st.touw) {
      const w = winTeam != null ? winTeam : st.pos < 0 ? 0 : st.pos > 0 ? 1 : (st.sc[0] > st.sc[1] ? 0 : st.sc[1] > st.sc[0] ? 1 : -1);
      if (winTeam != null) { const los = D.getElementById(winTeam === 0 ? 'fr' : 'fl'); if (los && G() && !reduce) { S.plons(); G().to(los, { left: '50%', y: 60, rotation: winTeam === 0 ? -30 : 30, opacity: 0, duration: .8, ease: 'power2.in' }); } }
      h = w === -1 ? 'Gelijkspel!' : (w === 0 ? 'Team Groen' : 'Team Geel') + ' wint!'; if (w === 1) fr = frog('#FFC531', 200, 'blij', 'sjaal');
      p = winTeam != null ? `${winTeam === 0 ? 'Team Geel' : 'Team Groen'} ligt met een plons in de vijver.` : 'De tijd is om.';
      p += `</p><div class="sc2"><div>Team Groen: ${st.sc[0]} goed</div><div>Team Geel: ${st.sc[1]} goed</div></div><p style="opacity:.8">Samen ${st.sc[0] + st.sc[1]} goede antwoorden. Knap gedaan, allebei!`;
    } else {
      const sec = st.tijd, oud = recGet(), nieuw = !oud || sec < oud; if (nieuw) try { localStorage.setItem(recKey(), sec); } catch (e) { }
      h = 'De reiger is verjaagd!'; p = `Jullie klas deed er ${tijdS(sec)} over, met ${st.goedTot} goede antwoorden.${nieuw ? ' Dat is een nieuw klasrecord!' : ' Het klasrecord staat op ' + tijdS(oud) + '.'}`;
      const rg = $('#rgr'); if (rg && G() && !reduce) G().to(rg, { x: 400, y: -260, rotation: 20, duration: 1.4, ease: 'power2.in' });
    }
    setTimeout(() => { const ov = $('#ov'); ov.hidden = false; $('#ovc').innerHTML = `<div class="fr">${fr}</div><h2>${h}</h2><p>${p}</p>${huiswerk()}<div class="bt"><button class="start" id="ovAgain" type="button">Nog een keer</button><button class="start alt" id="ovSet" type="button">Instellingen</button></div>`; $('#ovAgain').onclick = start; $('#ovSet').onclick = naarSet;
      if (G() && !reduce) G().from('#ovc > *', { y: 30, opacity: 0, stagger: .1, duration: .45, ease: 'back.out(2)' }); }, st.touw ? 900 : 1300);
  }
  function naarSet() { if (st) { clearInterval(st.timer); st.klaar = true; } st = null; $('#ov').hidden = true; $('#spel').hidden = true; $('#set').hidden = false; D.body.classList.remove('speelt'); paint(); }
  $('#go').onclick = start;
  $('#bStop').onclick = () => { if (!st) return; if (st.klaar) return naarSet(); st.pauze = true; const ov = $('#ov'); ov.hidden = false; $('#ovc').innerHTML = `<h2>Stoppen?</h2><p>De stand gaat verloren.</p><div class="bt"><button class="start" id="ovJa" type="button">Ja, stoppen</button><button class="start alt" id="ovNee" type="button">Nee, verder</button></div>`; $('#ovJa').onclick = naarSet; $('#ovNee').onclick = () => { ov.hidden = true; st.pauze = false; }; };
  $('#bPauze').onclick = () => { if (!st || st.klaar) return; st.pauze = !st.pauze; $('#bPauze').textContent = st.pauze ? 'Verder' : 'Pauze'; const ov = $('#ov'); if (st.pauze) { ov.hidden = false; $('#ovc').innerHTML = `<div class="fr">${frog('#2FC468', 180, 'blij', 'muts')}</div><h2>Even pauze</h2><div class="bt"><button class="start" id="ovVerder" type="button">Verder</button></div>`; $('#ovVerder').onclick = () => $('#bPauze').click(); } else ov.hidden = true; };
  if (OEFEN) { const sc = $('#set .sc'), h = sc && sc.querySelector('h1'); if (h) h.insertAdjacentHTML('afterend', `<div class="oefb">Weektaak van de klas: <b>${esc(OEFNM[OEFEN.key] || OEFEN.key)}</b>. ${oefSkill() ? 'Alle vragen gaan hierover.' : 'De vragen gaan over dit vak.'}</div>`); } if (OEFEN && oefSkill()) D.querySelectorAll('#set .ch').forEach(c => { const r = c.closest('.row') || c.parentElement; if (r && /Oefenen/.test(r.textContent.split('\n')[0] || r.textContent) && /Tafels/.test(c.textContent)) r.style.display = 'none'; });
})();
