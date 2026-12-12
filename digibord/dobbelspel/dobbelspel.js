/* Het pakjesspel: dobbelsteen met (verborgen) timer voor het kerst-dobbelspel uit Kerstdoeboek 2.
   Eigen spel van Toetskikker. De regels hier zijn dezelfde als op het spelblad in de pdf. */
(function () {
  const $ = s => document.querySelector(s), D = document, G = window.gsap;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stat = n => { try { window.TKStat && TKStat.event(n); } catch (e) { } };
  const KEY = 'tk_dobbel';
  let cfg = { t2: '8', t3: '5', geheim: '1', snd: '1' };
  try { Object.assign(cfg, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (e) { } };

  /* ---------- de regels ---------- */
  const RONDE = {
    1: { naam: 'Pakken', kleur: '#17964A', uitleg: 'Alle pakjes liggen op een stapel in het midden.' },
    2: { naam: 'Ruilen', kleur: '#E5402A', uitleg: 'De pakjes blijven dicht. Niemand weet hoe lang het nog duurt.' },
    3: { naam: 'Uitpakken en afpakken', kleur: '#0B4A57', uitleg: 'Iedereen pakt uit. Nu zie je wat er te halen valt.' },
  };
  // [kort voor de lijst, groot op het bord, kleine regel eronder, soort]
  const ACT = {
    1: [
      ['<b>Pak</b> een pakje van de stapel', 'Pak een pakje van de stapel', 'Leg het dicht voor je neer.', 'pak'],
      ['Niets. Volgende!', 'Helaas, niets', 'De volgende is aan de beurt.', 'niets'],
      ['Niets. Volgende!', 'Helaas, niets', 'De volgende is aan de beurt.', 'niets'],
      ['Niets. Volgende!', 'Helaas, niets', 'De volgende is aan de beurt.', 'niets'],
      ['Niets. Volgende!', 'Helaas, niets', 'De volgende is aan de beurt.', 'niets'],
      ['<b>Pak</b> een pakje van de stapel', 'Pak een pakje van de stapel', 'Leg het dicht voor je neer.', 'pak'],
    ],
    2: [
      ['Geef één pakje aan je <b>linkerbuur</b>', 'Geef één pakje aan je linkerbuur', 'Heb je geen pakje? Dan sla je over.', 'geef'],
      ['<b>Ruil</b> één pakje met wie je wilt', 'Ruil één pakje met wie je wilt', 'Jij kiest welke twee pakjes van plek wisselen.', 'ruil'],
      ['<b>Iedereen</b> geeft één pakje naar rechts', 'Iedereen geeft één pakje door naar rechts', 'Het hele groepje doet mee. Tegelijk doorgeven.', 'rond'],
      ['<b>Opdrachtkaart.</b> Gelukt? Pak een pakje', 'Opdrachtkaart!', 'Gelukt? Dan pak je een pakje van wie je wilt.', 'opdracht'],
      ['Geef één pakje aan iemand met <b>minder</b>', 'Geef één pakje aan iemand met minder pakjes dan jij', 'Heeft niemand minder? Dan hou je alles.', 'geef'],
      ['<b>Pak</b> één pakje van wie je wilt', 'Pak één pakje van wie je wilt', 'Afpakken hoort bij het spel.', 'pak'],
    ],
    3: [
      ['Geef één cadeau aan je <b>rechterbuur</b>', 'Geef één cadeau aan je rechterbuur', 'Heb je geen cadeau? Dan sla je over.', 'geef'],
      ['<b>Ruil</b> één cadeau met wie je wilt', 'Ruil één cadeau met wie je wilt', 'Jij kiest welke twee cadeaus van plek wisselen.', 'ruil'],
      ['<b>Opdrachtkaart.</b> Gelukt? Eén cadeau veilig', 'Opdrachtkaart!', 'Gelukt? Leg één cadeau veilig onder je stoel.', 'opdracht'],
      ['<b>Iedereen</b> geeft één cadeau naar links', 'Iedereen geeft één cadeau door naar links', 'Het hele groepje doet mee. Tegelijk doorgeven.', 'rond'],
      ['<b>Gooi</b> nog een keer', 'Gooi nog een keer', 'Dezelfde kinderen blijven aan de beurt.', 'weer'],
      ['<b>Pak</b> één cadeau van wie je wilt', 'Pak één cadeau van wie je wilt', 'Alleen cadeaus onder een stoel zijn veilig.', 'pak'],
    ],
  };
  const GELUKT = { 2: 'Pak een pakje van wie je wilt', 3: 'Leg één cadeau veilig onder je stoel' };
  const OPD = [
    ['Noem 5 dingen die in een kerstboom hangen.', 'Je hebt 15 tellen.'],
    ['Zeg de tafel van 7 op, tot en met 70.', 'Zonder fout? Gelukt.'],
    ['Spel hardop het woord cadeautje.', 'Letter voor letter.'],
    ['Beeld een wintersport uit.', 'Je groepje raadt binnen 20 tellen.'],
    ['Noem 3 woorden die rijmen op sneeuw.', 'Het mogen geen namen zijn.'],
    ['Geef iemand in je groepje een gemeend compliment.', 'Kijk de ander aan.'],
    ['Zeg "fijne kerst" in 2 andere talen.', 'Engels telt ook.'],
    ['Maak een zin van precies 7 woorden met het woord kerst.', 'Je groepje telt mee.'],
    ['Tel terug vanaf 100 in sprongen van 9.', 'Ga door tot je onder de 50 bent.'],
    ['Neurie een kerstliedje.', 'Je groepje raadt welk liedje het is.'],
    ['Wat is de persoonsvorm? "Gisteren versierde de klas de boom."', 'Tip: zet de zin in een andere tijd.'],
    ['Kwaak als een kikker die net een cadeau krijgt.', 'Je groepje beslist of het blij genoeg klonk.'],
  ];
  const ICON = {
    pak: '<svg viewBox="0 0 24 24"><rect x="3" y="10" width="18" height="11" rx="2" fill="currentColor"/><rect x="2" y="6.500" width="20" height="5" rx="1.500" fill="currentColor" opacity=".75"/><rect x="10.400" y="6.500" width="3.200" height="14.500" fill="#FFC531"/><path d="M12 6.500C9 2 5 3.400 6.800 5.400 8 6.600 10.500 6.500 12 6.500zm0 0c3-4.500 7-3.100 5.200-1.100C16 6.600 13.500 6.500 12 6.500z" fill="#FFC531"/></svg>',
    geef: '<svg viewBox="0 0 24 24"><path d="M4 12h13M12 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ruil: '<svg viewBox="0 0 24 24"><path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    rond: '<svg viewBox="0 0 24 24"><path d="M19.500 12a7.500 7.500 0 1 1-2.400-5.500M18 2.500v4.500h-4.500" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    opdracht: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="3" fill="currentColor"/><path d="M9.500 9.300a2.600 2.600 0 1 1 3.600 2.400c-.8.400-1.100.9-1.100 1.800" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="16.800" r="1.200" fill="#fff"/></svg>',
    weer: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4" fill="currentColor"/><circle cx="8.700" cy="8.700" r="1.600" fill="#fff"/><circle cx="12" cy="12" r="1.600" fill="#fff"/><circle cx="15.300" cy="15.300" r="1.600" fill="#fff"/></svg>',
    niets: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.500" fill="none" stroke="currentColor" stroke-width="2.800"/><path d="M8 12h8" stroke="currentColor" stroke-width="2.800" stroke-linecap="round"/></svg>',
  };
  const PIPS = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  const XY = { 1: [1, 1], 2: [4, 1], 3: [7, 1], 4: [1, 4], 5: [4, 4], 6: [7, 4], 7: [1, 7], 8: [4, 7], 9: [7, 7] };
  const dieSvg = n => `<svg viewBox="0 0 8 8" aria-hidden="true"><rect x=".3" y=".3" width="7.400" height="7.400" rx="1.700" fill="#fff" stroke="rgba(14,42,51,.25)" stroke-width=".3"/>${PIPS[n].map(p => `<circle cx="${XY[p][0] * .56 + 1.760}" cy="${XY[p][1] * .56 + 1.760}" r=".72" fill="#E5402A"/>`).join('')}</svg>`;
  const frog = (c, acc, mood) => (window.Kikker ? Kikker.svg(c || '#17964A', 120, mood || 'blij', (acc || 'kerstmuts') + '+nohat') : '');
  const face = n => `<span class="f f${n}">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(p => PIPS[n].includes(p) ? '<i></i>' : '<b></b>').join('')}</span>`;
  const cubeHtml = [1, 2, 3, 4, 5, 6].map(n => `<span class="g g${n}"></span>`).join('') + [1, 2, 3, 4, 5, 6].map(face).join('');

  /* ---------- sfeer: lichtsnoer en sneeuw ---------- */
  (function wire() {
    const cols = ['#E5402A', '#FFC531', '#2FC468', '#7EC8FF', '#FF8AB8']; let b = '';
    for (let i = 0; i < 22; i++) { const x = 24 + i * 45.500, y = 13 + Math.sin(i * 1.050) * 5 + (i % 2 ? 5 : 0); b += `<rect x="${x - 3}" y="${y - 12}" width="6" height="6" rx="1" fill="#16323A"/><ellipse class="b" style="animation-delay:${(i % 5) * .5}s;color:${cols[i % 5]}" cx="${x}" cy="${y}" rx="6" ry="9" fill="${cols[i % 5]}"/>`; }
    $('#wire').innerHTML = '<path d="M0 5Q125 18 250 6T500 7T750 5T1000 7" stroke="#16323A" stroke-width="2" fill="none" vector-effect="non-scaling-stroke"/>' + b;
  })();
  (function snow() {
    const c = $('#snow'); if (!c || reduce) return; const x = c.getContext('2d'); let W, H, fl = [];
    const size = () => { const r = Math.min(devicePixelRatio || 1, 1.500); W = c.width = innerWidth * r; H = c.height = innerHeight * r; fl = Array.from({ length: Math.round(innerWidth / 26) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: (1 + Math.random() * 2.600) * r, v: (.25 + Math.random() * .6) * r, a: Math.random() * 6.280, o: .25 + Math.random() * .5 })); };
    size(); addEventListener('resize', size);
    let last = 0; (function tick(t) { requestAnimationFrame(tick); if (D.hidden || t - last < 33) return; last = t; x.clearRect(0, 0, W, H); x.fillStyle = '#fff'; for (const f of fl) { f.y += f.v; f.a += .012; f.x += Math.sin(f.a) * .35; if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; } x.globalAlpha = f.o; x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.290); x.fill(); } })(0);
  })();

  /* ---------- geluid ---------- */
  let AC = null;
  const ac = () => { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } if (AC && AC.state === 'suspended') AC.resume(); return AC; };
  function tik(when, vol, f) { const a = ac(); if (!a || cfg.snd !== '1') return; const o = a.createOscillator(), g = a.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(vol, when + .004); g.gain.exponentialRampToValueAtTime(.0001, when + .07); o.connect(g).connect(a.destination); o.start(when); o.stop(when + .09); }
  function rammel() { const a = ac(); if (!a) return; const t = a.currentTime; [0, .11, .21, .3, .38, .46, .56, .7, .86].forEach((d, i) => tik(t + d, .16 - i * .012, 620 + Math.random() * 520)); }
  function ding(good) { const a = ac(); if (!a || cfg.snd !== '1') return; const t = a.currentTime; (good ? [784, 1046.500] : [392]).forEach((f, i) => { const o = a.createOscillator(), g = a.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t + i * .09); g.gain.linearRampToValueAtTime(.14, t + i * .09 + .01); g.gain.exponentialRampToValueAtTime(.0001, t + i * .09 + .5); o.connect(g).connect(a.destination); o.start(t + i * .09); o.stop(t + i * .09 + .55); }); }
  let kw = null; function kwaak() { if (cfg.snd !== '1') return; try { kw = kw || new Audio('../../sfx/kwaak.mp3'); kw.currentTime = 0; kw.play().catch(() => { }); } catch (e) { } }

  /* ---------- instellen ---------- */
  $('#fSet').innerHTML = frog('#17964A', 'kerstmuts+kerstsjaal');
  $('#miniCube').innerHTML = cubeHtml;
  $('#fSet').onclick = () => { window.Kikker && Kikker.hop($('#fSet')); kwaak(); };
  D.querySelectorAll('.ch').forEach(ch => {
    const k = ch.dataset.k; const paint = () => ch.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === cfg[k])));
    ch.onclick = e => { const b = e.target.closest('button'); if (!b) return; cfg[k] = b.dataset.v; save(); paint(); }; paint();
  });

  /* ---------- spel ---------- */
  const cube = $('#cube'), lift = $('#lift'), shadow = $('#shadow');
  cube.innerHTML = cubeHtml;
  $('#fPlay').innerHTML = frog('#17964A', 'kerstmuts');
  $('#fPlay').onclick = () => { window.Kikker && Kikker.hop($('#fPlay')); kwaak(); };
  const FACE = { 1: [0, 0], 2: [0, -90], 3: [-90, 0], 4: [90, 0], 5: [0, 90], 6: [0, 180] };
  const TILT = 'rotateX(-17deg) rotateY(21deg) ';
  const rot = { x: 0, y: 0, z: 0 };
  const paintCube = () => { cube.style.transform = TILT + `rotateX(${rot.x}deg) rotateY(${rot.y}deg) rotateZ(${rot.z}deg)`; };
  paintCube();
  let ronde = 1, bezig = false, worpen = 0, laatste = 0, opdr = [], gestart = false;
  const T = { eind: 0, rest: 0, loopt: false, pauze: false, id: 0 };
  const rnd = n => { try { const u = new Uint32Array(1); let v; const lim = Math.floor(4294967296 / n) * n; do { crypto.getRandomValues(u); v = u[0]; } while (v >= lim); return v % n; } catch (e) { return Math.floor(Math.random() * n); } };
  const mmss = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

  function legenda() {
    const L = $('#leg'), A = ACT[ronde];
    if (ronde === 1) { L.className = 'leg one'; L.innerHTML = `<li data-n="1 6">${dieSvg(1)}${dieSvg(6)}<span>${A[0][0]}</span></li><li data-n="2 3 4 5">${dieSvg(2)}${dieSvg(3)}${dieSvg(4)}${dieSvg(5)}<span>Niets. De volgende is aan de beurt.</span></li>`; }
    else { L.className = 'leg'; L.innerHTML = A.map((a, i) => `<li data-n="${i + 1}">${dieSvg(i + 1)}<span>${a[0]}</span></li>`).join(''); }
  }
  function wacht() {
    const R = RONDE[ronde];
    $('#res').innerHTML = `<span class="k">Ronde ${ronde} · ${R.naam}</span><h2>${ronde === 1 ? 'Wie gooit er 1 of 6?' : ronde === 2 ? 'Ruilen maar!' : 'Pak uit en gooi!'}</h2><p>${R.uitleg}${ronde > 1 && !T.loopt ? ' De timer start bij de eerste worp.' : ''}</p>`;
  }
  function zetRonde(r, stil) {
    ronde = r; laatste = 0; D.documentElement.style.setProperty('--c', RONDE[r].kleur);
    D.querySelectorAll('.tabs button').forEach(b => { const n = +b.dataset.r; b.toggleAttribute('aria-current', n === r); b.classList.toggle('done', n < r); });
    legenda(); wacht(); stopTimer(); tekenTimer();
    const nx = $('#next');
    if (r === 1) { nx.textContent = 'Stapel leeg? Start ronde 2'; nx.className = 'next'; }
    else if (r === 2) { nx.textContent = 'Ronde 2 eerder stoppen'; nx.className = 'next soft'; }
    else { nx.textContent = 'Spel eerder stoppen'; nx.className = 'next soft'; }
    $('#tap').style.opacity = '';
    if (!stil && G && !reduce) G.fromTo('#res', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .4, ease: 'power2.out' });
  }

  /* timer */
  function startTimer() { const min = +(ronde === 2 ? cfg.t2 : cfg.t3); T.rest = min * 60; T.eind = performance.now() + T.rest * 1000; T.loopt = true; T.pauze = false; clearInterval(T.id); T.id = setInterval(tikTimer, 250); tekenTimer(); }
  function stopTimer() { clearInterval(T.id); T.loopt = false; T.pauze = false; $('#bPauze').textContent = 'Pauze'; }
  function tikTimer() { if (!T.loopt || T.pauze) return; T.rest = (T.eind - performance.now()) / 1000; if (T.rest <= 0) { stopTimer(); tijdOm(); return; } tekenTimer(); }
  let gluur = 0;
  function tekenTimer() {
    const b = $('#tm'), t = $('#tmT'); b.classList.toggle('loopt', T.loopt && !T.pauze); b.classList.toggle('stil', T.pauze);
    if (ronde === 1) t.textContent = 'Ronde 1 heeft geen timer';
    else if (!T.loopt) t.textContent = 'Timer start bij de eerste worp';
    else if (T.pauze) t.textContent = 'Pauze';
    else if (cfg.geheim === '1' && performance.now() > gluur) t.textContent = 'Timer loopt. Tik om te gluren';
    else t.textContent = 'Nog ' + mmss(T.rest);
  }
  $('#tm').onclick = () => { if (!T.loopt || T.pauze || cfg.geheim !== '1') return; gluur = performance.now() + 2500; tekenTimer(); };
  $('#bPauze').onclick = () => {
    if (!T.loopt) return;
    if (T.pauze) { T.eind = performance.now() + T.rest * 1000; T.pauze = false; $('#bPauze').textContent = 'Pauze'; }
    else { T.rest = (T.eind - performance.now()) / 1000; T.pauze = true; $('#bPauze').textContent = 'Verder'; }
    tekenTimer();
  };

  /* gooien */
  function gooi() {
    if (bezig || !$('#ov').hidden || $('#spel').hidden || T.pauze) return;
    bezig = true; worpen++; const n = rnd(6) + 1;
    if (ronde > 1 && !T.loopt) startTimer();
    $('#tap').style.opacity = '0';
    D.querySelectorAll('#leg li').forEach(l => l.classList.remove('hit'));
    rammel();
    const [fx, fy] = FACE[n];
    const turns = () => 360 * (2 + rnd(2));
    const to = { x: Math.round(rot.x / 360) * 360 + turns() + fx, y: Math.round(rot.y / 360) * 360 + turns() + fy };
    const klaar = () => { rot.x = fx; rot.y = fy; rot.z = 0; paintCube(); toon(n); bezig = false; };
    if (!G || reduce) { rot.x = to.x; rot.y = to.y; paintCube(); setTimeout(klaar, 160); return; }
    const tl = G.timeline({ onComplete: klaar });
    tl.to(rot, { x: to.x, y: to.y, duration: 1.250, ease: 'power3.out', onUpdate: paintCube }, 0)
      .fromTo(rot, { z: 0 }, { z: 14, duration: .3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 0)
      .to(lift, { yPercent: -34, scale: 1.060, duration: .32, ease: 'power2.out' }, 0)
      .to(lift, { yPercent: 0, scale: 1, duration: .62, ease: 'bounce.out' }, .32)
      .to(shadow, { scale: .62, opacity: .45, duration: .32, ease: 'power2.out' }, 0)
      .to(shadow, { scale: 1, opacity: 1, duration: .62, ease: 'bounce.out' }, .32);
  }
  function toon(n) {
    laatste = n; const a = ACT[ronde][n - 1], soort = a[3];
    D.querySelectorAll('#leg li').forEach(l => l.classList.toggle('hit', l.dataset.n.split(' ').includes(String(n))));
    const R = $('#res');
    R.innerHTML = `<span class="k">${ICON[soort]}<span>Je gooit ${n}</span></span><h2>${a[1]}</h2><p>${a[2]}</p>${soort === 'opdracht' ? '<div class="btns"><button type="button" class="ok" id="bOpd">Laat een opdracht zien</button></div>' : ''}`;
    if (soort === 'opdracht') $('#bOpd').onclick = opdracht;
    ding(soort !== 'niets');
    if (soort !== 'niets' && window.Kikker) Kikker.hop($('#fPlay'));
    if (G && !reduce) { G.fromTo(R, { scale: .965 }, { scale: 1, duration: .45, ease: 'back.out(2.4)' }); G.fromTo(R.querySelector('h2'), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .38, ease: 'power2.out' }); }
  }
  function opdracht() {
    if (!opdr.length) { opdr = OPD.map((_, i) => i); for (let i = opdr.length - 1; i > 0; i--) { const j = rnd(i + 1);[opdr[i], opdr[j]] = [opdr[j], opdr[i]]; } }
    const o = OPD[opdr.pop()], R = $('#res');
    R.innerHTML = `<span class="k">${ICON.opdracht}<span>Opdrachtkaart</span></span><div class="card">${o[0]}<small>${o[1]}</small></div><p>Je groepje beslist of het gelukt is.</p><div class="btns"><button type="button" class="ok" id="bJa">Gelukt</button><button type="button" class="no" id="bNee">Niet gelukt</button></div>`;
    $('#bJa').onclick = () => { R.innerHTML = `<span class="k">${ICON.pak}<span>Gelukt</span></span><h2>${GELUKT[ronde]}</h2><p>Goed gedaan. De volgende is aan de beurt.</p>`; ding(true); window.Kikker && Kikker.hop($('#fPlay')); };
    $('#bNee').onclick = () => { R.innerHTML = `<span class="k">${ICON.niets}<span>Niet gelukt</span></span><h2>Jammer, volgende keer beter</h2><p>Er gebeurt niets. De volgende is aan de beurt.</p>`; };
    if (G && !reduce) G.fromTo(R.querySelector('.card'), { rotate: -3, scale: .9, opacity: 0 }, { rotate: 0, scale: 1, opacity: 1, duration: .45, ease: 'back.out(2)' });
  }

  /* overlays */
  function confetti(box) {
    if (reduce || !G) return; const w = D.createElement('div'); w.className = 'conf'; box.prepend(w);
    const cols = ['#E5402A', '#FFC531', '#2FC468', '#7EC8FF', '#FF8AB8', '#fff'];
    for (let i = 0; i < 46; i++) { const p = D.createElement('i'); p.style.left = Math.random() * 100 + '%'; p.style.background = cols[i % 6]; w.append(p); G.to(p, { y: box.offsetHeight + 40, x: (Math.random() - .5) * 160, rotation: Math.random() * 720 - 360, duration: 1.900 + Math.random() * 1.600, delay: Math.random() * .5, ease: 'power1.in', onComplete: () => p.remove() }); }
  }
  function open(html, fx) {
    const o = $('#ov'); $('#ovc').innerHTML = html; o.hidden = false;
    if (G && !reduce) G.fromTo('#ovc', { y: 40, scale: .92, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: .5, ease: 'back.out(1.700)' });
    if (fx) confetti($('#ovc'));
    const b = $('#ovc').querySelector('.pri'); b && b.focus({ preventScroll: true });
  }
  const dicht = () => { $('#ov').hidden = true; };
  function tijdOm() {
    kwaak(); setTimeout(kwaak, 650);
    if (ronde === 2) {
      open(`<span class="of">${frog('#17964A', 'kerstmuts', 'blij')}</span><h2 id="ovT">Kwaak! <span>Stop.</span></h2><p>Ronde 2 is voorbij. Laat alle pakjes liggen waar ze liggen. Klaar voor het uitpakken?</p><div class="btns"><button type="button" class="pri" id="oGo">Start ronde 3</button></div>`, true);
      $('#oGo').onclick = () => { dicht(); zetRonde(3); };
    } else einde();
  }
  function qrSvg(url) { try { const q = qrcode(0, 'M'); q.addData(url); q.make(); const n = q.getModuleCount(); let d = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`; return `<svg class="q" viewBox="-1 -1 ${n + 2} ${n + 2}" shape-rendering="crispEdges" role="img" aria-label="QR-code naar de Toetskikker-app"><path d="${d}" fill="#0E2A33"/></svg>`; } catch (e) { return ''; } }
  function einde() {
    stat('dobbel_klaar');
    const nu = new Date(), kluis = nu.getMonth() === 11 && nu.getDate() <= 24;
    open(`<span class="of">${frog('#17964A', 'kerstmuts+kerstsjaal', 'blij')}</span><h2 id="ovT">Kwaak! <span>Klaar.</span></h2><p>Het pakjesspel is voorbij. Wat voor je ligt, is van jou. Speel je met pakjeskaarten? Tel je vliegjes.</p>
      <div class="app">${qrSvg('https://toetskikker.nl/app/?bron=dobbelspel-qr')}<div><b>Verder spelen? <span>7 dagen gratis</span></b><p>${kluis ? 'In de Toetskikker-app staat elke dag een nieuwe kerstkluis klaar. ' : ''}Kinderen oefenen er rekenen, taal en lezen op hun eigen niveau, met spellen als Kikkerdash en Woordjager. Rustig, zonder reclame.</p><a href="../../app/?bron=dobbelspel" target="_blank" rel="noopener" id="oApp">Probeer de app gratis</a><small>Scan de code met je telefoon, of ga naar toetskikker.nl/app. Geen betaalgegevens nodig.</small></div></div>
      <div class="btns"><button type="button" class="pri" id="oWeer">Nog een keer spelen</button><a class="sec" href="../">Meer voor het digibord</a></div>`, true);
    $('#oWeer').onclick = () => { dicht(); zetRonde(1); };
    $('#oApp').addEventListener('click', () => stat('dobbel_naar_app'));
  }
  $('#next').onclick = () => {
    if (ronde === 1) { zetRonde(2); return; }
    open(`<h2 id="ovT" style="font-size:clamp(30px,4.400vw,56px)">${ronde === 2 ? 'Ronde 2 nu stoppen?' : 'Het spel nu stoppen?'}</h2><p>${ronde === 2 ? 'Dan gaat iedereen meteen uitpakken.' : 'Dan is het spel voorbij en houdt iedereen wat er voor hem ligt.'}</p><div class="btns"><button type="button" class="pri" id="oJa">Ja, stoppen</button><button type="button" class="sec" id="oNee">Nee, doorspelen</button></div>`);
    $('#oJa').onclick = () => { dicht(); stopTimer(); if (ronde === 2) zetRonde(3); else einde(); };
    $('#oNee').onclick = dicht;
  };
  D.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { const r = +b.dataset.r; if (r !== ronde && !bezig) zetRonde(r); });
  $('#roll').onclick = gooi;
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && !$('#ov').hidden && $('#oNee')) { dicht(); return; }
    if ((e.code === 'Space' || e.key === 'Enter') && !$('#spel').hidden && $('#ov').hidden && !/^(BUTTON|A)$/.test((D.activeElement || {}).tagName || '') ) { e.preventDefault(); gooi(); }
  });
  const sndBtn = $('#bSnd'); const paintSnd = () => { sndBtn.textContent = cfg.snd === '1' ? 'Geluid aan' : 'Geluid uit'; sndBtn.setAttribute('aria-pressed', String(cfg.snd === '1')); };
  sndBtn.onclick = () => { cfg.snd = cfg.snd === '1' ? '0' : '1'; save(); paintSnd(); }; paintSnd();

  let lock = null; const wake = () => { try { navigator.wakeLock && navigator.wakeLock.request('screen').then(l => { lock = l; }).catch(() => { }); } catch (e) { } };
  D.addEventListener('visibilitychange', () => { if (!D.hidden && gestart) wake(); });
  function start() {
    gestart = true; ac(); wake(); stat('dobbel_start');
    $('#set').hidden = true; $('#spel').hidden = false; D.body.classList.add('speelt'); zetRonde(1, true);
    if (G && !reduce) { G.fromTo('.stage', { scale: .9, opacity: 0 }, { scale: 1, opacity: 1, duration: .5, ease: 'back.out(1.500)' }); G.fromTo('.side > *', { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: .45, stagger: .07, ease: 'power2.out' }); }
  }
  $('#go').onclick = start;
  $('#bStop').onclick = () => { stopTimer(); dicht(); $('#spel').hidden = true; $('#set').hidden = false; D.body.classList.remove('speelt'); try { lock && lock.release(); } catch (e) { } };
  $('#bFs').onclick = () => { try { D.fullscreenElement ? D.exitFullscreen() : D.documentElement.requestFullscreen(); } catch (e) { } };
  if (!D.documentElement.requestFullscreen) $('#bFs').hidden = true;

  // idle: de dobbelsteen op het startscherm draait rustig mee
  if (G && !reduce) { const m = { a: -32 }; G.to(m, { a: 328, duration: 14, repeat: -1, ease: 'none', onUpdate: () => { $('#miniCube').style.transform = `rotateX(-22deg) rotateY(${m.a}deg)`; } }); }
  // #speel springt direct in het spel (handig als snelkoppeling op het digibord)
  if (location.hash === '#speel') start();
  window.TKDobbel = { gooi, zetRonde, tijdOm, einde, staat: () => ({ ronde, laatste, worpen, timer: T.loopt, rest: T.rest }) };
})();
