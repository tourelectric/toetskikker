/* Toetskikker: "Licht in de vijver". Het is echt donker. Zoek met je zaklamp in acht spelvormen het goede antwoord,
   steek een lampje aan en verlicht het Kikkerhuis. Elke nacht een andere plek. Werkt in de app (thuis) en op het digibord (klas).
   TKZaklamp.start(root, opts) -> { stop(), score }
   opts: mode 'app'|'bord', groep, onderwerp 'mix'|'rekenen'|'taal'|'tafels', beweeg, levens, tijd (batterij loopt leeg),
         rustig, teams (0 of 2), rondes (teams: aantal beurten), frog, sfx, soundOn, isPaused, onAnswer, onScore, onEnd */
(function () {
  const D = document, G = () => window.gsap, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd = n => Math.floor(Math.random() * n), rr = (a, b) => a + Math.random() * (b - a), pick = a => a[rnd(a.length)];
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nl = n => String(n).replace('.', ',');
  const BEWEEG = [['Kikkersprongen', 'Doe 10 kikkersprongen op je plek'], ['Reiger', 'Sta 15 tellen op één been, net als een reiger'], ['Zwemmen', 'Zwem 10 slagen door de lucht'], ['Vliegjes vangen', 'Klap 5 keer boven je hoofd: vang de vliegjes'], ['Kwaak-hurken', 'Zak 8 keer door je knieën en zeg zacht kwaak'], ['Uitschudden', 'Schud je armen en benen los, alsof je uit het water komt'], ['Tot de maan', 'Rek je uit tot aan de maan en tel tot 10']];
  const LAMPS = 8, LAMPC = ['#FFC531', '#FF6B6B', '#7EE2A3', '#7EC8FF', '#FF9F43', '#C9A2FF', '#FFE08A', '#FF8AB8'];
  const TEAMS = [{ n: 'Team Kikker', c: '#2FC468' }, { n: 'Team Libel', c: '#5AB8FF' }];
  const PLEK = [{ k: 'vijver', n: 'Bij de vijver' }, { k: 'bos', n: 'In het bos' }, { k: 'zolder', n: 'Op de zolder' }];
  const MODES = {
    antwoord: { n: 'Antwoord-vliegjes', i: 'Elk vliegje draagt een antwoord. Zoek het goede en tik erop.' },
    getallen: { n: 'Getallenjacht', i: 'Zoek de getallen op de goede volgorde.' },
    letters: { n: 'Letterjacht', i: 'Onthoud het woord. Zoek de letters op volgorde.' },
    sommen: { n: 'Sommenmuur', i: 'Zoek alle sommen met dezelfde uitkomst.' },
    woordsoort: { n: 'Woordenjacht', i: 'Zoek alle woorden van één soort.' },
    paartjes: { n: 'Paartjes', i: 'Tik steeds twee vliegjes die bij elkaar horen.' },
    kaart: { n: 'Schatkaart', i: 'Lees het vakje op de kaart en vind het vliegje.' },
    bord: { n: 'Leesbord', i: 'Lees het bord met je zaklamp en kies het antwoord.' }
  };

  /* ======================= vragen per spelvorm ======================= */
  function genGetallen(l, ond) {
    let v = l < 1 ? pick(['tafel', 'tel']) : l < 2 ? pick(['tafel', 'tafel', 'orden']) : l < 3 ? pick(['komma', 'breuk', 'orden', 'tafel']) : pick(['komma', 'breuk', 'mix', 'negatief']);
    if (ond === 'tafels') v = 'tafel'; if (ond === 'taal') v = 'tafel';
    const tussen = (seq, step) => { const s = new Set(), lo = seq[0], hi = seq[seq.length - 1]; for (let i = 0; i < 60 && s.size < 2; i++) { const x = lo + 1 + rnd(hi - lo - 1); if (x % step && !seq.includes(x)) s.add(x); } return [...s].map(String); };
    if (v === 'tafel') { const k = l < 1 ? 2 + rnd(4) : l < 2 ? 6 + rnd(4) : 3 + rnd(7), m = 1 + rnd(l < 1 ? 3 : 6), seq = [0, 1, 2, 3, 4].map(i => k * (m + i)); return { seq: seq.map(String), decoys: tussen(seq, k), titel: 'Zoek op volgorde: de tafel van ' + k, skill: 'tafels', sub: 'rekenen' }; }
    if (v === 'tel') { const step = pick([25, 50, 20, 15]), a = step * (1 + rnd(4)), seq = [0, 1, 2, 3, 4].map(i => a + i * step); return { seq: seq.map(String), decoys: tussen(seq, 5), titel: 'Tel verder in sprongen van ' + step, skill: 'ordenen', sub: 'rekenen' }; }
    if (v === 'orden') { const base = l < 2 ? 100 * (1 + rnd(8)) : 1000 * (1 + rnd(8)), span = l < 2 ? 100 : 1000, s = new Set(); while (s.size < 5) s.add(base + rnd(span)); const seq = [...s].sort((a, b) => a - b); return { seq: seq.map(String), decoys: [], titel: 'Zoek van klein naar groot', skill: 'ordenen', sub: 'rekenen' }; }
    const fromList = (list, n) => { const out = [], vals = new Set(); for (const x of shuf(list)) { if (vals.has(x[1])) continue; vals.add(x[1]); out.push(x); if (out.length >= n) break; } return out.sort((a, b) => a[1] - b[1]).map(x => x[0]); };
    if (v === 'komma') return { seq: fromList([0.05, 0.1, 0.25, 0.3, 0.5, 0.55, 0.7, 0.75, 0.8, 1.2, 1.05, 1.5, 2.25].map(x => [nl(x), x]), 5), decoys: [], titel: 'Kommagetallen: zoek van klein naar groot', skill: 'kommagetallen', sub: 'rekenen' };
    if (v === 'breuk') return { seq: fromList([[1, 8], [1, 4], [1, 3], [1, 2], [2, 3], [3, 4], [5, 6], [3, 8], [5, 8], [2, 5], [3, 5], [1, 5], [7, 8]].map(([a, b]) => [a + '/' + b, a / b]), 5), decoys: [], titel: 'Breuken: zoek van klein naar groot', skill: 'breuken', sub: 'rekenen' };
    if (v === 'mix') return { seq: fromList([['1/4', .25], ['0,3', .3], ['35%', .35], ['1/2', .5], ['0,6', .6], ['2/3', .667], ['75%', .75], ['0,8', .8], ['9/10', .9], ['1/5', .2], ['15%', .15]], 5), decoys: [], titel: 'Breuk, kommagetal of procent: van klein naar groot', skill: 'procenten', sub: 'rekenen' };
    const s = new Set(); while (s.size < 5) s.add(rnd(25) - 12); return { seq: [...s].sort((a, b) => a - b).map(String), decoys: [], titel: 'Zoek van klein naar groot (ook onder de nul)', skill: 'negatief', sub: 'rekenen' };
  }
  const WOORDEN = [
    'trein klein geit plein vrouw koud hout goud blauw hond paard bloem fiets schaap tijd prijs wijk ijs huis zout tijger fijn blij dijk lijm pijn vijf touw mouw jouw stout zeil plein eind pauw nauw'.split(' '),
    'meisje vrijdag tijger pauze bouwen sneeuw reizen kleur ijzer schouder vlinder winkel feest braaf vijver kijken tijdens zijkant schouder kabouter houden bouwen pauze paus klauw kauwgom eiland geheim'.split(' '),
    'geheim eigenaar politie cadeau bureau trouwens eigenwijs horloge vijand vijftig eigenaar reiziger seizoen augurk ijzer bijzonder gelijk astronaut breien heide'.split(' ')
  ];
  const tegels = w => { const out = []; for (let i = 0; i < w.length;) { const c = ['auw', 'ouw', 'ei', 'ij', 'au', 'ou'].find(x => w.startsWith(x, i)); if (c) { out.push(c); i += c.length; } else { out.push(w[i]); i++; } } return out; };
  function genLetters(l) {
    let w, t; for (let k = 0; k < 20; k++) { w = pick(WOORDEN[Math.min(2, l)]); t = tegels(w); if (t.length <= 7) break; }
    const alt = { ei: 'ij', ij: 'ei', au: 'ou', ou: 'au', auw: 'ouw', ouw: 'auw' }, dec = new Set();
    const add = x => { if (!t.includes(x)) dec.add(x); };
    t.forEach(x => alt[x] && add(alt[x])); const last = t[t.length - 1]; if (last === 'd') add('t'); else if (last === 't') add('d');
    const pool = 'bdfghklmnprstvwz'.split('').filter(c => !t.includes(c)); while (dec.size < 2 || (dec.size < 3 && t.length < 6)) add(pick(pool));
    return { woord: w, tegels: t, decoys: [...dec].slice(0, 3), skill: 'spelling', sub: 'taal' };
  }
  function genSommen(l, ond) {
    const T = l < 1 ? 12 + rnd(30) : pick(l < 2 ? [24, 36, 48, 18, 30, 40, 42, 56, 60, 72] : [24, 36, 48, 60, 72, 80, 90, 96, 100, 120]);
    const vormen = ond === 'tafels' ? ['maal', 'deel'] : l < 1 ? ['plus', 'min'] : l < 2 ? ['plus', 'min', 'maal', 'deel'] : l < 3 ? ['maal', 'deel', 'helft', 'procent', 'min'] : ['maal', 'deel', 'procent', 'breuk', 'drie'];
    const maak = (f, v) => {
      if (v < 2) return null;
      if (f === 'plus') { const a = 1 + rnd(v - 1); return `${a} + ${v - a}`; }
      if (f === 'min') { const b = 2 + rnd(l < 1 ? 15 : 40); return `${v + b} − ${b}`; }
      if (f === 'maal') { const ds = []; for (let d = 2; d <= 12; d++) if (v % d === 0 && v / d <= (l >= 3 ? 20 : 12) && v / d >= 2) ds.push(d); if (!ds.length) return null; const d = pick(ds); return `${d} × ${v / d}`; }
      if (f === 'deel') { const k = 2 + rnd(4); return v * k <= 480 ? `${v * k} : ${k}` : null; }
      if (f === 'helft') return `de helft van ${v * 2}`;
      if (f === 'procent') { const o = [[50, 2], [25, 4], [10, 10], [20, 5]].filter(([, m]) => v * m <= 600); if (!o.length) return null; const [p, m] = pick(o); return `${p}% van ${v * m}`; }
      if (f === 'breuk') { const o = [[1, 3], [1, 4], [2, 3], [3, 4]].filter(([a, b]) => (v * b) % a === 0 && v * b / a <= 400); if (!o.length) return null; const [a, b] = pick(o); return `${a}/${b} van ${v * b / a}`; }
      if (f === 'drie') { for (let a = 2; a <= 5; a++) if (v % a === 0) { const r = v / a; for (let b = 2; b <= 6; b++) if (r % b === 0 && r / b >= 2 && r / b <= 10) return `${a} × ${b} × ${r / b}`; } return null; }
      return null;
    };
    const set = (v, n) => { const s = new Set(); for (let i = 0; i < 60 && s.size < n; i++) { const x = maak(pick(vormen), v) || maak('plus', v); if (x) s.add(x); } return [...s]; };
    const goed = set(T, 3), fout = new Set(); const offs = shuf([1, -1, 2, -2, 10, -10, 4]);
    for (const d of offs) { if (fout.size >= 3) break; const x = set(T + d, 1)[0]; if (x && !goed.includes(x)) fout.add(x); }
    return { T, goed, fout: [...fout], skill: l < 1 ? 'hoofdrekenen' : ond === 'tafels' ? 'tafels' : 'hoofdrekenen', sub: 'rekenen' };
  }
  const SOORT = {
    werkwoord: { n: 'werkwoorden', e: 'werkwoord', w: 'lopen zingen schrijven springen zwemmen denken bouwen slapen kijken lachen rennen fluiten'.split(' '), l: 0 },
    znw: { n: 'zelfstandige naamwoorden', e: 'zelfstandig naamwoord', w: 'boom kikker school appel trein boek stoel vijver juf brug sleutel wolk'.split(' '), l: 0 },
    het: { n: 'het-woorden', e: 'het-woord', w: 'huis boek raam bed water brood paard schaap konijn dak bos ijs'.split(' '), fout: 'tafel stoel fiets boom bloem kat hond deur lamp klok trui jas'.split(' '), l: 0 },
    bnw: { n: 'bijvoeglijke naamwoorden', e: 'bijvoeglijk naamwoord', w: 'groot snel mooi koud blij groen zacht oud slim rustig dapper vrolijk'.split(' '), l: 1 },
    vz: { n: 'voorzetsels', e: 'voorzetsel', w: 'op onder naast achter tussen door boven langs zonder'.split(' '), l: 1 },
    pvnw: { n: 'persoonlijke voornaamwoorden', e: 'persoonlijk voornaamwoord', w: 'ik jij hij wij jullie'.split(' '), l: 2 }
  };
  function genWoordsoort(l) {
    const k = pick(Object.keys(SOORT).filter(x => SOORT[x].l <= l)), S = SOORT[k], goed = shuf(S.w).slice(0, 3);
    const pool = S.fout || ['werkwoord', 'znw', 'bnw', 'vz'].filter(x => x !== k).flatMap(x => SOORT[x].w);
    const fout = shuf(pool.filter(x => !S.w.includes(x) && !goed.includes(x))).slice(0, 3);
    return { naam: S.n, enk: S.e, goed, fout, skill: 'grammatica', sub: 'taal' };
  }
  const PAAR = {
    som: { t: 'rekenen', l: 0, n: 'som en uitkomst', skill: 'tafels' },
    breukkomma: { t: 'rekenen', l: 1, n: 'breuk en kommagetal', skill: 'breuken', p: [['1/2', '0,5'], ['1/4', '0,25'], ['3/4', '0,75'], ['1/5', '0,2'], ['1/10', '0,1'], ['2/5', '0,4'], ['1/8', '0,125'], ['3/5', '0,6']] },
    kommaprocent: { t: 'rekenen', l: 2, n: 'kommagetal en procent', skill: 'procenten', p: [['0,5', '50%'], ['0,25', '25%'], ['0,1', '10%'], ['0,75', '75%'], ['0,05', '5%'], ['0,2', '20%'], ['0,6', '60%']] },
    maten: { t: 'rekenen', l: 1, n: 'maten die even groot zijn', skill: 'meten', p: [['1 km', '1000 m'], ['1 m', '100 cm'], ['1 liter', '10 dl'], ['1 kg', '1000 g'], ['1 uur', '60 min'], ['half uur', '30 min'], ['1,5 uur', '90 min'], ['1 cm', '10 mm'], ['kwartier', '15 min']] },
    meervoud: { t: 'taal', l: 0, n: 'woord en meervoud', skill: 'spelling', p: [['kind', 'kinderen'], ['stad', 'steden'], ['schip', 'schepen'], ['ei', 'eieren'], ['foto', "foto's"], ['les', 'lessen'], ['weg', 'wegen'], ['blad', 'bladeren']] },
    tegen: { t: 'taal', l: 0, n: 'tegenovergestelden', skill: 'woordenschat', p: [['snel', 'langzaam'], ['groot', 'klein'], ['warm', 'koud'], ['open', 'dicht'], ['vol', 'leeg'], ['hoog', 'laag'], ['vroeg', 'laat'], ['moedig', 'laf'], ['winnen', 'verliezen']] },
    verklein: { t: 'taal', l: 0, n: 'woord en verkleinwoord', skill: 'spelling', p: [['boom', 'boompje'], ['ring', 'ringetje'], ['bal', 'balletje'], ['zon', 'zonnetje'], ['koning', 'koninkje'], ['bloem', 'bloemetje'], ['raam', 'raampje']] }
  };
  function genPaartjes(l, ond) {
    const ks = Object.keys(PAAR).filter(k => PAAR[k].l <= l && (ond === 'mix' || (ond === 'tafels' ? k === 'som' : PAAR[k].t === ond))), k = pick(ks.length ? ks : ['som']), P = PAAR[k];
    let pairs; if (k === 'som') { const s = new Set(); pairs = []; while (pairs.length < 3) { const a = 2 + rnd(l < 1 ? 5 : 9), b = 2 + rnd(l < 1 ? 5 : 9); if (s.has(a * b)) continue; s.add(a * b); pairs.push([`${a} × ${b}`, String(a * b)]); } }
    else pairs = shuf(P.p).slice(0, 3);
    return { naam: P.n, pairs, skill: P.skill, sub: P.t === 'taal' ? 'taal' : 'rekenen' };
  }
  const COLS = 'ABCDE', NR = 4;
  function genKaart(l) {
    const c = rnd(5), r = rnd(NR), cel = COLS[c] + (r + 1); let clue, trap = null;
    if (l < 1) clue = `Het vliegje zit in vakje ${cel}.`;
    else if (l < 2) clue = rnd(2) ? `Het vliegje zit in vakje ${cel}.` : `Het vliegje zit in kolom ${COLS[c]}, rij ${r + 1}.`;
    else { let sc, sr, dx, dy; for (let i = 0; i < 40; i++) { dx = rnd(5) - 2; dy = rnd(5) - 2; if (!dx && !dy) continue; sc = c - dx; sr = r - dy; if (sc >= 0 && sc < 5 && sr >= 0 && sr < NR) break; }
      const st = COLS[sc] + (sr + 1), w = (n, a, b) => n ? `${Math.abs(n)} ${Math.abs(n) === 1 ? 'vakje' : 'vakjes'} naar ${n > 0 ? a : b}` : '';
      clue = `Begin in ${st}. Ga ${[w(dx, 'rechts', 'links'), w(dy, 'beneden', 'boven')].filter(Boolean).join(' en ')}.`;
      const tc = sc - dx, tr = sr - dy; if (tc >= 0 && tc < 5 && tr >= 0 && tr < NR && (tc !== c || tr !== r)) trap = [tc, tr]; }
    return { c, r, clue, trap, skill: 'kaart', sub: 'rekenen' };
  }

  /* ======================= stijl ======================= */
  const css = `
.zk{position:absolute;inset:0;overflow:hidden;background:#02050E;font-family:Nunito,system-ui,sans-serif;color:#fff;touch-action:none;user-select:none;-webkit-user-select:none;cursor:none}
.zk canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.zk-snoer{position:absolute;left:0;right:0;top:0;height:70px;pointer-events:none;z-index:3}
.zk-snoer svg{position:absolute;left:0;top:0;width:100%;height:40px}
.zk-snoer .b{position:absolute;top:18px;width:22px;height:30px;margin-left:-11px;border-radius:45% 45% 50% 50%;background:#1C2438;box-shadow:inset 0 -4px 0 rgba(0,0,0,.25);transition:background .3s,box-shadow .3s}
.zk-snoer .b::before{content:"";position:absolute;left:5px;top:-7px;width:12px;height:9px;border-radius:3px;background:#3A4258}
.zk-snoer .b.on{background:var(--c);box-shadow:0 0 18px 6px var(--c),inset 0 -4px 0 rgba(0,0,0,.12)}
.zk-snoer .b.tw{animation:zktw 1.6s ease-in-out infinite;animation-delay:var(--d)}
@keyframes zktw{50%{opacity:.55;transform:scale(.9)}}
.zk-hud{position:absolute;right:10px;top:56px;z-index:4;display:flex;gap:6px;align-items:center;pointer-events:none;flex-wrap:wrap;justify-content:flex-end;max-width:70%}
.zk-hud .pill{background:rgba(6,20,42,.78);box-shadow:inset 0 0 0 2px rgba(255,255,255,.12);border-radius:999px;padding:5px 11px;font:800 14px "Baloo 2",Nunito,sans-serif;display:flex;gap:6px;align-items:center;white-space:nowrap}
.zk-hud .pill[hidden]{display:none}.zk-hud small{font:inherit}
.zk-hud .rk{color:#FFE08A}.zk-hud .rk.maan{background:rgba(255,224,138,.25);box-shadow:inset 0 0 0 2px #FFE08A}
.zk-hud .tm i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:2px}.zk-hud .tm.on{box-shadow:inset 0 0 0 2px #fff}
.zk-bat{display:inline-flex;gap:3px}.zk-bat i{width:12px;height:20px;border-radius:3px;background:rgba(255,255,255,.16);position:relative;overflow:hidden}.zk-bat i::before{content:"";position:absolute;left:3px;top:-3px;width:6px;height:3px;border-radius:1px;background:rgba(255,255,255,.3)}
.zk-bat b{position:absolute;left:0;right:0;bottom:0;background:#7EE2A3;box-shadow:0 0 6px rgba(126,226,163,.7)}.zk-bat.laag b{background:#FF8A6B;box-shadow:0 0 6px rgba(255,138,107,.8)}
.zk-task{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);z-index:5;width:min(94%,680px);background:rgba(6,16,36,.9);border-radius:22px;padding:10px 16px 12px;box-shadow:0 6px 0 rgba(0,0,0,.3),inset 0 0 0 2px rgba(255,255,255,.1);text-align:center;cursor:auto;transition:opacity .3s}
.zk-task[hidden]{display:none}
.zk-task .m{font:800 11px Nunito;letter-spacing:.09em;text-transform:uppercase;color:#FFC531;margin-bottom:2px}
.zk-task .t{font:800 clamp(17px,2.6vw,26px)/1.2 "Baloo 2",Nunito,sans-serif}
.zk-task .pg{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:7px}
.zk-task .pg span{min-width:34px;padding:2px 9px;border-radius:10px;background:rgba(255,255,255,.1);font:800 clamp(16px,2.2vw,22px) "Baloo 2",Nunito;color:rgba(255,255,255,.4)}
.zk-task .pg span.ok{background:#7EE2A3;color:#0E2A33}.zk-task .pg span.nu{box-shadow:inset 0 0 0 2px #FFC531;color:#FFE08A}
.zk-task .woord{font:800 clamp(30px,5vw,48px) "Baloo 2",Nunito;letter-spacing:.08em;color:#FFE08A}
.zk-task button{margin-top:7px;border:0;border-radius:999px;background:rgba(255,255,255,.14);color:#fff;font:800 15px Nunito;padding:7px 16px;cursor:pointer;min-height:40px}
.zk-card{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);z-index:6;width:min(94%,620px);background:#FFF9EC;color:#0E2A33;border-radius:26px;padding:14px 18px 16px;box-shadow:0 10px 0 rgba(0,0,0,.28),0 0 0 4px rgba(255,197,49,.35);display:none;text-align:center;cursor:auto}
.zk-card.on{display:block;animation:zkup .35s cubic-bezier(.2,1.3,.4,1)}
@keyframes zkup{from{opacity:0;transform:translate(-50%,24px) scale(.96)}}
.zk-card .k{font:800 12px Nunito;letter-spacing:.08em;text-transform:uppercase;color:#B07800;margin-bottom:4px}
.zk-card .q{font:800 clamp(19px,3vw,30px)/1.2 "Baloo 2",Nunito,sans-serif;margin:2px 0 10px}
.zk-card .o{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.zk-card button{flex:1 1 0;min-width:96px;max-width:200px;border:0;border-radius:18px;background:#fff;color:#0E2A33;font:800 clamp(19px,2.8vw,28px) "Baloo 2",Nunito,sans-serif;padding:11px 8px;box-shadow:0 5px 0 #D9CDB4,0 0 0 2px #EADFC6 inset;cursor:pointer}
.zk-card button.ok{background:#7EE2A3;box-shadow:0 5px 0 #3FAE6A}.zk-card button.no{background:#FFB09A;box-shadow:0 5px 0 #E07B60;opacity:.85}
.zk-card .fb{min-height:22px;margin-top:8px;font:800 17px Nunito}.zk-card .fb.ok{color:#17964A}.zk-card .fb.no{color:#C2412A}
.zk-intro{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);z-index:5;text-align:center;pointer-events:none;width:min(92%,760px);opacity:0}
.zk-intro .tb{display:inline-block;border-radius:999px;padding:4px 14px;font:800 15px Nunito;margin-bottom:8px;color:#06142A}
.zk-intro h3{font:800 clamp(30px,5.6vw,64px)/1 "Baloo 2",Nunito,sans-serif;margin:0 0 6px;color:#FFE08A;text-shadow:0 0 30px rgba(255,214,107,.45),0 4px 0 rgba(0,0,0,.5)}
.zk-intro p{font:700 clamp(16px,2.3vw,24px)/1.3 Nunito;margin:0;opacity:.92;text-shadow:0 2px 0 rgba(0,0,0,.6)}
.zk-big{position:absolute;inset:0;z-index:8;display:none;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;background:rgba(3,8,20,.86);cursor:auto}
.zk-big.on{display:flex}
.zk-big h2{font:800 clamp(30px,6vw,72px)/1.05 "Baloo 2",Nunito,sans-serif;margin:8px 0 6px;text-shadow:0 5px 0 rgba(0,0,0,.35)}
.zk-big p{font:700 clamp(17px,2.6vw,30px)/1.35 Nunito;margin:0 0 10px;max-width:900px;opacity:.95}
.zk-big .n{font:800 clamp(80px,17vw,220px)/1 "Baloo 2",Nunito,sans-serif;color:#FFC531;text-shadow:0 8px 0 rgba(0,0,0,.35)}
.zk-big .fr{width:clamp(90px,16vw,200px);animation:zkhop .7s ease-in-out infinite alternate}.zk-big .fr svg{width:100%;height:auto;display:block}
@keyframes zkhop{to{transform:translateY(-18px)}}
.zk-big .go{margin-top:12px;border:0;border-radius:999px;background:#FFC531;color:#3A2A00;font:800 clamp(18px,2.4vw,28px) "Baloo 2";padding:12px 30px;box-shadow:0 5px 0 #C99300;cursor:pointer}
.zk-big.fin{background:radial-gradient(circle at 50% 40%,rgba(255,197,49,.25),rgba(3,8,20,.35) 70%)}
.zk-big .st{display:flex;gap:16px;justify-content:center;margin:6px 0 10px;flex-wrap:wrap}.zk-big .st div{border-radius:20px;padding:8px 18px;font:800 clamp(18px,2.6vw,30px) "Baloo 2";background:rgba(255,255,255,.1)}
.zk-pop{position:absolute;z-index:7;pointer-events:none;transform:translate(-50%,-50%);font:800 22px "Baloo 2",Nunito,sans-serif;color:#FFE08A;text-shadow:0 3px 0 rgba(0,0,0,.5);white-space:nowrap}
.zk-pop.no{color:#FFB09A}.zk-pop.ok{color:#9CF0BD}
.zk-ff{position:absolute;z-index:7;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:#FFF2A8;box-shadow:0 0 16px 8px rgba(255,226,120,.85);pointer-events:none}
.zk.bord .zk-snoer .b{width:32px;height:44px;margin-left:-16px}.zk.bord .zk-hud .pill{font-size:20px}.zk.bord .zk-task{bottom:84px;width:min(94%,900px)}.zk.bord .zk-task .t{font-size:clamp(24px,2.8vw,40px)}.zk.bord .zk-card{bottom:84px}
@media (max-width:520px){.zk-hud{top:52px;max-width:92%;flex-wrap:nowrap}.zk-hud small{display:none}.zk-hud .pill{font-size:12px;padding:4px 8px}.zk-bat i{width:10px;height:16px}}
@media (prefers-reduced-motion:reduce){.zk-snoer .b.tw,.zk-big .fr{animation:none}}
`;
  let cssDone = false;
  const addCss = () => { if (cssDone) return; cssDone = true; const s = D.createElement('style'); s.textContent = css; D.head.appendChild(s); };

  /* ======================= het spel ======================= */
  function start(root, opts = {}) {
    addCss();
    const O = Object.assign({ mode: 'app', groep: 8, onderwerp: 'mix', beweeg: false, levens: 3, base: '../', tijd: true, rustig: false, teams: 0, rondes: 16 }, opts);
    const bord = O.mode === 'bord', V = window.TKVragen, g = +O.groep || 8, teams = O.teams === 2, calm = !!O.rustig, drain = !!O.tijd && !calm && !teams;
    const st = { adj: 0, madj: {}, goedRij: 0, foutRij: 0, lvLog: [], dead: false, raf: 0, t: 0, last: 0, score: 0, lamps: 0, rondes: 0, beurten: 0, nacht: 1, plek: 0, phase: 'wacht', dark: 1, lit: 0, seen: new Set(), lx: -999, ly: -999, tx: 0, ty: 0, moved: false, bat: O.levens, reeks: 0, maan: 0, maanNext: 0, team: 0, ts: [0, 0], timers: [], order: [], uil: null, bonus: null };
    const baseLv = V.niveauVoorGroep(g), maxLv = g <= 6 ? 2 : 3, adaptief = !!O.niveau;
    const startLv = k => { let v = null; try { v = O.niveau ? O.niveau(k) : null; } catch (e) { } return v == null || isNaN(v) ? baseLv : +v; };
    // app: start op het niveau van het kind, daarna omhoog bij goed en omlaag bij fout. Digibord: groepsniveau dat langzaam oploopt.
    const lv = k => adaptief ? Math.max(0, Math.min(maxLv, Math.round(startLv(k) + st.adj + (st.madj[k] || 0)))) : Math.min(3, baseLv + Math.floor(st.score / 8) + (st.nacht > 2 ? 1 : 0));
    function aanpassen(k, uitkomst) {
      if (!adaptief) return; const oud = lv(k), oudAlg = st.adj;
      if (uitkomst === 'goed') { st.goedRij++; st.foutRij = 0; st.madj[k] = Math.min(2, (st.madj[k] || 0) + .5); if (st.goedRij >= 2) { st.adj = Math.min(2, st.adj + 1); st.goedRij = 0; } }
      else if (uitkomst === 'fout') { st.foutRij++; st.goedRij = 0; st.madj[k] = Math.max(-2, (st.madj[k] || 0) - .5); if (st.foutRij >= 2) { st.adj = Math.max(-2, st.adj - 1); st.foutRij = 0; } }
      else { st.goedRij = 0; }
      st.lvLog.push({ k, uitkomst, lv: oud });
      if (st.adj > oudAlg) later(() => pop(W / 2, H * .3, 'Goed bezig! De vragen worden iets moeilijker', 'ok'), 900);
      else if (st.adj < oudAlg) later(() => pop(W / 2, H * .3, 'We doen het even een stapje makkelijker'), 900);
      try { O.onNiveau && O.onNiveau({ spelvorm: k, uitkomst, adj: st.adj }); } catch (e) { }
    }
    root.innerHTML = `<div class="zk${bord ? ' bord' : ''}" tabindex="0" aria-label="Zaklampspel: zoek in het donker met je zaklamp"><canvas></canvas><div class="zk-snoer"><svg viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8 Q 62 34 125 14 T 250 14 T 375 14 T 500 14 T 625 14 T 750 14 T 875 14 T 1000 8" stroke="#24503A" stroke-width="3" fill="none"/></svg></div><div class="zk-hud">${teams ? TEAMS.map((x, i) => `<span class="pill tm" data-t="${i}"><i style="background:${x.c}"></i><span>${x.n.replace('Team ', '')}</span> <b>0</b></span>`).join('') : '<span class="pill" title="Batterij"><span class="zk-bat"></span></span>'}<span class="pill rk" hidden></span><span class="pill zk-nacht">Nacht 1</span></div><div class="zk-intro" aria-live="polite"></div><div class="zk-task" hidden aria-live="polite"></div><div class="zk-card" role="dialog" aria-live="polite"></div><div class="zk-big"></div></div>`;
    const el = root.firstElementChild, cv = el.querySelector('canvas'), ctx = cv.getContext('2d'), card = el.querySelector('.zk-card'), big = el.querySelector('.zk-big'), task = el.querySelector('.zk-task'), intro = el.querySelector('.zk-intro'), snoer = el.querySelector('.zk-snoer'), batEl = el.querySelector('.zk-bat'), nachtEl = el.querySelector('.zk-nacht'), rkEl = el.querySelector('.rk');
    const bulbs = []; for (let i = 0; i < LAMPS; i++) { const b = D.createElement('i'); b.className = 'b'; b.style.left = (6 + i * (88 / (LAMPS - 1))) + '%'; b.style.setProperty('--c', LAMPC[i]); b.style.setProperty('--d', (i * .19) + 's'); snoer.appendChild(b); bulbs.push(b); }
    if (batEl) batEl.innerHTML = Array.from({ length: O.levens }, () => '<i><b></b></i>').join('');
    let batShown = -1; const paintBat = () => { if (!batEl) return; const v = Math.round(st.bat * 50) / 50; if (v === batShown) return; batShown = v; batEl.querySelectorAll('b').forEach((b, i) => { b.style.height = Math.max(0, Math.min(1, st.bat - i)) * 100 + '%'; }); batEl.classList.toggle('laag', st.bat < 1.01); };
    const paintTeams = () => { if (!teams) return; el.querySelectorAll('.tm').forEach(p => { const i = +p.dataset.t; p.querySelector('b').textContent = st.ts[i]; p.classList.toggle('on', i === st.team); }); };
    const paintReeks = () => { if (st.maan) { rkEl.hidden = false; rkEl.className = 'pill rk maan'; rkEl.textContent = 'Maanlicht'; } else if (st.reeks > 0) { rkEl.hidden = false; rkEl.className = 'pill rk'; rkEl.textContent = 'Reeks ' + (st.reeks % 3 || 3) + '/3'; } else rkEl.hidden = true; };
    paintBat(); paintTeams();

    /* ---------- geluid ---------- */
    const soundOn = () => { try { return O.soundOn ? !!O.soundOn() : true; } catch (e) { return true; } };
    let ac = null; const getAc = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) { } return ac; };
    const tone = (f, d, type = 'sine', v = .12, slide = 0) => { if (!soundOn()) return; try { const a = getAc(); if (!a) return; const o = a.createOscillator(), gn = a.createGain(), t = a.currentTime; o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(f * slide, t + d); gn.gain.setValueAtTime(v, t); gn.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(gn).connect(a.destination); o.start(t); o.stop(t + d); } catch (e) { } };
    let kwaakA = null; const kwaak = () => { if (!soundOn()) return; try { kwaakA = kwaakA || new Audio(O.base + 'sfx/kwaak.mp3'); kwaakA.currentTime = 0; kwaakA.volume = .7; kwaakA.play().catch(() => { }); } catch (e) { } };
    const S = { goed: () => (O.sfx && O.sfx.goed ? O.sfx.goed() : (tone(660, .12, 'triangle'), setTimeout(() => tone(990, .18, 'triangle'), 90))), fout: () => (O.sfx && O.sfx.fout ? O.sfx.fout() : tone(220, .3, 'sawtooth', .07, .6)), tik: () => tone(900, .12, 'triangle', .08, 1.3), lamp: i => tone(520 + i * 70, .22, 'triangle', .1), fin: () => { kwaak(); [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, .35, 'triangle', .11), 150 + i * 140)); }, zoef: () => tone(500, .25, 'sine', .06, 2.2), uil: () => { tone(420, .35, 'sine', .09, .7); setTimeout(() => tone(380, .5, 'sine', .08, .65), 380); }, bat: () => { tone(700, .1, 'triangle', .1); setTimeout(() => tone(1050, .2, 'triangle', .1), 100); }, maan: () => [784, 988, 1175].forEach((f, i) => setTimeout(() => tone(f, .3, 'sine', .08), i * 110)) };
    // zoemen: harder als je dichter bij een vliegje komt
    let zm = null; const zoemInit = () => { if (zm || !soundOn()) return; try { const a = getAc(); if (!a) return; const o = a.createOscillator(), f = a.createBiquadFilter(), gn = a.createGain(), lfo = a.createOscillator(), lg = a.createGain(); o.type = 'sawtooth'; o.frequency.value = 190; f.type = 'lowpass'; f.frequency.value = 900; lfo.frequency.value = 28; lg.gain.value = .5; gn.gain.value = 0; const am = a.createGain(); am.gain.value = .5; lfo.connect(lg).connect(am.gain); o.connect(f).connect(am).connect(gn).connect(a.destination); o.start(); lfo.start(); zm = { o, gn }; } catch (e) { } };
    const zoem = (v, pitch) => { if (!zm) return; try { const t = ac.currentTime; zm.gn.gain.setTargetAtTime(soundOn() ? v : 0, t, .08); zm.o.frequency.setTargetAtTime(170 + pitch * 90, t, .1); } catch (e) { } };
    const spreek = w => { try { if (!soundOn() || !window.speechSynthesis) return; const u = new SpeechSynthesisUtterance(w); u.lang = 'nl-NL'; const vs = speechSynthesis.getVoices().filter(v => /^nl/i.test(v.lang)); if (vs.length) u.voice = vs[0]; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { } };

    /* ---------- maat en achtergrond ---------- */
    let W = 0, H = 0, dpr = 1, bgDark = null, bgLit = null, dk = null, dkx = null, R0 = 100, fs = 18;
    const scene = { stars: [] };
    function size() {
      dpr = Math.min(2, window.devicePixelRatio || 1); W = el.clientWidth || 600; H = el.clientHeight || 400; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const r0 = Math.max(bord ? 0 : 72, Math.min(W, H) * (g <= 6 ? .2 : g === 7 ? .17 : .15) * (bord ? 1.15 : 1)); R0 = st.nacht > 1 ? Math.max(Math.min(W, H) * .1, r0 * Math.pow(.92, st.nacht - 1)) : r0;
      fs = Math.max(15, Math.min(24, Math.min(W, H) / 26)) * (bord ? 1.3 : 1);
      dk = D.createElement('canvas'); dk.width = W * dpr; dk.height = H * dpr; dkx = dk.getContext('2d'); dkx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scene.stars = Array.from({ length: Math.round(W * H / 11000) }, () => ({ x: rr(0, W), y: rr(0, H * .3), r: rr(.5, 1.6), p: rr(0, 6) }));
      repaint();
    }
    function repaint() { bgDark = paint(false); bgLit = paint(true); }
    function paint(lit) {
      const c = D.createElement('canvas'); c.width = W * dpr; c.height = H * dpr; const x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0);
      const k = PLEK[st.plek].k, staand = H > W * 1.15;
      if (k === 'zolder') paintZolder(x, lit, staand); else if (k === 'bos') paintBos(x, lit, staand); else paintVijver(x, lit, staand);
      return c;
    }
    const tree = (x, t, s, kleur = '#145A3A', sneeuw = true) => { x.fillStyle = '#5A3A22'; x.fillRect(t.x - s * .05, t.y - s * .14, s * .1, s * .16); for (let k = 0; k < 3; k++) { const yy = t.y - s * .1 - k * s * .26, w = s * (.42 - k * .09); x.fillStyle = kleur; x.beginPath(); x.moveTo(t.x, yy - s * .4); x.lineTo(t.x + w, yy); x.lineTo(t.x - w, yy); x.fill(); if (sneeuw) { x.fillStyle = '#F2F8FC'; x.beginPath(); x.moveTo(t.x, yy - s * .4); x.lineTo(t.x + w * .45, yy - s * .22); x.quadraticCurveTo(t.x, yy - s * .16, t.x - w * .45, yy - s * .22); x.fill(); } } };
    const moon = (x, cx, cy, r) => { x.fillStyle = 'rgba(255,255,255,.08)'; x.beginPath(); x.arc(cx, cy, r * 1.6, 0, 7); x.fill(); x.fillStyle = '#F4F1DE'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = '#E2DEC4'; x.beginPath(); x.arc(cx - r * .2, cy - r * .2, r * .2, 0, 7); x.arc(cx + r * .25, cy + r * .25, r * .15, 0, 7); x.fill(); };
    function paintVijver(x, lit, staand) {
      const sky = x.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#0A1B3A'); sky.addColorStop(.55, '#1A4672'); sky.addColorStop(1, '#2A6A8E'); x.fillStyle = sky; x.fillRect(0, 0, W, H);
      moon(x, W * .86, H * .16, Math.min(W, H) * .045);
      const gy = H * (staand ? .56 : .66);
      x.fillStyle = '#9CB9D4'; x.beginPath(); x.moveTo(0, gy - H * .05); x.quadraticCurveTo(W * .3, gy - H * .14, W * .62, gy - H * .04); x.quadraticCurveTo(W * .85, gy - H * .1, W, gy - H * .06); x.lineTo(W, H); x.lineTo(0, H); x.fill();
      const sn = x.createLinearGradient(0, gy - H * .04, 0, H); sn.addColorStop(0, '#EAF4FB'); sn.addColorStop(1, '#BFD6E8'); x.fillStyle = sn; x.beginPath(); x.moveTo(0, gy); x.quadraticCurveTo(W * .5, gy - H * .06, W, gy + H * .01); x.lineTo(W, H); x.lineTo(0, H); x.fill();
      const p = staand ? { x: W * .56, y: H * .8, rx: W * .4, ry: H * .055 } : { x: W * .6, y: H * .84, rx: W * .27, ry: H * .085 };
      x.fillStyle = '#6FA9C6'; x.beginPath(); x.ellipse(p.x, p.y, p.rx + 8, p.ry + 6, 0, 0, 7); x.fill(); const ice = x.createLinearGradient(0, p.y - p.ry, 0, p.y + p.ry); ice.addColorStop(0, '#CFEAF5'); ice.addColorStop(1, '#8FC6DD'); x.fillStyle = ice; x.beginPath(); x.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, 7); x.fill();
      x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 2; x.lineCap = 'round'; [[-.5, -.3, -.25, -.1], [.1, -.4, .35, -.25], [-.1, .2, .2, .35]].forEach(([a, b, c2, d]) => { x.beginPath(); x.moveTo(p.x + a * p.rx, p.y + b * p.ry); x.lineTo(p.x + c2 * p.rx, p.y + d * p.ry); x.stroke(); });
      [[-.62, .1], [.55, -.2], [.3, .45]].forEach(([a, b]) => { x.fillStyle = '#2E8B57'; x.beginPath(); x.ellipse(p.x + a * p.rx, p.y + b * p.ry, p.rx * .09, p.ry * .32, 0, .35, 6.1); x.lineTo(p.x + a * p.rx, p.y + b * p.ry); x.fill(); });
      x.strokeStyle = '#5B7A3A'; x.lineWidth = 3; for (let i = 0; i < 9; i++) { const rx = p.x - p.rx * 1.05 + i * 6, ry = p.y - p.ry * .2; x.beginPath(); x.moveTo(rx, ry); x.quadraticCurveTo(rx - 6 + i, ry - H * .06, rx + (i % 3) * 3, ry - H * (.07 + (i % 4) * .015)); x.stroke(); if (i % 3 === 0) { x.fillStyle = '#6B4A2A'; x.beginPath(); x.ellipse(rx + (i % 3) * 3, ry - H * (.07 + (i % 4) * .015), 3, 8, 0, 0, 7); x.fill(); } }
      (staand ? [[.82, 1.0], [.93, .75], [.7, .62]] : [[.82, 1.0], [.9, .78], [.74, .7], [.06, .72]]).forEach(([fx, s]) => tree(x, { x: W * fx, y: gy + H * .02 }, s * (staand ? W * .3 : Math.min(H * .26, W * .14))));
      const hw = staand ? W * .46 : Math.min(W * .22, H * .34), hcx = staand ? W * .3 : W * .2; huis(x, hcx, gy + H * .02, hw, lit);
    }
    function huis(x, cx, by, hw, lit) {
      const hh = hw * .62, hx = cx - hw / 2, hy = by - hh;
      x.fillStyle = '#8A5A3B'; x.fillRect(hx, hy, hw, hh); x.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 1; i < 6; i++) x.fillRect(hx, hy + i * hh / 6, hw, 2);
      x.fillStyle = '#5E3A26'; x.fillRect(hx + hw * .72, hy - hw * .32, hw * .1, hw * .3);
      x.fillStyle = '#B23A3A'; x.beginPath(); x.moveTo(hx - hw * .1, hy + 2); x.lineTo(cx, hy - hw * .42); x.lineTo(hx + hw * 1.1, hy + 2); x.fill(); x.fillStyle = '#F2F8FC'; x.beginPath(); x.moveTo(hx - hw * .1, hy + 2); x.lineTo(cx, hy - hw * .42); x.lineTo(hx + hw * 1.1, hy + 2); x.lineTo(hx + hw * .95, hy - hw * .03); x.quadraticCurveTo(cx, hy - hw * .2, hx + hw * .05, hy - hw * .03); x.fill();
      const win = (wx, wy, ww, wh) => { if (lit) { const gl = x.createRadialGradient(wx + ww / 2, wy + wh / 2, 2, wx + ww / 2, wy + wh / 2, ww * 1.6); gl.addColorStop(0, 'rgba(255,214,107,.55)'); gl.addColorStop(1, 'rgba(255,214,107,0)'); x.fillStyle = gl; x.fillRect(wx - ww, wy - wh, ww * 3, wh * 3); } x.fillStyle = lit ? '#FFD66B' : '#22304A'; x.fillRect(wx, wy, ww, wh); x.fillStyle = '#5E3A26'; x.fillRect(wx + ww / 2 - 1.5, wy, 3, wh); x.fillRect(wx, wy + wh / 2 - 1.5, ww, 3); };
      win(hx + hw * .1, hy + hh * .22, hw * .22, hh * .3); win(hx + hw * .68, hy + hh * .22, hw * .22, hh * .3);
      x.fillStyle = '#4A2C1C'; x.beginPath(); x.moveTo(hx + hw * .4, by); x.lineTo(hx + hw * .4, hy + hh * .45); x.quadraticCurveTo(cx, hy + hh * .3, hx + hw * .6, hy + hh * .45); x.lineTo(hx + hw * .6, by); x.fill();
      x.fillStyle = '#2FC468'; x.beginPath(); x.arc(cx - hw * .07, hy + hh * .18, hw * .055, 0, 7); x.arc(cx + hw * .07, hy + hh * .18, hw * .055, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(cx - hw * .07, hy + hh * .18, hw * .035, 0, 7); x.arc(cx + hw * .07, hy + hh * .18, hw * .035, 0, 7); x.fill(); x.fillStyle = '#0E2A33'; x.beginPath(); x.arc(cx - hw * .065, hy + hh * .19, hw * .018, 0, 7); x.arc(cx + hw * .075, hy + hh * .19, hw * .018, 0, 7); x.fill();
    }
    function paintBos(x, lit, staand) {
      const sky = x.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#071528'); sky.addColorStop(.6, '#123A4A'); sky.addColorStop(1, '#1E4A3E'); x.fillStyle = sky; x.fillRect(0, 0, W, H);
      moon(x, W * .14, H * .15, Math.min(W, H) * .04);
      const gy = H * (staand ? .6 : .68), u = staand ? W * .16 : Math.min(H * .18, W * .1);
      for (let i = 0; i < 14; i++) tree(x, { x: (i / 13) * W + rr(-10, 10), y: gy - H * .05 }, u * rr(.9, 1.3), '#0D3A2E', false);
      x.fillStyle = '#2A4E40'; x.beginPath(); x.moveTo(0, gy - H * .02); x.quadraticCurveTo(W * .5, gy - H * .08, W, gy - H * .01); x.lineTo(W, H); x.lineTo(0, H); x.fill();
      const sn = x.createLinearGradient(0, gy, 0, H); sn.addColorStop(0, '#DCEBF3'); sn.addColorStop(1, '#A9C4D6'); x.fillStyle = sn; x.beginPath(); x.moveTo(0, gy + H * .02); x.quadraticCurveTo(W * .4, gy - H * .02, W, gy + H * .03); x.lineTo(W, H); x.lineTo(0, H); x.fill();
      x.fillStyle = 'rgba(150,120,90,.35)'; x.beginPath(); x.moveTo(W * .42, H); x.quadraticCurveTo(W * .5, gy + H * .12, W * .56, gy + H * .03); x.lineTo(W * .6, gy + H * .03); x.quadraticCurveTo(W * .58, gy + H * .14, W * .62, H); x.fill();
      [[.08, 1.1], [.24, .9], [.78, 1.2], [.92, .95], [.66, .8]].forEach(([fx, s]) => tree(x, { x: W * fx, y: gy + H * .1 }, s * u * 2.1));
      x.fillStyle = '#6B4A2A'; x.beginPath(); x.ellipse(W * .32, gy + H * .2, u * .8, u * .14, -.05, 0, 7); x.fill(); x.fillStyle = '#C9A57A'; x.beginPath(); x.ellipse(W * .32 + u * .78, gy + H * .2, u * .1, u * .13, 0, 0, 7); x.fill();
      [[.18, .28], [.36, .16], [.7, .26], [.86, .2], [.5, .3]].forEach(([fx, fy]) => { const mx = W * fx, my = gy + H * fy, s = u * .22; x.fillStyle = '#EDE3CF'; x.fillRect(mx - s * .18, my - s * .5, s * .36, s * .5); x.fillStyle = '#D9443A'; x.beginPath(); x.ellipse(mx, my - s * .5, s * .55, s * .35, 0, Math.PI, 0); x.fill(); x.fillStyle = '#fff'; [[-.25, -.62], [.15, -.72], [.3, -.55]].forEach(([a, b]) => { x.beginPath(); x.arc(mx + a * s, my + b * s, s * .07, 0, 7); x.fill(); }); });
      [[.3, .06], [.74, .05]].forEach(([fx, fy]) => { const lx = W * fx, ly = gy + H * fy; x.fillStyle = '#3A2A1A'; x.fillRect(lx - 2, ly - u * .5, 4, u * .5); x.fillStyle = lit ? '#FFD66B' : '#3A4258'; x.fillRect(lx - u * .08, ly - u * .66, u * .16, u * .18); if (lit) { const gl = x.createRadialGradient(lx, ly - u * .57, 2, lx, ly - u * .57, u * .9); gl.addColorStop(0, 'rgba(255,214,107,.6)'); gl.addColorStop(1, 'rgba(255,214,107,0)'); x.fillStyle = gl; x.beginPath(); x.arc(lx, ly - u * .57, u * .9, 0, 7); x.fill(); } });
    }
    function paintZolder(x, lit, staand) {
      const wall = x.createLinearGradient(0, 0, 0, H); wall.addColorStop(0, '#4A3020'); wall.addColorStop(1, '#2E1E14'); x.fillStyle = wall; x.fillRect(0, 0, W, H);
      x.strokeStyle = 'rgba(0,0,0,.22)'; x.lineWidth = 2; for (let i = 0; i < W; i += Math.max(36, W / 22)) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); }
      const wr = Math.min(W, H) * .1, wx = W * .5, wy = H * .3; x.fillStyle = '#0A1B3A'; x.beginPath(); x.arc(wx, wy, wr, 0, 7); x.fill(); moon(x, wx + wr * .3, wy - wr * .2, wr * .3); x.fillStyle = '#fff'; for (let i = 0; i < 6; i++) { x.globalAlpha = .7; x.beginPath(); x.arc(wx + rr(-wr * .7, wr * .5), wy + rr(-wr * .6, wr * .6), 1.2, 0, 7); x.fill(); } x.globalAlpha = 1;
      x.strokeStyle = '#6B4A2A'; x.lineWidth = wr * .14; x.beginPath(); x.arc(wx, wy, wr, 0, 7); x.stroke(); x.lineWidth = wr * .06; x.beginPath(); x.moveTo(wx - wr, wy); x.lineTo(wx + wr, wy); x.moveTo(wx, wy - wr); x.lineTo(wx, wy + wr); x.stroke();
      x.fillStyle = '#5E3A26'; x.beginPath(); x.moveTo(0, 0); x.lineTo(W * .42, 0); x.lineTo(0, H * .62); x.fill(); x.beginPath(); x.moveTo(W, 0); x.lineTo(W * .58, 0); x.lineTo(W, H * .62); x.fill();
      x.strokeStyle = '#3E2618'; x.lineWidth = 14; x.beginPath(); x.moveTo(W * .42, 0); x.lineTo(0, H * .62); x.moveTo(W * .58, 0); x.lineTo(W, H * .62); x.stroke();
      const fy = H * (staand ? .72 : .76); x.fillStyle = '#6B4A30'; x.fillRect(0, fy, W, H - fy); x.strokeStyle = 'rgba(0,0,0,.25)'; x.lineWidth = 2; for (let i = 0; i < 6; i++) { const y = fy + (H - fy) * i / 6; x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); }
      const u = Math.min(W, H) * .12; const doos = (bx, s, kl) => { x.fillStyle = kl; x.fillRect(bx, fy - s, s * 1.2, s); x.fillStyle = 'rgba(0,0,0,.15)'; x.fillRect(bx, fy - s, s * 1.2, s * .18); x.fillStyle = 'rgba(255,255,255,.2)'; x.fillRect(bx + s * .5, fy - s, s * .2, s); };
      doos(W * .06, u * 1.1, '#B98B55'); doos(W * .06 + u * .3, u * .7, '#A57A48'); doos(W * .74, u * 1.3, '#B98B55'); doos(W * .82, u * .8, '#C9A06A');
      x.fillStyle = '#7A3A2A'; x.fillRect(W * .32, fy - u * .9, u * 1.8, u * .9); x.fillStyle = '#9A5A3A'; x.beginPath(); x.ellipse(W * .32 + u * .9, fy - u * .9, u * .9, u * .3, 0, Math.PI, 0); x.fill(); x.fillStyle = '#FFC531'; x.fillRect(W * .32 + u * .82, fy - u * .7, u * .16, u * .2);
      x.strokeStyle = '#B23A3A'; x.lineWidth = 6; x.beginPath(); x.moveTo(W * .6, fy); x.lineTo(W * .66, fy - u * 1.4); x.moveTo(W * .64, fy); x.lineTo(W * .7, fy - u * 1.4); x.stroke();
      x.strokeStyle = '#222'; x.lineWidth = 2; x.beginPath(); x.moveTo(W * .28, 0); x.lineTo(W * .28, H * .18); x.stroke(); x.fillStyle = lit ? '#FFD66B' : '#3A4258'; x.beginPath(); x.arc(W * .28, H * .2, u * .14, 0, 7); x.fill();
      if (lit) { const gl = x.createRadialGradient(W * .28, H * .2, 4, W * .28, H * .2, Math.max(W, H) * .6); gl.addColorStop(0, 'rgba(255,214,107,.45)'); gl.addColorStop(1, 'rgba(255,214,107,0)'); x.fillStyle = gl; x.fillRect(0, 0, W, H); }
    }

    /* ---------- speelveld, vliegjes en rondes ---------- */
    let round = null, sign = null;
    const reg = () => { const tb = task.hidden ? 0 : task.offsetHeight + (bord ? 84 : 14) + 12, gr = round && round.grid, top = 96 + (bord ? 20 : 0) + (gr ? fs * 1.6 : 0), xl = W * .05 + 10 + (gr ? fs * .8 : 0); return { x0: xl, y0: top, w: W - 2 * xl, h: Math.max(80, H - top - Math.max(tb, card.classList.contains('on') ? card.offsetHeight + 30 : 0, bord ? 100 : 30)) }; };
    const ipos = it => { const r = reg(); if (it.cel) { const cw = r.w / 5, ch = r.h / NR; return { x: r.x0 + (it.cel[0] + .5) * cw + Math.sin(st.t * it.sp + it.ph) * cw * .14, y: r.y0 + (it.cel[1] + .5) * ch + Math.cos(st.t * it.sp * 1.3 + it.ph) * ch * .12 }; } const pad = it.lab ? Math.min(.25, (tw(it) / 2 + 12) / r.w) : 30 / r.w; let fx = it.hx + Math.sin(st.t * it.sp + it.ph) * it.amp, fy = it.hy + Math.cos(st.t * it.sp * 1.27 + it.ph * 1.7) * it.amp * .8; fx = Math.max(pad, Math.min(1 - pad, fx)); fy = Math.max(.04, Math.min(.92, fy)); return { x: r.x0 + fx * r.w, y: r.y0 + fy * r.h }; };
    const tw = it => { if (!it.w || it.wfs !== fs) { ctx.save(); ctx.font = `800 ${fs}px Nunito,sans-serif`; it.w = ctx.measureText(it.lab).width + 22; it.wfs = fs; ctx.restore(); } return it.w; };
    const speed = () => (calm ? .5 : 1) * (bord ? .7 : 1) * Math.min(1.8, .8 + st.nacht * .25);
    function plaats(items) { const r = reg(), pts = []; items.forEach(it => { let best = null, bd = -1; for (let k = 0; k < 50; k++) { const p = { x: rr(.08, .92), y: rr(.08, .88) }; const px = p.x * r.w, py = p.y * r.h; const d = Math.min(...pts.map(q => Math.hypot((q.x - p.x) * r.w, (q.y - p.y) * r.h)), 9999); if (d > bd) { bd = d; best = p; } if (d > Math.max(R0 * 1.15, (it.lab ? tw(it) : 60) + 30) && px > -1 && py > -1) break; } pts.push(best); it.hx = best.x; it.hy = best.y; it.tx2 = null; }); }
    const mkItem = (lab, data = {}) => Object.assign({ lab, ph: rr(0, 6), sp: rr(.35, .7) * speed(), amp: (.012 + (st.nacht > 1 ? .012 : 0)) * (calm ? .6 : 1), state: '', litC: 0, ever: 0, last: -9, fled: false, bp: rr(calm ? 1.8 : 2.6, calm ? 3 : 4.6), bo: rr(0, 4), drift: rr(4, 8) }, data);
    const logAns = (q, ok, given, good, sub, skill) => { try { O.onAnswer && O.onAnswer({ q, ok: good, sub, skill }, ok, given); } catch (e) { } };

    const RONDES = {
      antwoord() { const it = V.vraag({ niveau: lv('antwoord'), onderwerp: O.onderwerp, seen: st.seen }); return { titel: it.q, single: true, items: it.o.map(o => mkItem(o, { goed: o === String(it.ok) })), tap(x) { logAns(it.q, x.goed, x.lab, it.ok, it.sub, it.skill); return x.goed ? { ok: 1, done: 1 } : { ok: 0, done: 1, kost: 1, toon: this.items.find(y => y.goed), msg: 'Goed was: ' + it.ok }; } }; },
      getallen() { const q = genGetallen(lv('getallen'), O.onderwerp); let i = 0; const items = [...q.seq.map((s, k) => mkItem(s, { rang: k })), ...q.decoys.map(s => mkItem(s, { rang: -1 }))];
        return { titel: q.titel, items, pg: () => q.seq.map((s, k) => `<span class="${k < i ? 'ok' : k === i ? 'nu' : ''}">${k < i ? esc(s) : '?'}</span>`).join(''), tap(x) { const ok = x.rang === i; logAns(q.titel, ok, x.lab, q.seq[i], q.sub, q.skill); if (ok) { i++; return { ok: 1, done: i >= q.seq.length }; } return x.rang < 0 ? { ok: 0, kost: .5, weg: 1, msg: 'Die hoort er niet bij' } : { ok: 0, kost: .5, msg: 'Nog niet. Eerst een ander getal' }; } }; },
      letters() { const q = genLetters(lv('letters')); let i = 0, toon = 1; const items = [...q.tegels.map(s => mkItem(s, { let: 1 })), ...q.decoys.map(s => mkItem(s, { let: 0 }))];
        const R = { titel: 'Zoek de letters van het woord', items, extra: () => toon ? `<div class="woord">${esc(q.woord)}</div>` : `<button type="button" data-a="nog">Laat het woord nog even zien</button>`,
          pg: () => toon ? '' : q.tegels.map((s, k) => `<span class="${k < i ? 'ok' : k === i ? 'nu' : ''}">${k < i ? esc(s) : '_'}</span>`).join(''),
          start() { spreek(q.woord); later(() => { toon = 0; banner(); }, bord ? 4200 : 3200); },
          act(a) { if (a === 'nog') { toon = 1; banner(); spreek(q.woord); later(() => { toon = 0; banner(); }, 1800); } },
          tap(x) { if (toon) return { niets: 1, msg: 'Onthoud eerst het woord' }; const ok = x.lab === q.tegels[i]; logAns('Spel: ' + q.woord, ok, x.lab, q.tegels[i], q.sub, q.skill); if (ok) { i++; return { ok: 1, done: i >= q.tegels.length, keep: 0 }; } return x.let ? { ok: 0, kost: .5, msg: 'Die komt later' } : { ok: 0, kost: .5, weg: 1, msg: 'Die zit niet in het woord' }; } };
        return R; },
      sommen() { const q = genSommen(lv('sommen'), O.onderwerp); let n = 0; const items = shuf([...q.goed.map(s => mkItem(s, { goed: 1 })), ...q.fout.map(s => mkItem(s, { goed: 0 }))]);
        return { titel: `Zoek alle sommen die ${q.T} zijn`, items, pg: () => q.goed.map((s, k) => `<span class="${k < n ? 'ok' : ''}">${k < n ? '✓' : '?'}</span>`).join(''), tap(x) { logAns('Uitkomst ' + q.T + ': ' + x.lab, !!x.goed, x.lab, x.goed ? x.lab : String(q.T), q.sub, q.skill); if (x.goed) { n++; return { ok: 1, done: n >= q.goed.length }; } return { ok: 0, kost: .5, weg: 1, msg: 'Die is niet ' + q.T }; } }; },
      woordsoort() { const q = genWoordsoort(lv('woordsoort')); let n = 0; const items = shuf([...q.goed.map(s => mkItem(s, { goed: 1 })), ...q.fout.map(s => mkItem(s, { goed: 0 }))]);
        return { titel: 'Zoek alle ' + q.naam, items, pg: () => q.goed.map((s, k) => `<span class="${k < n ? 'ok' : ''}">${k < n ? '✓' : '?'}</span>`).join(''), tap(x) { logAns('Zoek ' + q.naam + ': ' + x.lab, !!x.goed, x.lab, x.goed ? x.lab : q.naam, q.sub, q.skill); if (x.goed) { n++; return { ok: 1, done: n >= q.goed.length }; } return { ok: 0, kost: .5, weg: 1, msg: 'Dat is geen ' + q.enk }; } }; },
      paartjes() { const q = genPaartjes(lv('paartjes'), O.onderwerp); let n = 0, sel = null; const items = shuf(q.pairs.flatMap((p, k) => [mkItem(p[0], { paar: k }), mkItem(p[1], { paar: k })]));
        return { titel: 'Zoek de paartjes: ' + q.naam, items, pg: () => q.pairs.map((p, k) => `<span class="${k < n ? 'ok' : ''}">${k < n ? '✓' : '?'}</span>`).join(''),
          tap(x) { if (!sel) { sel = x; x.state = 'sel'; S.tik(); return { niets: 1 }; } if (sel === x) { x.state = ''; sel = null; return { niets: 1 }; } const a = sel; sel = null; const ok = a.paar === x.paar; logAns(a.lab + ' hoort bij ...', ok, x.lab, items.find(y => y !== a && y.paar === a.paar).lab, q.sub, q.skill); if (ok) { a.state = 'goed'; n++; return { ok: 1, done: n >= q.pairs.length }; } a.state = ''; return { ok: 0, kost: .5, msg: 'Die horen niet bij elkaar' }; } }; },
      kaart() { const q = genKaart(lv('kaart')); const cells = new Set([q.c + ',' + q.r]); const items = [mkItem('', { cel: [q.c, q.r], goed: 1 })]; if (q.trap) { cells.add(q.trap.join(',')); items.push(mkItem('', { cel: q.trap, goed: 0 })); } while (items.length < 4) { const c = rnd(5), r = rnd(NR); if (cells.has(c + ',' + r)) continue; cells.add(c + ',' + r); items.push(mkItem('', { cel: [c, r], goed: 0 })); }
        return { titel: q.clue, items, grid: 1, single: true, tap(x) { const cel = COLS[q.c] + (q.r + 1), gk = COLS[x.cel[0]] + (x.cel[1] + 1); logAns(q.clue, !!x.goed, gk, cel, q.sub, q.skill); return x.goed ? { ok: 1, done: 1 } : { ok: 0, done: 1, kost: 1, toon: items[0], msg: 'Dit is ' + gk + '. Het was ' + cel }; } }; },
      bord() { const it = V.lees(); return { titel: '', items: [], card: it, single: true }; }
    };
    const modesFor = ond => ond === 'rekenen' ? ['antwoord', 'getallen', 'sommen', 'paartjes', 'kaart', 'bord'] : ond === 'taal' ? ['antwoord', 'letters', 'woordsoort', 'paartjes', 'kaart', 'bord'] : ond === 'tafels' ? ['antwoord', 'getallen', 'sommen', 'paartjes'] : Object.keys(RONDES);
    const nieuweVolgorde = () => { const m = modesFor(O.onderwerp); let o = shuf(m); if (st.nacht === 1 && st.order.length === 0) o = ['antwoord', ...o.filter(x => x !== 'antwoord')]; while (o.length < LAMPS) o = o.concat(shuf(m)); st.order = o.slice(0, LAMPS); };

    function banner() {
      if (!round || round.card) { task.hidden = true; return; }
      const m = MODES[round.key];
      task.innerHTML = `<div class="m">${teams ? `<span style="color:${TEAMS[st.team].c}">${TEAMS[st.team].n}</span> · ` : ''}${m.n}${adaptief && round.key !== 'bord' ? ' · ' + ((round.lv + (g <= 6 ? 1 : 0)) <= 0 ? 'basis' : 'niveau ' + (round.lv + (g <= 6 ? 1 : 0))) : ''}</div><div class="t">${esc(round.titel)}</div>${round.extra ? round.extra() : ''}${round.pg && round.pg() ? `<div class="pg">${round.pg()}</div>` : ''}`;
      task.hidden = false;
    }
    task.addEventListener('pointerdown', e => e.stopPropagation()); task.addEventListener('pointerup', e => e.stopPropagation());
    task.addEventListener('click', e => { const b = e.target.closest('button[data-a]'); if (b && round && round.act) round.act(b.dataset.a); });

    function nieuweRonde() {
      if (st.dead || st.phase === 'over') return;
      if (!st.order.length || st.orderN !== st.nacht) { nieuweVolgorde(); st.orderN = st.nacht; st.bn = 0; }
      const key = st.order[st.bn++ % LAMPS]; st.beurten++;
      card.classList.remove('on'); sign = null; st.maan = st.maanNext; st.maanNext = 0; paintReeks();
      round = RONDES[key](); round.key = key; round.fout = 0; round.lv = lv(key);
      banner(); plaats(round.items);
      if (round.card) { const p = { x: rr(W * .3, W * .7) }; sign = { x: Math.min(Math.max(p.x, W * .25), W * .75), it: round.card }; }
      // bonusbatterij en de uil
      st.bonus = (!teams && st.bat < O.levens - .3 && Math.random() < (drain ? .45 : .3) && !round.card) ? { hx: rr(.1, .9), hy: rr(.1, .85), ph: rr(0, 6), dw: 0 } : null;
      if (!st.uil && (st.nacht > 1 || st.beurten > 4) && !round.card) st.uil = nieuweUil();
      const m = MODES[key];
      intro.innerHTML = `${teams ? `<div class="tb" style="background:${TEAMS[st.team].c}">${TEAMS[st.team].n} is aan de beurt</div>` : ''}<h3>${m.n}</h3><p>${m.i}</p>`;
      st.phase = 'intro';
      if (G() && !reduce) G().fromTo(intro, { opacity: 0, scale: .9 }, { opacity: 1, scale: 1, duration: .35, ease: 'back.out(2)', onComplete: () => G().to(intro, { opacity: 0, duration: .4, delay: teams ? 1.3 : .9 }) }); else { intro.style.opacity = 1; later(() => { intro.style.opacity = 0; }, 1400); }
      later(() => { if (st.phase !== 'intro') return; st.phase = 'speel'; zoemInit(); if (round.card) toonKaart(round.card); if (round.start) round.start(); }, teams ? 1900 : 1500);
    }
    function nieuweUil() { return { hx: rr(.1, .9), hy: rr(.05, .6), next: st.t + rr(7, 11), dw: 0, weg: 0, blink: rr(0, 3) }; }

    function toonKaart(it) {
      card.innerHTML = `<div class="k">Lees het bord met je zaklamp</div><div class="q">${esc(it.q)}</div><div class="o">${it.o.map(o => `<button type="button" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="fb" aria-live="polite"></div>`;
      card.classList.add('on'); card.onpointerdown = e => e.stopPropagation(); card.onpointerup = e => e.stopPropagation(); let done = false;
      card.onclick = e => { const b = e.target.closest('button[data-v]'); if (!b || done) return; done = true; const v = b.dataset.v, ok = v === String(it.ok); card.querySelectorAll('button').forEach(x => { x.disabled = true; if (x.dataset.v === String(it.ok)) x.classList.add('ok'); else if (x === b) x.classList.add('no'); }); const fb = card.querySelector('.fb');
        try { O.onAnswer && O.onAnswer(it, ok, v); } catch (x) { }
        if (ok) { fb.className = 'fb ok'; fb.textContent = ['Goed gelezen!', 'Top!', 'Ja, licht aan!', 'Knap!'][rnd(4)]; S.goed(); later(() => { card.classList.remove('on'); einde(true, sign); }, 700); }
        else { fb.className = 'fb no'; fb.textContent = 'Goed was: ' + it.ok; S.fout(); round.fout++; kost(1); later(() => { card.classList.remove('on'); einde(false); }, 1900); } };
    }
    function kost(c) { if (teams || !c) return; st.bat = Math.max(0, st.bat - c); paintBat(); flikker(); if (st.bat <= 0.001) later(gameOver, 700); }

    function tik(x) {
      if (st.phase !== 'speel' || !round || !round.tap) return;
      const r = round.tap(x), p = ipos(x);
      if (r.msg && r.niets) { pop(p.x, p.y - 34, r.msg); return; }
      if (r.niets) { banner(); return; }
      if (r.ok) { x.state = 'goed'; S.goed(); pop(p.x, p.y - 34, ['Goed!', 'Ja!', 'Top!', 'Knap!'][rnd(4)], 'ok'); }
      else { round.fout++; S.fout(); pop(p.x, p.y - 34, r.msg || 'Nee', 'no'); if (r.weg) { x.state = 'weg'; x.wt = 0; x.wp = p; } else if (round.key !== 'paartjes') { x.flash = .6; } kost(r.kost); if (r.toon) { r.toon.state = 'toon'; } }
      banner();
      if (st.bat <= .001 && !teams) return;
      if (r.done) { st.phase = 'klaar'; const okR = !!r.ok || !round.single; later(() => einde(okR, okR ? p : null), r.ok ? 650 : 1700); }
    }

    function einde(success, from) {
      if (st.dead || st.phase === 'over') return; st.phase = 'klaar'; task.hidden = true;
      const perfect = success && round && round.fout === 0;
      if (round) aanpassen(round.key, perfect ? 'goed' : (!success || round.fout >= 2) ? 'fout' : 'half');
      if (perfect) { st.reeks++; if (st.reeks % 3 === 0) { st.maanNext = 1; S.maan(); pop(W / 2, H * .4, 'Drie keer foutloos! Maanlicht: je lamp is groter'); } } else st.reeks = 0;
      if (teams) { const pts = success ? (perfect ? 2 : 1) : 0; st.ts[st.team] += pts; paintTeams(); if (pts) pop(W / 2, H * .34, `${TEAMS[st.team].n} +${pts}`, 'ok'); }
      st.rondes++;
      const verder = () => { if (teams) { st.team = 1 - st.team; paintTeams(); if (st.rondes >= O.rondes) return teamEinde(); if (st.rondes % LAMPS === 0) return finale(); } if (O.beweeg && success && st.lamps % 2 === 0 && st.lamps % LAMPS !== 0) return beweeg(); later(nieuweRonde, 500); };
      if (success) lampAan(from, verder); else later(verder, 300);
    }
    function lampAan(from, verder) {
      const i = st.lamps % LAMPS, b = bulbs[i]; st.score++; st.lamps++; if (!teams) { st.bat = Math.min(O.levens, st.bat + (drain ? .35 : 0)); paintBat(); } try { O.onScore && O.onScore(st.score); } catch (e) { }
      if (teams) b.style.setProperty('--c', TEAMS[st.team].c);
      const r = b.getBoundingClientRect(), er = el.getBoundingClientRect(), tx = r.left - er.left + r.width / 2, ty = r.top - er.top + r.height / 2, fx = from ? from.x : W / 2, fy = from ? from.y : H / 2;
      const ff = D.createElement('div'); ff.className = 'zk-ff'; ff.style.left = fx + 'px'; ff.style.top = fy + 'px'; el.appendChild(ff);
      const aan = () => { ff.remove(); b.classList.add('on'); S.lamp(i); if (G() && !reduce) G().fromTo(b, { scale: 1.8 }, { scale: 1, duration: .5, ease: 'back.out(3)' }); if (!teams && st.lamps % LAMPS === 0) return finale(); verder(); };
      if (G() && !reduce) G().to(ff, { left: tx, top: ty, duration: .7, ease: 'power2.in', onComplete: aan }); else aan();
    }
    function flikker() { if (G() && !reduce) G().fromTo(st, { flk: 1 }, { flk: 0, duration: .5, ease: 'steps(5)' }); else st.flk = 0; el.animate && !reduce && el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 350 }); }
    function pop(x, y, t, cls = '') { const p = D.createElement('div'); p.className = 'zk-pop ' + cls; p.style.left = Math.max(110, Math.min(W - 110, x)) + 'px'; p.style.top = Math.max(100, y) + 'px'; p.textContent = t; el.appendChild(p); if (G() && !reduce) G().fromTo(p, { opacity: 0, y: 10, scale: .6 }, { opacity: 1, y: -14, scale: 1, duration: .35, ease: 'back.out(2)', onComplete: () => G().to(p, { opacity: 0, y: -40, duration: .6, delay: .7, onComplete: () => p.remove() }) }); else later(() => p.remove(), 1400); }
    const frogSvg = (m, s) => { try { return O.frog ? O.frog(m, s) : (window.Kikker ? Kikker.svg('#2FC468', s, m, '') : ''); } catch (e) { return ''; } };
    const stand = () => `<div class="st">${TEAMS.map((x, i) => `<div style="box-shadow:inset 0 0 0 3px ${x.c}">${x.n}: ${st.ts[i]}</div>`).join('')}</div>`;
    function finale() {
      st.phase = 'fin'; task.hidden = true; card.classList.remove('on'); round = null; zoem(0, 0); S.fin(); bulbs.forEach(b => b.classList.add('tw'));
      if (G() && !reduce) G().to(st, { dark: 0, duration: 1.4, ease: 'power2.inOut', onStart: () => { st.lit = 1; } }); else { st.dark = 0; st.lit = 1; }
      const naam = PLEK[st.plek].k === 'vijver' ? 'Het Kikkerhuis is verlicht!' : PLEK[st.plek].k === 'bos' ? 'Het bos is verlicht!' : 'De zolder is verlicht!';
      const volg = PLEK[(st.plek + 1) % PLEK.length].n.toLowerCase();
      big.className = 'zk-big on fin'; big.innerHTML = `<div class="fr">${frogSvg('blij', 200)}</div><h2>${naam}</h2>${teams ? stand() : `<p>Nacht ${st.nacht} gehaald. ${st.score} ${st.score === 1 ? 'lampje' : 'lampjes'} aangestoken.</p>`}<p style="opacity:.8">De volgende nacht ben je ${volg}. Je lamp wordt kleiner en de vliegjes sneller.</p>`;
      if (G() && !reduce) G().from(big.children, { y: 30, opacity: 0, stagger: .12, duration: .5, ease: 'back.out(2)' });
      later(() => { big.className = 'zk-big'; big.innerHTML = ''; st.nacht++; st.plek = (st.plek + 1) % PLEK.length; nachtEl.textContent = 'Nacht ' + st.nacht; R0 = Math.max(Math.min(W, H) * .1, R0 * .92); repaint(); st.uil = null; bulbs.forEach(b => { b.classList.remove('on', 'tw'); b.style.removeProperty('--c'); b.style.setProperty('--c', LAMPC[bulbs.indexOf(b)]); }); st.lit = 0; if (G() && !reduce) G().to(st, { dark: 1, duration: 1 }); else st.dark = 1; nachtEl.innerHTML = 'Nacht ' + st.nacht + '<small> · ' + PLEK[st.plek].n.replace(/^(Bij|In|Op) (de |het )?/, '') + '</small>'; later(nieuweRonde, 900); }, 4600);
    }
    function teamEinde() {
      st.phase = 'over'; task.hidden = true; round = null; zoem(0, 0); S.fin(); if (G() && !reduce) G().to(st, { dark: 0, duration: 1.4, onStart: () => { st.lit = 1; } }); else { st.dark = 0; st.lit = 1; }
      const [a, b] = st.ts, win = a === b ? -1 : a > b ? 0 : 1;
      big.className = 'zk-big on fin'; big.innerHTML = `<div class="fr">${frogSvg('blij', 200)}</div><h2>${win < 0 ? 'Gelijkspel!' : TEAMS[win].n + ' wint!'}</h2>${stand()}`;
      later(() => { big.className = 'zk-big'; try { O.onEnd && O.onEnd(st.score, { teams: st.ts.slice(), win }); } catch (e) { } }, 3600);
    }
    function beweeg() {
      st.phase = 'beweeg'; zoem(0, 0); const [naam, wat] = BEWEEG[rnd(BEWEEG.length)]; let n = bord ? 15 : 12;
      big.className = 'zk-big on';
      big.innerHTML = `<p style="opacity:.75;margin:0">Het licht gaat uit...</p><div class="fr">${frogSvg('blij', 180)}</div><h2>${esc(naam)}</h2><p>${esc(wat)}</p><div class="n">${n}</div><button class="go" type="button">Klaar, licht aan!</button>`;
      const nEl = big.querySelector('.n'); let tmr = null; const klaar = () => { clearInterval(tmr); big.className = 'zk-big'; big.innerHTML = ''; later(nieuweRonde, 400); };
      big.querySelector('.go').onclick = e => { e.stopPropagation(); klaar(); }; big.onpointerdown = e => e.stopPropagation(); big.onpointerup = e => e.stopPropagation();
      tmr = setInterval(() => { if (st.dead) return clearInterval(tmr); n--; nEl.textContent = Math.max(0, n); if (n <= 3 && n > 0) tone(600, .08, 'sine', .06); if (n <= 0) { tone(880, .25, 'triangle', .1); clearInterval(tmr); later(klaar, 600); } }, 1000); st.timers.push(() => clearInterval(tmr));
    }
    function gameOver() {
      if (st.phase === 'over' || st.dead) return; st.phase = 'over'; zoem(0, 0); task.hidden = true; card.classList.remove('on'); round = null;
      big.className = 'zk-big on'; big.innerHTML = `<div class="fr">${frogSvg('oei', 160)}</div><h2>De batterij is leeg</h2><p>Je stak ${st.score} ${st.score === 1 ? 'lampje' : 'lampjes'} aan${st.nacht > 1 ? ' en kwam tot nacht ' + st.nacht : ''}.</p>`;
      later(() => { if (st.dead) return; try { O.onEnd && O.onEnd(st.score); } catch (e) { } }, 2400);
    }
    const later = (f, ms) => { const id = setTimeout(() => { if (!st.dead) f(); }, ms); st.timers.push(() => clearTimeout(id)); };

    /* ---------- invoer: schuif om te schijnen, tik om te kiezen ---------- */
    const pos = e => { const r = el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    let down = null;
    el.addEventListener('pointermove', e => { const p = pos(e); st.tx = p.x; st.ty = p.y; if (!st.moved) { st.moved = true; st.lx = p.x; st.ly = p.y; } if (down && Math.hypot(p.x - down.x, p.y - down.y) > 16) down.drag = true; });
    el.addEventListener('pointerdown', e => { const p = pos(e); down = { x: p.x, y: p.y, drag: false, lit: litNow(p) }; st.tx = p.x; st.ty = p.y; if (!st.moved) { st.moved = true; st.lx = p.x; st.ly = p.y; } getAc(); });
    el.addEventListener('pointerup', e => { const p = pos(e), d = down; down = null; if (!d || d.drag) return; kies(p, d.lit); });
    const litNow = p => Math.hypot(p.x - st.lx, p.y - st.ly) < R() * .95;
    function hit(p) { if (!round) return null; let best = null, bd = 1e9; round.items.forEach(it => { if (it.state === 'goed' || it.state === 'weg') return; const q = ipos(it), w = it.lab ? Math.max(56, tw(it)) : 64, hh = it.lab ? fs * 1.6 + 40 : 64, cy = it.lab ? q.y + fs * .6 : q.y; if (Math.abs(p.x - q.x) < w / 2 + 8 && Math.abs(p.y - cy) < hh / 2 + 8) { const d = Math.hypot(p.x - q.x, p.y - cy); if (d < bd) { bd = d; best = it; } } }); return best; }
    function kies(p, wasLit) {
      if (st.phase !== 'speel') return; const it = hit(p); if (!it) return;
      const zichtbaar = it.state === 'sel' || (st.t - it.last < 1.6 && it.ever > .18) || wasLit && st.t - it.last < .3;
      if (!zichtbaar) { const q = ipos(it); pop(q.x, q.y - 34, 'Schijn er eerst op'); return; }
      tik(it);
    }
    el.addEventListener('keydown', e => { const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (k) { e.preventDefault(); st.moved = true; st.tx = Math.max(0, Math.min(W, (st.tx || W / 2) + k[0] * 34)); st.ty = Math.max(0, Math.min(H, (st.ty || H / 2) + k[1] * 34)); } if ((e.key === 'Enter' || e.key === ' ') && st.phase === 'speel' && round) { e.preventDefault(); let best = null, bd = R() * .7; round.items.forEach(it => { if (it.state === 'goed' || it.state === 'weg') return; const q = ipos(it), d = Math.hypot(q.x - st.lx, q.y - st.ly); if (d < bd) { bd = d; best = it; } }); if (best) tik(best); } });
    const ro = window.ResizeObserver ? new ResizeObserver(() => size()) : null; ro && ro.observe(el);

    /* ---------- tekenen ---------- */
    const R = () => R0 * (st.maan ? 1.5 : 1);
    function rrect(c, x, y, w, h, r) { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); }
    function drawFly(c, x, y, t, glow, col = '255,240,150', s = 1) { c.save(); c.translate(x, y + Math.sin(t * 3) * 3); c.scale(s, s); if (glow) { const gl = c.createRadialGradient(0, 4, 1, 0, 4, 26); gl.addColorStop(0, `rgba(${col},.95)`); gl.addColorStop(1, `rgba(${col},0)`); c.fillStyle = gl; c.beginPath(); c.arc(0, 4, 26, 0, 7); c.fill(); }
      const wf = Math.abs(Math.sin(t * 24)); c.fillStyle = 'rgba(230,245,255,.85)'; c.beginPath(); c.ellipse(-7, -4, 8, 4 + wf * 2, -.5, 0, 7); c.ellipse(7, -4, 8, 4 + wf * 2, .5, 0, 7); c.fill(); c.fillStyle = '#1B2A3A'; c.beginPath(); c.ellipse(0, 2, 5, 7, 0, 0, 7); c.fill(); c.fillStyle = '#FFE36B'; c.beginPath(); c.ellipse(0, 8, 4, 4, 0, 0, 7); c.fill(); c.fillStyle = '#1B2A3A'; c.beginPath(); c.arc(0, -5, 3.5, 0, 7); c.fill(); c.restore(); }
    function drawItem(it, t) {
      const q = ipos(it); let col = '255,240,150', tag = '#FFF6DC', ink = '#0E2A33', ring = null;
      if (it.state === 'goed') { col = '126,226,163'; tag = '#7EE2A3'; } else if (it.state === 'sel') { col = '255,197,49'; ring = '#FFC531'; } else if (it.state === 'toon') { col = '126,226,163'; ring = '#7EE2A3'; }
      if (it.flash > 0) { tag = '#FFB09A'; }
      drawFly(ctx, q.x, q.y - (it.lab ? 6 : 0), t, true, col, it.lab ? .85 : 1.15);
      if (it.lab) { const w = tw(it), h = fs * 1.55, x = q.x - w / 2, y = q.y + 10; ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowOffsetY = 3; ctx.fillStyle = tag; rrect(ctx, x, y, w, h, h / 2.4); ctx.fill(); ctx.restore(); if (ring) { ctx.strokeStyle = ring; ctx.lineWidth = 4; rrect(ctx, x - 3, y - 3, w + 6, h + 6, h / 2.2); ctx.stroke(); } ctx.fillStyle = ink; ctx.font = `800 ${fs}px Nunito,sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(it.lab, q.x, y + h / 2 + 1); }
      else if (ring) { ctx.strokeStyle = ring; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(q.x, q.y, 30, 0, 7); ctx.stroke(); }
    }
    function drawMoth(it, t) { const p = it.wp, k = it.wt; ctx.save(); ctx.globalAlpha = Math.max(0, 1 - k); ctx.translate(p.x + k * 260, p.y - k * 220 + Math.sin(t * 9) * 4); const wf = Math.abs(Math.sin(t * 30)); ctx.fillStyle = '#8C8476'; ctx.beginPath(); ctx.ellipse(-8, 0, 10, 6 + wf * 2, -.3, 0, 7); ctx.ellipse(8, 0, 10, 6 + wf * 2, .3, 0, 7); ctx.fill(); ctx.fillStyle = '#5D564B'; ctx.beginPath(); ctx.ellipse(0, 2, 3.5, 8, 0, 0, 7); ctx.fill(); if (it.lab) { ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.font = `800 ${fs * .8}px Nunito`; ctx.textAlign = 'center'; ctx.fillText(it.lab, 0, 26); } ctx.restore(); }
    function drawSign(s) { const it = s.it, lines = it.sign.regels, f = Math.max(14, Math.min(22, W / 42)) * (bord ? 1.25 : 1); ctx.save(); ctx.font = `800 ${f}px Nunito,sans-serif`; const w = Math.max(...lines.map(l => ctx.measureText(l).width), ctx.measureText(it.sign.titel).width) + 36, h = (lines.length + 1) * f * 1.45 + 26, r = reg(), x = s.x - w / 2, y = r.y0 + Math.max(0, (r.h - h) * .35); s.y = y + h / 2;
      ctx.fillStyle = '#5E3A26'; ctx.fillRect(s.x - 5, y + h, 10, H * .08); ctx.fillStyle = '#F6EAD0'; ctx.strokeStyle = '#8A5A3B'; ctx.lineWidth = 6; rrect(ctx, x, y, w, h, 12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#B23A3A'; ctx.font = `800 ${f * 1.1}px "Baloo 2",Nunito,sans-serif`; ctx.textAlign = 'center'; ctx.fillText(it.sign.titel, s.x, y + f * 1.3); ctx.fillStyle = '#0E2A33'; ctx.font = `800 ${f}px Nunito,sans-serif`; ctx.textAlign = 'left'; lines.forEach((l, i) => ctx.fillText(l, x + 18, y + f * 1.3 + (i + 1) * f * 1.45)); ctx.restore(); }
    function drawGrid(above) { const r = reg(), cw = r.w / 5, ch = r.h / NR; ctx.save(); if (!above) { ctx.strokeStyle = 'rgba(255,240,190,.75)'; ctx.lineWidth = 2; ctx.setLineDash([8, 6]); for (let i = 0; i <= 5; i++) { ctx.beginPath(); ctx.moveTo(r.x0 + i * cw, r.y0); ctx.lineTo(r.x0 + i * cw, r.y0 + r.h); ctx.stroke(); } for (let j = 0; j <= NR; j++) { ctx.beginPath(); ctx.moveTo(r.x0, r.y0 + j * ch); ctx.lineTo(r.x0 + r.w, r.y0 + j * ch); ctx.stroke(); } ctx.setLineDash([]); ctx.fillStyle = 'rgba(255,240,190,.55)'; ctx.font = `800 ${fs * .85}px Nunito`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; for (let i = 0; i < 5; i++) for (let j = 0; j < NR; j++) ctx.fillText(COLS[i] + (j + 1), r.x0 + i * cw + 22, r.y0 + j * ch + 16); }
      else { ctx.fillStyle = 'rgba(255,224,138,.8)'; ctx.font = `800 ${fs * 1.05}px "Baloo 2",Nunito`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; for (let i = 0; i < 5; i++) ctx.fillText(COLS[i], r.x0 + (i + .5) * cw, r.y0 - fs * .7); for (let j = 0; j < NR; j++) ctx.fillText(String(j + 1), r.x0 - fs * .7, r.y0 + (j + .5) * ch); } ctx.restore(); }
    function drawBonus(b, t) { const r = reg(), x = r.x0 + b.hx * r.w + Math.sin(t + b.ph) * 8, y = r.y0 + b.hy * r.h + Math.cos(t * 1.3 + b.ph) * 6; b.x = x; b.y = y; ctx.save(); ctx.translate(x, y); const gl = ctx.createRadialGradient(0, 0, 2, 0, 0, 30); gl.addColorStop(0, 'rgba(126,226,163,.7)'); gl.addColorStop(1, 'rgba(126,226,163,0)'); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.fill(); ctx.fillStyle = '#2A3550'; rrect(ctx, -11, -16, 22, 32, 4); ctx.fill(); ctx.fillStyle = '#7EE2A3'; rrect(ctx, -8, -8, 16, 21, 2); ctx.fill(); ctx.fillStyle = '#56607A'; ctx.fillRect(-5, -21, 10, 5); ctx.fillStyle = '#0E2A33'; ctx.font = '800 14px Nunito'; ctx.textAlign = 'center'; ctx.fillText('+', 0, 7); ctx.restore(); }
    function drawUil(u, t, above) { const r = reg(), x = r.x0 + u.hx * r.w, y = r.y0 + u.hy * r.h - u.weg * 300, s = Math.max(26, Math.min(W, H) * .045) * (bord ? 1.3 : 1); u.x = x; u.y = y; ctx.save(); ctx.translate(x + u.weg * 200, y); ctx.globalAlpha = 1 - Math.min(1, u.weg);
      if (!above) { ctx.fillStyle = '#6B5340'; ctx.beginPath(); ctx.ellipse(0, s * .5, s * .8, s * 1.05, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-s * .7, -s * .2); ctx.lineTo(-s * .5, -s * .9); ctx.lineTo(-s * .2, -s * .35); ctx.moveTo(s * .7, -s * .2); ctx.lineTo(s * .5, -s * .9); ctx.lineTo(s * .2, -s * .35); ctx.fill(); ctx.fillStyle = '#A88A6C'; ctx.beginPath(); ctx.ellipse(0, s * .75, s * .5, s * .6, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#E8A33A'; ctx.beginPath(); ctx.moveTo(-s * .1, s * .05); ctx.lineTo(s * .1, s * .05); ctx.lineTo(0, s * .3); ctx.fill(); }
      else { const open = ((t + u.blink) % 3.4) > .18; ctx.fillStyle = open ? '#FFD23F' : 'rgba(255,210,63,.25)'; [-1, 1].forEach(k => { ctx.beginPath(); open ? ctx.arc(k * s * .3, -s * .1, s * .2, 0, 7) : ctx.ellipse(k * s * .3, -s * .1, s * .2, s * .04, 0, 0, 7); ctx.fill(); }); if (open) { ctx.fillStyle = '#111'; [-1, 1].forEach(k => { ctx.beginPath(); ctx.arc(k * s * .3, -s * .08, s * .09, 0, 7); ctx.fill(); }); ctx.globalAlpha *= .25; ctx.fillStyle = '#FFD23F'; [-1, 1].forEach(k => { ctx.beginPath(); ctx.arc(k * s * .3, -s * .1, s * .45, 0, 7); ctx.fill(); }); } }
      ctx.restore(); }

    function update(dt, t) {
      if (!round) return; const Rr = R(), playing = st.phase === 'speel';
      round.items.forEach(it => {
        if (it.state === 'weg') { it.wt += dt * 1.1; return; } if (it.flash > 0) it.flash -= dt;
        if (!it.cel && st.nacht > 1 && !calm && it.state !== 'goed' && it.state !== 'sel') { it.drift -= dt; if (it.drift <= 0) { it.drift = rr(5, 9) / speed(); it.tx2 = { x: Math.max(.08, Math.min(.92, it.hx + rr(-.15, .15))), y: Math.max(.08, Math.min(.88, it.hy + rr(-.12, .12))) }; } }
        if (it.tx2) { it.hx += (it.tx2.x - it.hx) * Math.min(1, dt * .9); it.hy += (it.tx2.y - it.hy) * Math.min(1, dt * .9); if (Math.abs(it.tx2.x - it.hx) < .002) it.tx2 = null; }
        const q = ipos(it), d = Math.hypot(q.x - st.lx, q.y + (it.lab ? fs * .5 : 0) - st.ly);
        if (d < Rr * .8 && playing) { it.litC += dt; it.ever += dt; it.last = t; if (!calm && !teams && st.nacht > 1 && !it.fled && !it.cel && it.state === '' && it.litC > 1.5 && Math.random() < .5) { it.fled = true; const a = rr(0, 6.28); it.tx2 = { x: Math.max(.08, Math.min(.92, it.hx + Math.cos(a) * .28)), y: Math.max(.08, Math.min(.88, it.hy + Math.sin(a) * .25)) }; S.zoef(); pop(q.x, q.y - 34, 'Zoef!'); } else if (it.litC > 1.5) it.fled = true; }
        else it.litC = 0;
      });
      // bonusbatterij oppakken
      const b = st.bonus; if (b && b.x != null && playing) { if (Math.hypot(b.x - st.lx, b.y - st.ly) < Rr * .5) { b.dw += dt; if (b.dw > .4) { st.bat = Math.min(O.levens, st.bat + 1); paintBat(); S.bat(); pop(b.x, b.y - 30, 'Extra batterij!', 'ok'); st.bonus = null; } } else b.dw = 0; }
      // de uil
      const u = st.uil; if (u) { if (u.weg) { u.weg += dt * 1.3; if (u.weg > 1.2) st.uil = null; if (!st.uil) later(() => { if (!st.uil && round) st.uil = nieuweUil(); }, 6000); }
        else { if (t > u.next) { Object.assign(u, nieuweUil(), { blink: u.blink }); }
          if (playing && u.x != null && Math.hypot(u.x - st.lx, u.y - st.ly) < Rr * .55) { u.dw += dt; if (u.dw > .35) { u.weg = .01; S.uil(); pop(u.x, u.y - 40, calm || teams ? 'Oehoe! De uil schrok' : 'Oehoe! De uil kost batterij', 'no'); if (!calm) kost(.5); } } else u.dw = Math.max(0, u.dw - dt); } }
      // batterij loopt leeg
      if (drain && (playing || st.phase === 'klaar') && st.bat > 0) { st.bat -= dt / Math.max(30, 60 * Math.pow(.88, st.nacht - 1)); if (st.bat <= 0) { st.bat = 0; gameOver(); } }
      // zoemen
      if (playing && zm) { let md = 1e9; round.items.forEach(it => { if (it.state === 'goed' || it.state === 'weg') return; const q = ipos(it); md = Math.min(md, Math.hypot(q.x - st.lx, q.y - st.ly)); }); if (sign && sign.y) md = Math.min(md, Math.hypot(sign.x - st.lx, sign.y - st.ly)); const v = md > 1e8 ? 0 : Math.max(0, 1 - md / (Math.min(W, H) * .6)); zoem(v * v * .045, v); } else if (zm) zoem(0, 0);
    }

    let batT = 0;
    function frame(now) {
      if (st.dead) return; st.raf = requestAnimationFrame(frame); const dt = Math.min(.05, ((now - (st.last || now)) / 1000)); st.last = now; if (O.isPaused && O.isPaused()) { zoem(0, 0); return; } st.t += dt; const t = st.t;
      if (!st.moved) { st.tx = W / 2 + Math.sin(t * .7) * W * .25; st.ty = H * .52 + Math.cos(t * .9) * H * .12; }
      st.lx += (st.tx - st.lx) * Math.min(1, dt * 14); st.ly += (st.ty - st.ly) * Math.min(1, dt * 14); if (st.lx < -500) { st.lx = st.tx; st.ly = st.ty; }
      update(dt, t); batT += dt; if (batT > .2) { batT = 0; paintBat(); }
      ctx.drawImage(st.lit ? bgLit : bgDark, 0, 0, W, H);
      const showItems = round && (st.phase === 'speel' || st.phase === 'klaar' || st.phase === 'intro');
      if (showItems && round.grid) drawGrid(false);
      if (sign) drawSign(sign);
      if (st.bonus && showItems) drawBonus(st.bonus, t);
      if (st.uil && showItems) drawUil(st.uil, t, false);
      if (showItems) round.items.forEach(it => { if (it.state === '') drawItem(it, t); });
      // de duisternis met een gat voor de zaklamp
      const dark = st.dark;
      if (dark > .002) {
        dkx.globalCompositeOperation = 'source-over'; dkx.clearRect(0, 0, W, H); dkx.fillStyle = `rgba(2,5,14,${dark})`; dkx.fillRect(0, 0, W, H); dkx.globalCompositeOperation = 'destination-out';
        let r = R() * (1 + Math.sin(t * 6) * .012) * (st.phase === 'beweeg' ? .3 : 1);
        if (st.flk > 0) r *= .25 + .75 * ((t * 20 | 0) % 2);
        if (!teams && st.bat < 1 && st.phase === 'speel') { if (Math.sin(t * 13) * Math.sin(t * 7.3) > .9) r *= .3; else r *= .93 + .07 * Math.sin(t * 31); }
        const gl = dkx.createRadialGradient(st.lx, st.ly, r * .35, st.lx, st.ly, r); gl.addColorStop(0, 'rgba(0,0,0,1)'); gl.addColorStop(.7, 'rgba(0,0,0,.88)'); gl.addColorStop(1, 'rgba(0,0,0,0)'); dkx.fillStyle = gl; dkx.beginPath(); dkx.arc(st.lx, st.ly, r, 0, 7); dkx.fill();
        bulbs.forEach((b, i) => { if (!b.classList.contains('on')) return; const bx = (6 + i * (88 / (LAMPS - 1))) / 100 * W, by = 32, g2 = dkx.createRadialGradient(bx, by, 2, bx, by, 60); g2.addColorStop(0, 'rgba(0,0,0,.5)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); dkx.fillStyle = g2; dkx.beginPath(); dkx.arc(bx, by, 60, 0, 7); dkx.fill(); });
        ctx.drawImage(dk, 0, 0, W, H);
        // sterren blijven net zichtbaar
        ctx.fillStyle = '#fff'; scene.stars.forEach(s => { ctx.globalAlpha = (.12 + .18 * Math.sin(t * 2 + s.p)) * dark; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill(); }); ctx.globalAlpha = 1;
        if (showItems) {
          // vuurvliegjes knipperen heel kort: zo weet je ongeveer waar je moet zoeken
          round.items.forEach(it => { if (it.state !== '' && it.state !== 'toon') return; const ph = (t + it.bo) % it.bp; if (ph < .22) { const q = ipos(it), a = Math.sin(ph / .22 * Math.PI) * (calm ? .75 : .55) * dark; const gl2 = ctx.createRadialGradient(q.x, q.y, 1, q.x, q.y, 14); gl2.addColorStop(0, `rgba(255,236,140,${a})`); gl2.addColorStop(1, 'rgba(255,236,140,0)'); ctx.fillStyle = gl2; ctx.beginPath(); ctx.arc(q.x, q.y, 14, 0, 7); ctx.fill(); } });
          if (st.uil && !st.uil.weg) drawUil(st.uil, t, true);
          if (st.bonus) { const b = st.bonus; if (b.x != null && ((t + b.ph) % 2.2) < .3) { ctx.fillStyle = 'rgba(126,226,163,.5)'; ctx.beginPath(); ctx.arc(b.x, b.y, 6, 0, 7); ctx.fill(); } }
          if (round.grid) drawGrid(true);
        }
        if (st.phase === 'speel' || st.phase === 'intro') { const rc = R(); ctx.save(); ctx.strokeStyle = teams ? TEAMS[st.team].c : st.maan ? 'rgba(255,224,138,.7)' : 'rgba(255,240,180,.3)'; ctx.globalAlpha = teams ? .7 : 1; ctx.lineWidth = teams || st.maan ? 3 : 2; ctx.setLineDash([5, 7]); ctx.beginPath(); ctx.arc(st.lx, st.ly, rc * .98, 0, 7); ctx.stroke(); ctx.restore(); }
      }
      if (showItems) { round.items.forEach(it => { if (it.state === 'goed' || it.state === 'sel' || it.state === 'toon') drawItem(it, t); else if (it.state === 'weg' && it.wt < 1) drawMoth(it, t); }); }
      if (st.phase === 'speel' || st.phase === 'intro') { ctx.save(); ctx.translate(st.lx + R() * .62, st.ly + R() * .62); ctx.rotate(-.8); ctx.fillStyle = teams ? TEAMS[st.team].c : '#2B7DE9'; ctx.fillRect(-7, 0, 14, 30); ctx.fillStyle = '#FFC531'; ctx.fillRect(-10, -8, 20, 10); ctx.fillStyle = 'rgba(255,240,180,.9)'; ctx.fillRect(-8, -11, 16, 4); ctx.restore(); }
    }
    if (/zktest/.test(location.hash)) window.__zkT = () => ({ phase: st.phase, mode: round && round.key, titel: round && round.titel, lamps: st.lamps, score: st.score, bat: st.bat, nacht: st.nacht, R0, ts: st.ts, adj: st.adj, madj: st.madj, lv: round ? round.lv : null, items: round ? round.items.map(it => Object.assign({ lab: it.lab, state: it.state, goed: it.goed, rang: it.rang, paar: it.paar, let: it.let }, ipos(it))) : [], light: (x, y) => { st.moved = true; st.tx = st.lx = x; st.ty = st.ly = y; }, tap: i => { const it = round.items[i]; it.ever = 1; it.last = st.t; tik(it); }, plek: (k, lit) => { st.plek = k; repaint(); st.dark = lit == null ? 0 : lit; st.lit = 1; } });
    size(); st.lx = W / 2; st.ly = H / 2; st.raf = requestAnimationFrame(frame);
    nachtEl.innerHTML = 'Nacht 1<small> · ' + PLEK[0].n.replace(/^(Bij|In|Op) (de |het )?/, '') + '</small>';
    later(nieuweRonde, 400); try { el.focus({ preventScroll: true }); } catch (e) { }
    return { stop() { st.dead = true; cancelAnimationFrame(st.raf); st.timers.forEach(f => f()); ro && ro.disconnect(); try { G() && G().killTweensOf(st); } catch (e) { } try { speechSynthesis && speechSynthesis.cancel(); } catch (e) { } try { ac && ac.close(); } catch (e) { } }, get score() { return st.score; } };
  }
  window.TKZaklamp = { start, _gen: { genGetallen, genLetters, genSommen, genWoordsoort, genPaartjes, genKaart, tegels } };
})();
