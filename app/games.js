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
.gm .gtop h2{font:800 22px/1.1 "Baloo 2";margin:0;flex:1;min-width:0;white-space:nowrap}
@media (max-width:430px){.gm .gtop{gap:6px;padding-left:12px;padding-right:12px}.gm .gtop h2{font-size:17px}.gm .gst{gap:5px}}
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

.kd2{position:relative;width:100%;max-width:900px;height:min(calc(100dvh - 150px),680px);min-height:360px;border-radius:24px;overflow:hidden;touch-action:none;cursor:pointer;user-select:none;-webkit-user-select:none;background:#0B4A57;box-shadow:0 8px 0 rgba(0,0,0,.18)}.kd2 canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.kdq2{position:absolute;left:10px;right:10px;top:10px;z-index:3;min-height:54px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:rgba(7,40,50,.72);border-radius:18px;padding:8px 14px;font:800 clamp(22px,5.6vw,32px)/1.15 "Baloo 2";pointer-events:none;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.kdq2:empty{display:none}.kdq2 small{font:800 15px Nunito;color:#FFE08A;margin-top:2px}.kdq2 .ok{color:#8EE6A8}.kdq2 .ok2{color:#8EE6A8}
.kdjoy{position:absolute;left:16px;bottom:14px;width:112px;height:112px;border-radius:50%;background:rgba(255,255,255,.16);border:3px solid rgba(255,255,255,.4);z-index:3;display:none;touch-action:none}.kdjoy i{position:absolute;left:50%;top:50%;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:rgba(255,255,255,.85);box-shadow:0 4px 0 rgba(0,0,0,.25);pointer-events:none}.kdjoy::before{content:'';position:absolute;inset:0;border-radius:50%;background:radial-gradient(transparent 55%,rgba(255,255,255,.08) 56%)}.kdjump{position:absolute;right:18px;bottom:20px;width:88px;height:88px;border-radius:50%;border:3px solid rgba(255,255,255,.5);background:rgba(255,197,49,.9);color:#3B2A00;font:800 17px 'Baloo 2',Nunito,sans-serif;z-index:3;display:none;box-shadow:0 5px 0 rgba(0,0,0,.28);touch-action:none}.kdjump:active{transform:translateY(3px);box-shadow:0 2px 0 rgba(0,0,0,.28)}.kdstart{font:800 30px 'Baloo 2',Nunito,sans-serif;background:#FFC531;color:#3B2A00;border:0;border-radius:20px;padding:14px 56px;box-shadow:0 6px 0 #C99300;margin:6px 0 10px;cursor:pointer;animation:kdpulse 1.6s ease-in-out infinite}.kdstart:active{transform:translateY(4px);box-shadow:0 2px 0 #C99300}@keyframes kdpulse{50%{transform:scale(1.05)}}.kdgo{position:absolute;inset:0;z-index:4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:rgba(7,40,50,.7);text-align:center;padding:20px}.kdgo b{font:800 clamp(28px,7vw,40px) "Baloo 2";margin-bottom:4px}.kdgo span{font:800 17px Nunito;opacity:.95}.kdtmp{display:flex;gap:6px;margin-top:10px}.kdtmp button{font:800 15px Nunito;color:#fff;background:rgba(255,255,255,.14);border:2px solid rgba(255,255,255,.35);border-radius:999px;padding:8px 14px;min-height:40px}.kdtmp button[aria-pressed=true]{background:#FFC531;color:#2A1B00;border-color:#FFC531}.kdgo small{font:700 14px Nunito;opacity:.8;margin-top:8px;max-width:30ch}
.kdhow{display:flex;gap:22px;margin:2px 0 6px;color:#fff;font:800 16px Nunito}.kdhow span{display:flex;align-items:center;gap:8px}.hj{display:inline-block;width:34px;height:34px;border-radius:50%;border:3px solid rgba(255,255,255,.6);position:relative;box-sizing:border-box}.hj::after{content:'';position:absolute;inset:6px;border-radius:50%;background:#fff}.hb{display:inline-block;width:34px;height:34px;border-radius:50%;background:#FFC531;box-shadow:0 3px 0 #C99300}.kdmore{margin-top:10px;max-width:380px;color:#fff;font-weight:700;font-size:14px}.kdmore summary{cursor:pointer;opacity:.85;text-decoration:underline;list-style:none;min-height:36px;display:flex;align-items:center;justify-content:center}.kdmore summary::-webkit-details-marker{display:none}.kdmore span{display:block;margin-top:4px}.kdmore small{display:block;margin-top:8px;opacity:.85}.kdleg{display:flex;align-items:flex-end;gap:10px;height:54px;margin:0 0 8px}.kdleg i{width:46px;border-radius:14px;background:#fff;box-shadow:0 4px 0 rgba(0,0,0,.2)}.kdleg i:nth-child(1){height:14px}.kdleg i:nth-child(2){height:30px}.kdleg i:nth-child(3){height:48px}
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

/* gedeelde spellaag: zelfde sfeer als Kikkerdash */
.gm{background:radial-gradient(120% 70% at 50% 0%,#1290A0 0%,#0B4A57 55%,#08343E 100%)}
.gm::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(70px 24px at 10% 90%,rgba(47,196,104,.34),transparent 72%),radial-gradient(90px 28px at 86% 94%,rgba(47,196,104,.28),transparent 72%),radial-gradient(54px 18px at 64% 82%,rgba(255,255,255,.07),transparent 72%),radial-gradient(60px 20px at 24% 70%,rgba(255,255,255,.05),transparent 72%)}
.gm .gtop{position:relative;z-index:1}
.gm .gst span{background:rgba(7,40,50,.6);box-shadow:inset 0 0 0 2px rgba(255,255,255,.1);padding:6px 13px}
#gScore::before{content:"\\2605";color:#FFC531;margin-right:6px}
#gTime::before{content:"";display:inline-block;width:14px;height:14px;margin-right:6px;vertical-align:-2px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='3' stroke-linecap='round'%3E%3Ccircle cx='12' cy='13' r='8'/%3E%3Cpath d='M12 9v4l3 2M9 3h6'/%3E%3C/svg%3E") center/contain no-repeat}
.gm .gbody{z-index:1}
.gintroc{text-align:center;max-width:420px;width:100%;animation:gpop .35s cubic-bezier(.2,1.4,.4,1)}
.gintroc .gi{width:96px;height:96px;filter:drop-shadow(0 6px 0 rgba(0,0,0,.18))}
.gintroc h3{font:800 34px "Baloo 2";margin:8px 0 2px}.gintroc p{font:700 17px/1.4 Nunito;margin:0 0 16px;opacity:.92}
.gintroc .grec{display:inline-block;background:rgba(7,40,50,.6);border-radius:999px;padding:4px 12px;font:800 14px Nunito;margin-bottom:12px}
@keyframes gpop{from{opacity:0;transform:scale(.88) translateY(14px)}}
.gstars{display:flex;justify-content:center;gap:8px;margin:2px 0 4px}.gstars svg{width:54px;height:54px;filter:drop-shadow(0 4px 0 rgba(0,0,0,.2))}.gstars .st path{fill:rgba(255,255,255,.18)}.gstars .st.on path{fill:#FFC531}
.gstreak{position:absolute;left:50%;top:64px;z-index:5;transform:translateX(-50%);pointer-events:none;background:#FFC531;color:#3A2A00;font:800 18px "Baloo 2";padding:4px 14px;border-radius:999px;box-shadow:0 4px 0 #C99300;animation:gpop .3s cubic-bezier(.2,1.4,.4,1)}
.gburst{position:absolute;left:50%;top:46%;z-index:5;pointer-events:none}.gburst i{position:absolute;width:9px;height:9px;border-radius:50%;animation:gb .75s cubic-bezier(.2,.8,.3,1) forwards}
@keyframes gb{from{transform:translate(0,0) scale(1)}to{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}
.gpad:active svg{transform:translateY(3px)}.gpad svg{transition:transform .1s}
@media (prefers-reduced-motion:reduce){.gintroc,.gstreak{animation:none}.gburst{display:none}}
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
  let streak = 0, lastN = 0;
  const hideStreak = () => { const o = gm.querySelector('.gstreak'); if (o) o.remove(); };
  const burst = () => { if (reduce) return; const b = D.createElement('div'); b.className = 'gburst'; const cl = ['#FFC531', '#2FC468', '#fff', '#7EC8FF', '#FF8AB8']; for (let i = 0; i < 12; i++) { const e = D.createElement('i'), a = (i / 12) * 6.283 + Math.random() * .4, d = 60 + Math.random() * 70; e.style.background = cl[i % 5]; e.style.setProperty('--dx', Math.cos(a) * d + 'px'); e.style.setProperty('--dy', Math.sin(a) * d + 'px'); b.appendChild(e); } gm.appendChild(b); setTimeout(() => b.remove(), 800); };
  const flash = c => { if (c === '#FF5A36') { streak = 0; hideStreak(); } const f = gm.querySelector('#gFlash'); f.style.background = c; G() && !reduce ? G().fromTo(f, { opacity: .35 }, { opacity: 0, duration: .4 }) : 0; };
  const prof = () => T().P();
  const rec = k => ((prof() || {}).games || {})[k] || 0;
  const setRec = (k, v) => { const p = prof(); if (!p) return false; p.games = p.games || {}; p.gameDay = Date.now(); const nw = v > (p.games[k] || 0); if (nw) p.games[k] = v; T().save(); return nw; };
  const timerStat = (sec, extra = '') => { streak = 0; lastN = 0; hideStreak(); stat.innerHTML = `<span id="gScore">0</span><span id="gTime">${sec}</span>${extra}`; };
  const calm = () => { try { return localStorage.getItem('tk-rustig') === '1'; } catch (e) { return false; } };
  const startTimer = (sec, onEnd) => { if (calm()) sec *= 2; run.left = sec; run.timer = setInterval(() => { if (!run) return; run.left--; const t = D.getElementById('gTime'); if (t) t.textContent = run.left; if (run.left <= 0) { clearInterval(run.timer); onEnd(); } }, 1000); };
  const score = n => { if (n > lastN) { streak++; burst(); if (streak >= 3) { hideStreak(); const c = D.createElement('div'); c.className = 'gstreak'; c.textContent = 'Reeks van ' + streak; gm.appendChild(c); } } lastN = n; const s = D.getElementById('gScore'); if (s) { s.textContent = n; G() && !reduce && G().fromTo(s, { scale: 1.4 }, { scale: 1, duration: .3, ease: 'back.out(3)' }); } };

  function end(key, name, n, unit) {
    const old = rec(key), nw = setRec(key, n); stop(); stat.innerHTML = ''; hideStreak(); const stars = !n ? 0 : nw ? 3 : n >= old * .7 ? 2 : 1;
    const p = prof();
    body.innerHTML = `<div class="gend">${T().frog(p ? p.c : '#17964A', 120, n ? 'blij' : 'oei', p ? p.outfit || '' : '')}<div class="gstars">${[0, 1, 2].map(i => `<svg class="st${i < stars ? ' on' : ''}" viewBox="0 0 24 24"><path d="M12 1.8l3 6.4 7 .8-5.2 4.8 1.4 6.9L12 17.2 5.8 20.7l1.4-6.9L2 8.999l7-.8z"/></svg>`).join('')}</div><h3>${nw && n ? 'Nieuw record!' : n ? 'Goed gedaan!' : 'Volgende keer beter'}</h3><p>${n} ${unit}. Je record is ${Math.max(n, rec(key))}.</p><button class="gbtn" id="gAgain">Nog een keer</button><button class="gbtn alt" id="gBack">Ander spel</button></div>`;
    if (nw && n) T().SFX.level(); else T().SFX.goed();
    if (G() && !reduce) G().from(body.querySelectorAll('.gstars svg.on'), { scale: 0, rotation: -40, duration: .5, stagger: .18, delay: .2, ease: 'back.out(3)', onStart() { try { T().SFX.munt(); } catch (e) {} } });
    const f = body.querySelector('.fk'); f && window.Kikker && (n ? Kikker.hop(f) : Kikker.wobble(f));
    body.querySelector('#gAgain').onclick = () => GAMES[key].play(true);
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

  /* ---------- Kikkerdash: ren door de vijver, spring naar het goede antwoord ----------
     Op de grond kies je het onderste antwoord, met 1 sprong het middelste, met 2 sprongen het bovenste.
     Riet en stenen zijn om overheen te springen (struikelen kost geen hartje). Vliegjes zijn bonus: 10 vliegjes = een hartje erbij.
     Elke vraag komt per dag maar 1 keer voor, en het goede antwoord staat nooit 3 keer op dezelfde hoogte. */
  const KD = {
    lid: [['de', 'school tafel stoel fiets boom bloem kat hond vis deur lamp klok straat auto trein vrouw man jas broek tas pen taart soep appel banaan zon maan ster regen sneeuw zee rivier berg stad tuin keuken kamer vogel koe bal fles kast bank kaas melk juf trui sok mand taart wolk brug']
      , ['het', 'huis boek raam bed water brood kind paard schaap varken konijn dier licht geld meisje jongetje weer kleed dak hoofd been oog oor hart haar vlees ijs zout zand gras blad land dorp plein station gebouw nummer gezin feest spel speelgoed fruit ei eiland mes glas bos park lied']],
    mv: [['fiets', 'fietsen', 'fietsens', 'fietsjes'], ['auto', "auto's", 'autos', 'autoos'], ['baby', "baby's", 'babies', 'babys'], ['foto', "foto's", 'fotos', 'fotoos'], ['kind', 'kinderen', 'kinders', 'kinden'], ['ei', 'eieren', 'eien', 'eiers'], ['blad', 'bladeren', 'bladen', 'bladers'], ['stad', 'steden', 'stads', 'stadden'], ['schip', 'schepen', 'schippen', 'schips'], ['lied', 'liederen', 'lieden', 'liedjes'], ['dag', 'dagen', 'daggen', 'dags'], ['jas', 'jassen', 'jasen', 'jassens'], ['bal', 'ballen', 'balen', 'bals'], ['boom', 'bomen', 'boomen', 'boommen'], ['maan', 'manen', 'maanen', 'mannen'], ['raam', 'ramen', 'raamen', 'rammen'], ['tafel', 'tafels', 'tafelen', 'tafelles'], ['lepel', 'lepels', 'lepelen', 'leppels'], ['opa', "opa's", 'opas', 'opaas'], ['paraplu', "paraplu's", 'paraplus', 'paraplues'], ['zebra', "zebra's", 'zebras', 'zebraas'], ['weg', 'wegen', 'weggen', 'wegs'], ['hoed', 'hoeden', 'hoeds', 'hoedden'], ['les', 'lessen', 'lesen', 'lessens'], ['tas', 'tassen', 'tasen', 'tassens'], ['kip', 'kippen', 'kipen', 'kipjes']],
    vk: [['boom', 'boompje', 'boomtje', 'boometje'], ['ring', 'ringetje', 'ringje', 'ringtje'], ['raam', 'raampje', 'raamtje', 'raametje'], ['bloem', 'bloemetje', 'bloempje', 'bloemtje'], ['koning', 'koninkje', 'koningje', 'koningetje'], ['stoel', 'stoeltje', 'stoelje', 'stoelpje'], ['pen', 'pennetje', 'penje', 'pentje'], ['bal', 'balletje', 'baltje', 'balje'], ['kam', 'kammetje', 'kampje', 'kamtje'], ['huis', 'huisje', 'huistje', 'huisetje'], ['bed', 'bedje', 'bedtje', 'bedetje'], ['mand', 'mandje', 'mandtje', 'mandetje'], ['hand', 'handje', 'handtje', 'handetje'], ['zon', 'zonnetje', 'zonje', 'zontje'], ['wiel', 'wieltje', 'wielje', 'wielpje'], ['jas', 'jasje', 'jastje', 'jasetje'], ['tak', 'takje', 'taktje', 'takkie'], ['appel', 'appeltje', 'appelje', 'appelpje'], ['vogel', 'vogeltje', 'vogelje', 'vogelpje'], ['kar', 'karretje', 'karje', 'kartje']],
    tg: [['snel', 'langzaam', 'vlug', 'rustig'], ['groot', 'klein', 'lang', 'dik'], ['warm', 'koud', 'heet', 'lauw'], ['binnen', 'buiten', 'onder', 'boven'], ['dag', 'nacht', 'avond', 'ochtend'], ['blij', 'verdrietig', 'boos', 'bang'], ['dik', 'dun', 'zwaar', 'breed'], ['lang', 'kort', 'smal', 'groot'], ['open', 'dicht', 'leeg', 'vol'], ['sterk', 'zwak', 'snel', 'stil'], ['vol', 'leeg', 'zwaar', 'groot'], ['rijk', 'arm', 'gelukkig', 'dom'], ['hoog', 'laag', 'kort', 'smal'], ['vroeg', 'laat', 'snel', 'traag'], ['nat', 'droog', 'koud', 'vies'], ['schoon', 'vuil', 'nat', 'klein'], ['zacht', 'hard', 'groot', 'warm'], ['moedig', 'bang', 'sterk', 'boos'], ['winnen', 'verliezen', 'spelen', 'vallen'], ['gooien', 'vangen', 'rennen', 'kijken']],
    sy: [['mooi', 'fraai', 'lelijk', 'groot'], ['snel', 'vlug', 'traag', 'zacht'], ['boos', 'kwaad', 'blij', 'moe'], ['huilen', 'wenen', 'lachen', 'zingen'], ['praten', 'spreken', 'zwijgen', 'kijken'], ['bang', 'angstig', 'boos', 'moe'], ['rennen', 'hollen', 'lopen', 'zitten'], ['begin', 'start', 'einde', 'midden'], ['kleren', 'kledij', 'schoenen', 'tassen'], ['dom', 'onnozel', 'slim', 'trots']],
    stam: [['wor', 'd'], ['vin', 'd'], ['hou', 'd'], ['rij', 'd'], ['antwoor', 'd'], ['bran', 'd'], ['bie', 'd'], ['laa', 'd'], ['bin', 'd'], ['zi', 't'], ['ee', 't'], ['bij', 't']]
  };
  const kdSeenDay = () => { const p = prof(); if (!p) return new Set(); const d = new Date().toDateString(); if (!p.kdSeen || p.kdSeen.d !== d) p.kdSeen = { d, k: [] }; return new Set(p.kdSeen.k); };
  const kdSave = set => { const p = prof(); if (!p) return; p.kdSeen = { d: new Date().toDateString(), k: [...set].slice(-1500) }; T().save(); };
  const three = (ok, w) => { const s = new Set([ok]); w.forEach(x => { x = String(x); if (s.size < 3 && x !== ok) s.add(x); }); let k = 1; while (s.size < 3) s.add(String(+ok + k++)); return [...s]; };
  const near = (n, d = 1) => { const w = new Set(); [1, -1, 2, -2, 10, -10, 3].forEach(k => { if (n + k * d > 0) w.add(n + k * d); }); return shuf([...w]).slice(0, 4); };
  const KDGEN = {
    tafel(l) { const hi = l >= 3 ? 12 : 10, a = 2 + rnd(hi - 1), b = 2 + rnd(hi - 1), ok = a * b; return { q: `${a} × ${b}`, o: three(String(ok), [ok + a, ok - a, ok + b, ok - b, ok + 10, ok - 10]), ok: String(ok), key: `t${Math.min(a, b)}x${Math.max(a, b)}` }; },
    delen(l) { const a = 2 + rnd(l >= 3 ? 11 : 9), b = 2 + rnd(l >= 3 ? 11 : 9), p = a * b; return { q: `${p} : ${a}`, o: three(String(b), [b + 1, b - 1, b + 2, a, b + 10].filter(x => x > 0)), ok: String(b), key: `d${p}:${a}` }; },
    plus(l) { const big = l >= 2, a = big ? 120 + rnd(780) : 12 + rnd(88), b = big ? 110 + rnd(700) : 11 + rnd(70), ok = a + b; return { q: `${a} + ${b}`, o: three(String(ok), [ok + 10, ok - 10, ok + 100, ok - 100, ok + 1, ok - 1]), ok: String(ok), key: `p${a}+${b}` }; },
    min(l) { const big = l >= 2, a = big ? 400 + rnd(580) : 40 + rnd(60), b = big ? 110 + rnd(280) : 11 + rnd(30), ok = a - b; return { q: `${a} − ${b}`, o: three(String(ok), [ok + 10, ok - 10, ok + 100, ok - 100, ok + 1, ok - 1, a + b]), ok: String(ok), key: `m${a}-${b}` }; },
    dubbel() { const a = 14 + rnd(180), half = rnd(2); const q = half ? `De helft van ${a * 2}` : `Het dubbele van ${a}`, ok = half ? a : a * 2; return { q, o: three(String(ok), near(ok, half ? 2 : 4)), ok: String(ok), key: `h${half}${a}` }; },
    afronden() { const n = 100 + rnd(890), tien = rnd(2), ok = tien ? Math.round(n / 10) * 10 : Math.round(n / 100) * 100; if (n % 10 === 5 && tien) return KDGEN.afronden(); return { q: `Rond af op ${tien ? 'tientallen' : 'honderdtallen'}: ${n}`, o: three(String(ok), [ok + (tien ? 10 : 100), ok - (tien ? 10 : 100), n]), ok: String(ok), key: `a${tien}${n}` }; },
    procent() { const pct = [10, 25, 50, 20][rnd(4)], base = pct === 25 ? 4 * (2 + rnd(24)) : pct === 20 ? 5 * (2 + rnd(20)) : 10 * (2 + rnd(30)), ok = base * pct / 100; return { q: `${pct}% van ${base}`, o: three(String(ok), [ok * 2, ok / 2 === Math.floor(ok / 2) ? ok / 2 : ok + 1, base - ok, ok + 5, ok + 10].filter(x => x > 0)), ok: String(ok), key: `%${pct}v${base}` }; },
    breuk() { const d = [2, 4, 5, 10][rnd(4)], n = 1 + rnd(d - 1), m = d * (1 + rnd(5)), ok = m / d * n; return { q: `${n}/${d} van ${m}`, o: three(String(ok), [m / d, ok + m / d, m - ok, ok + 1, ok * 2]), ok: String(ok), key: `b${n}/${d}v${m}` }; },
    kwadraat() { const a = 3 + rnd(10); return { q: `${a} × ${a}`, o: three(String(a * a), [a * a + a, a * a - a, a * (a + 1), a * 2]), ok: String(a * a), key: `k${a}` }; },
    dt() { const [s, e] = KD.stam[rnd(KD.stam.length)], sub = ['ik', 'hij', 'zij', 'het meisje', 'jij', 'de man'][rnd(6)], inv = rnd(4) === 0; let ok = e === 'd' ? ((inv || sub === 'ik') ? 'd' : 'dt') : 't'; const q = inv ? `${s}… jij?` : `${sub} ${s}…`; return { q, o: ['d', 't', 'dt'], ok, key: `dt${q}` }; },
    eij() { const L = rnd(2) ? EIJ : AUOU; const [w, a, full] = L[rnd(L.length)]; const pair = a === 'ei' || a === 'ij' ? ['ei', 'ij'] : ['au', 'ou']; const o = pair.map(x => dash(w, x)); return { q: 'Welk woord is goed?', o, ok: full, key: `eij${full}` }; },
    lid() { const de = rnd(2), l = KD.lid[de][1].split(' '), w = l[rnd(l.length)]; return { q: `___ ${w}`, o: ['de', 'het'], ok: KD.lid[de][0], key: `lid${w}` }; },
    mv() { const [s, ok, a, b] = KD.mv[rnd(KD.mv.length)]; return { q: `Meervoud van "${s}"`, o: three(ok, [a, b]), ok, key: `mv${s}` }; },
    vk() { const [s, ok, a, b] = KD.vk[rnd(KD.vk.length)]; return { q: `Verkleinwoord van "${s}"`, o: three(ok, [a, b]), ok, key: `vk${s}` }; },
    tg() { const [w, ok, a, b] = KD.tg[rnd(KD.tg.length)]; return { q: `Het tegenovergestelde van "${w}"`, o: three(ok, [a, b]), ok, key: `tg${w}` }; },
    sy() { const [w, ok, a, b] = KD.sy[rnd(KD.sy.length)]; return { q: `Bijna hetzelfde als "${w}"`, o: three(ok, [a, b]), ok, key: `sy${w}` }; },
    soort() { const zin = ZINNEN[rnd(ZINNEN.length)], soort = ['zn', 'ww', 'bn'][rnd(3)], goed = zin.filter(x => x.s === soort); if (!goed.length) return KDGEN.soort(); const fout = shuf(zin.filter(x => x.s !== soort && x.s !== 'lw')).slice(0, 2).map(x => x.t); if (fout.length < 2) return KDGEN.soort(); const g = goed[rnd(goed.length)].t; return { q: zin.map(x => x.t).join(' '), sub: `Pak het ${SOORT[soort]}`, o: [g, ...fout], ok: null, okSet: goed.map(x => x.t), key: `s${soort}${zin.map(x => x.t).join('')}`, sent: zin.map(x => x.t).join(' ') }; }
  };
  const KDREK = ['tafel', 'delen', 'plus', 'min', 'dubbel', 'afronden', 'procent', 'breuk', 'kwadraat'], KDTAAL = ['dt', 'eij', 'lid', 'mv', 'vk', 'tg', 'sy', 'soort'];
  function kdQuestion(l, seen, hist) {
    for (let tr = 0; tr < 40; tr++) {
      const rekenen = rnd(2) === 0, pool = rekenen ? KDREK.slice(0, l < 1 ? 3 : l < 2 ? 5 : l < 3 ? 7 : 9) : KDTAAL;
      let t = pool[rnd(pool.length)]; if (hist.length >= 2 && hist[hist.length - 1] === t && hist[hist.length - 2] === t) continue;
      let it; try { it = KDGEN[t](l); } catch (e) { continue; } if (!it || !it.q) continue;
      if (seen.has(it.key) && tr < 38) continue;
      it.t = t; return it;
    }
    return KDGEN.tafel(l);
  }
  const hexRgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const mixc = (a, b, k) => { const x = hexRgb(a), y = hexRgb(b); return 'rgb(' + x.map((v, i) => Math.round(v + (y[i] - v) * k)).join(',') + ')'; };
  const KDPAL = [
    { top: '#3FB8D4', bot: '#C8F0F4', h1: '#2C9C7C', h2: '#1B7A63', gr: '#17964A', gt: '#2FC468', wa: '#0B4A57', sun: '#FFD54A' },
    { top: '#7A56C4', bot: '#FFA574', h1: '#5A3F9C', h2: '#3E2D78', gr: '#157A42', gt: '#26A857', wa: '#1B2D5C', sun: '#FF7A5A' },
    { top: '#0A1A3C', bot: '#24518A', h1: '#16345E', h2: '#0F2748', gr: '#0F5A34', gt: '#1A8A4B', wa: '#071D33', sun: '#E6EEF7' },
    { top: '#FF8FA3', bot: '#FFE1A8', h1: '#B8688C', h2: '#8E4B73', gr: '#1A8A48', gt: '#33B866', wa: '#2A3F6E', sun: '#FFB347' }];

  function dash_() {
    stop(); title.textContent = 'Kikkerdash'; run = { tw: [] }; const R = run;
    stat.innerHTML = '<span id="gScore">0</span><span id="gFl" title="Vliegjes"><svg width="18" height="14" viewBox="0 0 40 30" style="vertical-align:-1px"><ellipse cx="13" cy="9" rx="9" ry="6" fill="#DDF3FF"/><ellipse cx="27" cy="9" rx="9" ry="6" fill="#DDF3FF"/><ellipse cx="20" cy="18" rx="9" ry="8" fill="#fff"/></svg> <b id="gFlN">0</b></span><span id="gLives">♥♥♥</span>';
    body.innerHTML = '<div class="kd2" id="kd"><canvas id="kdc" aria-label="Kikkerdash spel"></canvas><div class="kdq2" id="kdq"></div><div class="kdjoy" id="kdjoy" aria-label="Joystick"><i></i></div><button class="kdjump" id="kdjump" aria-label="Spring">Spring</button><div class="kdgo" id="kdgo"><b>Kikkerdash</b><button class="kdstart" id="kdstart" type="button">Start</button><div class="kdhow"><span><i class="hj"></i>Lopen</span><span><i class="hb"></i>Springen</span></div><div class="kdtmp" id="kdtmp"><button data-t="r">Rustig</button><button data-t="n">Normaal</button><button data-t="s">Snel</button></div><details class="kdmore" id="kdmore"><summary>Hoe werkt het?</summary><span>Op de grond: onderste antwoord</span><span>1 sprong: middelste antwoord</span><span>2 sprongen: bovenste antwoord</span><small>Spring over hindernissen en wespen. Vang vliegjes voor een extra hartje. Gouden vuurvlieg: extra hartje, magneet trekt vliegjes aan, klok vertraagt.</small></details></div></div>';
    const kd = body.querySelector('#kd'), cv = body.querySelector('#kdc'), qEl = body.querySelector('#kdq'), goEl = body.querySelector('#kdgo'), ctx = cv.getContext('2d');
    const p = prof(), seen = kdSeenDay(), hist = [], zoneHist = [], calmM = calm(), SEAS = (window.TKSeason && TKSeason.now) ? TKSeason.now() : null;
    const ZY = [0, 126, 240], FR = 24, FRH = 17, GR = 1500, V1 = 700, V2 = 720; let FX = 78; /* zweviger: lager zwaartekracht, grotere dubbele sprong, ruimere botsing */
    let W = 0, H = 0, S = 1, gy = 0, dpr = 1, sw = 430;
    const size = () => { dpr = Math.min(2, window.devicePixelRatio || 1); W = kd.clientWidth; H = kd.clientHeight; cv.width = W * dpr; cv.height = H * dpr; S = Math.min(H / 460, W / 430); sw = W / S; gy = H * .8 / S; };
    size(); const ro = window.ResizeObserver ? new ResizeObserver(size) : null; ro && ro.observe(kd);
    const imgs = {}; const frogImg = mood => { if (imgs[mood]) return imgs[mood]; const svg = T().frog(p ? p.c : '#17964A', 160, mood, p ? p.outfit || '' : '').replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '); const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); return imgs[mood] = im; };
    frogImg('blij'); frogImg('oei');
    const st = { score: 0, lives: 3, fl: 0, lvl: 0, dist: 0, speed: 0, started: false, dead: false, t: 0, phase: 0, phaseK: 1, prevPhase: 0, yoff: 0, vy: 0, jumps: 0, spin: 0, squash: 0, hurt: 0, buf: 0, mood: 'blij', moodT: 0, shake: 0, flash: 0, mag: 0, slow: 0 };
    let obs = [], flies = [], gates = [], parts = [], pops = [], lastGateX = 0, bag = [], quiet = 0;
    /* start rustig en word steeds sneller; bij een fout zakt het tempo even terug */ st.ramp = 0; const tempoK = () => { try { return { r: .8, n: 1, s: 1.25 }[localStorage.getItem('tk-kdtempo') || 'n'] || 1; } catch (e) { return 1; } };
    const baseSpeed = () => calmM ? 45 : 60, speedNow = () => Math.min(baseSpeed() + st.ramp * (calmM ? 1.6 : 2.6), calmM ? 150 : 260) * tempoK() * (st.slow > 0 ? .65 : 1);
    const scr = x => 78 + (x - st.dist); /* wereld staat vast, ook als de kikker loopt */
    const addPart = (x, y, n, col, o = {}) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = (o.v || 160) * (.4 + Math.random()); parts.push({ x, y, vx: Math.cos(a) * v + (o.vx || 0), vy: Math.sin(a) * v - (o.up || 0), life: 0, max: (o.life || .6) * (.6 + Math.random() * .8), c: Array.isArray(col) ? col[rnd(col.length)] : col, s: (o.s || 4) * (.6 + Math.random() * .8), sq: o.sq, g: o.g == null ? 500 : o.g }); } };
    const pop = (x, y, text, col = '#FFE08A') => pops.push({ x, y, text, col, t: 0 });
    const zoneBag = n => { if (!bag.length) bag = shuf([0, 1, 2]); let z = bag.pop(); if (z >= n) z = rnd(n); const l = zoneHist.length; if (l >= 2 && zoneHist[l - 1] === z && zoneHist[l - 2] === z) z = (z + 1 + rnd(n - 1)) % n; zoneHist.push(z); return z; };
    // een nieuwe vraag met poort, vooraf wat obstakels
    const newGate = () => {
      const q = kdQuestion(st.lvl, seen, hist); hist.push(q.t); seen.add(q.key); if (seen.size % 4 === 0) kdSave(seen);
      const n = q.o.length, zOk = zoneBag(n); let opts;
      if (q.okSet) { const g = q.o.filter(x => q.okSet.includes(x)), bad = q.o.filter(x => !q.okSet.includes(x)); opts = new Array(n).fill(null); opts[zOk] = g[0]; let bi = 0; for (let i = 0; i < n; i++) if (i !== zOk) opts[i] = bad[bi++] || '?'; }
      else { const wr = shuf(q.o.filter(x => x !== q.ok)); opts = new Array(n); opts[zOk] = q.ok; let k = 0; for (let i = 0; i < n; i++) if (i !== zOk) opts[i] = wr[k++]; }
      ctx.font = '800 22px "Baloo 2",Nunito,sans-serif'; const wd = opts.map(t => Math.max(64, ctx.measureText(t).width + 30));
      const sp = speedNow(), prev = lastGateX, gx = Math.max(prev ? Math.max(prev + sp * 7, st.dist + sp * 6.5) : st.dist + sp * 4.5, st.dist + sw - 78 + Math.max(...wd) * 1.3 + 60); /* poort staat al klaar buiten beeld */ /* ruim: ongeveer 7 seconden om de vraag te lezen en na te denken */
      const g = { x: gx, q, opts, zOk, wd, done: false, res: null };
      gates.push(g);
      // obstakels tussen de vorige poort en deze, met vliegjes in een boog erboven
      let x = Math.max(prev + sp * 1.3, st.dist + sp * 1.5, st.dist + sw - 78 + 50); const end = gx - sp * 3.2 /* leesstrook: vlak voor de vraag geen hindernissen */, kinds = SEAS && ['kerst', 'winter', 'sinterklaas', 'driekoningen', 'nieuwjaar'].includes(SEAS.id) ? 'den' : SEAS && ['halloween', 'herfst', 'sintmaarten'].includes(SEAS.id) ? 'pompoen' : SEAS && SEAS.id === 'pasen' ? 'ei' : 'riet';
      const neutral = snow ? ['stronk', 'steen', 'plas', 'sneeuwpop'] : ['stronk', 'steen', 'plas'], maxN = st.ramp < 3 ? 1 : [0, 1, 1, 2][rnd(4)];
      let cnt = 0; while (x < end && cnt < maxN) { if (st.ramp >= 3 && Math.random() < .18) { flies.push({ x: x + 10, y: 40, kind: 'wesp', got: false, ph: Math.random() * 6 }); x += sp * (1.6 + Math.random() * .8); cnt++; continue; } const seas = Math.random() < .35, kind = seas ? kinds : neutral[rnd(neutral.length)], dbl = seas && st.lvl >= 1 && rnd(3) === 0, dim = { stronk: [34, 28], steen: [32, 24], plas: [48, 10], sneeuwpop: [30, 46] }[kind] || [dbl ? 54 : 28, dbl ? 50 : 44 + rnd(14)]; const o = { x, w: dim[0], h: dim[1], kind, hit: false }; obs.push(o); if (Math.random() < .8) for (let i = 0; i < 3; i++) { const u = (i + 1) / 4, fx = o.x + o.w / 2 + (u - .5) * (sp * .55); flies.push({ x: fx, y: 70 + Math.sin(u * Math.PI) * 78, got: false, ph: Math.random() * 6 }); } x += sp * (1.6 + Math.random() * .8); cnt++; }
      if (Math.random() < (st.lives < 3 ? .42 : .3)) flies.push({ x: Math.max(end + sp * (.5 + Math.random() * 1.2), st.dist + sw - 78 + 60), y: 70 + Math.random() * 110, kind: (st.lives < 3 ? ['vuur', 'vuur', 'magneet', 'klok'] : ['vuur', 'magneet', 'klok'])[rnd(st.lives < 3 ? 4 : 3)], got: false, ph: Math.random() * 6 });
      lastGateX = gx;
      return g;
    };
    const curGate = () => gates.find(g => !g.done);
    const setQ = html => { qEl.innerHTML = html; };
    const showQ = g => setQ(`<b>${g.q.q}</b>${g.q.sub ? `<small>${g.q.sub}</small>` : ''}`);
    const hearts = () => { const e = D.getElementById('gLives'); if (e) e.textContent = '♥'.repeat(Math.max(0, st.lives)) + '♡'.repeat(Math.max(0, 3 - st.lives)); };
    const phaseTo = k => { st.prevPhase = st.phase; st.phase = k % KDPAL.length; st.phaseK = 0; };
    const setMood = (m, t) => { st.mood = m; st.moodT = t; };
    const jump = () => {
      if (R.dead || st.dead) return;
      if (!st.started) { st.started = true; goEl.style.display = 'none'; joy.style.display = 'block'; jbtn.style.display = 'block'; const g = newGate(); showQ(g); T().cheer && T().cheer('spel', .5); }
      if (st.yoff <= .5) { st.vx = (st.vx || 0) + (st.jx || (kx.r - kx.l)) * 60; st.vy = V1; st.jumps = 1; st.squash = -.25; T().SFX.boing(); addPart(FX, gy, 6, '#fff', { v: 70, up: 30, life: .35, s: 3 }); }
      else if (st.jumps < 2) { st.vy = V2; st.jumps = 2; st.spin = 1; T().SFX.boing(); addPart(FX, gy - FR - st.yoff, 8, ['#FFE08A', '#fff'], { v: 90, life: .4, s: 3 }); }
      else st.buf = .12;
    };
    const tmpEl = body.querySelector('#kdtmp'), tmpSet = () => { let t = 'n'; try { t = localStorage.getItem('tk-kdtempo') || 'n'; } catch (e) {} tmpEl.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === t)); };
    body.querySelector('#kdmore').addEventListener('pointerdown', e => e.stopPropagation()); tmpSet(); tmpEl.addEventListener('pointerdown', e => { e.stopPropagation(); const b = e.target.closest('button'); if (!b) return; try { localStorage.setItem('tk-kdtempo', b.dataset.t); } catch (x) {} tmpSet(); T().SFX.tik(); });
    const joy = body.querySelector('#kdjoy'), knob = joy.firstElementChild, jbtn = body.querySelector('#kdjump'), kx = { l: 0, r: 0 }; st.jx = 0; let jid = null, upOn = false;
    const jset = (cx, cy) => { const r = joy.getBoundingClientRect(), R0 = r.width / 2 - 22; let dx = cx - (r.left + r.width / 2), dy = cy - (r.top + r.height / 2); const d = Math.hypot(dx, dy); if (d > R0) { dx = dx / d * R0; dy = dy / d * R0; } dy = Math.max(-6, Math.min(6, dy)); knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'; const nx = dx / R0; st.jx = Math.abs(nx) < .18 ? 0 : nx; };
    joy.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); jid = e.pointerId; try { joy.setPointerCapture(jid); } catch (x) {} jset(e.clientX, e.clientY); });
    joy.addEventListener('pointermove', e => { if (e.pointerId === jid) jset(e.clientX, e.clientY); });
    const jend = e => { if (e.pointerId !== jid) return; jid = null; st.jx = 0; upOn = false; knob.style.transform = ''; };
    joy.addEventListener('pointerup', jend); joy.addEventListener('pointercancel', jend);
    jbtn.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); jump(); });
    kd.addEventListener('pointerdown', e => { e.preventDefault(); jump(); });
    const key = e => { if (!gm.classList.contains('on') || R.dead) { D.removeEventListener('keydown', key); return; } if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'Enter') { e.preventDefault(); jump(); } if (e.key === 'ArrowLeft' || e.key === 'a') { e.preventDefault(); kx.l = 1; } if (e.key === 'ArrowRight' || e.key === 'd') { e.preventDefault(); kx.r = 1; } };
    const keyUp = e => { if (e.key === 'ArrowLeft' || e.key === 'a') kx.l = 0; if (e.key === 'ArrowRight' || e.key === 'd') kx.r = 0; };
    D.addEventListener('keydown', key); D.addEventListener('keyup', keyUp);

    const resolve = g => {
      g.done = true; const n = g.opts.length; let pick = 0, bd = 1e9; for (let i = 0; i < n; i++) { const d = Math.abs(st.yoff - ZY[i]); if (d < bd) { bd = d; pick = i; } }
      g.res = pick; const good = pick === g.zOk, by = gy - FR - ZY[pick];
      if (good) {
        st.score++; st.ramp++; st.flash = .5; T().SFX.goed(); if (st.score % 3 === 0) T().SFX.vonk(); setMood('blij', .8); st.spin = Math.max(st.spin, 1);
        addPart(scr(g.x), by, 22, ['#2FC468', '#FFE08A', '#fff', '#8EE6A8'], { v: 240, up: 120, life: .8, s: 5 }); pop(FX + 20, by - 40, st.score > 1 && st.score % 5 === 0 ? 'Wat een reeks!' : ['Goed!', 'Top!', 'Yes!', 'Lekker!'][rnd(4)], '#8EE6A8');
        const s = D.getElementById('gScore'); if (s) { s.textContent = st.score;  }
        setQ(`<b class="ok">${g.q.q}</b><small class="ok2">Goed!</small>`);
        T().cheer && T().cheer(st.score % 5 === 0 ? 'reeks' : 'goed', .22);
        if (st.score % 6 === 0) { st.lvl = Math.floor(st.score / 6); phaseTo(st.phase + 1); T().SFX.level(); pop(sw / 2 - 10, 120, 'Sneller!', '#FFC531'); }
      } else {
        st.lives--; st.ramp = Math.max(0, st.ramp - 4); st.shake = .35; setMood('oei', 1.1); T().SFX.fout(); hearts(); addPart(scr(g.x), by, 14, ['#FF5A36', '#FFB09A'], { v: 180, up: 60, life: .6, s: 4 });
        const ok = g.q.okSet ? g.q.okSet.join(' of ') : g.q.ok; setQ(`<b>${g.q.q}</b><small>Goed was: ${ok}</small>`); T().cheer && T().cheer('fout', .2);
        if (st.lives <= 0) { st.dead = true; R.to = setTimeout(() => { if (!R.dead) { cleanup(); end('dash', 'Kikkerdash', st.score, st.score === 1 ? 'goed antwoord' : 'goede antwoorden'); } }, 1100); return; }
      }
      R.to = setTimeout(() => { if (R.dead || st.dead) return; const ng = curGate() || newGate(); if (ng) showQ(ng); }, good ? 700 : 1500);
      if (!gates.some(x => !x.done)) newGate();
    };
    const cleanup = () => { D.removeEventListener('keydown', key); ro && ro.disconnect(); };
    

    /* ------- tekenen ------- */
    const rrect = (x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
    const snow = SEAS && ['kerst', 'winter', 'nieuwjaar'].includes(SEAS.id);
    const drawObs = o => {
      const x = scr(o.x), y = gy; ctx.save();
      if (o.kind === 'den') { const n = o.w > 40 ? 2 : 1; for (let i = 0; i < n; i++) { const cx = x + 14 + i * 26; ctx.fillStyle = '#0E6B3A'; ctx.beginPath(); ctx.moveTo(cx, y - o.h); ctx.lineTo(cx + 15, y - 8); ctx.lineTo(cx - 15, y - 8); ctx.fill(); ctx.fillStyle = '#17964A'; ctx.beginPath(); ctx.moveTo(cx, y - o.h + 8); ctx.lineTo(cx + 13, y - 14); ctx.lineTo(cx - 13, y - 14); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(cx, y - o.h); ctx.lineTo(cx + 6, y - o.h + 14); ctx.lineTo(cx - 6, y - o.h + 14); ctx.fill(); ctx.fillStyle = '#6B3F1D'; ctx.fillRect(cx - 3, y - 8, 6, 8); ctx.fillStyle = '#FFC531'; ctx.beginPath(); ctx.arc(cx, y - o.h - 2, 3, 0, 7); ctx.fill(); } }
      else if (o.kind === 'pompoen') { const n = o.w > 40 ? 2 : 1; for (let i = 0; i < n; i++) { const cx = x + 14 + i * 28, r = 17 + (i ? -2 : 3); ctx.fillStyle = '#E8792B'; ctx.beginPath(); ctx.ellipse(cx, y - r, r + 3, r, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#C9601C'; ctx.beginPath(); ctx.ellipse(cx - 7, y - r, 5, r - 2, 0, 0, 7); ctx.ellipse(cx + 7, y - r, 5, r - 2, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#3F8A3A'; ctx.fillRect(cx - 2, y - 2 * r - 6, 5, 8); } }
      else if (o.kind === 'ei') { const n = o.w > 40 ? 2 : 1; const cols = ['#FF8AB8', '#7EC8FF']; for (let i = 0; i < n; i++) { const cx = x + 14 + i * 27, c = cols[(i + Math.floor(o.x)) % 2]; ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(cx, y - 22, 14, 21, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx - 13, y - 22); ctx.quadraticCurveTo(cx - 6, y - 30, cx, y - 22); ctx.quadraticCurveTo(cx + 6, y - 14, cx + 13, y - 22); ctx.stroke(); } }
      else if (o.kind === 'stronk') { ctx.fillStyle = '#7A4A22'; rrect(x, y - o.h, o.w, o.h, 8); ctx.fill(); ctx.fillStyle = '#9A6332'; ctx.beginPath(); ctx.ellipse(x + o.w - 4, y - o.h / 2, 6, o.h / 2 - 2, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#5A3516'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x + o.w - 4, y - o.h / 2, 3, 6, 0, 0, 7); ctx.moveTo(x + 6, y - o.h + 7); ctx.lineTo(x + 18, y - o.h + 7); ctx.moveTo(x + 8, y - 8); ctx.lineTo(x + 20, y - 8); ctx.stroke(); }
      else if (o.kind === 'steen') { ctx.fillStyle = '#8D97A3'; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 2, y - o.h, x + o.w * .45, y - o.h); ctx.quadraticCurveTo(x + o.w + 2, y - o.h + 4, x + o.w, y); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.beginPath(); ctx.ellipse(x + o.w * .38, y - o.h * .7, 7, 4, -.4, 0, 7); ctx.fill(); ctx.fillStyle = '#3F8A3A'; ctx.beginPath(); ctx.ellipse(x + o.w * .2, y - 2, 6, 4, 0, 0, 7); ctx.fill(); }
      else if (o.kind === 'plas') { ctx.fillStyle = snow ? '#BFE3F5' : '#4FB3E8'; ctx.beginPath(); ctx.ellipse(x + o.w / 2, y - 4, o.w / 2, 8, 0, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2; const k = (st.t * 2) % 1; ctx.beginPath(); ctx.ellipse(x + o.w / 2, y - 4, 6 + k * 12, 2 + k * 3, 0, 0, 7); ctx.stroke(); }
      else if (o.kind === 'sneeuwpop') { const cx = x + o.w / 2; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, y - 13, 13, 0, 7); ctx.arc(cx, y - 34, 9, 0, 7); ctx.fill(); ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(cx - 3, y - 36, 1.4, 0, 7); ctx.arc(cx + 3, y - 36, 1.4, 0, 7); ctx.fill(); ctx.fillStyle = '#F28B2A'; ctx.beginPath(); ctx.moveTo(cx, y - 33); ctx.lineTo(cx + 9, y - 31); ctx.lineTo(cx, y - 30); ctx.fill(); ctx.fillStyle = '#C23B3B'; ctx.fillRect(cx - 9, y - 28, 18, 4); }
      else { const n = o.w > 40 ? 2 : 1; for (let i = 0; i < n; i++) { const cx = x + 14 + i * 26, h = o.h - (i ? 8 : 0); ctx.strokeStyle = '#0E6B3A'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx, y); ctx.quadraticCurveTo(cx + 4 * Math.sin(st.t * 2 + i), y - h / 2, cx, y - h + 8); ctx.stroke(); ctx.fillStyle = '#7A4A22'; rrect(cx - 6, y - h - 8, 12, 26, 6); ctx.fill(); ctx.strokeStyle = '#17964A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, y - 8); ctx.quadraticCurveTo(cx - 16, y - 24, cx - 20, y - 36); ctx.stroke(); } }
      ctx.restore();
    };
    const drawGate = g => {
      const x = scr(g.x), n = g.opts.length; if (x > sw + 200 || x < -200) return;
      // beslislijn
      const near = g.done ? 0 : Math.max(0, Math.min(1, 1 - (x - FX) / (sw * .5))), ltop = gy - FR - ZY[2] - 40;
      ctx.save(); ctx.strokeStyle = near > 0 ? 'rgba(255,224,138,' + (.3 + .6 * near) + ')' : 'rgba(255,255,255,.28)'; ctx.setLineDash([6, 8]); ctx.lineWidth = 2 + 3 * near; ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x, ltop); ctx.stroke(); ctx.setLineDash([]);
      if (!g.done && st.score < 3 && x < sw - 30 && x > 20) { ctx.font = '800 14px Nunito,sans-serif'; const lw = ctx.measureText('Hier kies je').width + 20, lx = Math.max(lw / 2 + 4, Math.min(sw - lw / 2 - 4, x)); ctx.fillStyle = '#FFC531'; ctx.beginPath(); ctx.moveTo(x - 6, ltop - 4); ctx.lineTo(x + 6, ltop - 4); ctx.lineTo(x, ltop + 5); ctx.closePath(); ctx.fill(); rrect(lx - lw / 2, ltop - 28, lw, 24, 12); ctx.fill(); ctx.fillStyle = '#3B2A00'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('Hier kies je', lx, ltop - 16); }
      const act = g.done ? -1 : (() => { let b = 0, bd = 1e9; for (let i = 0; i < n; i++) { const d = Math.abs(st.yoff - ZY[i]); if (d < bd) { bd = d; b = i; } } return b; })();
      g.opts.forEach((t, i) => {
        const w = g.wd[i], h = 46, cy = gy - FR - ZY[i], isAct = i === act && x < sw - 40, res = g.done, good = i === g.zOk;
        let sc = 1 + (isAct ? .08 : 0); if (res && (good || i === g.res)) sc = 1.1;
        // blad of paal onder het antwoord
        if (i > 0) { ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(x, cy + 34, w * .45, 8, 0, 0, 7); ctx.fill(); ctx.fillStyle = good && res ? '#2FC468' : '#3DC677'; ctx.beginPath(); ctx.ellipse(x, cy + 30, w * .45, 9, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#17964A'; ctx.beginPath(); ctx.ellipse(x, cy + 33, w * .42, 6, 0, 0, Math.PI); ctx.fill(); }
        ctx.save(); ctx.translate(x, cy); ctx.scale(sc, sc);
        let bg = '#fff', fg = '#0E2A33'; if (res) { if (good) { bg = '#2FC468'; fg = '#fff'; } else if (i === g.res) { bg = '#FF5A36'; fg = '#fff'; } else { bg = 'rgba(255,255,255,.55)'; } }
        if (isAct && !res) { ctx.shadowColor = '#FFE08A'; ctx.shadowBlur = 18; }
        ctx.fillStyle = 'rgba(0,0,0,.22)'; rrect(-w / 2, -h / 2 + 5, w, h, 16); ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = bg; rrect(-w / 2, -h / 2, w, h, 16); ctx.fill();
        if (isAct && !res) { ctx.strokeStyle = '#FFC531'; ctx.lineWidth = 3; rrect(-w / 2, -h / 2, w, h, 16); ctx.stroke(); }
        ctx.fillStyle = fg; ctx.font = '800 22px "Baloo 2",Nunito,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, 0, 2); ctx.restore();
      });
      ctx.restore();
    };
    const drawSpec = f => { const x = scr(f.x), y = gy - f.y - (f.kind === 'wesp' ? 3 : 5) * Math.sin(st.t * 5 + f.ph); if (x < -30 || x > sw + 30) return; ctx.save(); ctx.translate(x, y); const fl = Math.sin(st.t * 40 + f.ph) * .5 + .5;
      if (f.kind === 'wesp') { ctx.fillStyle = 'rgba(221,243,255,.9)'; ctx.beginPath(); ctx.ellipse(-6, -8 - fl * 2, 7, 4, -.5, 0, 7); ctx.ellipse(6, -8 - fl * 2, 7, 4, .5, 0, 7); ctx.fill(); ctx.fillStyle = '#FFC531'; ctx.beginPath(); ctx.ellipse(0, 0, 11, 8, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#1B1B1B'; ctx.fillRect(-5, -7, 3, 14); ctx.fillRect(1, -7, 3, 14); ctx.beginPath(); ctx.moveTo(10, 3); ctx.lineTo(17, 6); ctx.lineTo(10, 6); ctx.fill(); ctx.fillStyle = '#C0261B'; ctx.beginPath(); ctx.arc(-8, -1, 1.8, 0, 7); ctx.fill(); }
      else { const col = { vuur: '#FFD84A', magneet: '#FF6B5A', klok: '#6CC6FF' }[f.kind], pulse = 1 + Math.sin(st.t * 6) * .08; ctx.scale(pulse, pulse); ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, 13, 0, 7); ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 13, 0, 7); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.lineCap = 'round';
        if (f.kind === 'vuur') { ctx.beginPath(); ctx.ellipse(-4, -7 - fl, 4, 2.5, -.5, 0, 7); ctx.ellipse(4, -7 - fl, 4, 2.5, .5, 0, 7); ctx.fill(); ctx.fillStyle = '#FFF6C8'; ctx.beginPath(); ctx.ellipse(0, 1, 5, 6, 0, 0, 7); ctx.fill(); }
        else if (f.kind === 'magneet') { ctx.beginPath(); ctx.arc(0, -1, 6, Math.PI, 0); ctx.moveTo(-6, -1); ctx.lineTo(-6, 6); ctx.moveTo(6, -1); ctx.lineTo(6, 6); ctx.stroke(); }
        else { ctx.beginPath(); ctx.arc(0, 0, 7, 0, 7); ctx.moveTo(0, 0); ctx.lineTo(0, -5); ctx.moveTo(0, 0); ctx.lineTo(4, 2); ctx.stroke(); } }
      ctx.restore(); };
    const drawFly = f => { if (f.kind) return drawSpec(f); const x = scr(f.x), y = gy - f.y - 4 * Math.sin(st.t * 5 + f.ph); if (x < -20 || x > sw + 20) return; ctx.save(); ctx.translate(x, y); const fl = Math.sin(st.t * 40 + f.ph) * .5 + .5; ctx.fillStyle = 'rgba(221,243,255,.92)'; ctx.beginPath(); ctx.ellipse(-5, -5 - fl * 2, 6, 3.5, -.5, 0, 7); ctx.ellipse(5, -5 - fl * 2, 6, 3.5, .5, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(0, 0, 5, 6.5, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#0E2A33'; ctx.beginPath(); ctx.arc(-2, -1, 1.2, 0, 7); ctx.arc(2, -1, 1.2, 0, 7); ctx.fill(); ctx.restore(); };
    const drawFrog = () => {
      const cy = gy - FR - st.yoff, sz = 74; ctx.save(); ctx.translate(FX, cy);
      // schaduw
      ctx.save(); ctx.translate(0, st.yoff + FR - 2); const ss = Math.max(.35, 1 - st.yoff / 300); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(0, 0, 26 * ss, 5 * ss, 0, 0, 7); ctx.fill(); ctx.restore();
      if (st.hurt > 0 && Math.floor(st.hurt * 14) % 2) ctx.globalAlpha = .45;
      let sx = 1, sy = 1; if (st.yoff > 1) { const k = Math.min(.18, Math.abs(st.vy) / 5000); sx = 1 - k; sy = 1 + k; } if (st.squash) { sx += st.squash * .6; sy -= st.squash * .6; }
      ctx.rotate((st.spin > 0 ? (1 - st.spin) * 6.283 : 0) + (st.hurt > .5 ? Math.sin(st.t * 40) * .15 : 0)); ctx.scale(sx, sy);
      const im = frogImg(st.mood); if (im.complete && im.naturalWidth) ctx.drawImage(im, -sz / 2, -sz / 2 - 2, sz, sz); else { ctx.fillStyle = '#17964A'; ctx.beginPath(); ctx.arc(0, 0, 24, 0, 7); ctx.fill(); }
      ctx.restore();
    };
    const draw = () => {
      ctx.setTransform(dpr * S, 0, 0, dpr * S, 0, 0); const sk = st.shake > 0 ? (Math.random() - .5) * 8 * st.shake : 0; ctx.translate(sk, sk);
      const k = Math.min(1, st.phaseK), A = KDPAL[st.prevPhase], B = KDPAL[st.phase], c = key => mixc(A[key], B[key], k);
      const hh = H / S, gr = ctx.createLinearGradient(0, 0, 0, gy); gr.addColorStop(0, c('top')); gr.addColorStop(1, c('bot')); ctx.fillStyle = gr; ctx.fillRect(-20, -20, sw + 40, hh + 40);
      // zon of maan en sterren
      const night = (st.phase === 2 ? k : st.prevPhase === 2 ? 1 - k : 0); if (night > 0) { ctx.fillStyle = `rgba(255,255,255,${.7 * night})`; for (let i = 0; i < 26; i++) { const sx = (i * 97.3) % sw, sy = (i * 53.7) % (gy * .6); ctx.globalAlpha = night * (.4 + .6 * Math.abs(Math.sin(st.t * 1.5 + i))); ctx.fillRect(sx, sy, 2, 2); } ctx.globalAlpha = 1; }
      ctx.fillStyle = c('sun'); ctx.globalAlpha = .95; ctx.beginPath(); ctx.arc(sw * .78, gy * .3, 30, 0, 7); ctx.fill(); ctx.globalAlpha = .18; ctx.beginPath(); ctx.arc(sw * .78, gy * .3, 50, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
      // wolken
      ctx.fillStyle = 'rgba(255,255,255,' + (.55 - night * .4) + ')'; for (let i = 0; i < 4; i++) { const x = ((i * 190 - st.dist * .05 + st.t * 6) % (sw + 160) + sw + 160) % (sw + 160) - 80, y = 40 + (i * 37) % 90; ctx.beginPath(); ctx.ellipse(x, y, 34, 11, 0, 0, 7); ctx.ellipse(x + 20, y - 7, 22, 12, 0, 0, 7); ctx.ellipse(x - 20, y - 4, 18, 9, 0, 0, 7); ctx.fill(); }
      // heuvels met parallax
      const hill = (col, sp, amp, off, base) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-10, gy); for (let x = -10; x <= sw + 10; x += 16) { const u = x + st.dist * sp; ctx.lineTo(x, gy - base - amp * (Math.sin(u * .011 + off) * .6 + Math.sin(u * .027 + off * 2) * .4)); } ctx.lineTo(sw + 10, gy); ctx.fill(); };
      hill(c('h1'), .12, 34, 1, 60); hill(c('h2'), .26, 28, 4, 24);
      // water onder de oever
      ctx.fillStyle = c('wa'); ctx.fillRect(-10, gy + 10, sw + 20, hh - gy);
      ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 2; for (let i = 0; i < 5; i++) { const y = gy + 30 + i * 18; ctx.beginPath(); for (let x = -10; x <= sw + 10; x += 12) ctx.lineTo(x, y + Math.sin((x + st.dist * (.6 + i * .1)) * .06 + i) * 2.5); ctx.stroke(); }
      // oever
      ctx.fillStyle = c('gr'); ctx.fillRect(-10, gy, sw + 20, 18); ctx.fillStyle = snow ? '#F4FAFF' : c('gt'); ctx.fillRect(-10, gy - 3, sw + 20, 9);
      ctx.fillStyle = 'rgba(0,0,0,.12)'; const off = (st.dist % 40); for (let x = -off; x < sw + 40; x += 40) ctx.fillRect(x, gy + 8, 18, 4);
      if (snow) { ctx.fillStyle = '#fff'; for (let x = -off; x < sw + 40; x += 40) { ctx.beginPath(); ctx.arc(x + 10, gy - 3, 7, Math.PI, 0); ctx.fill(); } }
      // riet op de voorgrond (alleen sfeer)
      ctx.strokeStyle = 'rgba(14,107,58,.55)'; ctx.lineWidth = 3; ctx.lineCap = 'round'; for (let i = 0; i < 9; i++) { const x = (((i * 83 - st.dist * .55) % (sw + 80)) + sw + 80) % (sw + 80) - 40; ctx.beginPath(); ctx.moveTo(x, gy + 14); ctx.quadraticCurveTo(x + 3 * Math.sin(st.t + i), gy - 6, x + 5, gy - 16 - (i % 3) * 5); ctx.stroke(); }
      gates.forEach(drawGate); obs.forEach(drawObs); flies.forEach(f => !f.got && drawFly(f)); drawFrog(); if (st.mag > 0 || st.slow > 0) { ctx.save(); ctx.strokeStyle = st.mag > 0 ? 'rgba(255,107,90,.85)' : 'rgba(108,198,255,.85)'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]); ctx.lineDashOffset = -st.t * 30; ctx.beginPath(); ctx.arc(FX, gy - FR - st.yoff, 34, 0, 7); ctx.stroke(); ctx.restore(); }
      parts.forEach(q => { const a = 1 - q.life / q.max; ctx.globalAlpha = Math.max(0, a); ctx.fillStyle = q.c; if (q.sq) ctx.fillRect(q.x - q.s, q.y - q.s, q.s * 2, q.s * 2); else { ctx.beginPath(); ctx.arc(q.x, q.y, q.s * (.5 + a * .5), 0, 7); ctx.fill(); } }); ctx.globalAlpha = 1;
      pops.forEach(o => { const a = 1 - o.t / 1; ctx.globalAlpha = Math.max(0, a); ctx.fillStyle = o.col; ctx.font = '800 26px "Baloo 2",Nunito,sans-serif'; ctx.textAlign = 'center'; ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 5; ctx.strokeText(o.text, o.x, o.y - o.t * 46); ctx.fillText(o.text, o.x, o.y - o.t * 46); }); ctx.globalAlpha = 1;
      if (snow || (SEAS && SEAS.id === 'winter')) { ctx.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 38; i++) { const x = (((i * 61.7 + st.t * (14 + (i % 5) * 4) - st.dist * .1) % sw) + sw) % sw, y = ((i * 43.3 + st.t * (34 + (i % 4) * 14)) % (gy + 20)); ctx.beginPath(); ctx.arc(x, y, 1.4 + (i % 3) * .7, 0, 7); ctx.fill(); } }
      if (st.flash > 0) { ctx.fillStyle = `rgba(47,196,104,${st.flash * .25})`; ctx.fillRect(-20, -20, sw + 40, hh + 40); }
    };

    /* ------- bijwerken ------- */
    let last = performance.now(), paused = false;
    D.addEventListener('visibilitychange', () => { paused = D.hidden; last = performance.now(); });
    const loop = now => {
      if (R.dead) { cleanup(); return; }
      requestAnimationFrame(loop); if (paused) return; let dt = Math.min(.04, (now - last) / 1000); last = now; if (!st.started) { st.t += dt; st.phaseK = 1; stepFrog(dt); draw(); return; }
      if (st.dead) { st.t += dt; stepFrog(dt); step(dt * .4); draw(); return; }
      step(dt); draw();
    };
    function stepFrog(dt) {
      st.t += dt; if (st.started) { const ax = st.jx || (kx.r - kx.l), tgt = ax * 280, acc = st.yoff > .5 ? 800 : 2400; st.vx = (st.vx || 0) + Math.max(-acc * dt, Math.min(acc * dt, tgt - (st.vx || 0))); const nf = FX + st.vx * dt; FX = Math.max(34, Math.min(sw - 40, nf)); if (FX !== nf) st.vx = 0; }
 if (st.yoff > 0 || st.vy > 0) { st.vy -= GR * dt; st.yoff += st.vy * dt; if (st.yoff <= 0) { const hard = st.vy < -500; st.yoff = 0; st.vy = 0; st.jumps = 0; st.spin = 0; if (hard) { st.squash = .3; T().SFX.landing(); addPart(FX, gy, 7, ['#fff', '#CFEFD8'], { v: 80, up: 20, life: .4, s: 3 }); } if (st.buf > 0) { st.buf = 0; jump(); } } }
      if (st.spin > 0) st.spin = Math.max(0, st.spin - dt * 2.4); if (st.squash) st.squash *= Math.pow(.0005, dt); if (Math.abs(st.squash) < .01) st.squash = 0;
      if (st.buf > 0) st.buf -= dt; if (st.moodT > 0) { st.moodT -= dt; if (st.moodT <= 0) st.mood = 'blij'; }
      if (st.hurt > 0) st.hurt -= dt; if (st.shake > 0) st.shake -= dt; if (st.flash > 0) st.flash -= dt; if (st.phaseK < 1) st.phaseK += dt / 1.6;
    }
    function step(dt) {
      stepFrog(dt); st.speed += (speedNow() - st.speed) * Math.min(1, dt * 2); const sp = st.speed; st.dist += sp * dt;
      // obstakels
      const fcy = gy - FR - st.yoff;
      obs.forEach(o => { if (o.hit) return; const x = scr(o.x); if (x > FX + FRH + o.w || x + o.w < FX - FRH) return; const dx = Math.max(x - FX, 0, FX - (x + o.w)), dy = Math.max((gy - o.h) - fcy, 0, fcy - gy); if (dx * dx + dy * dy < 12 * 12 && st.hurt <= 0) { o.hit = true; st.hurt = 1; st.shake = .2; setMood('oei', .9); st.vy = Math.max(st.vy, 300); st.speed *= .6; T().SFX.struikel(); pop(FX + 30, fcy - 30, 'Au!', '#FFB09A'); addPart(FX, fcy, 10, ['#C9A66B', '#fff'], { v: 140, up: 90, life: .5, s: 3 }); } });
      // vliegjes
      st.mag = Math.max(0, st.mag - dt); st.slow = Math.max(0, st.slow - dt);
      if (st.mag > 0) flies.forEach(f => { if (f.got || f.kind) return; const x = scr(f.x); if (x > FX - 20 && x < FX + 170) { const k = Math.min(1, dt * 7); f.x += (st.dist - f.x) * k; f.y += ((gy - fcy) - f.y) * k; } });
      flies.forEach(f => { if (f.got) return; const x = scr(f.x), y = gy - f.y;
        if (f.kind === 'wesp') { if (Math.abs(x - FX) < 20 && Math.abs(y - fcy) < 22 && st.hurt <= 0) { f.got = true; st.hurt = 1; st.shake = .2; setMood('oei', .9); st.vy = Math.max(st.vy, 300); st.speed *= .6; T().SFX.struikel(); pop(FX + 30, fcy - 30, 'Au, een wesp!', '#FFB09A'); } return; }
        if (f.kind) { if (Math.abs(x - FX) < 26 && Math.abs(y - fcy) < 32) { f.got = true; T().SFX.level(); addPart(x, y, 12, ['#fff', '#FFE08A'], { v: 130, life: .5, s: 3, g: 0 });
          if (f.kind === 'vuur') { if (st.lives < 3) { st.lives++; hearts(); pop(FX + 20, fcy - 50, 'Extra hartje!', '#FF8AB8'); } else { st.fl += 3; const e = D.getElementById('gFlN'); if (e) e.textContent = st.fl; pop(FX + 20, fcy - 50, '+3 vliegjes', '#FFE08A'); } }
          else if (f.kind === 'magneet') { st.mag = 7; pop(FX + 20, fcy - 50, 'Magneet!', '#FF9A8A'); }
          else { st.slow = 8; pop(FX + 20, fcy - 50, 'Even rustiger', '#9AD6FF'); } } return; }
        if (Math.abs(x - FX) < 24 && Math.abs(y - fcy) < 30) { f.got = true; st.fl++; const e = D.getElementById('gFlN'); if (e) e.textContent = st.fl; T().SFX.munt(); addPart(x, y, 6, ['#fff', '#DDF3FF'], { v: 110, life: .4, s: 3, g: 0 }); if (st.fl % 10 === 0 && st.lives < 3) { st.lives++; hearts(); T().SFX.level(); pop(FX + 20, fcy - 50, 'Extra hartje!', '#FF8AB8'); } } });
      // poort oplossen
      const g = curGate(); if (g && scr(g.x) <= FX) resolve(g);
      if (g && !g.done && scr(g.x) < sw && !g.zoemed) { g.zoemed = 1; T().SFX.klok(); }
      // opruimen
      obs = obs.filter(o => scr(o.x) > -120); flies = flies.filter(f => scr(f.x) > -40); gates = gates.filter(x => scr(x.x) > -260);
      parts.forEach(q => { q.life += dt; q.vy += q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt; }); parts = parts.filter(q => q.life < q.max); pops.forEach(o => o.t += dt); pops = pops.filter(o => o.t < 1);
      // sporen van de kikker
      if (st.yoff > 20 && Math.random() < dt * 30) addPart(FX - 10, gy - FR - st.yoff + 4, 1, ['#FFE08A', '#8EE6A8'], { v: 20, life: .35, s: 2.5, g: 0 });
    }
    st.speed = baseSpeed(); hearts(); try { D.fonts && D.fonts.load('800 22px "Baloo 2"'); } catch (e) { } requestAnimationFrame(loop);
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

  /* korte uitleg voor elk spel, zoals bij Kikkerdash, met record en Start */
  const RULES = { ontleed: 'Tik de persoonsvorm en het onderwerp aan in de zin.', verhaal: 'Lees het verhaaltje en reken uit. Je krijgt twee kansen per som.', tafel: 'Tik de goede sprong. Een fout kost je 2 seconden.', pizza: 'Tik precies de stukken die de vraag vraagt.', regen: 'Kies de goede spelling voordat het woord het water raakt.' };
  Object.keys(RULES).forEach(k => {
    const g = GAMES[k], orig = g.play;
    g.play = skip => {
      if (skip === true) return orig();
      stop(); title.textContent = g.naam; stat.innerHTML = ''; hideStreak();
      body.innerHTML = `<div class="gintroc">${g.icon}<h3>${g.naam.replace('\u00AD', '')}</h3><p>${RULES[k]}</p>${rec(k) ? `<span class="grec">Record ${rec(k)}</span><br>` : ''}<button class="gbtn" id="gGo">Start</button><button class="gbtn alt" id="gBk">Terug</button></div>`;
      body.querySelector('#gGo').onclick = () => { T().SFX.whoosh(); orig(); };
      body.querySelector('#gBk').onclick = picker;
    };
  });

  function picker() {
    try { if (window.TKSeason) TKSeason.decorate(gm, { n: 12 }); } catch (e) {}
    stop(); title.textContent = 'Spellen'; stat.innerHTML = '';
    const tile = ([k, g]) => `<button data-g="${k}" style="background:${g.kleur}"><span class="gtop">${g.icon}${k !== 'vlieg' && rec(k) ? `<span class="rec">Record ${rec(k)}</span>` : ''}</span><b>${g.naam}</b><small>${g.sub}</small></button>`;
    const sec = (t, v) => { const l = Object.entries(GAMES).filter(([k, g]) => v.includes(g.vak)); return l.length ? `<h3 class="gsec">${t}</h3><div class="gpick">${l.map(tile).join('')}</div>` : ''; };
    body.innerHTML = '<div class="gwrap"><p class="gintro">Kies een spel. Onder elke naam staat wat je doet.</p><label class="gcalm"><input type="checkbox" id="gCalm"' + (calm() ? ' checked' : '') + '><span><b>Rustig aan</b> Langzamer en twee keer zo veel tijd</span></label>' + sec('Rekenen', ['rekenen']) + sec('Taal', ['taal']) + sec('Door elkaar en pauze', ['mix', 'pauze']) + '</div>';
    G() && !reduce && G().from(body.querySelectorAll('.gpick button'), { y: 16, opacity: 0, duration: .3, stagger: .04, ease: 'power2.out', clearProps: 'transform,opacity' });
    body.querySelector('#gCalm').onchange = e => { try { localStorage.setItem('tk-rustig', e.target.checked ? '1' : '0'); } catch (x) {} T().SFX.tik(); };
    body.querySelector('.gwrap').onclick = e => { const b = e.target.closest('.gpick button'); if (b) { T().SFX.tik(); GAMES[b.dataset.g].play(); } };
  }

  window.TKGames = { question: (l, seen, hist) => kdQuestion(l, seen, hist), words: () => Object.values(DICTEE).flat(), open: () => { gm.classList.add('on'); picker(); }, close: () => { stop(); gm.classList.remove('on'); } };
})();
