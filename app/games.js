/* Toetskikker leerspellen: tafelrace, breukenpizza en woordenregen.
   Elk spel duurt kort, oefent echte toetsstof en bewaart je record. */
(function () {
  const D = document, T = () => window.TKG;
  const G = () => window.gsap;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd = n => Math.floor(Math.random() * n);
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };

  const css = `
.gm{position:fixed;inset:0;z-index:900;background:#0B4A57;color:#fff;display:none;flex-direction:column;font-family:Nunito,system-ui;overflow:hidden}
.gm.on{display:flex}
.gm .gtop{display:flex;align-items:center;gap:10px;padding:12px 16px;padding-top:calc(12px + env(safe-area-inset-top))}
.gm .gtop h2{font:800 22px "Baloo 2";margin:0;flex:1}
.gm .gx{width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font:800 22px system-ui;cursor:pointer}
.gm .gst{display:flex;gap:8px}.gm .gst span{background:rgba(255,255,255,.14);border-radius:999px;padding:6px 12px;font:800 16px "Baloo 2";font-variant-numeric:tabular-nums}
.gm .gbody{flex:1;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px;min-height:0}
.gpick{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;width:100%;max-width:680px}
.gpick button{border:0;border-radius:22px;padding:18px 14px 16px;cursor:pointer;color:#0E2A33;text-align:left;font-family:inherit;box-shadow:0 6px 0 rgba(0,0,0,.18);transition:transform .12s;position:relative;overflow:hidden;min-height:150px;display:flex;flex-direction:column;justify-content:flex-end}
.gpick button:active{transform:translateY(4px);box-shadow:0 2px 0 rgba(0,0,0,.18)}
.gpick b{font:800 21px/1.05 "Baloo 2";display:block}.gpick small{font-weight:700;font-size:14px;opacity:.75}
.gpick .gi{position:absolute;top:12px;right:12px;width:58px;height:58px}
.gpick .rec{position:absolute;top:14px;left:14px;font:800 13px Nunito;background:rgba(255,255,255,.7);border-radius:999px;padding:3px 9px}
.gq{font:800 clamp(44px,12vw,76px)/1 "Baloo 2";text-align:center;margin-bottom:18px;font-variant-numeric:tabular-nums}
.gsub{font-weight:700;opacity:.85;margin-bottom:14px;text-align:center}
.gpads{display:grid;grid-template-columns:repeat(2,1fr);gap:16px;width:100%;max-width:440px}
.gpad{position:relative;border:0;background:none;cursor:pointer;height:110px;font:800 34px "Baloo 2";color:#0E2A33}
.gpad svg{position:absolute;inset:0;width:100%;height:100%}
.gpad span{position:relative;top:-4px;font-variant-numeric:tabular-nums;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.25)}
.gfrog{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);pointer-events:none}
.gend{text-align:center}.gend h3{font:800 34px "Baloo 2";margin:10px 0 4px}.gend p{font-size:18px;margin:0 0 18px;opacity:.9}
.gbtn{font:800 20px "Baloo 2";border:0;border-radius:999px;padding:12px 26px;background:#FFC531;color:#0E2A33;box-shadow:0 5px 0 #D99A00;cursor:pointer;margin:4px}
.gbtn.alt{background:rgba(255,255,255,.16);color:#fff;box-shadow:none}
.pizza{width:min(78vw,300px);height:min(78vw,300px);cursor:pointer;touch-action:manipulation}
.pizza path{transition:fill .15s}
.rain{position:absolute;inset:0;overflow:hidden}
.drop{position:absolute;left:50%;top:0;transform:translateX(-50%);background:#fff;color:#0E2A33;border-radius:18px;padding:12px 18px;font:800 clamp(22px,6vw,30px) "Baloo 2";white-space:nowrap;box-shadow:0 8px 20px rgba(0,0,0,.25)}
.drop u{text-decoration:none;display:inline-block;min-width:1.4em;border-bottom:4px solid #FF5A36;text-align:center;color:#FF5A36}
.water{position:absolute;left:0;right:0;bottom:0;height:90px;background:linear-gradient(#0E5866,#08343E)}
.dkeys{position:absolute;left:0;right:0;bottom:16px;display:flex;justify-content:center;gap:12px;padding-bottom:env(safe-area-inset-bottom)}
.dkeys button{font:800 30px "Baloo 2";width:92px;height:70px;border-radius:20px;border:0;background:#FFC531;color:#0E2A33;box-shadow:0 5px 0 #D99A00;cursor:pointer}
.dkeys button:active{transform:translateY(4px);box-shadow:0 1px 0 #D99A00}
.gflash{position:absolute;inset:0;pointer-events:none;opacity:0}
@media (prefers-reduced-motion:reduce){.gpick button,.pizza path{transition:none}}`;
  const st = D.createElement('style'); st.textContent = css; D.head.appendChild(st);

  const gm = D.createElement('div'); gm.className = 'gm'; gm.setAttribute('role', 'dialog'); gm.setAttribute('aria-modal', 'true'); gm.setAttribute('aria-label', 'Spellen');
  gm.innerHTML = '<div class="gtop"><h2 id="gTitle">Spellen</h2><div class="gst" id="gStat"></div><button class="gx" id="gX" aria-label="Sluiten">×</button></div><div class="gbody" id="gBody"></div><div class="gflash" id="gFlash"></div>';
  D.body.appendChild(gm);
  const body = gm.querySelector('#gBody'), stat = gm.querySelector('#gStat'), title = gm.querySelector('#gTitle');
  let run = null;
  const stop = () => { if (run) { clearInterval(run.timer); clearTimeout(run.to); (run.tw || []).forEach(t => t && t.kill && t.kill()); run.dead = 1; } run = null; };
  gm.querySelector('#gX').onclick = () => { stop(); gm.classList.remove('on'); };

  const pad = (fill = '#2FC468') => `<svg viewBox="0 0 200 110" aria-hidden="true"><ellipse cx="100" cy="64" rx="94" ry="40" fill="rgba(0,0,0,.2)"/><ellipse cx="100" cy="55" rx="94" ry="40" fill="${fill}"/><path d="M100 55 L150 17 A94 40 0 0 1 172 28 Z" fill="#0B4A57"/><ellipse cx="80" cy="44" rx="40" ry="10" fill="#fff" opacity=".18"/></svg>`;
  const flash = c => { const f = gm.querySelector('#gFlash'); f.style.background = c; G() && !reduce ? G().fromTo(f, { opacity: .35 }, { opacity: 0, duration: .4 }) : 0; };
  const prof = () => T().P();
  const rec = k => ((prof() || {}).games || {})[k] || 0;
  const setRec = (k, v) => { const p = prof(); if (!p) return false; p.games = p.games || {}; p.gameDay = Date.now(); const nw = v > (p.games[k] || 0); if (nw) p.games[k] = v; T().save(); return nw; };
  const timerStat = (sec, extra = '') => { stat.innerHTML = `<span id="gScore">0</span><span id="gTime">${sec}</span>${extra}`; };
  const startTimer = (sec, onEnd) => { run.left = sec; run.timer = setInterval(() => { if (!run) return; run.left--; const t = D.getElementById('gTime'); if (t) t.textContent = run.left; if (run.left <= 0) { clearInterval(run.timer); onEnd(); } }, 1000); };
  const score = n => { const s = D.getElementById('gScore'); if (s) { s.textContent = n; G() && !reduce && G().fromTo(s, { scale: 1.4 }, { scale: 1, duration: .3, ease: 'back.out(3)' }); } };

  function end(key, name, n, unit) {
    const nw = setRec(key, n); stop(); stat.innerHTML = '';
    const p = prof();
    body.innerHTML = `<div class="gend">${T().frog(p ? p.c : '#17964A', 120, n ? 'blij' : 'oei', p ? p.outfit || '' : '')}<h3>${nw && n ? 'Nieuw record!' : n ? 'Goed gedaan!' : 'Volgende keer beter'}</h3><p>${n} ${unit}. Je record is ${Math.max(n, rec(key))}.</p><button class="gbtn" id="gAgain">Nog een keer</button><button class="gbtn alt" id="gBack">Ander spel</button></div>`;
    if (nw && n) T().SFX.level(); else T().SFX.goed();
    const f = body.querySelector('.fk'); f && window.Kikker && (n ? Kikker.hop(f) : Kikker.wobble(f));
    body.querySelector('#gAgain').onclick = () => GAMES[key].play();
    body.querySelector('#gBack').onclick = picker;
  }

  /* ---------- tafelrace ---------- */
  function tafel() {
    stop(); run = { n: 0, tw: [] }; title.textContent = 'Tafelrace'; timerStat(45);
    const p = prof();
    body.innerHTML = `<div class="gq" id="tq"></div><div class="gpads" id="tp"></div><div class="gfrog" id="tf">${T().frog(p ? p.c : '#17964A', 70, 'blij', p ? p.outfit || '' : '')}</div>`;
    const weak = (T().tafelWeak && p) ? T().tafelWeak(p) : [];
    const next = () => {
      if (!run) return;
      const pool = weak.length && Math.random() < .5 ? weak : [2, 3, 4, 5, 6, 7, 8, 9, 10];
      const a = pool[rnd(pool.length)], b = 2 + rnd(9), ans = a * b;
      const opts = new Set([ans]);
      [ans + a, ans - a, ans + b, ans - b, (a + 1) * b, a * (b + 1), ans + 1, ans - 1].sort(() => Math.random() - .5).forEach(v => { if (opts.size < 4 && v > 0) opts.add(v); });
      body.querySelector('#tq').textContent = `${a} × ${b}`;
      const tp = body.querySelector('#tp');
      tp.innerHTML = shuf([...opts]).map(v => `<button class="gpad" data-v="${v}">${pad()}<span>${v}</span></button>`).join('');
      G() && !reduce && G().from(tp.children, { scale: .6, opacity: 0, duration: .25, stagger: .05, ease: 'back.out(2)' });
      tp.onclick = e => {
        const btn = e.target.closest('.gpad'); if (!btn || !run) return;
        if (+btn.dataset.v === ans) {
          run.n++; score(run.n); T().SFX.combo(run.n); flash('#2FC468');
          const fr = body.querySelector('#tf'), r = btn.getBoundingClientRect(), fb = fr.getBoundingClientRect();
          if (G() && !reduce) G().timeline().to(fr, { x: r.left + r.width / 2 - (fb.left + fb.width / 2) + (G().getProperty(fr, 'x') || 0), y: r.top - fb.top - 30 + (G().getProperty(fr, 'y') || 0), duration: .3, ease: 'power2.out' }).to(fr, { x: 0, y: 0, duration: .25, delay: .05 });
          setTimeout(next, 260);
        } else { T().SFX.fout(); flash('#FF5A36'); btn.disabled = true; btn.style.opacity = .35; run.left = Math.max(1, run.left - 2); }
      };
    };
    next(); startTimer(45, () => end('tafel', 'Tafelrace', run.n, run.n === 1 ? 'som goed' : 'sommen goed'));
  }

  /* ---------- breukenpizza ---------- */
  function pizza() {
    stop(); run = { n: 0, tw: [] }; title.textContent = 'Breukenpizza'; timerStat(60);
    const LEVELS = [[1, 2, 2], [1, 4, 4], [3, 4, 4], [1, 2, 4], [2, 3, 6], [1, 3, 6], [3, 8, 8], [3, 4, 8], [2, 5, 10], [1, 2, 8], [5, 6, 6], [2, 3, 9], [4, 5, 10], [1, 4, 8], [5, 8, 8]];
    const next = () => {
      if (!run) return;
      const [t, n, slices] = LEVELS[Math.min(run.n, LEVELS.length - 1) - (run.n >= LEVELS.length ? rnd(6) : 0)];
      const need = t * slices / n; const sel = new Set();
      let paths = '';
      for (let i = 0; i < slices; i++) {
        const a0 = (i / slices) * Math.PI * 2 - Math.PI / 2, a1 = ((i + 1) / slices) * Math.PI * 2 - Math.PI / 2;
        const x0 = 100 + 88 * Math.cos(a0), y0 = 100 + 88 * Math.sin(a0), x1 = 100 + 88 * Math.cos(a1), y1 = 100 + 88 * Math.sin(a1);
        paths += `<path data-i="${i}" d="M100 100 L${x0.toFixed(1)} ${y0.toFixed(1)} A88 88 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="#FFE3A3" stroke="#C98A2B" stroke-width="2.5"/>`;
      }
      body.innerHTML = `<div class="gsub">Pak precies</div><div class="gq" style="font-size:clamp(40px,10vw,60px)"><sup>${t}</sup>⁄<sub>${n}</sub> deel</div>
        <svg class="pizza" viewBox="0 0 200 200" role="group" aria-label="Pizza met ${slices} stukken"><circle cx="100" cy="100" r="96" fill="#E0A04A"/>${paths}</svg>
        <p class="gsub" id="pzc" style="margin:12px 0 8px">0 van ${slices} stukken gekozen</p><button class="gbtn" id="pzok">Klaar</button>`;
      const pz = body.querySelector('.pizza');
      G() && !reduce && G().from(pz, { rotation: -90, scale: .5, opacity: 0, duration: .45, ease: 'back.out(1.6)', transformOrigin: '50% 50%' });
      pz.onclick = e => {
        const pth = e.target.closest('path'); if (!pth) return; const i = +pth.dataset.i;
        sel.has(i) ? sel.delete(i) : sel.add(i);
        pth.setAttribute('fill', sel.has(i) ? '#FF5A36' : '#FFE3A3'); T().SFX.pop();
        body.querySelector('#pzc').textContent = `${sel.size} van ${slices} stukken gekozen`;
      };
      body.querySelector('#pzok').onclick = () => {
        if (sel.size === need) { run.n++; score(run.n); T().SFX.combo(run.n); flash('#2FC468'); G() && !reduce ? G().to(pz, { rotation: 360, scale: .2, opacity: 0, duration: .45, ease: 'power2.in', transformOrigin: '50% 50%', onComplete: next }) : next(); }
        else {
          T().SFX.fout(); flash('#FF5A36'); G() && !reduce && G().fromTo(pz, { x: -10 }, { x: 0, duration: .4, ease: 'elastic.out(1,.3)' });
          body.querySelector('#pzc').textContent = sel.size > need ? `Te veel. ${t}/${n} is ${need} van de ${slices} stukken.` : `Te weinig. ${t}/${n} is ${need} van de ${slices} stukken.`;
        }
      };
    };
    next(); startTimer(60, () => end('pizza', 'Breukenpizza', run.n, run.n === 1 ? 'pizza goed' : "pizza's goed"));
  }

  /* ---------- woordenregen (d, t of dt) ---------- */
  const WOORDEN = [
    ['Hij wor_ boos.', 'dt'], ['Ik wor_ wakker.', 'd'], ['Wor_ jij ook moe?', 'd'], ['Jij wor_ snel groot.', 'dt'],
    ['Zij vin_ het leuk.', 'dt'], ['Ik vin_ het mooi.', 'd'], ['Vin_ jij dat ook?', 'd'], ['Hij beantwoor_ de vraag.', 'dt'],
    ['Ik antwoor_ snel.', 'd'], ['Zij rij_ op de fiets.', 'dt'], ['Ik rij_ naar huis.', 'd'], ['Rij_ jij mee?', 'd'],
    ['Hij bie_ hulp aan.', 'dt'], ['Het kind lach_ hard.', 't'], ['Hij werk_e hard.', 't'], ['Ik speel_e buiten.', 'd'],
    ['Zij kook_e soep.', 't'], ['We fiets_en samen.', 't'], ['Ik leer_e voor de toets.', 'd'], ['Hij stop_e bij het licht.', 't'],
    ['Zij bel_e haar oma.', 'd'], ['Het regen_e de hele dag.', 'd'], ['Hij lach_e om de grap.', 't'], ['We dans_en op het feest.', 't'],
    ['Zij wacht_e op de bus.', 't'], ['Ik antwoord_e niet.', 'd'], ['Hij praat_e te veel.', 't'], ['Ik zet_e thee.', 't'],
    ['Zij woon_en in Maastricht.', 'd'], ['De hond blaf_e.', 't'], ['Ik hoor_e een vogel.', 'd'], ['Wie wor_ er kampioen?', 'dt'],
    ['Het verhaal eindig_ goed.', 't'], ['Mijn broer zen_ een appje.', 'dt'], ['Ik zen_ je een kaart.', 'd'], ['Zen_ jij hem een mail?', 'd'],
    ['Hij vergeet_ niets.', ''], ['Hij verbrand_e zijn hand.', 'd'], ['We schaats_en op het ijs.', 't'], ['Zij rust_e even uit.', 't']
  ].filter(w => w[1]);
  function regen() {
    stop(); run = { n: 0, miss: 0, tw: [] }; title.textContent = 'Woordenregen';
    stat.innerHTML = `<span id="gScore">0</span><span id="gLife">❤❤❤</span>`;
    body.innerHTML = '<div class="rain" id="rn"></div><div class="water"></div><div class="dkeys" id="dk"><button data-k="d">d</button><button data-k="t">t</button><button data-k="dt">dt</button></div>';
    const rn = body.querySelector('#rn'); let cur = null; let speed = 7.5; const deck = shuf(WOORDEN); let di = 0;
    const lose = () => { run.miss++; D.getElementById('gLife').textContent = '❤❤❤'.slice(0, Math.max(0, 3 - run.miss)) || '·'; if (run.miss >= 3) { setTimeout(() => end('regen', 'Woordenregen', run.n, run.n === 1 ? 'woord goed' : 'woorden goed'), 500); return true; } return false; };
    const drop = () => {
      if (!run || run.dead) return;
      const [zin, ans] = deck[di++ % deck.length];
      const el = D.createElement('div'); el.className = 'drop'; el.innerHTML = zin.replace('_', '<u>_</u>'); rn.appendChild(el); cur = { el, ans };
      const H = rn.clientHeight - 170;
      if (G() && !reduce) { cur.tw = G().fromTo(el, { y: -60, rotation: (Math.random() - .5) * 8 }, { y: H, rotation: 0, duration: speed, ease: 'none', onComplete: () => { if (!run || cur.el !== el) return; T().SFX.plons(); flash('#FF5A36'); el.remove(); cur = null; if (!lose()) run.to = setTimeout(drop, 400); } }); run.tw.push(cur.tw); }
      else { el.style.top = '30%'; }
    };
    body.querySelector('#dk').onclick = e => {
      const b = e.target.closest('button'); if (!b || !cur || !run) return;
      const c = cur; cur = null; c.tw && c.tw.kill();
      const u = c.el.querySelector('u');
      if (b.dataset.k === c.ans) { u.textContent = c.ans; u.style.color = '#17964A'; u.style.borderColor = '#17964A'; run.n++; score(run.n); T().SFX.combo(run.n); speed = Math.max(3.2, speed - .25); G() && !reduce ? G().to(c.el, { y: '-=40', scale: 1.15, opacity: 0, duration: .45, delay: .25, onComplete: () => c.el.remove() }) : c.el.remove(); run.to = setTimeout(drop, 650); }
      else { u.textContent = c.ans; T().SFX.fout(); flash('#FF5A36'); G() && !reduce && G().fromTo(c.el, { x: -8 }, { x: 0, duration: .4, ease: 'elastic.out(1,.3)' }); if (!lose()) { run.to = setTimeout(() => { c.el.remove(); drop(); }, 1300); } }
    };
    drop();
  }

  const GAMES = {
    tafel: { naam: 'Tafelrace', sub: 'Spring naar het goede antwoord', kleur: '#FFC531', play: tafel, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#fff" opacity=".5"/><text x="30" y="40" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="28" fill="#0E2A33">7×8</text></svg>' },
    pizza: { naam: 'Breukenpizza', sub: 'Pak precies het goede deel', kleur: '#FF8A5B', play: pizza, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="#E0A04A"/><circle cx="30" cy="30" r="23" fill="#FFE3A3"/><path d="M30 30V7A23 23 0 0 1 53 30z" fill="#FF5A36"/><path d="M30 7v46M7 30h46" stroke="#C98A2B" stroke-width="2"/></svg>' },
    regen: { naam: 'Woordenregen', sub: 'd, t of dt? Voor het in het water valt', kleur: '#7EC8FF', play: regen, icon: '<svg class="gi" viewBox="0 0 60 60"><rect x="6" y="14" width="48" height="24" rx="10" fill="#fff"/><text x="30" y="32" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="15" fill="#FF5A36">wor_</text><path d="M14 48q8-6 16 0t16 0" stroke="#fff" stroke-width="3" fill="none"/></svg>' },
    vlieg: { naam: 'Vliegen vangen', sub: 'Even ontspannen', kleur: '#8EE6A8', play: () => { gm.classList.remove('on'); T().openMini(); }, icon: '<svg class="gi" viewBox="0 0 60 60"><ellipse cx="22" cy="22" rx="11" ry="7" fill="#fff" opacity=".9"/><ellipse cx="38" cy="22" rx="11" ry="7" fill="#fff" opacity=".9"/><ellipse cx="30" cy="34" rx="12" ry="11" fill="#0E2A33"/></svg>' }
  };

  function picker() {
    stop(); title.textContent = 'Spellen'; stat.innerHTML = '';
    body.innerHTML = '<div class="gpick">' + Object.entries(GAMES).map(([k, g]) => `<button data-g="${k}" style="background:${g.kleur}">${g.icon}${k !== 'vlieg' && rec(k) ? `<span class="rec">Record ${rec(k)}</span>` : ''}<b>${g.naam}</b><small>${g.sub}</small></button>`).join('') + '</div>';
    G() && !reduce && G().from(body.querySelectorAll('.gpick button'), { y: 30, opacity: 0, duration: .4, stagger: .07, ease: 'back.out(1.7)' });
    body.querySelector('.gpick').onclick = e => { const b = e.target.closest('button'); if (b) { T().SFX.tik(); GAMES[b.dataset.g].play(); } };
  }

  window.TKGames = { open: () => { gm.classList.add('on'); picker(); }, close: () => { stop(); gm.classList.remove('on'); } };
})();
