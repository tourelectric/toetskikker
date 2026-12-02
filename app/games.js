/* Toetskikker leerspellen: kikkerdash, dictee, ontleden, verhaaltjessommen, snelrekenen, tafelrace, breukenpizza en woordenregen.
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
.gm .gtop h2{font:800 22px/1.1 "Baloo 2";margin:0;flex:1;min-width:0;hyphens:manual;overflow-wrap:anywhere}
@media (max-width:400px){.gm .gtop h2{font-size:20px}}
.gm .gx{width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font:800 22px system-ui;cursor:pointer}
.gm .gst{display:flex;gap:8px}.gm .gst span{background:rgba(255,255,255,.14);border-radius:999px;padding:6px 12px;font:800 16px "Baloo 2";font-variant-numeric:tabular-nums}
.gm .gbody{flex:1;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:safe center;padding:16px;min-height:0}
.gwrap{width:100%;max-width:760px;margin:auto;padding-bottom:30px}.gintro{color:#d7eef0;font-weight:700;margin:0 0 4px}.gsec{color:#fff;font:800 20px "Baloo 2",Nunito,sans-serif;margin:18px 0 8px}
.gcalm{display:flex;gap:12px;align-items:center;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.22);border-radius:16px;padding:10px 14px;margin:0 0 6px;color:#fff;cursor:pointer;font-weight:700;font-size:15px;width:100%}.gcalm input{width:24px;height:24px;accent-color:#FFC531;flex:none}.gcalm b{font:800 17px "Baloo 2";margin-right:6px}.gcalm:has(:focus-visible){outline:3px solid #FFC531}
.gpick{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;width:100%}@media(max-width:760px){.gpick{grid-template-columns:repeat(2,minmax(0,1fr))}}
.gpick button{border:0;border-radius:22px;padding:18px 14px 16px;cursor:pointer;color:#0E2A33;text-align:left;font-family:inherit;box-shadow:0 6px 0 rgba(0,0,0,.18);transition:transform .12s;position:relative;overflow:hidden;min-height:150px;display:flex;flex-direction:column;justify-content:flex-start;gap:2px}.gtop{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px}
.gpick button:active{transform:translateY(4px);box-shadow:0 2px 0 rgba(0,0,0,.18)}
.gpick b{font:800 20px/1.1 "Baloo 2";display:block;hyphens:manual;overflow-wrap:anywhere}.gpick small{font-weight:700;font-size:13.5px;line-height:1.3;opacity:.8}
.gpick .gi{width:50px;height:50px;flex:none}
.gpick .rec{font:800 12px Nunito;white-space:nowrap;background:rgba(255,255,255,.7);border-radius:999px;padding:3px 9px}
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

.kd{position:relative;width:100%;max-width:820px;height:min(62vh,460px);background:linear-gradient(#1290A0,#0B4A57);border-radius:24px;overflow:hidden;touch-action:none;cursor:pointer}
.kdq{position:absolute;left:0;right:0;top:0;height:60px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(0,0,0,.18);font:800 24px "Baloo 2";z-index:3}.kdq small{font:700 14px Nunito;color:#FFE08A}
.kdlanes{position:absolute;inset:60px 0 0}.kdl{height:33.33%;border-bottom:3px dashed rgba(255,255,255,.12)}
.kdfrog{position:absolute;left:8%;z-index:2;width:80px;height:80px;display:grid;place-items:center}
.kdi{position:absolute;left:0;top:0;min-width:64px;height:48px;padding:0 14px;display:grid;place-items:center;background:#fff;color:#0E2A33;border-radius:16px;font:800 24px "Baloo 2";box-shadow:0 5px 0 rgba(0,0,0,.2);z-index:1;white-space:nowrap}
.kdhint{position:absolute;bottom:8px;left:0;right:0;text-align:center;font-size:13px;opacity:.6}
.gcat{max-width:620px;text-align:center}.gcats{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}
.mijnw{margin-top:16px;background:rgba(255,255,255,.1);border-radius:16px;padding:10px 14px;text-align:left}.mijnw textarea{width:100%;border-radius:12px;border:0;padding:10px;font:16px Nunito;margin:6px 0}
.dct,.ont,.vsom,.snel{width:100%;max-width:620px;text-align:center}
.dplay{display:inline-flex;flex-direction:column;align-items:center;gap:4px;border:0;border-radius:24px;background:#FFC531;color:#0E2A33;font:800 40px/1 system-ui;padding:16px 26px;box-shadow:0 6px 0 #D99A00;cursor:pointer;margin:6px 0 14px}.dplay span{font:800 16px "Baloo 2"}
.dflash{font:800 34px "Baloo 2";min-height:42px;color:#FFE08A}
.din{width:100%;max-width:420px;font:800 28px "Baloo 2";text-align:center;padding:12px;border-radius:18px;border:3px solid rgba(255,255,255,.3);background:#fff;color:#0E2A33}
.dfb{min-height:48px;margin:10px 0;font-size:17px;line-height:1.4}.dfb .ok{color:#7EE2A3}.dw{font:800 26px "Baloo 2";letter-spacing:1px}.dw u{color:#FFC531;text-decoration:underline 3px}
.ont h3{font:800 24px "Baloo 2";margin:6px 0 14px}.zin{font:700 22px/2.2 Nunito}.zw{border:0;background:rgba(255,255,255,.12);color:#fff;font:800 22px "Baloo 2";border-radius:12px;padding:4px 10px;margin:2px;cursor:pointer}.zw.sel{background:#FFC531;color:#0E2A33}.zw.goed{background:#2FC468;color:#fff}.zw.fout{background:#FF5A36}.zw.x{opacity:.6}
.vijver{position:relative;height:60px;margin-top:16px;background:linear-gradient(#1290A0,#0E5866);border-radius:30px;overflow:hidden}.vijver span{position:absolute;top:14px;font-size:28px;animation:zw 3s ease-in-out infinite}@keyframes zw{50%{transform:translateY(-6px)}}
.vtxt{background:#fff;color:#0E2A33;border-radius:20px;padding:16px 18px;font:700 19px/1.5 Nunito;text-align:left;margin:6px 0 14px}
.vrow{display:flex;gap:10px;align-items:center;justify-content:center}.vrow .din{max-width:240px}.vu{font:800 20px "Baloo 2"}
.vbtns{display:flex;justify-content:center;gap:8px;flex-wrap:wrap}
.rhulp .gbtn.alt{background:#17964A;color:#fff}.rhulp{margin-top:12px;background:#E9F8EE;color:#0E2A33;border-radius:18px;padding:12px 16px;text-align:left}.rhulp b{font:800 18px "Baloo 2"}.rhulp ol{margin:6px 0 8px;padding-left:20px}.rhulp li{margin:6px 0}.rhulp input{width:100%;margin-top:4px;padding:8px 10px;border-radius:10px;border:2px solid #CFEBD9;font:16px Nunito}
.stepsv{display:flex;gap:6px;justify-content:center;margin-top:16px}.stepsv i{width:28px;height:8px;border-radius:9px;background:rgba(255,255,255,.2)}.stepsv i.on{background:#2FC468}.stepsv i.now{background:#FFC531}
.sin{font:800 44px "Baloo 2";min-height:56px;margin-bottom:10px;color:#FFE08A}
.npad{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:320px;margin:0 auto}.npad button{font:800 28px "Baloo 2";height:62px;border-radius:18px;border:0;background:#fff;color:#0E2A33;box-shadow:0 4px 0 rgba(0,0,0,.2);cursor:pointer}.npad button:active{transform:translateY(3px);box-shadow:none}
.gm .gbody{overflow:auto}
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
  const calm = () => { try { return localStorage.getItem('tk-rustig') === '1'; } catch (e) { return false; } };
  const startTimer = (sec, onEnd) => { if (calm()) sec *= 2; run.left = sec; run.timer = setInterval(() => { if (!run) return; run.left--; const t = D.getElementById('gTime'); if (t) t.textContent = run.left; if (run.left <= 0) { clearInterval(run.timer); onEnd(); } }, 1000); };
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
    const rn = body.querySelector('#rn'); let cur = null; let speed = calm() ? 13 : 7.5; const deck = shuf(WOORDEN); let di = 0;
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
      if (b.dataset.k === c.ans) { u.textContent = c.ans; u.style.color = '#17964A'; u.style.borderColor = '#17964A'; run.n++; score(run.n); T().SFX.combo(run.n); speed = Math.max(calm() ? 8 : 3.2, speed - (calm() ? .1 : .25)); G() && !reduce ? G().to(c.el, { y: '-=40', scale: 1.15, opacity: 0, duration: .45, delay: .25, onComplete: () => c.el.remove() }) : c.el.remove(); run.to = setTimeout(drop, 650); }
      else { u.textContent = c.ans; T().SFX.fout(); flash('#FF5A36'); G() && !reduce && G().fromTo(c.el, { x: -8 }, { x: 0, duration: .4, ease: 'elastic.out(1,.3)' }); if (!lose()) { run.to = setTimeout(() => { c.el.remove(); drop(); }, 1300); } }
    };
    drop();
  }

  /* ---------- gedeelde woordenbanken ---------- */
  const DT = [['hij wor_', 'dt', 'hij wordt'], ['ik wor_', 'd', 'ik word'], ['jij vin_', 'dt', 'jij vindt'], ['vin_ jij?', 'd', 'vind jij?'], ['zij hou_', 'dt', 'zij houdt'], ['ik hou_', 'd', 'ik houd'], ['hij rij_', 'dt', 'hij rijdt'], ['rij_ jij?', 'd', 'rijd jij?'], ['hij zi_', 't', 'hij zit'], ['jij antwoor_', 'dt', 'jij antwoordt'], ['ik antwoor_', 'd', 'ik antwoord'], ['het bran_', 'dt', 'het brandt'], ['hij bie_', 'dt', 'hij biedt'], ['ik zi_', 't', 'ik zit'], ['hij laa_', 'dt', 'hij laadt'], ['ik ree_', 'd', 'ik reed']];
  const EIJ = [['tr_n', 'ei', 'trein'], ['kl_n', 'ei', 'klein'], ['pl_n', 'ei', 'plein'], ['g_t', 'ei', 'geit'], ['m_d', 'ei', 'meid'], ['r_s', 'ei', 'reis'], ['t_d', 'ij', 'tijd'], ['pr_s', 'ij', 'prijs'], ['f_n', 'ij', 'fijn'], ['w_s', 'ij', 'wijs'], ['r_k', 'ij', 'rijk'], ['bl_', 'ij', 'blij'], ['p_l', 'ij', 'pijl'], ['l_n', 'ij', 'lijn']];
  const AUOU = [['k_d', 'ou', 'koud'], ['_d', 'ou', 'oud'], ['h_t', 'ou', 'hout'], ['g_d', 'ou', 'goud'], ['f_t', 'ou', 'fout'], ['z_t', 'ou', 'zout'], ['_to', 'au', 'auto'], ['bl_w', 'au', 'blauw'], ['s_s', 'au', 'saus'], ['p_w', 'au', 'pauw'], ['r_w', 'au', 'rauw']];
  // woordsoorten en zinsdelen: woord|soort|rol (pv = persoonsvorm, ow = onderwerp)
  const ZINNEN = ['De|lw|ow kikker|zn|ow springt|ww|pv op|vz het|lw blad|zn', 'Morgen|bw gaat|ww|pv Mila|zn|ow naar|vz school|zn', 'De|lw|ow grote|bn|ow hond|zn|ow blaft|ww|pv hard|bw', 'Wij|vnw|ow eten|ww|pv vandaag|bw pannenkoeken|zn', 'Het|lw|ow kleine|bn|ow meisje|zn|ow leest|ww|pv een|lw spannend|bn boek|zn', 'In|vz de|lw zomer|zn zwemmen|ww|pv de|lw|ow kinderen|zn|ow in|vz het|lw meer|zn', 'Opa|zn|ow heeft|ww|pv een|lw nieuwe|bn fiets|zn gekocht|ww', 'Lotte|zn|ow en|vw|ow Sem|zn|ow spelen|ww|pv samen|bw buiten|bw', 'De|lw|ow juf|zn|ow vertelt|ww|pv een|lw grappig|bn verhaal|zn', 'Gisteren|bw regende|ww|pv het|vnw|ow de|lw hele|bn dag|zn', 'Mijn|vnw|ow broertje|zn|ow bouwt|ww|pv een|lw hoge|bn toren|zn', 'De|lw|ow vogels|zn|ow fluiten|ww|pv vrolijk|bw in|vz de|lw boom|zn', 'Na|vz school|zn fietst|ww|pv mijn|vnw|ow zus|zn|ow naar|vz huis|zn', 'De|lw|ow bakker|zn|ow bakt|ww|pv elke|bn ochtend|zn vers|bn brood|zn'].map(z => z.split(' ').map(w => { const [t, s, r] = w.split('|'); return { t, s, r: r || '' }; }));
  const SOORT = { zn: 'zelfstandig naamwoord', ww: 'werkwoord', bn: 'bijvoeglijk naamwoord', lw: 'lidwoord', vz: 'voorzetsel' };
  const dash = (a, b) => a.replace('_', b);

  /* ---------- Kikkerdash: renspel, spring naar het goede antwoord ---------- */
  function kdQuestion(lvl) {
    const t = rnd(lvl < 3 ? 3 : 4);
    if (t === 0) { const a = 2 + rnd(9), b = 2 + rnd(9), ok = a * b; const w = new Set([ok]); while (w.size < 3) w.add(ok + (rnd(2) ? 1 : -1) * (1 + rnd(3)) * (rnd(2) ? 1 : b)); return { q: `${a} × ${b}`, o: shuf([...w].map(String)), ok: String(ok) }; }
    if (t === 1) { const [w, a] = DT[rnd(DT.length)]; return { q: w.replace('_', '…'), o: ['d', 't', 'dt'], ok: a }; }
    if (t === 2) { const L = rnd(2) ? EIJ : AUOU; const [w, a, full] = L[rnd(L.length)]; const pair = a === 'ei' || a === 'ij' ? ['ei', 'ij'] : ['au', 'ou']; return { q: 'Welke is goed?', o: shuf(pair.map(x => dash(w, x))), ok: full }; }
    const zin = ZINNEN[rnd(ZINNEN.length)], soort = ['zn', 'ww', 'bn'][rnd(3)], goed = zin.filter(x => x.s === soort);
    if (!goed.length) return kdQuestion(0);
    const fout = shuf(zin.filter(x => x.s !== soort && x.s !== 'lw')).slice(0, 2).map(x => x.t);
    return { q: `Pak het ${SOORT[soort]}`, o: shuf([goed[rnd(goed.length)].t, ...fout]), ok: null, okSet: goed.map(x => x.t) };
  }
  function dash_() {
    stop(); title.textContent = 'Kikkerdash'; run = { tw: [] }; const R = run;
    stat.innerHTML = '<span id="gScore">0</span><span id="gLives">♥♥♥</span>';
    body.innerHTML = `<div class="kd" id="kd"><div class="kdq" id="kdq"></div><div class="kdlanes">${[0, 1, 2].map(i => `<div class="kdl" data-l="${i}"></div>`).join('')}</div><div class="kdfrog" id="kdf">${T().frog(prof() ? prof().c : '#17964A', 64, 'blij', prof() ? prof().outfit || '' : '')}</div><div class="kdhint">Tik op een baan of gebruik ↑ ↓</div></div>`;
    const kd = body.querySelector('#kd'), fEl = body.querySelector('#kdf'), qEl = body.querySelector('#kdq');
    let lane = 1, score = 0, lives = 3, speed = calm() ? .55 : 1, cur = null, items = [], last = performance.now(), dead = false, lvl = 0;
    const H = () => kd.clientHeight, laneY = l => (l + .5) * (H() - 60) / 3 + 60;
    const setLane = l => { lane = Math.max(0, Math.min(2, l)); G() && !reduce ? G().to(fEl, { top: laneY(lane) - 40, duration: .18, ease: 'power2.out' }) : (fEl.style.top = (laneY(lane) - 40) + 'px'); T().SFX.tik(); };
    fEl.style.top = (laneY(1) - 40) + 'px';
    const spawn = () => { cur = kdQuestion(lvl); qEl.innerHTML = `<b>${cur.q}</b>`; items.forEach(i => i.el.remove()); items = cur.o.slice(0, 3).map((t, i) => { const el = D.createElement('div'); el.className = 'kdi'; el.textContent = t; kd.appendChild(el); return { el, t, l: i, x: kd.clientWidth + 40 + i * 6 }; }); };
    const ok = t => cur.okSet ? cur.okSet.includes(t) : t === cur.ok;
    const hit = it => {
      items.forEach(i => i.el.remove()); items = [];
      if (ok(it.t)) { score++; lvl = Math.floor(score / 5); speed = calm() ? .55 + score * .015 : 1 + score * .06; score_(score); T().SFX.goed(); flash('rgba(47,196,104,.6)'); G() && G().fromTo(fEl, { y: 0 }, { y: -26, duration: .18, yoyo: true, repeat: 1 }); }
      else { lives--; D.getElementById('gLives').textContent = '♥'.repeat(lives) + '♡'.repeat(3 - lives); T().SFX.fout(); flash('rgba(255,90,54,.6)'); qEl.innerHTML = `<b>${cur.q}</b><small>Goed was: ${cur.okSet ? cur.okSet.join(' of ') : cur.ok}</small>`; if (lives <= 0) { dead = true; setTimeout(() => end('dash', 'Kikkerdash', score, score === 1 ? 'goed antwoord' : 'goede antwoorden'), 900); return; } }
      R.to = setTimeout(() => !R.dead && spawn(), ok(it.t) ? 250 : 1100);
    };
    const score_ = n => { const s = D.getElementById('gScore'); if (s) s.textContent = n; };
    const loop = now => { if (R.dead || dead) return; const dt = Math.min(50, now - last); last = now; const fx = fEl.offsetLeft + 40;
      items.forEach(i => { i.x -= dt * .16 * speed; i.el.style.transform = `translate(${i.x}px,${laneY(i.l) - 24}px)`; });
      const near = items.find(i => i.x < fx + 10 && i.x > fx - 70 && i.l === lane); if (near) hit(near);
      else if (items.length && items.every(i => i.x < -120)) { lives--; D.getElementById('gLives').textContent = '♥'.repeat(Math.max(0, lives)) + '♡'.repeat(3 - Math.max(0, lives)); items.forEach(i => i.el.remove()); items = []; T().SFX.fout(); if (lives <= 0) { dead = true; end('dash', 'Kikkerdash', score, 'goede antwoorden'); return; } R.to = setTimeout(spawn, 600); }
      requestAnimationFrame(loop); };
    kd.addEventListener('pointerdown', e => { const r = kd.getBoundingClientRect(); const y = e.clientY - r.top; setLane(Math.floor((y - 60) / ((H() - 60) / 3))); });
    const key = e => { if (!gm.classList.contains('on') || R.dead) { D.removeEventListener('keydown', key); return; } if (e.key === 'ArrowUp') { e.preventDefault(); setLane(lane - 1); } if (e.key === 'ArrowDown') { e.preventDefault(); setLane(lane + 1); } };
    D.addEventListener('keydown', key);
    spawn(); requestAnimationFrame(loop);
  }

  /* ---------- Dictee: hoor het woord en typ het ---------- */
  const DICTEE = {
    'ei of ij': ['trein', 'klein', 'plein', 'geit', 'reis', 'tijd', 'prijs', 'fijn', 'wijs', 'schrijven', 'pijl', 'blij'],
    'au of ou': ['koud', 'hout', 'goud', 'fout', 'zout', 'auto', 'blauw', 'saus', 'pauw', 'gauw'],
    '-heid, -ig en -lijk': ['vrijheid', 'gezondheid', 'waarheid', 'moedig', 'prettig', 'gezellig', 'vrolijk', 'eerlijk', 'duidelijk', 'mogelijk'],
    'verkleinwoorden': ['boompje', 'bloemetje', 'koninkje', 'kettinkje', 'karretje', 'wieltje', 'dakje', 'balletje', 'raampje', 'ringetje'],
    'een of twee medeklinkers': ['bomen', 'bommen', 'manen', 'mannen', 'lopen', 'poppen', 'raken', 'takken', 'regen', 'zeggen'],
    'f of v, s of z': ['vis', 'fiets', 'vos', 'fruit', 'zon', 'soep', 'zee', 'vuur', 'feest', 'zuster']
  };
  const speak = w => { if (T().say) { try { T().say(w); return true; } catch (e) {} } try { const u = new SpeechSynthesisUtterance(w); u.lang = 'nl-NL'; u.rate = .85; const v = window.TKVoice ? TKVoice() : null; if (v) u.voice = v; speechSynthesis.cancel(); speechSynthesis.speak(u); return true; } catch (e) { return false; } };
  const canSpeak = () => 'speechSynthesis' in window || !!T().say;
  function dictee() {
    stop(); title.textContent = 'Dictee'; stat.innerHTML = ''; const p = prof();
    const mine = (p && p.myWords) || [];
    body.innerHTML = `<div class="gcat"><p class="gsub">Kies wat je wilt oefenen. Je hoort een woord en typt het.</p><div class="gcats">${Object.keys(DICTEE).map(k => `<button class="gbtn alt" data-c="${k}">${k}</button>`).join('')}<button class="gbtn" data-c="__mijn">${mine.length ? `Mijn woorden (${mine.length})` : 'Mijn eigen woorden'}</button></div><details class="mijnw"><summary>Woorden van school invullen</summary><p class="small">Typ de woorden die je deze week moet leren, met een komma of op een nieuwe regel.</p><textarea id="myW" rows="4" placeholder="bijvoorbeeld: avontuur, onmiddellijk, cadeau">${mine.join(', ')}</textarea><button class="gbtn" id="myWSave">Opslaan</button></details></div>`;
    body.querySelector('#myWSave').onclick = () => { const w = body.querySelector('#myW').value.split(/[,\n;]+/).map(x => x.trim().toLowerCase()).filter(x => x && x.length < 30 && /^[a-zà-ÿ' -]+$/i.test(x)).slice(0, 40); if (p) { p.myWords = [...new Set(w)]; T().save(); } T().toast(w.length ? `${w.length} woorden opgeslagen.` : 'Lijst leeggemaakt.'); dictee(); };
    body.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const c = b.dataset.c; const list = c === '__mijn' ? mine : DICTEE[c]; if (!list.length) { body.querySelector('.mijnw').open = true; body.querySelector('#myW').focus(); return; } dicteeRun(shuf(list).slice(0, 10), c === '__mijn' ? 'Mijn woorden' : c); });
  }
  function dicteeRun(words, naam) {
    stop(); run = { tw: [] }; const R = run; let i = 0, good = 0, tries = 0; title.textContent = 'Dictee: ' + naam;
    stat.innerHTML = `<span id="gScore">0</span><span>${words.length} woorden</span>`;
    const show = () => {
      if (i >= words.length) return end('dictee', 'Dictee', good, `van de ${words.length} woorden in één keer goed`);
      const w = words[i]; tries = 0;
      body.innerHTML = `<div class="dct"><div class="gsub">Woord ${i + 1} van ${words.length}</div><button class="dplay" id="dPlay" aria-label="Luister">${canSpeak() ? '🔊' : '👀'}<span>${canSpeak() ? 'Luister' : 'Kijk goed'}</span></button><div class="dflash" id="dFlash"></div><input id="dIn" class="din" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Typ het woord"><div class="dfb" id="dFb"></div><button class="gbtn" id="dGo">Controleren</button></div>`;
      const inp = body.querySelector('#dIn'), fb = body.querySelector('#dFb');
      const play = () => { if (canSpeak() && speak(w)) return; const f = body.querySelector('#dFlash'); f.textContent = w; setTimeout(() => f.textContent = '', 1300); };
      body.querySelector('#dPlay').onclick = play; setTimeout(play, 300); inp.focus();
      const check = () => { const v = inp.value.trim().toLowerCase(); if (!v) return;
        if (v === w) { if (!tries) good++; D.getElementById('gScore').textContent = good; T().SFX.goed(); fb.innerHTML = `<b class="ok">Goed zo!</b>`; i++; R.to = setTimeout(show, 800); }
        else { tries++; T().SFX.fout(); const diff = [...w].map((c, k) => v[k] === c ? c : `<u>${c}</u>`).join(''); fb.innerHTML = tries < 2 ? `<b>Bijna.</b> Luister nog eens en probeer het opnieuw.` : `<b>Zo schrijf je het:</b> <span class="dw">${diff}</span>`; if (tries >= 2) { i++; R.to = setTimeout(show, 2200); } else { inp.select(); play(); } } };
      body.querySelector('#dGo').onclick = check; inp.onkeydown = e => { if (e.key === 'Enter') check(); };
    };
    show();
  }

  /* ---------- Ontleden: tik de goede woorden aan, en je vijver loopt vol ---------- */
  function ontleden() {
    stop(); title.textContent = 'Ontleden'; run = { tw: [] }; const R = run; let n = 0, good = 0; const tot = 10;
    const DIER = ['🐟', '🐠', '🦆', '🐢', '🐸', '🦋', '🐌', '🐞', '🪷', '🦢'];
    stat.innerHTML = `<span id="gScore">0</span><span>${tot} zinnen</span>`;
    const next = () => {
      if (n >= tot) return end('ontleed', 'Ontleden', good, `van de ${tot} zinnen helemaal goed`);
      const zin = ZINNEN[rnd(ZINNEN.length)]; const opts = [['pv', 'Tik de persoonsvorm', x => x.r === 'pv'], ['ow', 'Tik het hele onderwerp', x => x.r === 'ow'], ['zn', 'Tik alle zelfstandige naamwoorden', x => x.s === 'zn'], ['ww', 'Tik alle werkwoorden', x => x.s === 'ww'], ['bn', 'Tik alle bijvoeglijke naamwoorden', x => x.s === 'bn']].filter(o => zin.some(o[2]));
      const [k, vraag, is] = opts[rnd(opts.length)]; const sel = new Set();
      const tip = { pv: 'Tip: maak de zin vragend. Het woord dat naar voren gaat, is de persoonsvorm.', ow: 'Tip: vraag "wie of wat + persoonsvorm?"', zn: 'Tip: kun je er "de" of "het" voor zetten?', ww: 'Tip: wat doet iemand in de zin?', bn: 'Tip: welk woord zegt iets over hoe iets is?' }[k];
      body.innerHTML = `<div class="ont"><div class="gsub">Zin ${n + 1} van ${tot}</div><h3>${vraag}</h3><div class="zin">${zin.map((w, i) => `<button class="zw" data-i="${i}">${w.t}</button>`).join(' ')}.</div><div class="dfb" id="oFb">${tip}</div><button class="gbtn" id="oGo">Klaar</button><div class="vijver">${DIER.slice(0, good).map((d, i) => `<span style="left:${8 + i * 9}%;animation-delay:${i * .3}s">${d}</span>`).join('')}</div></div>`;
      body.querySelector('.zin').onclick = e => { const b = e.target.closest('.zw'); if (!b) return; const i = +b.dataset.i; sel.has(i) ? sel.delete(i) : sel.add(i); b.classList.toggle('sel'); T().SFX.tik(); };
      body.querySelector('#oGo').onclick = () => { const want = new Set(zin.map((w, i) => is(w) ? i : -1).filter(i => i >= 0)); const right = want.size === sel.size && [...want].every(i => sel.has(i));
        body.querySelectorAll('.zw').forEach(b => { const i = +b.dataset.i; b.classList.add(want.has(i) ? 'goed' : sel.has(i) ? 'fout' : 'x'); b.disabled = true; });
        if (right) { good++; D.getElementById('gScore').textContent = good; T().SFX.goed(); body.querySelector('#oFb').innerHTML = `<b class="ok">Helemaal goed!</b> Er zwemt een nieuw dier in je vijver.`; }
        else { T().SFX.fout(); body.querySelector('#oFb').innerHTML = `<b>Kijk goed:</b> de groene woorden waren het antwoord. ${tip}`; }
        body.querySelector('#oGo').textContent = 'Volgende'; body.querySelector('#oGo').onclick = () => { n++; next(); }; };
    };
    next();
  }

  /* ---------- Verhaaltjessommen: typ het antwoord, met rekenhulp ---------- */
  const NAMEN = ['Sem', 'Mila', 'Noah', 'Emma', 'Liam', 'Julia', 'Daan', 'Saar', 'Finn', 'Lotte'];
  const pick = a => a[rnd(a.length)];
  const VS = [
    () => { const a = 3 + rnd(4), b = 4 + rnd(5), c = 2 + rnd(5); return { t: `In een doos zitten ${a} rijen van ${b} eieren. Hoeveel eieren zitten er in ${c} dozen?`, a: a * b * c, u: 'eieren', som: `${a} × ${b} × ${c}`, hint: 'Reken eerst uit hoeveel eieren er in één doos zitten.' }; },
    () => { const p = (3 + rnd(12)) * 20, k = pick([10, 20, 25, 50]); return { t: `Een fiets kost €${p}. In de uitverkoop krijg je ${k}% korting. Hoeveel euro betaal je?`, a: p * (100 - k) / 100, u: 'euro', som: `${p} − ${k}% van ${p}`, hint: `${k}% is ${k === 50 ? 'de helft' : k === 25 ? 'een kwart' : k === 20 ? 'een vijfde' : 'een tiende'}. Haal dat van de prijs af.` }; },
    () => { const n = 40 + rnd(80), c = pick([24, 30, 36, 40, 50]); return { t: `${n} kinderen gaan op schoolreis. In één bus passen ${c} kinderen. Hoeveel bussen zijn er minstens nodig?`, a: Math.ceil(n / c), u: 'bussen', som: `${n} : ${c}, en dan naar boven afronden`, hint: 'Als er kinderen overblijven, heb je nog een extra bus nodig.' }; },
    () => { const pp = pick([2, 4]), g = (2 + rnd(4)) * 50, q = pp * pick([2, 3]); return { t: `Voor een recept voor ${pp} personen heb je ${g} gram meel nodig. Hoeveel gram heb je nodig voor ${q} personen?`, a: g * q / pp, u: 'gram', som: `${g} × ${q / pp}`, hint: `${q} personen is ${q / pp} keer zoveel als ${pp} personen.` }; },
    () => { const s = pick([1000, 5000, 10000]), cm = 2 + rnd(9); return { t: `Op een kaart met schaal 1 : ${s.toLocaleString('nl-NL')} is een weg ${cm} cm lang. Hoeveel meter is de weg in het echt?`, a: cm * s / 100, u: 'meter', som: `${cm} × ${s.toLocaleString('nl-NL')} cm, dan delen door 100`, hint: '1 cm op de kaart is in het echt 1 : schaal cm. 100 cm is 1 meter.' }; },
    () => { const nm = pick(NAMEN), b = 3 + rnd(5), n = 2 + rnd(3), a = b * n + 5 + rnd(15); return { t: `${nm} heeft €${a}. ${nm} koopt ${n} stripboeken van €${b} per stuk. Hoeveel euro houdt ${nm} over?`, a: a - n * b, u: 'euro', som: `${a} − ${n} × ${b}`, hint: 'Reken eerst uit wat de stripboeken samen kosten.' }; },
    () => { const l = 6 + rnd(10), w = 3 + rnd(8); return { t: `Een tuin is ${l} meter lang en ${w} meter breed. Hoeveel vierkante meter is de tuin?`, a: l * w, u: 'm²', som: `${l} × ${w}`, hint: 'Oppervlakte is lengte keer breedte.' }; },
    () => { const h = 8 + rnd(10), m = pick([5, 10, 20, 25, 35, 40, 50]), d = pick([25, 35, 45, 55, 75, 95]); const tot = h * 60 + m + d; const ans = `${Math.floor(tot / 60)}:${String(tot % 60).padStart(2, '0')}`; return { t: `De trein vertrekt om ${h}:${String(m).padStart(2, '0')} uur en rijdt ${d} minuten. Hoe laat komt de trein aan? (bijvoorbeeld 14:05)`, a: ans, u: 'uur', som: `${h}:${String(m).padStart(2, '0')} + ${d} minuten`, hint: 'Tel eerst door tot het volgende hele uur, en dan de rest.' }; }];
  function verhaaltjes() {
    stop(); title.textContent = 'Verhaaltjes\u00ADsommen'; run = { tw: [] }; const R = run; let n = 0, good = 0, tries = 0; const tot = 8;
    stat.innerHTML = `<span id="gScore">0</span><span>${tot} sommen</span>`;
    const next = () => {
      if (n >= tot) return end('verhaal', 'Verhaaltjessommen', good, `van de ${tot} sommen in één keer goed`);
      const s = VS[rnd(VS.length)](); tries = 0;
      body.innerHTML = `<div class="vsom"><div class="gsub">Som ${n + 1} van ${tot}</div><div class="vtxt">${s.t}</div><div class="vrow"><input id="vIn" class="din" inputmode="${typeof s.a === 'string' ? 'text' : 'decimal'}" autocomplete="off" aria-label="Jouw antwoord"><span class="vu">${s.u}</span></div><div class="dfb" id="vFb"></div><div class="vbtns"><button class="gbtn alt" id="vHelp">Rekenhulp</button><button class="gbtn" id="vGo">Controleren</button></div>
        <div class="rhulp" id="rHulp" hidden><b>Rekenhulp</b><ol><li>Lees de som rustig en goed door.</li><li>Welke som moet je maken? <input id="vKlad" placeholder="typ hier je som" autocomplete="off"></li><li>Reken de som uit. Gebruik je kladblaadje.</li><li>Reken na: past je antwoord bij het verhaal?</li></ol><button class="gbtn alt" id="vTip">Geef een tip</button><div id="vTipT" class="small"></div></div>
        <div class="stepsv">${Array.from({ length: tot }, (_, i) => `<i class="${i < n ? 'on' : i === n ? 'now' : ''}"></i>`).join('')}</div></div>`;
      const inp = body.querySelector('#vIn'), fb = body.querySelector('#vFb'); inp.focus();
      body.querySelector('#vHelp').onclick = () => { body.querySelector('#rHulp').hidden = !body.querySelector('#rHulp').hidden; T().SFX.tik(); };
      body.querySelector('#vTip').onclick = () => { body.querySelector('#vTipT').textContent = s.hint; };
      const norm = v => String(v).trim().replace(/\s/g, '').replace('€', '').replace(/\.(?=\d{2}$)/, ':').replace(',', '.');
      const check = () => { const v = norm(inp.value); if (!v) return; const right = typeof s.a === 'string' ? v === s.a || v === s.a.padStart(5, '0') : Math.abs(parseFloat(v) - s.a) < .001;
        if (right) { if (!tries) good++; D.getElementById('gScore').textContent = good; T().SFX.goed(); fb.innerHTML = `<b class="ok">Goed!</b> De som was ${s.som} = ${typeof s.a === 'number' ? s.a.toLocaleString('nl-NL') : s.a} ${s.u}.`; n++; R.to = setTimeout(next, 1800); }
        else { tries++; T().SFX.fout(); if (tries < 2) { fb.innerHTML = `<b>Nog niet.</b> ${s.hint}`; body.querySelector('#rHulp').hidden = false; inp.select(); } else { fb.innerHTML = `<b>Het antwoord is ${typeof s.a === 'number' ? s.a.toLocaleString('nl-NL') : s.a} ${s.u}.</b> De som was ${s.som}.`; n++; R.to = setTimeout(next, 3200); } } };
      body.querySelector('#vGo').onclick = check; inp.onkeydown = e => { if (e.key === 'Enter') check(); };
    };
    next();
  }

  /* ---------- Snelrekenen: automatiseren, snelheid telt pas als het goed gaat ---------- */
  function snel() {
    stop(); title.textContent = 'Snelrekenen'; stat.innerHTML = '';
    const SOORTEN = { tafels: 'Tafels', delen: 'Deelsommen', plusmin: 'Plus en min tot 100', mix: 'Alles door elkaar' };
    body.innerHTML = `<div class="gcat"><p class="gsub">Typ zo snel als je kunt het antwoord. Je tijd telt pas mee als je bijna alles goed hebt.</p><div class="gcats">${Object.entries(SOORTEN).map(([k, n]) => `<button class="gbtn alt" data-s="${k}">${n}</button>`).join('')}</div></div>`;
    body.querySelectorAll('[data-s]').forEach(b => b.onclick = () => snelRun(b.dataset.s));
  }
  function snelRun(soort) {
    stop(); run = { tw: [] }; const R = run; let good = 0, tot = 0, q = null, inp = '';
    const mk = () => { const s = soort === 'mix' ? pick(['tafels', 'delen', 'plusmin']) : soort; const a = 2 + rnd(9), b = 2 + rnd(9);
      if (s === 'tafels') return { t: `${a} × ${b}`, a: a * b }; if (s === 'delen') return { t: `${a * b} : ${a}`, a: b };
      const x = 10 + rnd(80), y = 1 + rnd(Math.min(x, 99 - x)); return rnd(2) ? { t: `${x} + ${y}`, a: x + y } : { t: `${x} − ${y}`, a: x - y }; };
    timerStat(60);
    body.innerHTML = `<div class="snel"><div class="gq" id="sQ"></div><div class="sin num" id="sIn">&nbsp;</div><div class="npad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, '✓'].map(k => `<button data-k="${k}">${k}</button>`).join('')}</div></div>`;
    const qEl = body.querySelector('#sQ'), iEl = body.querySelector('#sIn');
    const show = () => { q = mk(); inp = ''; qEl.textContent = q.t + ' ='; iEl.innerHTML = '&nbsp;'; };
    const press = k => { if (k === '⌫') inp = inp.slice(0, -1); else if (k === '✓') { if (!inp) return; tot++; if (+inp === q.a) { good++; score(good); T().SFX.goed(); flash('rgba(47,196,104,.45)'); } else { T().SFX.fout(); flash('rgba(255,90,54,.45)'); } show(); return; } else if (inp.length < 4) inp += k; iEl.textContent = inp || ' '; };
    body.querySelector('.npad').onclick = e => { const b = e.target.closest('button'); if (b) press(b.dataset.k); };
    const key = e => { if (!gm.classList.contains('on') || R.dead) { D.removeEventListener('keydown', key); return; } if (/^\d$/.test(e.key)) press(e.key); if (e.key === 'Backspace') press('⌫'); if (e.key === 'Enter') press('✓'); };
    D.addEventListener('keydown', key);
    show();
    startTimer(60, () => { D.removeEventListener('keydown', key); const pct = tot ? good / tot : 0; end('snel', 'Snelrekenen', pct >= .8 ? good : 0, pct >= .8 ? `sommen goed in 1 minuut (${Math.round(pct * 100)}% goed)` : `punten. Je had ${good} van de ${tot} goed. Eerst nauwkeurig, dan snel`); });
  }

  const GAMES = {
    dash: { vak: 'mix', naam: 'Kikkerdash', sub: 'Ren en spring. Rekenen en taal door elkaar', kleur: '#2FC468', play: dash_, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#fff" opacity=".5"/><path d="M8 44h44" stroke="#0E2A33" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 6"/><circle cx="24" cy="30" r="10" fill="#17964A"/><circle cx="20" cy="22" r="4" fill="#fff"/><circle cx="28" cy="22" r="4" fill="#fff"/><path d="M38 24h12M40 30h10M38 36h12" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>' },
    dictee: { vak: 'taal', naam: 'Dictee', sub: 'Luister en typ het woord', kleur: '#FFB3CF', play: dictee, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#fff" opacity=".5"/><path d="M14 24h8l10-8v28l-10-8h-8z" fill="#0E2A33"/><path d="M38 22a10 10 0 0 1 0 16M43 17a17 17 0 0 1 0 26" stroke="#0E2A33" stroke-width="3" fill="none" stroke-linecap="round"/></svg>' },
    ontleed: { vak: 'taal', naam: 'Ontleden', sub: 'Zoek de persoonsvorm en het onderwerp', kleur: '#B39DFF', play: ontleden, icon: '<svg class="gi" viewBox="0 0 60 60"><rect x="6" y="18" width="20" height="14" rx="4" fill="#fff"/><rect x="30" y="18" width="24" height="14" rx="4" fill="#FFC531"/><rect x="12" y="36" width="30" height="12" rx="4" fill="#fff" opacity=".7"/></svg>' },
    verhaal: { vak: 'rekenen', naam: 'Verhaaltjes­sommen', sub: 'Lees het verhaal en reken het uit', kleur: '#FFD27A', play: verhaaltjes, icon: '<svg class="gi" viewBox="0 0 60 60"><rect x="8" y="10" width="44" height="34" rx="6" fill="#fff"/><path d="M14 20h32M14 27h26M14 34h18" stroke="#0E2A33" stroke-width="3" stroke-linecap="round"/><circle cx="46" cy="44" r="10" fill="#17964A"/><text x="46" y="49" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="13" fill="#fff">=?</text></svg>' },
    snel: { vak: 'rekenen', naam: 'Snelrekenen', sub: 'Tafels en sommen op tijd', kleur: '#7EE2A3', play: snel, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="32" r="20" fill="#fff"/><path d="M30 18v14l9 6" stroke="#0E2A33" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="25" y="6" width="10" height="6" rx="2" fill="#0E2A33"/></svg>' },
    tafel: { vak: 'rekenen', naam: 'Tafelrace', sub: 'Spring naar het goede antwoord', kleur: '#FFC531', play: tafel, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#fff" opacity=".5"/><text x="30" y="40" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="28" fill="#0E2A33">7×8</text></svg>' },
    pizza: { vak: 'rekenen', naam: 'Breukenpizza', sub: 'Pak precies het goede deel', kleur: '#FF8A5B', play: pizza, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="#E0A04A"/><circle cx="30" cy="30" r="23" fill="#FFE3A3"/><path d="M30 30V7A23 23 0 0 1 53 30z" fill="#FF5A36"/><path d="M30 7v46M7 30h46" stroke="#C98A2B" stroke-width="2"/></svg>' },
    regen: { vak: 'taal', naam: 'Woordenregen', sub: 'd, t of dt? Kies snel, voor het woord valt', kleur: '#7EC8FF', play: regen, icon: '<svg class="gi" viewBox="0 0 60 60"><rect x="6" y="14" width="48" height="24" rx="10" fill="#fff"/><text x="30" y="32" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="15" fill="#FF5A36">wor_</text><path d="M14 48q8-6 16 0t16 0" stroke="#fff" stroke-width="3" fill="none"/></svg>' },
    vlieg: { vak: 'pauze', naam: 'Vliegen vangen', sub: 'Geen sommen. Even pauze', kleur: '#8EE6A8', play: () => { gm.classList.remove('on'); T().openMini(); }, icon: '<svg class="gi" viewBox="0 0 60 60"><ellipse cx="22" cy="22" rx="11" ry="7" fill="#fff" opacity=".9"/><ellipse cx="38" cy="22" rx="11" ry="7" fill="#fff" opacity=".9"/><ellipse cx="30" cy="34" rx="12" ry="11" fill="#0E2A33"/></svg>' }
  };

  function picker() {
    stop(); title.textContent = 'Spellen'; stat.innerHTML = '';
    const tile = ([k, g]) => `<button data-g="${k}" style="background:${g.kleur}"><span class="gtop">${g.icon}${k !== 'vlieg' && rec(k) ? `<span class="rec">Record ${rec(k)}</span>` : ''}</span><b>${g.naam}</b><small>${g.sub}</small></button>`;
    const sec = (t, v) => { const l = Object.entries(GAMES).filter(([k, g]) => v.includes(g.vak)); return l.length ? `<h3 class="gsec">${t}</h3><div class="gpick">${l.map(tile).join('')}</div>` : ''; };
    body.innerHTML = '<div class="gwrap"><p class="gintro">Kies een spel. Onder elke naam staat wat je doet.</p><label class="gcalm"><input type="checkbox" id="gCalm"' + (calm() ? ' checked' : '') + '><span><b>Rustig aan</b> Langzamer en twee keer zo veel tijd</span></label>' + sec('Rekenen', ['rekenen']) + sec('Taal', ['taal']) + sec('Door elkaar en pauze', ['mix', 'pauze']) + '</div>';
    G() && !reduce && G().from(body.querySelectorAll('.gpick button'), { y: 16, opacity: 0, duration: .3, stagger: .04, ease: 'power2.out', clearProps: 'transform,opacity' });
    body.querySelector('#gCalm').onchange = e => { try { localStorage.setItem('tk-rustig', e.target.checked ? '1' : '0'); } catch (x) {} T().SFX.tik(); };
    body.querySelector('.gwrap').onclick = e => { const b = e.target.closest('.gpick button'); if (b) { T().SFX.tik(); GAMES[b.dataset.g].play(); } };
  }

  window.TKGames = { words: () => Object.values(DICTEE).flat(), open: () => { gm.classList.add('on'); picker(); }, close: () => { stop(); gm.classList.remove('on'); } };
})();
