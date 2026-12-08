/* Toetskikker vragenbank voor spellen (app en digibord). Zelfde opbouw en niveaus als Kikkerdash:
   niveau 0 = basis (groep 6), 1 = groep 7, 2 = groep 8, 3 = extra uitdaging.
   TKVragen.vraag({niveau, onderwerp, seen}) geeft {q, o:[...], ok, sub, skill, key, num}.
   num: true betekent dat het antwoord een heel getal is (handig voor een cijfertoetsenbord). */
(function () {
  const rnd = n => Math.floor(Math.random() * n);
  const pick = a => a[rnd(a.length)];
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const nl = n => String(n).replace('.', ',');
  const drie = (ok, fout) => { const s = [String(ok)]; for (const f of shuf(fout.map(String))) { if (s.length >= 3) break; if (f !== s[0] && !s.includes(f) && !/^-|NaN|undefined/.test(f)) s.push(f); } let k = 1; while (s.length < 3) { const x = String(+ok + k * 10); if (!s.includes(x)) s.push(x); k++; } return shuf(s); };
  const R = (q, ok, fout, skill, key, num = true) => ({ q, ok: String(ok), o: drie(ok, fout), sub: 'rekenen', skill, key, num });

  const REK = {
    plus(l) { const a = l < 1 ? 12 + rnd(70) : 120 + rnd(700), b = l < 1 ? 11 + rnd(18) : 110 + rnd(280), ok = a + b; return R(`${a} + ${b} =`, ok, [ok + 10, ok - 10, ok + 1, ok - 1, ok + 100], 'hoofdrekenen', `p${a}+${b}`); },
    min(l) { const a = l < 1 ? 40 + rnd(59) : 400 + rnd(580), b = l < 1 ? 11 + rnd(28) : 110 + rnd(280), ok = a - b; return R(`${a} − ${b} =`, ok, [ok + 10, ok - 10, ok + 1, ok - 1, a + b], 'hoofdrekenen', `m${a}-${b}`); },
    tafel(l) { const hi = l >= 3 ? 12 : 10, a = 2 + rnd(hi - 1), b = 2 + rnd(hi - 1), ok = a * b; return R(`${a} × ${b} =`, ok, [ok + a, ok - a, ok + b, ok - b, ok + 10], 'tafels', `t${Math.min(a, b)}x${Math.max(a, b)}`); },
    delen(l) { const a = 2 + rnd(l >= 3 ? 11 : 9), b = 2 + rnd(l >= 3 ? 11 : 9), p = a * b; return R(`${p} : ${a} =`, b, [b + 1, b - 1, b + 2, a + 1], 'delen', `d${p}:${a}`); },
    dubbel(l) { const a = 14 + rnd(l < 1 ? 60 : 180), half = rnd(2); return half ? R(`De helft van ${a * 2} =`, a, [a + 2, a - 2, a * 4, a + 10], 'hoofdrekenen', `h${a}`) : R(`Het dubbele van ${a} =`, a * 2, [a * 2 + 2, a * 2 - 2, a + 2, a * 2 + 10], 'hoofdrekenen', `x2${a}`); },
    afronden(l) { const n = 100 + rnd(890), tien = l < 2 || rnd(2); if (n % 10 === 5) return REK.afronden(l); const ok = tien ? Math.round(n / 10) * 10 : Math.round(n / 100) * 100; return R(`Rond ${n} af op ${tien ? 'tientallen' : 'honderdtallen'}`, ok, [ok + (tien ? 10 : 100), ok - (tien ? 10 : 100), n - n % 10], 'afronden', `a${tien}${n}`); },
    breuk(l) { const d = l < 2 ? pick([2, 4, 5, 10]) : pick([3, 4, 5, 6, 8, 10]), n = 1 + rnd(d - 1), m = d * (1 + rnd(l < 2 ? 5 : 9)), ok = m / d * n; return R(`${n}/${d} van ${m} =`, ok, [m / d, ok + m / d, m - ok, ok + 1], 'breuken', `b${n}/${d}v${m}`); },
    procent(l) { const pct = l < 3 ? pick([10, 25, 50, 20]) : pick([5, 15, 30, 75, 40]), base = pct % 25 === 0 ? 4 * (2 + rnd(24)) : pct % 20 === 0 || pct === 40 ? 5 * (2 + rnd(20)) : 20 * (1 + rnd(15)), ok = base * pct / 100; if (ok % 1) return REK.procent(l); return R(`${pct}% van ${base} =`, ok, [ok * 2, ok + 5, base - ok, ok + 10], 'procenten', `%${pct}v${base}`); },
    kwadraat() { const a = 3 + rnd(10); return R(`${a} × ${a} =`, a * a, [a * a + a, a * a - a, a * 2], 'vermenigvuldigen', `k${a}`); },
    negatief() { const a = -(2 + rnd(9)), b = 3 + rnd(12), ok = a + b; return { ...R(`${a} + ${b} =`, ok, [ok + 1, ok - 1, -ok, b - a], 'negatief', `n${a}+${b}`), num: false }; },
    geld(l) { const prijs = l < 1 ? (2 + rnd(7)) * 1 + .5 : (2 + rnd(12)) + pick([.25, .5, .75, .95]), betaal = prijs < 5 ? 5 : prijs < 10 ? 10 : 20, ok = +(betaal - prijs).toFixed(2), f = x => '€' + nl(x.toFixed(2)); return { q: `Iets kost ${f(prijs)}. Je betaalt met ${f(betaal)}. Hoeveel krijg je terug?`, ok: f(ok), o: shuf([...new Set([f(ok), f(ok + 1), f(Math.max(.05, ok - .5)), f(ok + .5)])].slice(0, 3)), sub: 'rekenen', skill: 'geld', key: `g${prijs}${betaal}`, num: false }; },
    klok() { const h = 1 + rnd(11), m = pick([15, 30, 45]), plus = pick([15, 30]); let mm = m + plus, hh = h; if (mm >= 60) { mm -= 60; hh = h % 12 + 1; } const s = (a, b) => `${a}:${String(b).padStart(2, '0')}`; return { q: `Het is ${s(h, m)}. Hoe laat is het ${plus === 15 ? 'een kwartier' : 'een half uur'} later?`, ok: s(hh, mm), o: shuf([s(hh, mm), s(h, (m + 10) % 60), s(hh % 12 + 1, mm)]).filter((x, i, a) => a.indexOf(x) === i), sub: 'rekenen', skill: 'tijd', key: `k${h}${m}${plus}`, num: false }; }
  };

  const LID = { de: 'tafel stoel fiets boom bloem kat hond deur lamp klok straat auto trein jas tas pen soep appel zon maan regen zee rivier berg stad tuin keuken vogel koe bal fles kast bank kaas melk juf trui wolk brug'.split(' '), het: 'huis boek raam bed water brood kind paard schaap konijn licht geld meisje weer dak hoofd been oog hart haar ijs zout zand gras blad dorp plein station gebouw feest spel fruit ei eiland mes glas bos park lied'.split(' ') };
  const MV = [['fiets', 'fietsen', 'fietses'], ['auto', "auto's", 'autos'], ['baby', "baby's", 'babies'], ['foto', "foto's", 'fotos'], ['kind', 'kinderen', 'kinders'], ['ei', 'eieren', 'eien'], ['stad', 'steden', 'stadden'], ['schip', 'schepen', 'schippen'], ['dag', 'dagen', 'daggen'], ['bal', 'ballen', 'balen'], ['boom', 'bomen', 'boomen'], ['tafel', 'tafels', 'tafelen'], ['opa', "opa's", 'opas'], ['les', 'lessen', 'lesen'], ['weg', 'wegen', 'weggen']];
  const VK = [['boom', 'boompje', 'boomtje'], ['ring', 'ringetje', 'ringje'], ['raam', 'raampje', 'raamtje'], ['bloem', 'bloemetje', 'bloemtje'], ['koning', 'koninkje', 'koningje'], ['stoel', 'stoeltje', 'stoelje'], ['pen', 'pennetje', 'pentje'], ['bal', 'balletje', 'baltje'], ['huis', 'huisje', 'huistje'], ['zon', 'zonnetje', 'zontje'], ['vogel', 'vogeltje', 'vogelje']];
  const TG = [['snel', 'langzaam', 'vlug'], ['groot', 'klein', 'lang'], ['warm', 'koud', 'heet'], ['binnen', 'buiten', 'onder'], ['blij', 'verdrietig', 'vrolijk'], ['open', 'dicht', 'leeg'], ['vol', 'leeg', 'zwaar'], ['hoog', 'laag', 'kort'], ['vroeg', 'laat', 'snel'], ['nat', 'droog', 'koud'], ['winnen', 'verliezen', 'spelen'], ['moedig', 'laf', 'sterk']];
  const SY = [['mooi', 'prachtig', 'lelijk'], ['snel', 'vlug', 'traag'], ['boos', 'kwaad', 'blij'], ['bang', 'angstig', 'moe'], ['beginnen', 'starten', 'stoppen'], ['plotseling', 'opeens', 'langzaam'], ['moeilijk', 'lastig', 'makkelijk'], ['huis', 'woning', 'tuin']];
  const EIJ = [['tr_n', 'ei', 'trein'], ['kl_n', 'ei', 'klein'], ['g_t', 'ei', 'geit'], ['pl_n', 'ei', 'plein'], ['m_sje', 'ei', 'meisje'], ['vr_dag', 'ij', 'vrijdag'], ['t_d', 'ij', 'tijd'], ['w_k', 'ij', 'wijk'], ['pr_s', 'ij', 'prijs'], ['l_st', 'ij', 'lijst'], ['bl_w', 'auw', 'blauw'], ['p_ze', 'au', 'pauze'], ['k_d', 'ou', 'koud'], ['h_t', 'ou', 'hout'], ['vr_w', 'ouw', 'vrouw'], ['g_d', 'ou', 'goud']];
  const WK = [['Tim is groter ... Sem.', 'dan', ['als', 'wie']], ['Tim is even groot ... Sem.', 'als', ['dan', 'wie']], ['Ik geef ... een cadeau. (de kinderen)', 'hun', ['hen', 'zij']], ['Ik ga met ... mee. (de buren)', 'hen', ['hun', 'zij']], ['Het boek ... ik lees, is spannend.', 'dat', ['die', 'wat']], ['De fiets ... ik kreeg, is rood.', 'die', ['dat', 'wat']], ['Is dit ... fiets?', 'jouw', ['jou', 'jij']], ['Ik zie ... morgen.', 'jou', ['jouw', 'jij']]];
  const TAAL = {
    lid() { const de = rnd(2), w = pick(LID[de ? 'de' : 'het']); return { q: `De of het? ... ${w}`, ok: de ? 'de' : 'het', o: ['de', 'het'], sub: 'taal', skill: 'grammatica', key: `lid${w}`, num: false }; },
    mv() { const [s, ok, f] = pick(MV); return { q: `Wat is het meervoud van "${s}"?`, ok, o: shuf([ok, f, s + 's']).filter((x, i, a) => a.indexOf(x) === i), sub: 'taal', skill: 'spelling', key: `mv${s}`, num: false }; },
    vk() { const [s, ok, f] = pick(VK); return { q: `Wat is het verkleinwoord van "${s}"?`, ok, o: shuf([ok, f, s + 'je']).filter((x, i, a) => a.indexOf(x) === i), sub: 'taal', skill: 'spelling', key: `vk${s}`, num: false }; },
    tg() { const [w, ok, f] = pick(TG); const f2 = pick(TG.filter(x => x[0] !== w))[1]; return { q: `Wat is het tegenovergestelde van "${w}"?`, ok, o: shuf([ok, f, f2]).filter((x, i, a) => a.indexOf(x) === i), sub: 'taal', skill: 'woordenschat', key: `tg${w}`, num: false }; },
    sy() { const [w, ok, f] = pick(SY); const f2 = pick(SY.filter(x => x[0] !== w))[1]; return { q: `Welk woord betekent bijna hetzelfde als "${w}"?`, ok, o: shuf([ok, f, f2]).filter((x, i, a) => a.indexOf(x) === i), sub: 'taal', skill: 'woordenschat', key: `sy${w}`, num: false }; },
    eij() { const [w, a, full] = pick(EIJ); const alt = { ei: 'ij', ij: 'ei', au: 'ou', ou: 'au', auw: 'ouw', ouw: 'auw' }[a]; return { q: 'Welk woord is goed geschreven?', ok: full, o: shuf([full, w.replace('_', alt)]), sub: 'taal', skill: 'spelling', key: `e${full}`, num: false }; },
    woordkeus(l) { const [z, ok, f] = pick(WK); return { q: `Welk woord past? ${z}`, ok, o: shuf([ok, ...f]), sub: 'taal', skill: 'woordkeus', key: `wk${z}`, num: false }; }
  };
  // d/t opnieuw, eenvoudig en altijd juist: [stam, hele werkwoord]
  const DT2 = [['word', 'worden'], ['vind', 'vinden'], ['houd', 'houden'], ['rijd', 'rijden'], ['antwoord', 'antwoorden'], ['meld', 'melden']];
  TAAL.dt = () => { const [st, inf] = pick(DT2), k = pick(['hij', 'hij', 'ik', 'inv']); const S = pick(['Mijn broer', 'De juf', 'Sanne', 'Het meisje']);
    if (k === 'hij') return { q: `${S} ... het elke keer. (${inf})`, ok: st + 't', o: shuf([st + 't', st, st.slice(0, -1) + 't']), sub: 'taal', skill: 'werkwoorden', key: `dt${st}h`, num: false };
    if (k === 'ik') return { q: `Ik ... het elke keer. (${inf})`, ok: st, o: shuf([st, st + 't', st.slice(0, -1) + 't']), sub: 'taal', skill: 'werkwoorden', key: `dt${st}i`, num: false };
    const C = st[0].toUpperCase() + st.slice(1); return { q: `... jij het ook? (${inf})`, ok: C, o: shuf([C, C + 't', C.slice(0, -1) + 't']), sub: 'taal', skill: 'werkwoorden', key: `dt${st}j`, num: false }; };

  /* groep 8: informatie die je eerst moet zoeken (in het donker te lezen bij de zaklamp) */
  const LEES = {
    bus() { const h = ['Station', 'Zwembad', 'School', 'Centrum'], start = 7 * 60 + 40 + rnd(4) * 5, step = 20, rit = [0, 6, 11, 17]; const t = m => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, '0')}`; const rows = h.map((x, i) => `${x}: ${[0, 1, 2].map(k => t(start + k * step + rit[i])).join('  ')}`); const k = rnd(3), i = 1 + rnd(3); const ok = t(start + k * step + rit[i]); return { sign: { titel: 'Bus 47', regels: rows }, q: `Je stapt om ${t(start + k * step)} in bij het station. Hoe laat ben je bij ${h[i] === 'School' ? 'school' : 'het ' + h[i].toLowerCase()}?`, ok, o: shuf([ok, t(start + k * step + rit[i] + 5), t(start + ((k + 1) % 3) * step + rit[i])]).filter((x, j, a) => a.indexOf(x) === j), sub: 'lezen', skill: 'tabel', key: `bus${start}${k}${i}`, num: false }; },
    kantine() { const it = shuf([['Tosti', 2.5], ['Appel', .75], ['Soep', 1.5], ['Broodje kaas', 2], ['Pakje melk', .6], ['Pannenkoek', 1.25]]).slice(0, 4); const e = x => '€' + nl(x.toFixed(2)); const a = it[0], b = it[1], ok = a[1] + b[1]; return { sign: { titel: 'Kantine', regels: it.map(x => `${x[0]} ${e(x[1])}`) }, q: `Je koopt een ${a[0].toLowerCase()} en een ${b[0].toLowerCase()}. Hoeveel betaal je?`, ok: e(ok), o: shuf([e(ok), e(ok + .5), e(Math.abs(a[1] - b[1]) || .25)]).filter((x, j, ar) => ar.indexOf(x) === j), sub: 'lezen', skill: 'tabel', key: `kan${it.map(x => x[0]).join('')}`, num: false }; },
    weer() { const d = ['ma', 'di', 'wo', 'do', 'vr'], g = d.map(() => 2 + rnd(11)); const mx = Math.max(...g), i = g.indexOf(mx); const L = { ma: 'maandag', di: 'dinsdag', wo: 'woensdag', do: 'donderdag', vr: 'vrijdag' }; if (g.filter(x => x === mx).length > 1) return LEES.weer(); const j = (i + 1 + rnd(4)) % 5, k = (i + 1 + rnd(4)) % 5; const opts = [...new Set([L[d[i]], L[d[j]], L[d[k]]])]; if (opts.length < 3) return LEES.weer(); return { sign: { titel: 'Weer deze week', regels: d.map((x, n) => `${x}: ${g[n]} graden`) }, q: 'Op welke dag wordt het het warmst?', ok: L[d[i]], o: shuf(opts), sub: 'lezen', skill: 'tabel', key: `weer${g.join('')}`, num: false }; }
  };

  const POOL = {
    rekenen: l => l < 1 ? ['plus', 'min', 'tafel', 'delen', 'dubbel', 'geld', 'klok'] : l < 2 ? ['plus', 'min', 'tafel', 'delen', 'dubbel', 'afronden', 'breuk', 'geld'] : l < 3 ? ['tafel', 'delen', 'afronden', 'breuk', 'procent', 'min', 'dubbel'] : ['tafel', 'delen', 'breuk', 'procent', 'kwadraat', 'negatief', 'afronden'],
    tafels: l => ['tafel', 'delen'],
    taal: l => l < 1 ? ['lid', 'mv', 'vk', 'eij', 'tg', 'dt'] : ['dt', 'dt', 'mv', 'eij', 'tg', 'sy', 'lid', ...(l >= 2 ? ['woordkeus', 'woordkeus'] : [])]
  };
  // vragen over één onderwerp uit de app (bijv. een weektaak van de juf)
  const SKG = { procenten: ['procent'], breuken: ['breuk'], delen: ['delen'], afronden: ['afronden'], negatief: ['negatief'], geld: ['geld'], tijd: ['klok'], klok: ['klok'], vermenigvuldigen: ['tafel', 'kwadraat'], tafels: ['tafel', 'delen'], werkwoorden: ['dt'], spelling: ['mv', 'vk', 'eij'], woordenschat: ['tg', 'sy'], grammatica: ['lid', 'woordkeus'] };
  const heeftSkill = k => !!SKG[k];
  function vraag(o = {}) {
    const l = Math.max(0, Math.min(3, o.niveau | 0)), ond = o.onderwerp || 'mix', seen = o.seen || new Set(), alleenNum = !!o.alleenGetal, skp = o.skill && SKG[o.skill];
    for (let tr = 0; tr < 40; tr++) {
      const vak = ond === 'mix' ? (rnd(2) ? 'rekenen' : 'taal') : ond;
      const t = skp ? pick(skp) : pick(POOL[vak] ? POOL[vak](l) : POOL.rekenen(l)), gen = skp ? (REK[t] || TAAL[t]) : (vak === 'taal' ? TAAL[t] : REK[t]);
      let it; try { it = gen(l); } catch (e) { continue; } if (!it || !it.q || !it.o || it.o.length < 2 || !it.o.includes(it.ok)) continue;
      if (alleenNum && !it.num) continue; if (seen.has(it.key) && tr < 36) continue; seen.add(it.key); it.t = t; return it;
    }
    return REK.tafel(l);
  }
  function lees() { for (let i = 0; i < 10; i++) { try { const it = LEES[pick(Object.keys(LEES))](); if (it && it.o.includes(it.ok) && it.o.length >= 2) return it; } catch (e) { } } return LEES.weer(); }
  window.TKVragen = { vraag, lees, heeftSkill, niveauVoorGroep: g => (+g <= 6 ? 0 : +g === 7 ? 1 : 2) };
})();
