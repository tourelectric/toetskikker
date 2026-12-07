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
.gm .gx{width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font:800 22px system-ui;cursor:pointer;display:grid;place-items:center;flex:none}
.gm .gst{display:flex;gap:8px}.gm .gst span{background:rgba(255,255,255,.14);border-radius:999px;padding:6px 12px;font:800 16px "Baloo 2";font-variant-numeric:tabular-nums}
.gm .gbody{flex:1;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:safe center;padding:16px;min-height:0}
.gwrap{width:100%;max-width:760px;margin:auto;padding-bottom:30px}.gintro{color:#d7eef0;font-weight:700;margin:0 0 4px}.gsec{color:#fff;font:800 20px "Baloo 2",Nunito,sans-serif;margin:18px 0 8px}
.gcalm{display:flex;gap:12px;align-items:center;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.22);border-radius:16px;padding:10px 14px;margin:0 0 6px;color:#fff;cursor:pointer;font-weight:700;font-size:15px;width:100%}.gcalm input{width:24px;height:24px;accent-color:#FFC531;flex:none}.gcalm b{font:800 17px "Baloo 2";margin-right:6px}.gcalm:has(:focus-visible){outline:3px solid #FFC531}
.gpick{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;width:100%}@media(max-width:760px){.gpick{grid-template-columns:repeat(2,minmax(0,1fr))}}
.gpick button{border:0;border-radius:22px;padding:18px 14px 16px;cursor:pointer;color:#0E2A33;text-align:left;font-family:inherit;box-shadow:0 6px 0 rgba(0,0,0,.18);transition:transform .12s;position:relative;overflow:hidden;min-height:150px;display:flex;flex-direction:column;justify-content:flex-start;gap:2px}.gpick .gtl{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px}
.gpick button:last-child:nth-child(odd){grid-column:1/-1;display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:14px;align-items:center;min-height:0;padding:14px 16px}.gpick button:last-child:nth-child(odd) .gtl{grid-row:1/3;flex-direction:column;align-items:flex-start;gap:6px;margin:0}.gpick button:last-child:nth-child(odd) b{align-self:end}.gpick button:last-child:nth-child(odd) small{align-self:start}
@media(min-width:761px){.gpick button:last-child:nth-child(odd){grid-column:auto;display:flex;min-height:150px;padding:18px 14px 16px}.gpick button:last-child:nth-child(odd) .gtl{flex-direction:row;grid-row:auto;margin-bottom:8px}}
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
.krz{position:absolute;top:0;bottom:0;width:50%;z-index:2;display:flex;align-items:flex-end;padding-bottom:14px;touch-action:none;-webkit-tap-highlight-color:transparent}.krz.l{left:0;justify-content:flex-start;padding-left:14px}.krz.r{right:0;justify-content:flex-end;padding-right:14px}.krz i{width:76px;height:62px;border-radius:20px;background:rgba(7,40,50,.45);border:3px solid rgba(255,255,255,.45);display:grid;place-items:center;pointer-events:none}.krz:active i{background:rgba(255,197,49,.9);border-color:#fff}.kr .kdq2 .krgap{display:inline-block;min-width:1.6em;border-bottom:4px solid #FFC531;margin:0 2px}.kr .kdq2 .ok{color:#8EE6A8}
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
.gm .ghelp{background:#FFC531;color:#0E2A33;box-shadow:0 3px 0 #D99A00;font:800 24px "Baloo 2",system-ui}
.gm .ghelp[hidden]{display:none}
.gm .ghelp{width:auto;height:44px;border-radius:22px;padding:0 14px 0 6px;display:flex;align-items:center;gap:6px;font:800 17px "Baloo 2",system-ui}.gm .ghelp .ghf{width:32px;height:32px;display:block}.gm .ghelp .ghf svg{width:32px;height:32px}
.gov{position:absolute;inset:0;z-index:6;background:#062C36;overflow:auto;display:flex;justify-content:center;align-items:flex-start;padding:calc(18px + env(safe-area-inset-top)) 16px 24px}
.gov[hidden]{display:none}
.govc{width:100%;max-width:460px;margin:auto 0;text-align:center}
.gguide{text-align:left;margin:6px 0 16px}
.ggh{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.ggf{flex:none;width:78px;height:78px;display:block}
.ggb{position:relative;background:#fff;color:#0E2A33;border-radius:18px;padding:11px 14px;font:700 16px/1.35 Nunito,system-ui;box-shadow:0 4px 0 rgba(0,0,0,.18)}
.ggb:before{content:"";position:absolute;left:-8px;top:26px;width:16px;height:16px;background:#fff;transform:rotate(45deg);border-radius:3px}
.ggb b{display:block;font:800 19px/1.1 "Baloo 2",Nunito,sans-serif;color:#17964A;margin-bottom:2px}
.ggs{list-style:none;counter-reset:gg;margin:0 0 12px;padding:0;display:grid;gap:8px}
.ggs li{counter-increment:gg;display:flex;gap:10px;align-items:flex-start;background:rgba(255,255,255,.1);border-radius:14px;padding:10px 12px;font:700 16px/1.35 Nunito,system-ui}
.ggs li:before{content:counter(gg);flex:none;width:26px;height:26px;border-radius:50%;background:#FFC531;color:#0E2A33;display:grid;place-items:center;font:800 15px "Baloo 2",system-ui}
.ggv{background:#FFF3C9;color:#3A2A00;border-radius:14px;padding:10px 12px;font:800 16px/1.35 Nunito,system-ui;margin-bottom:10px}
.ggv small{display:block;font:800 12px Nunito,system-ui;letter-spacing:.06em;text-transform:uppercase;opacity:.65;margin-bottom:2px}
.ggw{margin:0 0 10px;display:grid;gap:6px;background:rgba(255,255,255,.08);border-radius:14px;padding:10px 12px}
.ggw dt{font:800 15px Nunito,system-ui;color:#FFD66B}.ggw dd{margin:0 0 4px;font:600 15px/1.35 Nunito,system-ui;opacity:.95}
.ggt{margin:0;font:700 15px/1.4 Nunito,system-ui;opacity:.9}
.gintroc .gguide{text-align:left}.gintrob{position:sticky;bottom:0;z-index:2;padding:14px 0 6px;margin-top:6px;background:linear-gradient(to bottom,rgba(11,74,87,0),#0B4A57 38%)}.gintrob .grec{margin-bottom:6px}.gintroc.hasg .gi{width:64px;height:64px}.gintroc.hasg h3{font-size:28px;margin:4px 0 10px}.ggt.more{opacity:.7;font-size:14px}
@media (prefers-reduced-motion:no-preference){.govc{animation:gpop .3s cubic-bezier(.2,1.4,.4,1)}}
.gintroc{text-align:center;max-width:460px;width:100%;animation:gpop .35s cubic-bezier(.2,1.4,.4,1)}
.gintroc .gi{width:96px;height:96px;filter:drop-shadow(0 6px 0 rgba(0,0,0,.18))}
.gintroc h3{font:800 34px "Baloo 2";margin:8px 0 2px}.gintroc p{font:700 17px/1.4 Nunito;margin:0 0 16px;opacity:.92}
.gintroc .grec{display:inline-block;background:rgba(7,40,50,.6);border-radius:999px;padding:4px 12px;font:800 14px Nunito;margin-bottom:12px}
@keyframes gpop{from{opacity:0;transform:scale(.88) translateY(14px)}}
.gstars{display:flex;justify-content:center;gap:8px;margin:2px 0 4px}.gstars svg{width:54px;height:54px;filter:drop-shadow(0 4px 0 rgba(0,0,0,.2))}.gstars .st path{fill:rgba(255,255,255,.18)}.gstars .st.on path{fill:#FFC531}
.gstreak{position:absolute;left:50%;top:64px;z-index:5;transform:translateX(-50%);pointer-events:none;background:#FFC531;color:#3A2A00;font:800 18px "Baloo 2";padding:4px 14px;border-radius:999px;box-shadow:0 4px 0 #C99300;animation:gpop .3s cubic-bezier(.2,1.4,.4,1)}
.gburst{position:absolute;left:50%;top:46%;z-index:5;pointer-events:none}.gburst i{position:absolute;width:9px;height:9px;border-radius:50%;animation:gb .75s cubic-bezier(.2,.8,.3,1) forwards}
@keyframes gb{from{transform:translate(0,0) scale(1)}to{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}
.gpad:active svg{transform:translateY(3px)}.gpad svg{transition:transform .1s}
.gfrog{position:absolute;left:8px;top:60px;bottom:auto;transform:none;z-index:4;pointer-events:none;filter:drop-shadow(0 4px 0 rgba(0,0,0,.18))}
@media(min-width:700px){.gfrog{left:max(20px,calc(50% - 540px));top:auto;bottom:28px}.gfrog svg{width:78px;height:78px}}
.gdoel{display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.18);border-radius:18px;padding:10px 14px;margin:0 0 12px;color:#fff}.gdoel b{font:800 16px "Baloo 2",Nunito,system-ui}.gdoel small{flex-basis:100%;opacity:.85;font:600 13px Nunito,system-ui}.gdoel.ok{background:linear-gradient(135deg,#2FC468,#17964A);border-color:#8EE6A8}.gdd{display:flex;gap:6px}.gdd i{width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.18);display:grid;place-items:center;font:800 14px Nunito;color:transparent}.gdd i.on{background:#FFC531;color:#3A2A00}
.gend .gdoel{justify-content:center;text-align:center;max-width:420px;margin:14px auto}.gdoel small{text-align:center}.gend .gnote{text-align:center;max-width:420px;margin-left:auto;margin-right:auto}.gend .gbtn{margin:4px 3px}
.gfly{position:fixed;left:50%;top:52%;z-index:7;pointer-events:none;width:28px;height:28px;margin:-14px 0 0 -14px;animation:gflyf .8s cubic-bezier(.5,0,.8,.4) forwards}
@keyframes gflyf{0%{transform:translate(0,0) scale(.4);opacity:0}15%{opacity:1;transform:translate(0,-14px) scale(1.1)}100%{transform:translate(calc(42vw - 40px),calc(-47vh + 26px)) scale(.45);opacity:.2}}
#gFly{display:inline-flex;align-items:center;gap:5px}#gFly svg{width:18px;height:18px}
.gb1{animation:gb1 .5s ease-out}@keyframes gb1{40%{transform:translateY(-14px) scale(1.15)}}.gb2{animation:gb2 .5s}@keyframes gb2{25%{transform:rotate(-14deg)}50%{transform:rotate(12deg)}75%{transform:rotate(-6deg)}}
.gpop2{position:absolute;left:50%;top:104px;z-index:6;transform:translateX(-50%);pointer-events:none;white-space:nowrap;font:800 26px "Baloo 2",Nunito,system-ui;color:#FFE08A;text-shadow:0 3px 0 rgba(0,0,0,.35);animation:gpop2 1.1s cubic-bezier(.2,1.2,.4,1) forwards}.gpop2.big{font-size:38px;color:#FFC531}
@keyframes gpop2{0%{opacity:0;transform:translateX(-50%) scale(.5)}18%{opacity:1;transform:translateX(-50%) scale(1.15)}30%{transform:translateX(-50%) scale(1)}80%{opacity:1}100%{opacity:0;transform:translateX(-50%) translateY(-34px)}}
.gshake{animation:gsh .4s}@keyframes gsh{20%{transform:translateX(-8px)}40%{transform:translateX(7px)}60%{transform:translateX(-5px)}80%{transform:translateX(3px)}}
@media (prefers-reduced-motion:reduce){.gintroc,.gstreak,.gpop2,.gshake,.gb1,.gb2,.gfly{animation:none}.gfly{display:none}.gburst{display:none}}
.gqs{font-size:clamp(30px,8.5vw,54px);line-height:1.1}
.gpl span{font-size:26px}
.jopts{display:grid;gap:10px;margin:8px 0}.jopt{border:0;border-radius:18px;padding:14px 16px;background:#fff;color:#0E2A33;font:700 17px/1.3 Nunito,system-ui;text-align:left;box-shadow:0 4px 0 rgba(0,0,0,.2);cursor:pointer;min-height:52px}.jopt:active{transform:translateY(3px);box-shadow:0 1px 0 rgba(0,0,0,.2)}.jopt.ok{background:#7EE2A3}.jopt.no{background:#FFB09A;opacity:.85}
.fmtxt{background:#fff;color:#0E2A33;border-radius:20px;padding:20px 18px;font:800 22px/1.35 Nunito,system-ui;margin:8px 0 16px}.fmrow{display:flex;gap:12px;justify-content:center}.fmrow .gbtn{flex:1;max-width:200px}
.gnote{max-width:340px;margin:6px auto 12px;font:700 14px/1.4 Nunito,system-ui;color:rgba(255,255,255,.8)}.gbon{display:inline-block;background:rgba(7,40,50,.6);border-radius:999px;padding:4px 14px;font:800 15px Nunito,system-ui;color:#FFE08A}
.gm .gpick small{font-size:14.5px;opacity:1;color:#0E2A33;font-weight:700}
.gpick .rec.new{background:#FF5A36;color:#fff}.gpick .rec.done{background:#17964A;color:#fff}
.gfor{display:flex;align-items:center;gap:14px;width:100%;border:0;border-radius:24px;padding:14px 16px;color:#0E2A33;text-align:left;font-family:inherit;cursor:pointer;margin:6px 0 10px;box-shadow:0 6px 0 rgba(0,0,0,.2);transition:transform .12s}.gfor:active{transform:translateY(4px);box-shadow:0 2px 0 rgba(0,0,0,.2)}
.gforic .gi{width:64px;height:64px;display:block}.gfort{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}.gforl{align-self:flex-start;background:#0E2A33;color:#FFE08A;border-radius:999px;padding:2px 10px;font:800 12px Nunito,system-ui;letter-spacing:.3px;margin-bottom:3px}.gfor b{font:800 22px/1.1 "Baloo 2"}.gfor small{font:700 14.5px/1.3 Nunito,system-ui}
.gfgo{flex:none;width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.75);display:grid;place-items:center}.gfgo svg{width:22px;height:22px;margin-left:3px}
.gm .gcalm{justify-content:space-between;gap:12px;padding:10px 14px}.gct{display:flex;flex-direction:column;min-width:0}.gct b{font:800 16px "Baloo 2"}.gct small{font:700 13px/1.3 Nunito,system-ui;opacity:.85}
.gsw{position:relative;width:52px;height:30px;flex:none}.gm .gsw input.gswi{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;z-index:1}.gsw i{position:absolute;inset:0;border-radius:99px;background:rgba(255,255,255,.28);transition:background .2s;pointer-events:none}.gsw i::after{content:"";position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 2px 0 rgba(0,0,0,.2);transition:transform .2s}.gsw input:checked+i{background:#2FC468}.gsw input:checked+i::after{transform:translateX(22px)}.gsw input:focus-visible+i{outline:3px solid #FFC531;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.gpick button,.pizza path{transition:none}.gsw i,.gsw i::after{transition:none}}`;
  const st = D.createElement('style'); st.textContent = css; D.head.appendChild(st);

  const gm = D.createElement('div'); gm.className = 'gm'; gm.setAttribute('role', 'dialog'); gm.setAttribute('aria-modal', 'true'); gm.setAttribute('aria-label', 'Spellen');
  gm.innerHTML = '<div class="gtop"><button class="gx" id="gX" aria-label="Terug"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><h2 id="gTitle">Spellen</h2><div class="gst" id="gStat"></div><button class="gx ghelp" id="gHelp" type="button" aria-label="Uitleg van de kikker" hidden>?</button></div><div class="gbody" id="gBody"></div><div class="gflash" id="gFlash"></div>';
  D.body.appendChild(gm);
  const body = gm.querySelector('#gBody'), stat = gm.querySelector('#gStat'), title = gm.querySelector('#gTitle');
  let run = null;
  try { new MutationObserver(() => { const t = (title.textContent || '').trim(); if (t && t !== 'Spellen' && window.TKStat) TKStat.event('spel_' + t); }).observe(title, { childList: true, characterData: true, subtree: true }); } catch (e) {}
  const helpBtn = gm.querySelector('#gHelp'); let helpKey = null, helpOpen = false;
  const ov = D.createElement('div'); ov.className = 'gov'; ov.hidden = true; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Uitleg van de kikker'); gm.appendChild(ov);
  function closeHelp() { if (!helpOpen) return; helpOpen = false; ov.hidden = true; ov.innerHTML = ''; if (run) run.paused = false; try { G() && G().globalTimeline.resume(); } catch (e) { } }
  const stop = () => { closeHelp(); if (run) { clearInterval(run.timer); clearTimeout(run.to); (run.tw || []).forEach(t => t && t.kill && t.kill()); run.dead = 1; } run = null; reeks = 0; flyN = 0; goldN = 0; gm.querySelectorAll('.gfrog,.gpop2,.gfly').forEach(x => x.remove()); };
  gm.querySelector('#gX').onclick = () => { stop(); gm.classList.remove('on'); };

  const pad = (fill = '#2FC468') => `<svg viewBox="0 0 200 110" aria-hidden="true"><ellipse cx="100" cy="64" rx="94" ry="40" fill="rgba(0,0,0,.2)"/><ellipse cx="100" cy="55" rx="94" ry="40" fill="${fill}"/><path d="M100 55 L150 17 A94 40 0 0 1 172 28 Z" fill="#0B4A57"/><ellipse cx="80" cy="44" rx="40" ry="10" fill="#fff" opacity=".18"/></svg>`;
  let streak = 0, lastN = 0, reeks = 0, flyN = 0, goldN = 0;
  const hideStreak = () => { const o = gm.querySelector('.gstreak'); if (o) o.remove(); };
  const burst = () => { if (reduce) return; const b = D.createElement('div'); b.className = 'gburst'; const cl = ['#FFC531', '#2FC468', '#fff', '#7EC8FF', '#FF8AB8']; for (let i = 0; i < 12; i++) { const e = D.createElement('i'), a = (i / 12) * 6.283 + Math.random() * .4, d = 60 + Math.random() * 70; e.style.background = cl[i % 5]; e.style.setProperty('--dx', Math.cos(a) * d + 'px'); e.style.setProperty('--dy', Math.sin(a) * d + 'px'); b.appendChild(e); } gm.appendChild(b); setTimeout(() => b.remove(), 800); };
  const flash = c => { if (c === '#FF5A36') { streak = 0; hideStreak(); } const f = gm.querySelector('#gFlash'); f.style.background = c; G() && !reduce ? G().fromTo(f, { opacity: .35 }, { opacity: 0, duration: .4 }) : 0; };
  const prof = () => T().P();
  const rec = k => ((prof() || {}).games || {})[k] || 0;
  const setRec = (k, v) => { const p = prof(); if (!p) return false; p.games = p.games || {}; p.gameDay = Date.now(); const nw = v > (p.games[k] || 0); if (nw) p.games[k] = v; T().save(); return nw; };
  const timerStat = (sec, extra = '') => { streak = 0; lastN = 0; hideStreak(); stat.innerHTML = `<span id="gScore">0</span><span id="gTime">${sec}</span>${extra}`; };
  const calm = () => { try { return localStorage.getItem('tk-rustig') === '1'; } catch (e) { return false; } };
  const startTimer = (sec, onEnd) => { if (calm()) sec *= 2; run.left = sec; run.timer = setInterval(() => { if (!run || run.paused) return; run.left--; const t = D.getElementById('gTime'); if (t) t.textContent = run.left; if (run.left <= 0) { clearInterval(run.timer); onEnd(); } }, 1000); };
  const score = n => { if (n > lastN) { streak++; burst(); if (streak >= 3) { hideStreak(); const c = D.createElement('div'); c.className = 'gstreak'; c.textContent = 'Reeks van ' + streak; gm.appendChild(c); } } lastN = n; const s = D.getElementById('gScore'); if (s) { s.textContent = n; G() && !reduce && G().fromTo(s, { scale: 1.4 }, { scale: 1, duration: .3, ease: 'back.out(3)' }); } };

  /* antwoorden gaan naar het logboek van de app, zodat ouders het zien en de app weet wat lastig is */
  let qT = Date.now();
  const qs = () => { qT = Date.now(); };
  /* feestlaag voor alle spellen (behalve Kikkerdash, die zijn eigen effecten heeft): kikker doet mee, reeksen, confetti en geluid */
  const FLYSVG = '<svg viewBox="0 0 28 28" aria-hidden="true"><ellipse cx="9" cy="9" rx="7" ry="4.5" transform="rotate(-25 9 9)" fill="#fff" stroke="#0E2A33" stroke-width="1.4"/><ellipse cx="19" cy="9" rx="7" ry="4.5" transform="rotate(25 19 9)" fill="#fff" stroke="#0E2A33" stroke-width="1.4"/><ellipse cx="14" cy="17" rx="5" ry="7" fill="#0E2A33"/><circle cx="14" cy="10" r="3.4" fill="#0E2A33"/></svg>';
  const funFx = right => {
    if (gm.querySelector('#kd,#kr')) return;
    const p = prof(); let fr = gm.querySelector('.gfrog');
    if (!fr && window.Kikker) { fr = D.createElement('div'); fr.className = 'gfrog'; gm.appendChild(fr); }
    const mood = m => { if (fr) { fr.innerHTML = T().frog(p ? p.c : '#17964A', innerWidth >= 700 ? 78 : 46, m, p ? p.outfit || '' : ''); } };
    if (right) {
      reeks++; flyN++; mood('blij');
      { let c = D.getElementById('gFly'); if (!c && stat) { c = D.createElement('span'); c.id = 'gFly'; stat.appendChild(c); } if (c) c.innerHTML = FLYSVG + flyN; if (!reduce) { const fy = D.createElement('div'); fy.className = 'gfly'; fy.innerHTML = FLYSVG; gm.appendChild(fy); setTimeout(() => fy.remove(), 900); } }
      if (flyN % 5 === 0) { let t; if (run && run.timer && run.left > 0) { run.left += 4; const tt = D.getElementById('gTime'); if (tt) tt.textContent = run.left; t = 'Gouden vlieg! +4 sec'; } else { goldN++; t = 'Gouden vlieg! +1 vliegje'; } try { T().SFX.munt(); } catch (e) {} const g2 = D.createElement('div'); g2.className = 'gpop2 big'; g2.style.top = '150px'; g2.textContent = t; gm.appendChild(g2); setTimeout(() => g2.remove(), 1300); burst(); } fr && (fr.classList.remove('gb1', 'gb2'), void fr.offsetWidth, fr.classList.add('gb1'));
      const big = reeks === 5 || reeks === 10 || (reeks > 10 && reeks % 5 === 0), t = reeks === 3 ? '3 op rij!' : reeks === 5 ? 'Wat een reeks!' : reeks === 10 ? 'Onstuitbaar!' : big ? reeks + ' op rij!' : ['Goed!', 'Top!', 'Yes!', 'Lekker!'][reeks % 4];
      const pp = D.createElement('div'); pp.className = 'gpop2' + (big ? ' big' : ''); pp.textContent = t; gm.appendChild(pp); setTimeout(() => pp.remove(), 1200);
      if (reeks === 3 || reeks === 5) { try { T().SFX.vonk(); } catch (e) {} }
      if (big) { try { T().SFX.level(); } catch (e) {} burst(); setTimeout(burst, 220); setTimeout(burst, 440); }
    } else {
      reeks = 0; mood('oei'); fr && (fr.classList.remove('gb1', 'gb2'), void fr.offsetWidth, fr.classList.add('gb2')); setTimeout(() => mood('blij'), 1400);
      body.classList.remove('gshake'); void body.offsetWidth; body.classList.add('gshake'); setTimeout(() => body.classList.remove('gshake'), 450);
    }
  };
  const lg = (sub, skill, ok, o = {}) => { try { funFx(!!ok); } catch (e) {} try { const now = Date.now(); T().logAns(Object.assign({ sub, skill, ok, ms: now - qT }, o)); qT = now; } catch (e) {} };
  const grp = () => { const p = prof(); return p && +p.groep >= 8 ? 8 : 7; };
  const nl = n => Number(n).toLocaleString('nl-NL', { useGrouping: false, maximumFractionDigits: 3 });
  const dayK = () => new Date().toDateString();
  const doneToday = () => { const b = (prof() || {}).gameBon; return b && b.d === dayK() ? b.k : []; };
  /* een spel levert per dag 1 ster op (2 bij een nieuw record), zodat spelen meetelt voor de kikker */
  function bonusRound(key, nw, n) { const p = prof(); if (!p || !n || !nw || p.brDay !== dayK() || p.brKey !== key || p.brDone) return 0; p.brDone = 1; p.bonus = (p.bonus || 0) + 3; T().save(); return 3; }
  function gameBonus(key, nw, n) { const p = prof(); if (!p || !n) return 0; if (!p.gameBon || p.gameBon.d !== dayK()) p.gameBon = { d: dayK(), k: [] }; if (p.gameBon.k.includes(key)) return 0; p.gameBon.k.push(key); const add = nw ? 2 : 1; p.bonus = (p.bonus || 0) + add; T().save(); return add; }

  /* dagdoel: 3 verschillende spellen per dag, daarna +2 sterren om uit te geven */
  const DOEL = 3, doelNu = () => doneToday().filter(k => k !== 'vlieg').length;
  function doelCheck() { const p = prof(); if (!p || doelNu() < DOEL || p.goalDay === dayK()) return 0; p.goalDay = dayK(); p.goalN = (p.goalN || 0) + 1; p.bonus = (p.bonus || 0) + 2; T().save(); return 2; }
  const doelBlok = () => { const c = Math.min(DOEL, doelNu()), p = prof(), ok = c >= DOEL; return `<div class="gdoel${ok ? ' ok' : ''}"><b>${ok ? 'Dagdoel gehaald!' : 'Dagdoel: ' + DOEL + ' spellen'}</b><span class="gdd">${Array.from({ length: DOEL }, (_, i) => `<i class="${i < c ? 'on' : ''}">\u2713</i>`).join('')}</span><small>${ok ? 'Super! Elk spel is nu extra oefening voor je records.' : c ? `Nog ${DOEL - c} ${DOEL - c === 1 ? 'spel' : 'spellen'} voor +2 vliegjes.` : 'Speel er 3 verschillende en vang +2 vliegjes.'}</small></div>`; };
  const volgendTip = key => { const today = doneToday(), order = ['dash', 'tafel', 'regen', 'verhaal', 'omreken', 'feit', 'pizza', 'jager', 'korting', 'dictee', 'kikkerrace', 'snel', 'ontleed']; const k = order.find(x => x !== key && GAMES[x] && !today.includes(x) && !rec(x)) || order.find(x => x !== key && GAMES[x] && !today.includes(x)); return k || null; };
  /* gouden vliegen in spellen zonder timer: +1 \u2605 per gouden vlieg, maximaal 3 per dag */
  function goldAward(g) { const p = prof(); if (!p || !g) return 0; if (p.flyDay !== dayK()) { p.flyDay = dayK(); p.flyGot = 0; } const add = Math.max(0, Math.min(g, 3 - (p.flyGot || 0))); if (add) { p.flyGot += add; p.bonus = (p.bonus || 0) + add; T().save(); } return add; }
  function end(key, name, n, unit) {
    const old = rec(key), nw = setRec(key, n); const fl = flyN, gold = goldN; const brBon = bonusRound(key, nw, n), bon = gameBonus(key, nw, n) + brBon, goalBon = doelCheck(), flyBon = goldAward(gold); stop(); stat.innerHTML = ''; hideStreak(); const stars = !n ? 0 : nw ? 3 : n >= old * .7 ? 2 : 1;
    const p = prof();
    body.innerHTML = `<div class="gend">${T().frog(p ? p.c : '#17964A', 120, n ? 'blij' : 'oei', p ? p.outfit || '' : '')}<div class="gstars">${[0, 1, 2].map(i => `<svg class="st${i < stars ? ' on' : ''}" viewBox="0 0 24 24"><path d="M12 1.8l3 6.4 7 .8-5.2 4.8 1.4 6.9L12 17.2 5.8 20.7l1.4-6.9L2 8.999l7-.8z"/></svg>`).join('')}</div><h3>${nw && n ? 'Nieuw record!' : n ? 'Goed gedaan!' : 'Volgende keer beter'}</h3><p>${n} ${unit}. Je record is ${Math.max(n, rec(key))}.</p>${bon ? `<p><span class="gbon">+${bon} ${bon === 1 ? 'vliegje' : 'vliegjes'}</span></p>${brBon ? `<p class="gnote"><b>Bonusronde gehaald!</b> Je verbrak je record. Dat is +3 vliegjes extra.</p>` : ''}<p class="gnote">De drie sterren laten zien hoe goed je het deed. Je vliegjes ruil je in De Vijver.</p>` : n ? `<p class="gnote">Voor dit spel ving je vandaag al een vliegje. Morgen weer!</p>` : ''}${fl ? `<p class="gnote" style="display:flex;gap:6px;align-items:center;justify-content:center">${FLYSVG} ${fl} ${fl === 1 ? 'vliegje' : 'vliegjes'} gevangen${flyBon ? ` en <b>+${flyBon} ${flyBon === 1 ? 'vliegje' : 'vliegjes'}</b> van gouden vliegen` : ''}</p>` : ''}${goalBon ? `<p><span class="gbon">Dagdoel gehaald! +${goalBon} vliegjes extra</span></p>` : ''}${n && !nw && old > n ? `<p class="gnote">Nog ${old - n + 1} erbij voor een nieuw record!</p>` : ''}${doelBlok()}<button class="gbtn" id="gAgain">Nog een keer</button>${(() => { const t = volgendTip(key); return t ? `<button class="gbtn alt gtry" id="gTry" data-g="${t}">Probeer ook: ${GAMES[t].naam.replace('\u00AD', '')}</button>` : ''; })()}<button class="gbtn alt" id="gBack">Ander spel</button></div>`;
    if (goalBon) { try { T().SFX.level(); } catch (e) {} burst(); setTimeout(burst, 250); setTimeout(burst, 500); }
    if (nw && n) T().SFX.level(); else T().SFX.goed();
    if (G() && !reduce) G().from(body.querySelectorAll('.gstars svg.on'), { scale: 0, rotation: -40, duration: .5, stagger: .18, delay: .2, ease: 'back.out(3)', onStart() { try { T().SFX.munt(); } catch (e) {} } });
    const f = body.querySelector('.fk'); f && window.Kikker && (n ? Kikker.hop(f) : Kikker.wobble(f));
    body.querySelector('#gAgain').onclick = () => GAMES[key].play(true);
    const gt = body.querySelector('#gTry'); if (gt) gt.onclick = () => { T().SFX.tik(); GAMES[gt.dataset.g].play(); };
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
      const hi = grp() >= 8 ? 12 : 10; const pool = weak.length && Math.random() < .5 ? weak : Array.from({ length: hi - 1 }, (_, i) => i + 2);
      const a = pool[rnd(pool.length)], b = 2 + rnd(hi - 1), ans = a * b;
      const opts = new Set([ans]);
      [ans + a, ans - a, ans + b, ans - b, (a + 1) * b, a * (b + 1), ans + 1, ans - 1].sort(() => Math.random() - .5).forEach(v => { if (opts.size < 4 && v > 0) opts.add(v); });
      body.querySelector('#tq').textContent = `${a} × ${b}`; qs(); let first = true;
      const tp = body.querySelector('#tp');
      tp.innerHTML = shuf([...opts]).map(v => `<button class="gpad" data-v="${v}">${pad()}<span>${v}</span></button>`).join('');
      G() && !reduce && G().from(tp.children, { scale: .6, opacity: 0, duration: .25, stagger: .05, ease: 'back.out(2)' });
      tp.onclick = e => {
        const btn = e.target.closest('.gpad'); if (!btn || !run) return;
        if (first) { first = false; lg('rekenen', 'tafels', +btn.dataset.v === ans, { q: `${a} × ${b}`, g: btn.dataset.v, a: ans, tafel: a }); }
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
      const need = t * slices / n; const sel = new Set(); let tried = false; qs();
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
        if (!tried) { tried = true; lg('rekenen', 'breuken', sel.size === need, { q: `${t}/${n} deel`, g: sel.size, a: need }); }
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
  /* woordenregen maakt zijn zinnen zelf: veel meer variatie, en groep 8 krijgt meer verleden tijd */
  const RG_D = [['wor', 'boos'], ['wor', 'moe'], ['wor', 'groot'], ['vin', 'het leuk'], ['vin', 'de film mooi'], ['hou', 'van pizza'], ['hou', 'de bal vast'], ['rij', 'naar school'], ['rij', 'op de fiets'], ['antwoor', 'snel'], ['bie', 'hulp aan'], ['bin', 'de veters vast'], ['laa', 'de vaatwasser in']];
  const RG_T = [['zi', 'op de bank'], ['ee', 'een appel'], ['wee', 'het antwoord'], ['praa', 'te veel']];
  const RG_PT = [['werk', 'hard'], ['kook', 'soep'], ['fiets', 'naar school'], ['stop', 'bij het licht'], ['wacht', 'op de bus'], ['praat', 'te veel'], ['lach', 'om de grap'], ['dans', 'op het feest'], ['schaats', 'op het ijs'], ['blaf', 'hard'], ['rust', 'even uit'], ['zet', 'thee'], ['pak', 'zijn tas'], ['kus', 'haar oma'], ['hoop', 'op mooi weer']];
  const RG_PD = [['speel', 'buiten'], ['leer', 'voor de toets'], ['bel', 'haar oma'], ['woon', 'in Maastricht'], ['hoor', 'een vogel'], ['wandel', 'door het bos'], ['luister', 'naar muziek'], ['deel', 'zijn koek'], ['vul', 'de fles'], ['bouw', 'een hut']];
  const cap = x => x.charAt(0).toUpperCase() + x.slice(1);
  function rgItem() {
    const g = grp(), r = Math.random();
    if (r < .2) { const L = rnd(2) ? EIJ : AUOU; const [w, a] = L[rnd(L.length)]; return [w, a, a === 'ei' || a === 'ij' ? ['ei', 'ij'] : ['au', 'ou']]; }
    if (r < .28) { const w = WOORDEN[rnd(WOORDEN.length)]; return [w[0], w[1], ['d', 't', 'dt']]; }
    const DT = ['d', 't', 'dt'];
    if (r < (g >= 8 ? .5 : .82)) {
      if (rnd(5) === 0) { const [st, rest] = pick(RG_T); return [`${pick(['Ik', 'Hij', 'Jij', 'Zij'])} ${st}_ ${rest}.`, 't', DT]; }
      const [st, rest] = pick(RG_D);
      if (rnd(4) === 0) return [`${cap(st)}_ jij ${rest}?`, 'd', DT];
      const sub = pick(['Ik', 'Hij', 'Zij', 'Jij', 'Het meisje', 'Mijn zus', 'De juf', 'Sem', 'Mila']);
      return [`${sub} ${st}_ ${rest}.`, sub === 'Ik' ? 'd' : 'dt', DT];
    }
    const useT = rnd(2) === 0, list = useT ? RG_PT : RG_PD, ans = useT ? 't' : 'd';
    if (rnd(5) < 2) { const L2 = list.filter(x => !/t$/.test(x[0]) && x[0] !== 'lach'); const [st] = pick(L2); const sub = pick(['Ik', 'Wij', 'Mila']); return [`Gisteren ${sub === 'Ik' ? 'heb' : sub === 'Wij' ? 'hebben' : 'heeft'} ${sub.toLowerCase() === 'ik' ? 'ik' : sub.toLowerCase() === 'wij' ? 'wij' : 'Mila'} ge${st}_.`, ans, DT]; }
    const [st, rest] = pick(list); const pl = rnd(2) === 0;
    return [`${pl ? pick(['Wij', 'De kinderen', 'Mila en Sem']) : pick(['Ik', 'Hij', 'Zij', 'Mijn broer', 'De juf'])} ${st}_${pl ? 'en' : 'e'} ${rest}.`, ans, DT];
  }
  function regen() {
    stop(); run = { n: 0, miss: 0, tw: [] }; title.textContent = 'Woordenregen';
    stat.innerHTML = `<span id="gScore">0</span><span id="gLife">❤❤❤</span>`;
    body.innerHTML = '<div class="rain" id="rn"></div><div class="water"></div><div class="dkeys" id="dk"></div>';
    const rn = body.querySelector('#rn'), dk = body.querySelector('#dk'); let cur = null; let speed = calm() ? 13 : (grp() >= 8 ? 6.5 : 7.5); const recent = [];
    const skOf = a => ['d', 't', 'dt'].includes(a) ? 'werkwoorden' : 'spelling';
    const lose = () => { run.miss++; D.getElementById('gLife').textContent = '❤❤❤'.slice(0, Math.max(0, 3 - run.miss)) || '·'; if (run.miss >= 3) { setTimeout(() => end('regen', 'Woordenregen', run.n, run.n === 1 ? 'woord goed' : 'woorden goed'), 500); return true; } return false; };
    const drop = () => {
      if (!run || run.dead) return;
      let it; for (let t = 0; t < 14; t++) { it = rgItem(); if (!recent.includes(it[0])) break; } recent.push(it[0]); if (recent.length > 40) recent.shift();
      const [zin, ans, opts] = it; dk.innerHTML = opts.map(k => `<button data-k="${k}">${k}</button>`).join(''); qs();
      const el = D.createElement('div'); el.className = 'drop'; el.innerHTML = zin.replace('_', '<u>_</u>'); rn.appendChild(el); cur = { el, ans, zin };
      const H = rn.clientHeight - 170;
      if (G() && !reduce) { cur.tw = G().fromTo(el, { y: -60, rotation: (Math.random() - .5) * 8 }, { y: H, rotation: 0, duration: speed, ease: 'none', onComplete: () => { if (!run || cur.el !== el) return; lg('taal', skOf(ans), false, { q: zin, g: '', a: ans, ms: speed * 1000 }); T().SFX.plons(); flash('#FF5A36'); el.remove(); cur = null; if (!lose()) run.to = setTimeout(drop, 400); } }); run.tw.push(cur.tw); }
      else { el.style.top = '30%'; }
    };
    dk.onclick = e => {
      const b = e.target.closest('button'); if (!b || !cur || !run) return;
      const c = cur; cur = null; c.tw && c.tw.kill();
      const u = c.el.querySelector('u'); lg('taal', skOf(c.ans), b.dataset.k === c.ans, { q: c.zin, g: b.dataset.k, a: c.ans });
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
  /* zinnengenerator voor Ontleden en Kikkerdash: honderden verschillende zinnen, steeds met de goede woordsoort en rol */
  const ZG = {
    adjS: [['groot', 'grote'], ['klein', 'kleine'], ['lief', 'lieve'], ['vrolijk', 'vrolijke'], ['sterk', 'sterke'], ['slim', 'slimme'], ['oud', 'oude'], ['leuk', 'leuke'], ['dik', 'dikke'], ['lang', 'lange']],
    adjO: [['groot', 'grote'], ['klein', 'kleine'], ['mooi', 'mooie'], ['nieuw', 'nieuwe'], ['oud', 'oude'], ['leuk', 'leuke'], ['rood', 'rode'], ['wit', 'witte'], ['zwart', 'zwarte']],
    zn: [['hond', 'honden', 'de'], ['kat', 'katten', 'de'], ['vogel', 'vogels', 'de'], ['kikker', 'kikkers', 'de'], ['juf', 'juffen', 'de'], ['meester', 'meesters', 'de'], ['bakker', 'bakkers', 'de'], ['jongen', 'jongens', 'de'], ['vrouw', 'vrouwen', 'de'], ['man', 'mannen', 'de'], ['kind', 'kinderen', 'het'], ['meisje', 'meisjes', 'het'], ['konijn', 'konijnen', 'het'], ['paard', 'paarden', 'het'], ['schaap', 'schapen', 'het'], ['opa', "opa's", 'de'], ['buurman', 'buurmannen', 'de']],
    namen: ['Mila', 'Sem', 'Noor', 'Daan', 'Lotte', 'Finn', 'Emma', 'Luca', 'Saar', 'Noah', 'Julia', 'Liam'],
    pron: [['Hij', 0], ['Zij', 1], ['Wij', 1], ['Jullie', 1]],
    intr: [['loopt', 'lopen'], ['rent', 'rennen'], ['zingt', 'zingen'], ['werkt', 'werken'], ['slaapt', 'slapen'], ['lacht', 'lachen'], ['fluit', 'fluiten'], ['springt', 'springen'], ['zwemt', 'zwemmen'], ['speelt', 'spelen'], ['danst', 'dansen'], ['wacht', 'wachten']],
    obj: { boek: 'het', brief: 'de', verhaal: 'het', tijdschrift: 'het', taart: 'de', appel: 'de', brood: 'het', koekje: 'het', pizza: 'de', huis: 'het', fiets: 'de', bal: 'de', toren: 'de', hut: 'de', puzzel: 'de', cadeau: 'het', tas: 'de', schilderij: 'het' },
    tr: [['leest', 'lezen', 'gelezen', ['boek', 'brief', 'verhaal', 'tijdschrift']], ['eet', 'eten', 'gegeten', ['taart', 'appel', 'brood', 'koekje', 'pizza']], ['bakt', 'bakken', 'gebakken', ['taart', 'brood', 'koekje', 'pizza']], ['tekent', 'tekenen', 'getekend', ['huis', 'fiets', 'bal', 'toren']], ['bouwt', 'bouwen', 'gebouwd', ['huis', 'toren', 'hut', 'puzzel']], ['maakt', 'maken', 'gemaakt', ['cadeau', 'puzzel', 'taart', 'hut']], ['koopt', 'kopen', 'gekocht', ['cadeau', 'fiets', 'tas', 'boek', 'bal', 'brood']], ['zoekt', 'zoeken', 'gezocht', ['tas', 'bal', 'boek', 'cadeau', 'fiets']], ['vindt', 'vinden', 'gevonden', ['tas', 'bal', 'boek', 'cadeau', 'fiets']], ['pakt', 'pakken', 'gepakt', ['tas', 'bal', 'boek', 'koekje', 'appel']], ['schildert', 'schilderen', 'geschilderd', ['huis', 'schilderij', 'hut']]],
    tijd: ['vandaag', 'morgen', 'nu', 'soms', 'vaak', 'altijd', 'straks'],
    wijze: ['vrolijk', 'hard', 'zacht', 'snel', 'langzaam', 'rustig', 'graag'],
    pp: [['in', 'de', 'tuin'], ['in', 'het', 'park'], ['op', 'het', 'plein'], ['bij', 'de', 'rivier'], ['in', 'de', 'klas'], ['aan', 'het', 'water'], ['naast', 'het', 'huis'], ['onder', 'de', 'boom'], ['op', 'school'], ['achter', 'de', 'school']]
  };
  const zp = a => a[rnd(a.length)];
  function zinGen() {
    const adjOpt = (art, het, L) => { if (Math.random() < .45) return null; const [b, e] = zp(L); return art === 'een' && het ? b : e; };
    const subj = () => {
      const k = Math.random();
      if (k < .5) { const [sg, pl, g] = zp(ZG.zn), isPl = Math.random() < .35, art = isPl ? 'de' : (Math.random() < .3 ? 'een' : g), a = adjOpt(art, g === 'het', ZG.adjS); return { pl: isPl, t: [`${art}|lw|ow`, ...(a ? [`${a}|bn|ow`] : []), `${isPl ? pl : sg}|zn|ow`] }; }
      if (k < .7) return { pl: false, t: [`${zp(ZG.namen)}|zn|ow`] };
      if (k < .82) { const a = zp(ZG.namen); let b; do b = zp(ZG.namen); while (b === a); return { pl: true, t: [`${a}|zn|ow`, 'en|vw|ow', `${b}|zn|ow`] }; }
      const [w, pl] = zp(ZG.pron); return { pl: !!pl, t: [`${w}|vnw|ow`] };
    };
    const objNP = n => { const g = ZG.obj[n], art = Math.random() < .6 ? 'een' : g, a = adjOpt(art, g === 'het', ZG.adjO); return [`${art}|lw`, ...(a ? [`${a}|bn`] : []), `${n}|zn`]; };
    const pp = () => zp(ZG.pp).map((w, i, arr) => `${w}|${i === 0 ? 'vz' : (arr.length === 3 && i === 1 ? 'lw' : 'zn')}`);
    const S = subj(), k = Math.random(); let t;
    if (k < .2) { const [a, b] = zp(ZG.intr); t = [...S.t, `${S.pl ? b : a}|ww|pv`, `${zp(ZG.wijze)}|bw`]; }
    else if (k < .38) { const [a, b, , os] = zp(ZG.tr); t = [...S.t, `${S.pl ? b : a}|ww|pv`, ...objNP(zp(os))]; }
    else if (k < .55) { const [a, b, , os] = zp(ZG.tr); t = [`${zp(ZG.tijd)}|bw`, `${S.pl ? b : a}|ww|pv`, ...S.t, ...objNP(zp(os))]; }
    else if (k < .68) { const [a, b] = zp(ZG.intr); t = [...S.t, `${S.pl ? b : a}|ww|pv`, ...pp()]; }
    else if (k < .8) { const [, b, d, os] = zp(ZG.tr); t = [...S.t, `${S.pl ? 'hebben' : 'heeft'}|ww|pv`, ...objNP(zp(os)), `${d}|ww`]; }
    else if (k < .9) { const [a, b] = zp(ZG.intr); t = [...pp(), `${S.pl ? b : a}|ww|pv`, ...S.t, `${zp(ZG.wijze)}|bw`]; }
    else { const [a, b] = zp(ZG.intr); t = [`${zp(ZG.tijd)}|bw`, `${S.pl ? b : a}|ww|pv`, ...S.t, ...pp()]; }
    const z = t.map(w => { const [x, y, r] = w.split('|'); return { t: x, s: y, r: r || '' }; });
    z[0].t = z[0].t[0].toUpperCase() + z[0].t.slice(1);
    z.forEach((w, i) => { if (i && w.s !== 'zn') w.t = w.t.toLowerCase(); if (i && w.s === 'zn' && !ZG.namen.includes(w.t)) w.t = w.t.toLowerCase(); });
    return z;
  }
  const zinKies = (used) => { for (let i = 0; i < 12; i++) { const z = Math.random() < .1 ? ZINNEN[rnd(ZINNEN.length)] : zinGen(), key = z.map(x => x.t).join(' '); if (!used || !used.has(key)) { used && used.add(key); return z; } } return zinGen(); };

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
    soort() { const zin = zinKies(), soort = ['zn', 'ww', 'bn'][rnd(3)], goed = zin.filter(x => x.s === soort); if (!goed.length) return KDGEN.soort(); const fout = shuf(zin.filter(x => x.s !== soort && x.s !== 'lw')).slice(0, 2).map(x => x.t); if (fout.length < 2) return KDGEN.soort(); const g = goed[rnd(goed.length)].t; return { q: zin.map(x => x.t).join(' '), sub: `Pak het ${SOORT[soort]}`, o: [g, ...fout], ok: null, okSet: goed.map(x => x.t), key: `s${soort}${zin.map(x => x.t).join('')}`, sent: zin.map(x => x.t).join(' ') }; }
  };
  const KDM = { tafel: ['rekenen', 'tafels'], delen: ['rekenen', 'delen'], plus: ['rekenen', 'hoofdrekenen'], min: ['rekenen', 'hoofdrekenen'], dubbel: ['rekenen', 'hoofdrekenen'], afronden: ['rekenen', 'afronden'], procent: ['rekenen', 'procenten'], breuk: ['rekenen', 'breuken'], kwadraat: ['rekenen', 'vermenigvuldigen'], dt: ['taal', 'werkwoorden'], eij: ['taal', 'spelling'], lid: ['taal', 'grammatica'], mv: ['taal', 'spelling'], vk: ['taal', 'spelling'], tg: ['taal', 'woordenschat'], sy: ['taal', 'woordenschat'], soort: ['taal', 'grammatica'] };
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
    let rip = [], fish = [], obs = [], flies = [], gates = [], parts = [], pops = [], lastGateX = 0, bag = [], quiet = 0;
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
      if (st.yoff <= .5) { st.vx = (st.vx || 0) + (st.jx || (kx.r - kx.l)) * 60; st.vy = V1; st.jumps = 1; st.squash = -.25; T().SFX.boing(); addPart(FX, gy, 6, '#fff', { v: 70, up: 30, life: .35, s: 3 }); rip.push({ x: FX - 78 + st.dist, t0: st.t, y: gy + 34 }); }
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
      g.done = true; g.doneAt = st.t; const n = g.opts.length; let pick = 0, bd = 1e9; for (let i = 0; i < n; i++) { const d = Math.abs(st.yoff - ZY[i]); if (d < bd) { bd = d; pick = i; } }
      g.res = pick; const good = pick === g.zOk, by = gy - FR - ZY[pick];
      { const m = KDM[g.q.t] || ['rekenen', 'hoofdrekenen']; lg(m[0], m[1], good, { q: String(g.q.q).slice(0, 60), g: g.opts[pick], a: g.q.ok, ms: 7000 }); }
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
      /* afgehandelde vraag: antwoorden blijven kort zichtbaar (goed/fout) en vervagen dan, zodat ze niet bij de nieuwe vraag lijken te horen */
      const fa = g.done ? Math.max(0, 1 - Math.max(0, st.t - g.doneAt - .9) / .5) : 1; if (fa <= 0) return;
      ctx.save(); ctx.globalAlpha = fa; ctx.strokeStyle = near > 0 ? 'rgba(255,224,138,' + (.3 + .6 * near) + ')' : 'rgba(255,255,255,.28)'; ctx.setLineDash([6, 8]); ctx.lineWidth = 2 + 3 * near; ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x, ltop); ctx.stroke(); ctx.setLineDash([]);
      if (!g.done && st.score < 3 && x < sw - 30 && x > 20) { ctx.font = '800 14px Nunito,sans-serif'; const lw = ctx.measureText('Hier kies je').width + 20, lx = Math.max(lw / 2 + 4, Math.min(sw - lw / 2 - 4, x)); const qb = (qEl.offsetTop + qEl.offsetHeight + 6) / S, onder = ltop - 28 < qb; /* past het label niet onder de vraagbalk, zet het dan onder de lijn */ ctx.fillStyle = '#FFC531'; ctx.beginPath(); if (onder) { ctx.moveTo(x - 6, gy + 12); ctx.lineTo(x + 6, gy + 12); ctx.lineTo(x, gy + 3); } else { ctx.moveTo(x - 6, ltop - 4); ctx.lineTo(x + 6, ltop - 4); ctx.lineTo(x, ltop + 5); } ctx.closePath(); ctx.fill(); const ly = onder ? gy + 12 : ltop - 28; rrect(lx - lw / 2, ly, lw, 24, 12); ctx.fill(); ctx.fillStyle = '#3B2A00'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('Hier kies je', lx, ly + 12); }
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
      // leven in het water: bellen, glinsteringen, rimpels
      ctx.lineWidth = 1.5; for (let i = 0; i < 8; i++) { const bx = (((i * 97 - st.dist * .4) % (sw + 60)) + sw + 60) % (sw + 60) - 30, span = Math.max(30, hh - gy - 16), by = hh - ((st.t * (12 + (i % 3) * 5) + i * 29) % span); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(bx + Math.sin(st.t * 2 + i) * 3, by, 2 + (i % 3), 0, 7); ctx.stroke(); }
      ctx.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 6; i++) { const gx = (((i * 131 - st.dist * .7) % (sw + 60)) + sw + 60) % (sw + 60) - 30, a = .5 + .5 * Math.sin(st.t * 3 + i * 2); ctx.globalAlpha = a * .6; ctx.fillRect(gx, gy + 24 + (i % 3) * 20, 10 + a * 8, 2); } ctx.globalAlpha = 1;
      if (st.nf == null) st.nf = st.t + 2; if (st.started && st.t > st.nf) { const fx = st.dist + 70 + Math.random() * Math.max(60, sw - 140), d = 1 + Math.random() * .4; fish.push({ x: fx, t0: st.t, d, h: 60 + Math.random() * 40 }); rip.push({ x: fx, t0: st.t, y: gy + 40 }, { x: fx + 30 * d, t0: st.t + d, y: gy + 40, big: 1 }); st.nf = st.t + 3 + Math.random() * 4; }
      rip = rip.filter(q => st.t - q.t0 < 1); rip.forEach(q => { const age = st.t - q.t0; if (age < 0) return; const k = age / .9; ctx.strokeStyle = 'rgba(255,255,255,' + (.5 * (1 - k)) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(scr(q.x), q.y, (q.big ? 10 : 6) + k * (q.big ? 46 : 30), (q.big ? 3 : 2) + k * (q.big ? 11 : 7), 0, 0, 7); ctx.stroke(); });
      // oever
      ctx.fillStyle = c('gr'); ctx.fillRect(-10, gy, sw + 20, 18); ctx.fillStyle = snow ? '#F4FAFF' : c('gt'); ctx.fillRect(-10, gy - 3, sw + 20, 9);
      ctx.fillStyle = 'rgba(0,0,0,.12)'; const off = (st.dist % 40); for (let x = -off; x < sw + 40; x += 40) ctx.fillRect(x, gy + 8, 18, 4);
      if (snow) { ctx.fillStyle = '#fff'; for (let x = -off; x < sw + 40; x += 40) { ctx.beginPath(); ctx.arc(x + 10, gy - 3, 7, Math.PI, 0); ctx.fill(); } }
      // riet op de voorgrond (alleen sfeer)
      ctx.strokeStyle = 'rgba(14,107,58,.55)'; ctx.lineWidth = 3; ctx.lineCap = 'round'; for (let i = 0; i < 9; i++) { const x = (((i * 83 - st.dist * .55) % (sw + 80)) + sw + 80) % (sw + 80) - 40; ctx.beginPath(); ctx.moveTo(x, gy + 14); ctx.quadraticCurveTo(x + 3 * Math.sin(st.t + i), gy - 6, x + 5, gy - 16 - (i % 3) * 5); ctx.stroke(); }
      fish = fish.filter(f => st.t - f.t0 < f.d); fish.forEach(f => { const u = (st.t - f.t0) / f.d, x = scr(f.x) + u * 30 * f.d, y = gy + 40 - Math.sin(u * Math.PI) * f.h, ang = Math.atan2(Math.cos(u * Math.PI) * f.h * Math.PI / f.d * -1 * -1, 30) * -1; ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.cos(u * Math.PI) * .9); ctx.fillStyle = '#FF9A3C'; ctx.beginPath(); ctx.ellipse(0, 0, 13, 7, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(-20, -7); ctx.lineTo(-20, 7); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(7, -2, 2.2, 0, 7); ctx.fill(); ctx.fillStyle = '#0E2A33'; ctx.beginPath(); ctx.arc(7.5, -2, 1, 0, 7); ctx.fill(); ctx.restore(); });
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
      requestAnimationFrame(loop); if (paused || R.paused) return; let dt = Math.min(.04, (now - last) / 1000); last = now; if (!st.started) { st.t += dt; st.phaseK = 1; stepFrog(dt); draw(); return; }
      if (st.dead) { st.t += dt; stepFrog(dt); step(dt * .4); draw(); return; }
      step(dt); draw();
    };
    function stepFrog(dt) {
      st.t += dt; if (st.started) { const ax = st.jx || (kx.r - kx.l), tgt = ax * 280, acc = st.yoff > .5 ? 800 : 2400; st.vx = (st.vx || 0) + Math.max(-acc * dt, Math.min(acc * dt, tgt - (st.vx || 0))); const nf = FX + st.vx * dt; FX = Math.max(34, Math.min(sw - 40, nf)); if (FX !== nf) st.vx = 0; }
 if (st.yoff > 0 || st.vy > 0) { st.vy -= GR * dt; st.yoff += st.vy * dt; if (st.yoff <= 0) { const hard = st.vy < -500; st.yoff = 0; st.vy = 0; st.jumps = 0; st.spin = 0; if (hard) { st.squash = .3; T().SFX.landing(); rip.push({ x: FX - 78 + st.dist, t0: st.t, y: gy + 36, big: 1 }); addPart(FX, gy, 7, ['#fff', '#CFEFD8'], { v: 80, up: 20, life: .4, s: 3 }); } if (st.buf > 0) { st.buf = 0; jump(); } } }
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
    'lastige woorden': ['restaurant', 'ongeveer', 'bijvoorbeeld', 'nauwkeurig', 'gemakkelijk', 'verschillend', 'tegenwoordig', 'uitzondering', 'beschrijving', 'toevallig'],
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
      const w = words[i]; tries = 0; qs();
      body.innerHTML = `<div class="dct"><div class="gsub">Woord ${i + 1} van ${words.length}</div><button class="dplay" id="dPlay" aria-label="Luister">${canSpeak() ? '🔊' : '👀'}<span>${canSpeak() ? 'Luister' : 'Kijk goed'}</span></button><div class="dflash" id="dFlash"></div><input id="dIn" class="din" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Typ het woord"><div class="dfb" id="dFb"></div><button class="gbtn" id="dGo">Controleren</button></div>`;
      const inp = body.querySelector('#dIn'), fb = body.querySelector('#dFb');
      const play = () => { if (canSpeak() && speak(w)) return; const f = body.querySelector('#dFlash'); f.textContent = w; setTimeout(() => f.textContent = '', 1300); };
      body.querySelector('#dPlay').onclick = play; setTimeout(play, 300); inp.focus();
      const check = () => { const v = inp.value.trim().toLowerCase(); if (!v) return; if (!tries) lg('taal', 'spelling', v === w, { q: w, g: v, a: w });
        if (v === w) { if (!tries) good++; D.getElementById('gScore').textContent = good; T().SFX.goed(); fb.innerHTML = `<b class="ok">Goed zo!</b>`; i++; R.to = setTimeout(show, 800); }
        else { tries++; T().SFX.fout(); const diff = [...w].map((c, k) => v[k] === c ? c : `<u>${c}</u>`).join(''); fb.innerHTML = tries < 2 ? `<b>Bijna.</b> Luister nog eens en probeer het opnieuw.` : `<b>Zo schrijf je het:</b> <span class="dw">${diff}</span>`; if (tries >= 2) { i++; R.to = setTimeout(show, 2200); } else { inp.select(); play(); } } };
      body.querySelector('#dGo').onclick = check; inp.onkeydown = e => { if (e.key === 'Enter') check(); };
    };
    show();
  }

  /* ---------- Ontleden: tik de goede woorden aan, en je vijver loopt vol ---------- */
  function ontleden() {
    stop(); title.textContent = 'Ontleden'; run = { tw: [] }; const R = run; let n = 0, good = 0; const tot = 10; const usedZ = new Set();
    const DIER = ['🐟', '🐠', '🦆', '🐢', '🐸', '🦋', '🐌', '🐞', '🪷', '🦢'];
    stat.innerHTML = `<span id="gScore">0</span><span>${tot} zinnen</span>`;
    const next = () => {
      if (n >= tot) return end('ontleed', 'Ontleden', good, `van de ${tot} zinnen helemaal goed`);
      const zin = zinKies(usedZ); const opts = [['pv', 'Tik de persoonsvorm', x => x.r === 'pv'], ['ow', 'Tik het hele onderwerp', x => x.r === 'ow'], ['zn', 'Tik alle zelfstandige naamwoorden', x => x.s === 'zn'], ['ww', 'Tik alle werkwoorden', x => x.s === 'ww'], ['bn', 'Tik alle bijvoeglijke naamwoorden', x => x.s === 'bn']].filter(o => zin.some(o[2]));
      const [k, vraag, is] = opts[rnd(opts.length)]; const sel = new Set(); qs();
      const tip = { pv: 'Tip: maak de zin vragend. Het woord dat naar voren gaat, is de persoonsvorm.', ow: 'Tip: vraag "wie of wat + persoonsvorm?"', zn: 'Tip: kun je er "de" of "het" voor zetten?', ww: 'Tip: wat doet iemand in de zin?', bn: 'Tip: welk woord zegt iets over hoe iets is?' }[k];
      body.innerHTML = `<div class="ont"><div class="gsub">Zin ${n + 1} van ${tot}</div><h3>${vraag}</h3><div class="zin">${zin.map((w, i) => `<button class="zw" data-i="${i}">${w.t}</button>`).join(' ')}.</div><div class="dfb" id="oFb">${tip}</div><button class="gbtn" id="oGo">Klaar</button><div class="vijver">${DIER.slice(0, good).map((d, i) => `<span style="left:${8 + i * 9}%;animation-delay:${i * .3}s">${d}</span>`).join('')}</div></div>`;
      body.querySelector('.zin').onclick = e => { const b = e.target.closest('.zw'); if (!b) return; const i = +b.dataset.i; sel.has(i) ? sel.delete(i) : sel.add(i); b.classList.toggle('sel'); T().SFX.tik(); };
      body.querySelector('#oGo').onclick = () => { const want = new Set(zin.map((w, i) => is(w) ? i : -1).filter(i => i >= 0)); const right = want.size === sel.size && [...want].every(i => sel.has(i)); lg('taal', 'grammatica', right, { q: vraag });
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
  const VSK = ['vermenigvuldigen', 'procenten', 'delen', 'verhoudingen', 'schaal', 'geld', 'oppervlakte', 'tijd'];
  const fm = x => nl(Math.round(x * 100) / 100);
  const VSN = [
    { g: 7, k: 'meten', f: () => { const m = 1 + rnd(2), c = 1 + rnd(9) * 10; return { t: `Een tafel is ${m} meter en ${c} centimeter lang. Hoeveel centimeter is dat?`, a: m * 100 + c, u: 'cm', som: `${m} × 100 + ${c}`, hint: '1 meter is 100 centimeter.' }; } },
    { g: 7, k: 'procenten', f: () => { const n = pick([20, 40]), k = pick([10, 20, 25, 50]); return { t: `In een groep zitten ${n} kinderen. ${k}% van hen heeft een huisdier. Hoeveel kinderen hebben een huisdier?`, a: n * k / 100, u: 'kinderen', som: `${k}% van ${n}`, hint: `${k}% is ${k === 50 ? 'de helft' : k === 25 ? 'een kwart' : k === 20 ? 'een vijfde' : 'een tiende'}.` }; } },
    { g: 7, k: 'breuken', f: () => { const d = pick([3, 4, 5, 6]), t = 1 + rnd(d - 1), n = d * (4 + rnd(6)); return { t: `In een bus zitten ${n} kinderen. ${t}/${d} deel van hen stapt uit. Hoeveel kinderen stappen uit?`, a: n / d * t, u: 'kinderen', som: `${n} : ${d} × ${t}`, hint: `Deel eerst ${n} door ${d}. Dat is 1/${d} deel.` }; } },
    { g: 7, k: 'verhoudingen', f: () => { const v = pick([10, 12, 14, 16, 18, 20]), h = pick([1.5, 2, 2.5, 3]); return { t: `Een fietser rijdt ${v} kilometer per uur. Hoeveel kilometer fietst hij in ${nl(h)} uur?`, a: v * h, u: 'km', som: `${v} × ${nl(h)}`, hint: 'In een half uur fiets je de helft van de kilometers in een uur.' }; } },
    { g: 7, k: 'tijd', f: () => { const h = 8 + rnd(3), m = pick([0, 10, 20, 30, 40, 50]), d = pick([70, 80, 95, 100, 110]); const e = h * 60 + m + d; const f = x => `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`; return { t: `De les begint om ${f(h * 60 + m)} uur en eindigt om ${f(e)} uur. Hoeveel minuten duurt de les?`, a: d, u: 'minuten', som: `van ${f(h * 60 + m)} tot ${f(e)}`, hint: 'Tel eerst tot het volgende hele uur en dan de rest.' }; } },
    { g: 7, k: 'afronden', f: () => { let n; do { n = 1000 + rnd(8999); } while (n % 100 === 50); return { t: `Een stad heeft ${n} inwoners. Rond dat getal af op honderdtallen.`, a: Math.round(n / 100) * 100, u: 'inwoners', som: `${n} afgerond op honderdtallen`, hint: 'Kijk naar het tientallen-cijfer. 5 of meer: naar boven.' }; } },
    { g: 7, k: 'oppervlakte', f: () => { const l = pick([60, 70, 80, 90, 100]), w = pick([40, 50, 60]); return { t: `Een voetbalveld is ${l} meter lang en ${w} meter breed. Hoe ver loop je als je één keer langs de rand loopt?`, a: 2 * (l + w), u: 'meter', som: `2 × (${l} + ${w})`, hint: 'Een rechthoek heeft twee lange en twee korte zijden.' }; } },
    { g: 7, k: 'geld', f: () => { const p = 2 + rnd(3), n = 3 + rnd(4); return { t: `Een broodje kost €${p},50. Hoeveel euro kosten ${n} broodjes?`, a: n * (p + .5), u: 'euro', som: `${n} × ${p},50`, hint: `Reken ${n} × ${p} en tel dan ${n} keer 50 cent erbij.` }; } },
    { g: 8, k: 'gemiddelde', f: () => { const m = 6 + rnd(3), l = [m - 2, m + 2, m - 1, m + 1]; return { t: `Mila haalde voor vier toetsen een ${shuf(l).join(', een ')}. Wat is haar gemiddelde cijfer?`, a: m, u: '', som: `(${l.join(' + ')}) : 4`, hint: 'Tel alle cijfers op en deel door het aantal toetsen.' }; } },
    { g: 8, k: 'inhoud', f: () => { const l = pick([20, 30, 40]), b = pick([10, 20, 30]), h = pick([10, 20]); return { t: `Een aquarium is ${l} cm lang, ${b} cm breed en ${h} cm hoog. Hoeveel kubieke centimeter is de inhoud?`, a: l * b * h, u: 'cm³', som: `${l} × ${b} × ${h}`, hint: 'Inhoud is lengte keer breedte keer hoogte.' }; } },
    { g: 8, k: 'verhoudingen', f: () => { const a = pick([3, 4, 5, 6]), u = pick([.5, 1, 1.5, 2]), pr = a * u, k = 2 + rnd(3); return { t: `${a} pakjes sap kosten €${fm(pr)}. Hoeveel euro kosten ${a * k} pakjes?`, a: pr * k, u: 'euro', som: `${fm(pr)} × ${k}`, hint: `${a * k} pakjes is ${k} keer zoveel als ${a} pakjes.` }; } },
    { g: 8, k: 'meten', f: () => { const w = pick([.5, 1.5, 2.5]), n = pick([2, 3, 4]); return { t: `Een pak meel weegt ${nl(w)} kilogram. Hoeveel gram wegen ${n} pakken samen?`, a: Math.round(w * n * 1000), u: 'gram', som: `${nl(w)} × ${n} × 1000`, hint: '1 kilogram is 1000 gram.' }; } },
    { g: 8, k: 'negatief', f: () => { const a = 3 + rnd(7), b = a + 2 + rnd(8); return { t: `Het is ${a} graden onder nul. Daarna wordt het ${b} graden warmer. Hoeveel graden is het nu?`, a: b - a, u: 'graden', som: `${b} − ${a}`, hint: 'Eerst warm je op tot 0 graden. Wat blijft er dan over?' }; } },
    { g: 8, k: 'geld', f: () => { const w = 3 + rnd(4), k = 6 + rnd(5), e = 5 + rnd(16), nm = pick(NAMEN); return { t: `${nm} spaart €${w} per week. Na ${k} weken koopt ${nm} een spel van €${w * k - e}. Hoeveel euro houdt ${nm} over?`, a: e, u: 'euro', som: `${k} × ${w} − ${w * k - e}`, hint: `Reken eerst uit hoeveel ${nm} in ${k} weken spaart.` }; } },
    { g: 8, k: 'procenten', f: () => { const p = pick([20, 30, 40, 48]), k = pick([10, 25, 50]), nw = p * (100 - k) / 100; return { t: `Een spel kost €${p}. Je krijgt ${k}% korting en betaalt met een biljet van €50. Hoeveel euro krijg je terug?`, a: Math.round((50 - nw) * 100) / 100, u: 'euro', som: `50 − (${p} − ${k}% van ${p})`, hint: `Reken eerst de nieuwe prijs uit. Haal die dan van 50 af.` }; } }
  ];
  const VSALL = [].concat(VS.map((f, i) => ({ g: 7, k: VSK[i], f })), VSN);
  function nextVS(R) {
    if (!R.vs || !R.vs.length) R.vs = shuf(VSALL.filter(x => x.g <= grp()));
    const o = R.vs.pop(), s = o.f(); s.k = o.k; return s;
  }
  function verhaaltjes() {
    stop(); title.textContent = 'Verhaaltjes'; run = { tw: [] }; const R = run; let n = 0, good = 0, tries = 0; const tot = 8;
    stat.innerHTML = `<span id="gScore">0</span><span>${tot} sommen</span>`;
    const next = () => {
      if (n >= tot) return end('verhaal', 'Verhaaltjessommen', good, `van de ${tot} sommen in één keer goed`);
      const s = nextVS(R); tries = 0; qs();
      body.innerHTML = `<div class="vsom"><div class="gsub">Som ${n + 1} van ${tot}</div><div class="vtxt">${s.t}</div><div class="vrow"><input id="vIn" class="din" inputmode="${typeof s.a === 'string' ? 'text' : 'decimal'}" autocomplete="off" aria-label="Jouw antwoord"><span class="vu">${s.u}</span></div><div class="dfb" id="vFb"></div><div class="vbtns"><button class="gbtn alt" id="vHelp">Rekenhulp</button><button class="gbtn" id="vGo">Controleren</button></div>
        <div class="rhulp" id="rHulp" hidden><b>Rekenhulp</b><ol><li>Lees de som rustig en goed door.</li><li>Welke som moet je maken? <input id="vKlad" placeholder="typ hier je som" autocomplete="off"></li><li>Reken de som uit. Gebruik je kladblaadje.</li><li>Reken na: past je antwoord bij het verhaal?</li></ol><button class="gbtn alt" id="vTip">Geef een tip</button><div id="vTipT" class="small"></div></div>
        <div class="stepsv">${Array.from({ length: tot }, (_, i) => `<i class="${i < n ? 'on' : i === n ? 'now' : ''}"></i>`).join('')}</div></div>`;
      const inp = body.querySelector('#vIn'), fb = body.querySelector('#vFb'); inp.focus();
      body.querySelector('#vHelp').onclick = () => { body.querySelector('#rHulp').hidden = !body.querySelector('#rHulp').hidden; T().SFX.tik(); };
      body.querySelector('#vTip').onclick = () => { body.querySelector('#vTipT').textContent = s.hint; };
      const norm = v => String(v).trim().replace(/\s/g, '').replace('€', '').replace(/\.(?=\d{2}$)/, ':').replace(',', '.');
      const check = () => { const v = norm(inp.value); if (!v) return; const right = typeof s.a === 'string' ? v === s.a || v === s.a.padStart(5, '0') : Math.abs(parseFloat(v) - s.a) < .001; if (!tries) lg('rekenen', s.k, right, { q: s.t, g: v, a: s.a });
        if (right) { if (!tries) good++; D.getElementById('gScore').textContent = good; T().SFX.goed(); fb.innerHTML = `<b class="ok">Goed!</b> De som was ${s.som} = ${typeof s.a === 'number' ? s.a.toLocaleString('nl-NL') : s.a} ${s.u}.`; n++; R.to = setTimeout(next, 1800); }
        else { tries++; T().SFX.fout(); if (tries < 2) { fb.innerHTML = `<b>Nog niet.</b> ${s.hint}`; body.querySelector('#rHulp').hidden = false; inp.select(); } else { fb.innerHTML = `<b>Het antwoord is ${typeof s.a === 'number' ? s.a.toLocaleString('nl-NL') : s.a} ${s.u}.</b> De som was ${s.som}.`; n++; R.to = setTimeout(next, 3200); } } };
      body.querySelector('#vGo').onclick = check; inp.onkeydown = e => { if (e.key === 'Enter') check(); };
    };
    next();
  }

  /* ---------- Snelrekenen: automatiseren, snelheid telt pas als het goed gaat ---------- */
  function snel() {
    stop(); title.textContent = 'Snelrekenen'; stat.innerHTML = '';
    const SOORTEN = { tafels: 'Tafels', delen: 'Deelsommen', plusmin: 'Plus en min tot 100', groot: 'Grotere sommen', mix: 'Alles door elkaar' };
    body.innerHTML = `<div class="gcat"><p class="gsub">Typ zo snel als je kunt het antwoord. Je tijd telt pas mee als je bijna alles goed hebt.</p><div class="gcats">${Object.entries(SOORTEN).map(([k, n]) => `<button class="gbtn alt" data-s="${k}">${n}</button>`).join('')}</div></div>`;
    body.querySelectorAll('[data-s]').forEach(b => b.onclick = () => snelRun(b.dataset.s));
  }
  function snelRun(soort) {
    stop(); run = { tw: [] }; const R = run; let good = 0, tot = 0, q = null, inp = '';
    const mk = () => { const s = soort === 'mix' ? pick(grp() >= 8 ? ['tafels', 'delen', 'plusmin', 'groot'] : ['tafels', 'delen', 'plusmin']) : soort; const a = 2 + rnd(9), b = 2 + rnd(9);
      if (s === 'tafels') return { t: `${a} × ${b}`, a: a * b, k: 'tafels', tf: a }; if (s === 'delen') return { t: `${a * b} : ${a}`, a: b, k: 'delen' };
      if (s === 'groot') { const t = rnd(4); if (t === 0) { const x = 120 + rnd(780), y = 110 + rnd(600); return { t: `${x} + ${y}`, a: x + y, k: 'hoofdrekenen' }; } if (t === 1) { const x = 500 + rnd(480), y = 110 + rnd(380); return { t: `${x} − ${y}`, a: x - y, k: 'hoofdrekenen' }; } const c = 11 + rnd(9), d = 3 + rnd(8); return t === 2 ? { t: `${c} × ${d}`, a: c * d, k: 'vermenigvuldigen' } : { t: `${c * d} : ${d}`, a: c, k: 'delen' }; }
      const x = 10 + rnd(80), y = 1 + rnd(Math.min(x, 99 - x)); return rnd(2) ? { t: `${x} + ${y}`, a: x + y, k: 'hoofdrekenen' } : { t: `${x} − ${y}`, a: x - y, k: 'hoofdrekenen' }; };
    timerStat(60);
    body.innerHTML = `<div class="snel"><div class="gq" id="sQ"></div><div class="sin num" id="sIn">&nbsp;</div><div class="npad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, '✓'].map(k => `<button data-k="${k}">${k}</button>`).join('')}</div></div>`;
    const qEl = body.querySelector('#sQ'), iEl = body.querySelector('#sIn');
    const show = () => { q = mk(); qs(); inp = ''; qEl.textContent = q.t + ' ='; iEl.innerHTML = '&nbsp;'; };
    const press = k => { if (k === '⌫') inp = inp.slice(0, -1); else if (k === '✓') { if (!inp) return; tot++; lg('rekenen', q.k, +inp === q.a, { q: q.t, g: inp, a: q.a, tafel: q.tf }); if (+inp === q.a) { good++; score(good); T().SFX.goed(); flash('rgba(47,196,104,.45)'); } else { T().SFX.fout(); flash('rgba(255,90,54,.45)'); } show(); return; } else if (inp.length < 5) inp += k; iEl.textContent = inp || ' '; };
    body.querySelector('.npad').onclick = e => { const b = e.target.closest('button'); if (b) press(b.dataset.k); };
    const key = e => { if (!gm.classList.contains('on') || R.dead) { D.removeEventListener('keydown', key); return; } if (/^\d$/.test(e.key)) press(e.key); if (e.key === 'Backspace') press('⌫'); if (e.key === 'Enter') press('✓'); };
    D.addEventListener('keydown', key);
    show();
    startTimer(60, () => { D.removeEventListener('keydown', key); const pct = tot ? good / tot : 0; end('snel', 'Snelrekenen', pct >= .8 ? good : 0, pct >= .8 ? `sommen goed in 1 minuut (${Math.round(pct * 100)}% goed)` : `punten. Je had ${good} van de ${tot} goed. Eerst nauwkeurig, dan snel`); });
  }

  /* ---------- gedeelde snelle antwoordrace (omrekenen en korting) ---------- */
  function padRace(key, naam, sec, gen, unitOne, unitMany) {
    stop(); run = { n: 0, tw: [] }; title.textContent = naam; timerStat(sec);
    const p = prof();
    body.innerHTML = `<div class="gq gqs" id="tq"></div><div class="gpads" id="tp"></div><div class="gfrog" id="tf">${T().frog(p ? p.c : '#17964A', 70, 'blij', p ? p.outfit || '' : '')}</div>`;
    const next = () => {
      if (!run) return;
      const it = gen(); let first = true, done = false; qs();
      body.querySelector('#tq').textContent = it.q;
      const tp = body.querySelector('#tp'), long = Math.max(...it.o.map(x => String(x).length)) > 7;
      tp.innerHTML = shuf(it.o).map(v => `<button class="gpad${long ? ' gpl' : ''}" data-v="${v}">${pad()}<span>${v}</span></button>`).join('');
      G() && !reduce && G().from(tp.children, { scale: .6, opacity: 0, duration: .25, stagger: .05, ease: 'back.out(2)' });
      tp.onclick = e => {
        const btn = e.target.closest('.gpad'); if (!btn || !run || done || btn.disabled) return;
        const right = btn.dataset.v === it.ok;
        if (first) { first = false; lg('rekenen', it.sk, right, { q: it.q, g: btn.dataset.v, a: it.ok }); }
        if (right) {
          done = true; run.n++; score(run.n); T().SFX.combo(run.n); flash('#2FC468');
          const fr = body.querySelector('#tf'), r = btn.getBoundingClientRect(), fb = fr.getBoundingClientRect();
          if (G() && !reduce) G().timeline().to(fr, { x: r.left + r.width / 2 - (fb.left + fb.width / 2) + (G().getProperty(fr, 'x') || 0), y: r.top - fb.top - 30 + (G().getProperty(fr, 'y') || 0), duration: .3, ease: 'power2.out' }).to(fr, { x: 0, y: 0, duration: .25, delay: .05 });
          setTimeout(next, 260);
        } else { T().SFX.fout(); flash('#FF5A36'); btn.disabled = true; btn.style.opacity = .35; run.left = Math.max(1, run.left - 2); }
      };
    };
    next(); startTimer(sec, () => end(key, naam, run.n, run.n === 1 ? unitOne : unitMany));
  }
  const options4 = (ok, cands, fmt) => { const set = new Set([fmt(ok)]); shuf(cands).forEach(v => { if (set.size < 4 && v > 0 && isFinite(v)) set.add(fmt(v)); }); let k = 2; while (set.size < 4) set.add(fmt(ok * k++)); return [...set]; };

  /* ---------- Omreken-race: lengte, gewicht, inhoud en tijd ---------- */
  const OMT = [
    { sk: 'meten', big: 'm', small: 'cm', f: 100 }, { sk: 'meten', big: 'km', small: 'm', f: 1000 }, { sk: 'meten', big: 'kg', small: 'g', f: 1000 },
    { sk: 'meten', big: 'l', small: 'ml', f: 1000 }, { sk: 'meten', big: 'cm', small: 'mm', f: 10 }, { sk: 'tijd', big: 'uur', small: 'minuten', f: 60 }
  ];
  const r3 = x => Math.round(x * 1000) / 1000;
  const omGen = () => {
    const g = grp(), t = pick(OMT);
    let B = pick(g >= 8 ? [.5, 1.5, 2.5, .25, .75, 3.5, 4.5, 2, 3, 5, 6, 8, 12, .2, .8] : [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, .5, 1.5]);
    if (t.sk === 'tijd') B = pick(g >= 8 ? [.5, 1.5, 2.5, .25, .75, 3.5, 1, 2, 3, 4] : [.5, 1, 1.5, 2, 3, 4]);
    if (t.f === 10) B = pick([2, 3, 4, 5, 7, 8, 1.5, 2.5, 6.5]);
    const S = r3(B * t.f), up = rnd(2) === 0, ok = up ? S : B;
    const c = [ok * 10, ok / 10, ok * 100, ok / 100, up ? B : S, ok + (up ? 50 : .5)]; if (t.sk === 'tijd' && up) c.push(r3(B * 100));
    return { q: up ? `${nl(B)} ${t.big} = ? ${t.small}` : `${nl(S)} ${t.small} = ? ${t.big}`, ok: nl(ok), o: options4(ok, c.map(r3), nl), sk: t.sk };
  };
  function omreken() { padRace('omreken', 'Omreken-race', 60, omGen, 'som goed', 'sommen goed'); }

  /* ---------- Korting-race: procenten in de winkel ---------- */
  const kortGen = () => {
    const g = grp(), pr = 20 * (2 + rnd(9)), k = pick(g >= 8 ? [10, 20, 25, 30, 50, 75, 15, 5] : [10, 20, 25, 50]), kor = pr * k / 100, nw = pr - kor, eur = x => '€ ' + nl(x);
    if (rnd(10) < 3) return { q: `${k}% van €${pr} =`, ok: eur(kor), o: options4(kor, [pr - kor, kor * 2, kor / 2, k, kor + 5, kor + 10], eur), sk: 'procenten' };
    return { q: `€${pr}, ${k}% korting. Je betaalt:`, ok: eur(nw), o: options4(nw, [kor, pr - k, pr + kor, nw + 10, nw - 10, nw + 5], eur), sk: 'procenten' };
  };
  function korting() { padRace('korting', 'Korting-race', 60, kortGen, 'prijs goed', 'prijzen goed'); }

  /* ---------- Woordjager: wat betekent dit woord? ---------- */
  const WJ = [['gretig', 'heel graag iets willen'], ['nauwkeurig', 'precies en zonder fouten'], ['schaars', 'er is te weinig van'], ['overvloed', 'heel veel, meer dan genoeg'], ['twijfelen', 'niet zeker weten wat je moet kiezen'], ['gewoonte', 'iets wat je steeds op dezelfde manier doet'], ['nieuwsgierig', 'graag nieuwe dingen willen weten'], ['opmerkelijk', 'zo bijzonder dat het opvalt'], ['verdwijnen', 'ergens niet meer te zien zijn'], ['tevreden', 'blij met wat je hebt of krijgt'], ['beschermen', 'zorgen dat iemand of iets geen gevaar loopt'], ['gigantisch', 'enorm groot'], ['vermoeden', 'denken dat iets zo is, maar het niet zeker weten'], ['uitzondering', 'iets dat niet bij de regel past'], ['ontdekken', 'voor het eerst iets vinden of zien'], ['zeldzaam', 'je ziet het bijna nooit'], ['onmiddellijk', 'meteen, zonder te wachten'], ['bezorgd', 'je maakt je zorgen'], ['talent', 'iets waar je van nature goed in bent'], ['verbazing', 'je schrikt omdat je iets niet verwachtte'], ['bewijzen', 'laten zien dat iets waar is'], ['samenwerken', 'met elkaar aan iets werken'], ['streng', 'je let goed op de regels en laat weinig toe'], ['hulpeloos', 'je kunt jezelf niet helpen'], ['verplicht', 'het moet van iemand'], ['uitvinden', 'iets nieuws bedenken en maken'], ['verstandig', 'je denkt goed na en kiest iets slims'], ['zorgeloos', 'zonder zorgen'], ['koppig', 'je wilt niet veranderen, ook al zeggen anderen iets anders'], ['aarzelen', 'even wachten omdat je niet zeker weet of je het durft'], ['beleefd', 'je bent vriendelijk en let op je manieren'], ['sluw', 'slim op een manier waarbij je anderen soms te slim af bent'], ['bescheiden', 'je doet niet alsof je beter bent dan een ander'], ['kostbaar', 'heel veel waard'], ['dreigen', 'laten merken dat er iets vervelends kan gebeuren'], ['ruim', 'met veel plaats']];
  function jager() {
    stop(); run = { tw: [] }; const R = run; title.textContent = 'Woordjager'; let n = 0, good = 0; const tot = 10, deck = shuf(WJ).slice(0, tot);
    stat.innerHTML = `<span id="gScore">0</span><span>${tot} woorden</span>`;
    const next = () => {
      if (n >= tot) return end('jager', 'Woordjager', good, `van de ${tot} woorden in één keer goed`);
      const [w, m] = deck[n], opts = shuf([m, ...shuf(WJ.filter(x => x[0] !== w)).slice(0, 3).map(x => x[1])]); let tries = 0; qs();
      body.innerHTML = `<div class="vsom"><div class="gsub">Woord ${n + 1} van ${tot}</div><div class="gq gqs">${w}</div><p class="gsub">Wat betekent dit woord?</p><div class="jopts">${opts.map((o, i) => `<button class="jopt" data-i="${i}">${o}</button>`).join('')}</div><div class="dfb" id="jFb"></div><div class="stepsv">${Array.from({ length: tot }, (_, i) => `<i class="${i < n ? 'on' : i === n ? 'now' : ''}"></i>`).join('')}</div></div>`;
      const fb = body.querySelector('#jFb');
      body.querySelector('.jopts').onclick = e => {
        const b = e.target.closest('.jopt'); if (!b || b.disabled) return; const right = opts[+b.dataset.i] === m;
        if (!tries) lg('taal', 'woordenschat', right, { q: w, g: opts[+b.dataset.i], a: m });
        if (right) { if (!tries) { good++; D.getElementById('gScore').textContent = good; } b.classList.add('ok'); body.querySelectorAll('.jopt').forEach(x => x.disabled = true); T().SFX.goed(); fb.innerHTML = `<b class="ok">Goed!</b> ${w} is: ${m}.`; n++; R.to = setTimeout(next, 1600); }
        else { tries++; b.classList.add('no'); b.disabled = true; T().SFX.fout(); if (tries < 2) fb.innerHTML = '<b>Nog niet.</b> Probeer nog een keer.'; else { body.querySelectorAll('.jopt').forEach(x => { x.disabled = true; if (opts[+x.dataset.i] === m) x.classList.add('ok'); }); fb.innerHTML = `<b>${w} is: ${m}.</b>`; n++; R.to = setTimeout(next, 2600); } }
      };
    };
    next();
  }

  /* ---------- Feit of mening: begrijpend lezen in het klein ---------- */
  const FM = [['Een week heeft zeven dagen.', 'f'], ['Amsterdam is de hoofdstad van Nederland.', 'f'], ['Een spin heeft acht poten.', 'f'], ['Een kwartier heeft vijftien minuten.', 'f'], ['Maastricht ligt in Limburg.', 'f'], ['Een driehoek heeft drie hoeken.', 'f'], ['Een jaar heeft twaalf maanden.', 'f'], ['De maan draait om de aarde.', 'f'], ['Een kilo is duizend gram.', 'f'], ['Een voetbalteam heeft elf spelers in het veld.', 'f'], ['De Eiffeltoren staat in Parijs.', 'f'], ['Een rechthoek heeft vier rechte hoeken.', 'f'], ['Een vlinder komt uit een rups.', 'f'], ['Nederland heeft twaalf provincies.', 'f'], ['Planten hebben water en licht nodig om te groeien.', 'f'], ['Een kat heeft vier poten.', 'f'],
    ['Pizza is het lekkerste eten.', 'm'], ['Honden zijn betere huisdieren dan katten.', 'm'], ['Rekenen is saai.', 'm'], ['De zomer is de mooiste tijd van het jaar.', 'm'], ['Voetbal is leuker dan hockey.', 'm'], ['Die film is veel te eng.', 'm'], ['Kinderen moeten meer huiswerk krijgen.', 'm'], ['Rood is de mooiste kleur.', 'm'], ['Het is oneerlijk dat we geen snoep op school mogen eten.', 'm'], ['Spruitjes smaken vies.', 'm'], ['Een stad is fijner om te wonen dan een dorp.', 'm'], ['Dit boek is het spannendste boek ooit.', 'm'], ['Tekenen is moeilijker dan zingen.', 'm'], ['Katten zijn mooier dan konijnen.', 'm'], ['Je moet altijd eerst je huiswerk maken.', 'm'], ['De winter is vervelender dan de herfst.', 'm']];
  /* generator: veel meer feiten en meningen, zodat het spel niet steeds dezelfde zinnen geeft */
  const FMG = (() => {
    const pk = a => a[Math.floor(Math.random() * a.length)];
    const dieren = [['spin', 'acht poten'], ['kat', 'vier poten'], ['vogel', 'twee poten'], ['mier', 'zes poten'], ['koe', 'vier poten'], ['kever', 'zes poten'], ['paard', 'vier poten'], ['kip', 'twee poten']];
    const tijd = [['week', 'zeven dagen'], ['dag', 'vierentwintig uur'], ['uur', 'zestig minuten'], ['minuut', 'zestig seconden'], ['jaar', 'twaalf maanden'], ['kwartier', 'vijftien minuten'], ['halfuur', 'dertig minuten'], ['eeuw', 'honderd jaar'], ['kilometer', 'duizend meter'], ['meter', 'honderd centimeter'], ['liter', 'tien deciliter'], ['euro', 'honderd cent']];
    const vorm = [['driehoek', 'drie hoeken'], ['vierkant', 'vier even lange zijden'], ['vijfhoek', 'vijf hoeken'], ['zeshoek', 'zes hoeken'], ['achthoek', 'acht hoeken'], ['kubus', 'zes vlakken'], ['rechthoek', 'vier hoeken']];
    const prov = [['Groningen', 'Groningen'], ['Friesland', 'Leeuwarden'], ['Drenthe', 'Assen'], ['Overijssel', 'Zwolle'], ['Flevoland', 'Lelystad'], ['Gelderland', 'Arnhem'], ['Utrecht', 'Utrecht'], ['Noord-Holland', 'Haarlem'], ['Zuid-Holland', 'Den Haag'], ['Zeeland', 'Middelburg'], ['Limburg', 'Maastricht']];
    const natuur = ['Water kookt bij honderd graden Celsius.', 'Een dolfijn is een zoogdier.', 'De zon is een ster.', 'Een bij maakt honing.', 'Ijs is bevroren water.', 'Een spin is geen insect.', 'Vissen ademen met kieuwen.', 'Een tomaat groeit aan een plant.', 'Op de maan is geen lucht om te ademen.', 'Een koe geeft melk.', 'De aarde draait om de zon.', 'Een boom heeft wortels.'];
    const paren = [['de zomer', 'de winter'], ['honden', 'katten'], ['voetbal', 'tennis'], ['het strand', 'het bos'], ['tekenen', 'zingen'], ['lezen', 'gamen'], ['de bioscoop', 'het zwembad'], ['springen', 'rennen'], ['een konijn', 'een hamster'], ['gym', 'knutselen'], ['de herfst', 'de lente'], ['fietsen', 'wandelen'], ['dino’s', 'draken']];
    const adj = ['leuker', 'beter', 'fijner', 'spannender'], eten = [['pizza', 'patat'], ['ijs', 'chocolade'], ['pannenkoeken', 'poffertjes'], ['appels', 'peren'], ['frietjes', 'rijst']];
    const sup = ['De mooiste kleur is blauw.', 'Het leukste dier is de kikker.', 'Het lekkerste ijsje is vanille.', 'De saaiste les is rekenen.', 'Het gezelligste feest is Sinterklaas.', 'Het spannendste spel is verstoppertje.', 'De mooiste stad is Amsterdam.', 'Vrijdag is de beste dag van de week.', 'Zwemmen is de leukste sport.', 'Spinazie smaakt vies.', 'Een grote hond is eng.', 'Het is stom om vroeg naar bed te moeten.', 'Je moet altijd eerst eten en dan pas spelen.', 'Een film met een draak is altijd goed.'];
    const feit = () => { const t = Math.random() * 5 | 0, d = pk(dieren), z = pk(tijd), v = pk(vorm), pr = pk(prov); return [() => `Een ${d[0]} heeft ${d[1]}.`, () => `Een ${z[0]} is ${z[1]}.`, () => `Een ${v[0]} heeft ${v[1]}.`, () => `${pr[1]} is de hoofdstad van ${pr[0]}.`, () => pk(natuur)][t](); };
    const mening = () => { const t = Math.random() * 4 | 0, pr = pk(paren), a = pk(adj), e = pk(eten); return [() => `${pr[0][0].toUpperCase()}${pr[0].slice(1)} is ${a} dan ${pr[1]}.`, () => `${e[0][0].toUpperCase()}${e[0].slice(1)} smaakt lekkerder dan ${e[1]}.`, () => pk(sup), () => `Ik vind ${pr[0]} ${pk(['mooi', 'leuk', 'fijn', 'saai'])}.`][t](); };
    return { deck(n, hand) { const out = [], seen = new Set(); const add = (z, k) => { if (!seen.has(z)) { seen.add(z); out.push([z, k]); } }; const h = shuf(hand).slice(0, 4); h.forEach(x => add(x[0], x[1])); let g = 0; while (out.length < n && g++ < 200) add(...(out.filter(x => x[1] === 'f').length <= out.filter(x => x[1] === 'm').length ? [feit(), 'f'] : [mening(), 'm'])); return shuf(out).slice(0, n); } };
  })();

  /* Feit of mening: na een goed antwoord gaat het vanzelf door, bij een fout lees je kort waarom */
  function feitmening() {
    stop(); run = { tw: [] }; const R = run; title.textContent = 'Feit of mening'; let n = 0, good = 0, reeks = 0; const tot = 10, deck = FMG.deck(tot, FM);
    const DIER = ['🐟', '🐠', '🦆', '🐢', '🐸', '🦋', '🐌', '🐞', '🪷', '🦢'];
    stat.innerHTML = `<span id="gScore">0</span><span>${tot} zinnen</span>`;
    const next = () => {
      if (n >= tot) return end('feit', 'Feit of mening', good, `van de ${tot} zinnen goed`);
      const [z, k] = deck[n]; qs();
      body.innerHTML = `<div class="vsom"><div class="gsub">Zin ${n + 1} van ${tot}</div><div class="fmtxt">${z}</div><div class="fmrow"><button class="gbtn" data-k="f">Feit</button><button class="gbtn" data-k="m" style="background:#B39DFF;box-shadow:0 5px 0 #7A63D6">Mening</button></div><div class="dfb" id="fFb">${n ? '' : 'Een feit kun je controleren. Een mening is wat iemand vindt.'}</div><div class="stepsv">${Array.from({ length: tot }, (_, i) => `<i class="${i < n ? 'on' : i === n ? 'now' : ''}"></i>`).join('')}</div><div class="vijver">${DIER.slice(0, good).map((d, i) => `<span style="left:${4 + i * 9}%;animation-delay:${i * .3}s">${d}</span>`).join('')}</div></div>`;
      const fb = body.querySelector('#fFb'), row = body.querySelector('.fmrow');
      row.onclick = e => {
        const b = e.target.closest('button'); if (!b || b.disabled) return; const right = b.dataset.k === k; lg('lezen', 'feitmening', right, { q: z, g: b.dataset.k, a: k });
        row.querySelectorAll('button').forEach(x => { x.disabled = true; if (x !== b && (right || x.dataset.k !== k)) x.style.opacity = '.35'; });
        b.style.transform = 'scale(1.06)'; b.style.outline = '4px solid ' + (right ? '#2FC468' : '#FF5A36');
        if (!right) { const gb = row.querySelector(`[data-k="${k}"]`); gb.style.outline = '4px solid #2FC468'; }
        if (right) {
          good++; reeks++; D.getElementById('gScore').textContent = good; T().SFX.goed();
          const v = body.querySelector('.vijver'); if (v) { const sp = D.createElement('span'); sp.style.left = (4 + (good - 1) * 9) + '%'; sp.textContent = DIER[(good - 1) % DIER.length]; v.appendChild(sp); if (G() && !reduce) G().from(sp, { y: -60, scale: 0, duration: .5, ease: 'back.out(2.5)' }); }
          fb.innerHTML = `<b class="ok">${reeks >= 3 ? reeks + ' goed op rij!' : ['Goed!', 'Top!', 'Yes!', 'Lekker!'][n % 4]}</b> ${k === 'f' ? 'Dat kun je controleren.' : 'Een ander kan het er niet mee eens zijn.'}`;
          R.to = setTimeout(() => { if (R.dead) return; n++; next(); }, 1300);
        } else {
          reeks = 0; T().SFX.fout();
          fb.innerHTML = `<b>Nog niet.</b> ${k === 'f' ? 'Dit is een feit. Je kunt het controleren of opzoeken.' : 'Dit is een mening. Een ander kan het er niet mee eens zijn. Let op woorden als mooiste, leukste, beter dan en moeten.'}<br><button class="gbtn" id="fNext" style="margin-top:10px">${n + 1 >= tot ? 'Klaar' : 'Volgende'}</button>`;
          body.querySelector('#fNext').onclick = () => { n++; next(); };
        }
      };
    };
    next();
  }

  /* ---------- Kikkerrace: vaar over de vijver en kies de poort met de goede letters ---------- */
  const KRX = [
    ['fr_t', 'ui', ['eu', 'ui']], ['kr_s', 'ui', ['eu', 'ui']], ['b_ten', 'ui', ['eu', 'ui']], ['d_r', 'eu', ['eu', 'ui']], ['sp_t', 'ui', ['eu', 'ui']], ['m_s', 'ui', ['eu', 'ui']],
    ['_iets', 'f', ['f', 'v']], ['_uur', 'v', ['f', 'v']], ['_oen', 'z', ['s', 'z']], ['_ee', 'z', ['s', 'z']], ['_oep', 's', ['s', 'z']], ['_ok', 's', ['s', 'z']], ['_oon', 'z', ['s', 'z']],
    ['bo_t', 'ch', ['ch', 'g']], ['zu_t', 'ch', ['ch', 'g']], ['lu_t', 'ch', ['ch', 'g']],
    ['ko_ing', 'ng', ['ng', 'nk']], ['wo_ing', 'ng', ['ng', 'nk']], ['dri_k', 'nk', ['ng', 'nk']]
  ];
  const krRecent = [];
  function krItem() {
    let it;
    for (let t = 0; t < 14; t++) {
      const r = Math.random();
      if (r < .3) { const L = rnd(2) ? EIJ : AUOU; const [w, a] = L[rnd(L.length)]; it = [w, a, a === 'ei' || a === 'ij' ? ['ei', 'ij'] : ['au', 'ou']]; }
      else if (r < .55) it = KRX[rnd(KRX.length)];
      else it = rgItem();
      if (!krRecent.includes(it[0])) break;
    }
    krRecent.push(it[0]); if (krRecent.length > 30) krRecent.shift();
    return it;
  }
  let krCtl = null;
  D.addEventListener('keydown', e => { if (krCtl && krCtl(e)) e.preventDefault(); });
  const hsh = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  function kikkerrace() {
    stop(); title.textContent = 'Kikkerrace'; run = { tw: [], kr: 1 }; const R = run;
    stat.innerHTML = '<span id="gPlek">Plek 6</span>'; streak = 0; lastN = 0;
    const arr = d => `<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
    body.innerHTML = `<div class="kd2 kr" id="kr"><canvas id="krc" aria-label="Kikkerrace spel"></canvas><div class="kdq2" id="krq"></div><div class="krz l" id="krl" role="button" aria-label="Naar links"><i>${arr('M15 5l-7 7 7 7')}</i></div><div class="krz r" id="krr" role="button" aria-label="Naar rechts"><i>${arr('M9 5l7 7-7 7')}</i></div><div class="kdgo" id="krgo"><b>Kikkerrace</b><button class="kdstart" id="krstart" type="button">Start</button><small>Tik links of rechts om van baan te wisselen. Vaar door de poort met de goede letters. Goed geeft een boost, fout houdt je even op.</small></div></div>`;
    const kr = body.querySelector('#kr'), cv = body.querySelector('#krc'), qEl = body.querySelector('#krq'), goEl = body.querySelector('#krgo'), ctx = cv.getContext('2d');
    const p = prof(), calmM = calm(), myCol = (p && p.c) || '#17964A';
    const LW = 400, BX0 = 34, BX1 = 366; let W = 0, H = 0, S = 1, dpr = 1, LH = 560, ox = 0;
    const size = () => { dpr = Math.min(2, window.devicePixelRatio || 1); W = kr.clientWidth; H = kr.clientHeight; cv.width = W * dpr; cv.height = H * dpr; S = Math.min(W / LW, H / 520); LH = H / S; ox = (W - LW * S) / 2; };
    size(); const ro = window.ResizeObserver ? new ResizeObserver(size) : null; ro && ro.observe(kr);
    const V0 = calmM ? 78 : 95, GAP = 520, NG = 10, BOOST = 1.8, SLOW = .35, BT = 1.3, ST = 1.4;
    const gates = []; for (let i = 0; i < NG; i++) { const it = krItem(), o = shuf(it[2]); gates.push({ d: 430 + i * GAP, zin: it[0], ans: it[1], opts: o, ok: o.indexOf(it[1]), res: null, pick: -1 }); }
    const FIN = gates[NG - 1].d + 400;
    const st = { mode: 'ready', t: 0, D: 0, px: LW / 2, pl: 1, gi: 0, boost: 0, slow: 0, good: 0, shake: 0, cd: 0, fin: 0, place: 0, hold: 0, pend: 0, rankT: 0 };
    const rivals = [['#E8A33D', '#C58B4E'], ['#5B8DEF', '#D9534F'], ['#E86AA6', '#8FB24A'], ['#9B7BE8', '#D9A441'], ['#4FC3C3', '#C0504D']].map((c, i) => ({ c: c[0], b: c[1], d: 0, boost: 0, slow: 0, gi: 0, acc: (calmM ? .35 : .5) + Math.random() * (calmM ? .3 : .32), jit: .97 + Math.random() * .06, fin: 0, x: 56 + i * 72, ph: Math.random() * 6 }));
    let parts = [], pops = [], last = 0;
    const nLanes = () => gates[st.gi] ? gates[st.gi].opts.length : 3;
    const laneX = (i, n) => BX0 + (BX1 - BX0) * (i + .5) / n;
    const nearLane = n => { let b = 0; for (let i = 1; i < n; i++) if (Math.abs(laneX(i, n) - st.px) < Math.abs(laneX(b, n) - st.px)) b = i; return b; };
    const fill = g => g.zin.replace('_', g.ans);
    const showQ = () => { const g = gates[st.gi]; st.pend = 0; if (!g) { qEl.innerHTML = '<small>Naar de finish!</small>'; return; } qEl.innerHTML = `<span>${g.zin.replace('_', '<b class="krgap">&nbsp;&nbsp;&nbsp;</b>')}</span>`; };
    const pop = (x, y, text, col) => pops.push({ x, y, text, col: col || '#FFE08A', t: 0 });
    const emit = (x, y, n, col, v) => { if (reduce) n = Math.ceil(n / 3); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, s = (v || 70) * (.4 + Math.random()); parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0, max: .5 + Math.random() * .4, c: col, s: 2.5 + Math.random() * 3 }); } };
    st.pl = nearLane(nLanes());
    function resolve(g) {
      const right = st.pl === g.ok; g.res = right; g.pick = st.pl;
      lg('taal', ['d', 't', 'dt'].includes(g.ans) ? 'werkwoorden' : 'spelling', right, { q: g.zin, g: g.opts[st.pl], a: g.ans });
      const sub = right ? '' : '<small>Zo schrijf je het</small>';
      qEl.innerHTML = `<span class="${right ? 'ok' : ''}" style="${right ? '' : 'color:#FFB09A'}">${fill(g)}</span>${sub}`;
      st.gi++; st.hold = right ? .9 : 2.2; st.pend = 1;
      const nx = gates[st.gi]; if (nx) st.pl = nearLane(nx.opts.length);
      if (right) { st.good++; st.boost = BT; st.slow = 0; score(st.good); try { T().SFX.combo(st.good); } catch (e) {} flash('#2FC468'); pop(st.px, py() - 40, 'Boost!', '#8EE6A8'); emit(st.px, py(), 14, ['#fff', '#FFC531', '#8EE6A8'], 110); }
      else { st.slow = ST; st.boost = 0; st.shake = 1; try { T().SFX.fout(); } catch (e) {} flash('#FF5A36'); pop(st.px, py() - 40, 'Bijna!', '#FFB09A'); emit(st.px, py(), 10, ['#7a5a2b', '#2F8F4E'], 70); }
    }
    const py = () => LH * .74;
    function finish() {
      st.mode = 'done'; st.fin = st.t; st.place = 1 + rivals.filter(r => r.d >= st.D).length;
      const pts = st.good * 2 + (6 - st.place) * 3;
      qEl.innerHTML = `<span class="ok">Plek ${st.place} van 6!</span><small>${st.good} van ${NG} goed</small>`;
      const pk = D.getElementById('gPlek'); if (pk) pk.textContent = 'Plek ' + st.place;
      emit(st.px, py(), 30, ['#FFC531', '#fff', '#2FC468', '#7EC8FF', '#FF8AB8'], 190); burst();
      try { st.place <= 3 ? T().SFX.level() : T().SFX.goed(); } catch (e) {}
      R.to = setTimeout(() => { if (!R.dead) end('kikkerrace', 'Kikkerrace', pts, `punten (plek ${st.place} van 6)`); }, 2600);
    }
    function update(dt) {
      st.t += dt; st.shake = Math.max(0, st.shake - dt * 3);
      parts = parts.filter(q => (q.life += dt) < q.max); parts.forEach(q => { q.x += q.vx * dt; q.y += q.vy * dt; });
      pops = pops.filter(q => (q.t += dt) < 1.1);
      if (st.mode === 'count') { st.cd -= dt; if (st.cd <= 0) st.mode = 'race'; return; }
      if (st.mode === 'ready') return;
      if (st.hold > 0) { st.hold -= dt; if (st.hold <= 0 && st.pend && st.mode === 'race') showQ(); }
      const mul = st.mode === 'done' ? .8 : st.boost > 0 ? BOOST : st.slow > 0 ? SLOW : 1;
      st.boost = Math.max(0, st.boost - dt); st.slow = Math.max(0, st.slow - dt);
      const v = V0 * mul; st.D += v * dt;
      const tx = laneX(Math.min(st.pl, nLanes() - 1), nLanes()); st.px += (tx - st.px) * Math.min(1, dt * 9);
      if (st.mode === 'race') {
        const g = gates[st.gi]; if (g && st.D >= g.d) resolve(g);
        if (st.D >= FIN) finish();
        if (!reduce || Math.random() < .3) parts.push({ x: st.px + (Math.random() - .5) * 14, y: py() + 30, vx: (Math.random() - .5) * 18, vy: v * .8, life: 0, max: .6, c: '#fff', s: 3 + Math.random() * 2 });
      }
      for (const r of rivals) {
        if (r.fin) { r.d += V0 * .9 * dt; continue; }
        const m = r.boost > 0 ? BOOST : r.slow > 0 ? SLOW : 1; r.boost = Math.max(0, r.boost - dt); r.slow = Math.max(0, r.slow - dt); r.d += V0 * m * r.jit * dt;
        const g = gates[r.gi]; if (g && r.d >= g.d) { if (Math.random() < r.acc) { r.boost = BT; r.slow = 0; } else { r.slow = ST; r.boost = 0; } r.gi++; }
        if (r.d >= FIN) r.fin = st.t;
      }
      st.rankT -= dt; if (st.rankT <= 0 && st.mode === 'race') { st.rankT = .3; const pk = D.getElementById('gPlek'); if (pk) pk.textContent = 'Plek ' + (1 + rivals.filter(r => r.d > st.D).length); }
    }
    function boatFrog(x, y, col, bcol, sc, al, rot, ph) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.globalAlpha = al;
      ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(3, 6, 22, 33, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = bcol; ctx.beginPath(); ctx.moveTo(0, -35); ctx.bezierCurveTo(25, -18, 25, 20, 0, 33); ctx.bezierCurveTo(-25, 20, -25, -18, 0, -35); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(0, 29); ctx.stroke();
      const sw = Math.sin(ph) * .5; ctx.fillStyle = col;
      for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * 11, 9); ctx.rotate(s * (.6 + sw * s)); ctx.beginPath(); ctx.ellipse(0, 6, 4.6, 10, 0, 0, 6.283); ctx.fill(); ctx.restore(); }
      ctx.beginPath(); ctx.ellipse(0, 2, 12, 15, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.24)'; ctx.beginPath(); ctx.ellipse(0, 4, 6, 9, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = col; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * 11, -6, 3.2, 6, s * .5, 0, 6.283); ctx.fill(); }
      ctx.beginPath(); ctx.ellipse(0, -13, 10, 8, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = '#fff'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(s * 6, -19, 4.4, 0, 6.283); ctx.fill(); }
      ctx.fillStyle = '#0E2A33'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(s * 6, -20.3, 2, 0, 6.283); ctx.fill(); }
      ctx.restore();
    }
    function pad(x, y, r, col, rim) { ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(x + 2, y + 5, r, r * .9, 0, 0, 6.283); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, .35, 6.283 - .35 + 0.0); ctx.lineTo(x, y); ctx.closePath(); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = rim; ctx.stroke(); }
    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = '#16603A'; ctx.fillRect(0, 0, W, H);
      ctx.setTransform(dpr * S, 0, 0, dpr * S, ox * dpr, 0);
      if (st.shake > 0 && !reduce) ctx.translate((Math.random() - .5) * 7 * st.shake, 0);
      const XL = -ox / S - 30, XR = LW + ox / S + 30, Y0 = py(), D0 = st.D;
      const gr = ctx.createLinearGradient(0, 0, 0, LH); gr.addColorStop(0, '#0F8294'); gr.addColorStop(1, '#0B5F70'); ctx.fillStyle = gr; ctx.fillRect(BX0 - 6, -10, BX1 - BX0 + 12, LH + 20);
      ctx.strokeStyle = 'rgba(255,255,255,.15)'; ctx.lineWidth = 2;
      for (let i = 0; i < 16; i++) { const yy = ((i * 53 + D0 * .9) % (LH + 80)) - 40, xx = BX0 + 20 + hsh(i) * (BX1 - BX0 - 40); ctx.beginPath(); ctx.ellipse(xx, yy, 12 + hsh(i + 9) * 12, 4, 0, 0, 6.283); ctx.stroke(); }
      const bank = (far, edge, flip) => { ctx.beginPath(); ctx.moveTo(far, -10); for (let y = -10; y <= LH + 10; y += 14) { const w = D0 + Y0 - y; ctx.lineTo(edge + flip * 5 * Math.sin(w / 34 + (flip > 0 ? 0 : 2)), y); } ctx.lineTo(far, LH + 10); ctx.closePath(); ctx.fill(); };
      ctx.fillStyle = '#1F7A41'; bank(XL, BX0 - 4, 1); bank(XR, BX1 + 4, -1); ctx.fillStyle = '#2B9150'; bank(XL, BX0 - 14, 1); bank(XR, BX1 + 14, -1);
      const j0 = Math.floor((D0 - 140) / 46), j1 = Math.floor((D0 + LH) / 46) + 1;
      for (let j = j0; j <= j1; j++) for (const sd of [0, 1]) {
        const wd = j * 46 + hsh(j + sd * 40) * 36, y = Y0 - (wd - D0), x = sd ? BX1 + 6 + hsh(j + 3) * 20 : BX0 - 6 - hsh(j + 7) * 20, lean = (hsh(j + sd * 9) - .5) * 8;
        ctx.strokeStyle = '#0F5A2E'; ctx.lineWidth = 3; ctx.lineCap = 'round';
        for (let b = -1; b <= 1; b++) { ctx.beginPath(); ctx.moveTo(x + b * 4, y); ctx.lineTo(x + b * 6 + lean, y - 26 - hsh(j + b) * 10); ctx.stroke(); }
        if (hsh(j * 3 + sd) > .62) { ctx.fillStyle = '#7A4A22'; ctx.beginPath(); ctx.ellipse(x + lean, y - 36, 3.4, 8, 0, 0, 6.283); ctx.fill(); }
      }
      const k0 = Math.floor((D0 - 140) / 170), k1 = Math.floor((D0 + LH) / 170) + 1;
      for (let k = k0; k <= k1; k++) { const wd = k * 170 + 60 + hsh(k) * 110; if (gates.some(g => Math.abs(g.d - wd) < 120)) continue; const y = Y0 - (wd - D0), x = BX0 + 26 + hsh(k + 5) * (BX1 - BX0 - 52), r = 9 + hsh(k + 2) * 6; ctx.fillStyle = 'rgba(46,139,87,.85)'; ctx.beginPath(); ctx.arc(x, y, r, .4, 5.9); ctx.lineTo(x, y); ctx.fill(); if (hsh(k + 1) > .6) { ctx.fillStyle = '#FFD1E4'; ctx.beginPath(); ctx.arc(x + 1, y - 1, 3.2, 0, 6.283); ctx.fill(); } }
      /* kikkers van de computer, door het water */
      for (const r of rivals) { const y = Y0 - (r.d - D0); if (y < -50 || y > LH + 50) continue; boatFrog(r.x + Math.sin(st.t * 1.3 + r.ph) * 5, y, r.c, r.b, .82, .88, Math.sin(st.t * 1.3 + r.ph) * .06, st.t * 7 + r.ph); }
      /* poorten */
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      gates.forEach((g, gi) => {
        const y = Y0 - (g.d - D0); if (y < -70 || y > LH + 90) return; const n = g.opts.length, R0 = n === 3 ? 37 : 47, cur = gi === st.gi && st.mode !== 'ready';
        ctx.globalAlpha = y > Y0 + 40 ? Math.max(0, 1 - (y - Y0 - 40) / 70) : 1;
        ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 3; ctx.setLineDash([8, 7]); ctx.beginPath(); ctx.moveTo(BX0, y); ctx.lineTo(BX1, y); ctx.stroke(); ctx.setLineDash([]);
        for (const x of [BX0 - 4, BX1 + 4]) { ctx.fillStyle = '#7A4A22'; ctx.fillRect(x - 5, y - 18, 10, 36); ctx.fillStyle = '#A9743B'; ctx.fillRect(x - 5, y - 18, 10, 6); }
        for (let i = 0; i < n; i++) {
          const x = laneX(i, n), isOk = g.res !== null && i === g.ok, isBad = g.res === false && i === g.pick;
          pad(x, y, R0, isOk ? '#2FC468' : isBad ? '#D9694A' : '#3FAE5E', isOk ? '#FFC531' : isBad ? '#8A2E1A' : '#1F7A41');
          if (cur && i === st.pl) { ctx.strokeStyle = '#FFC531'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, R0 + 6, 0, 6.283); ctx.stroke(); }
          ctx.fillStyle = '#fff'; ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 4; ctx.font = `800 ${n === 3 ? 26 : 30}px "Baloo 2",Nunito,sans-serif`; ctx.strokeText(g.opts[i], x, y + 1); ctx.fillText(g.opts[i], x, y + 1);
        }
        ctx.globalAlpha = 1;
      });
      /* finish */
      { const y = Y0 - (FIN - D0); if (y > -40 && y < LH + 40) { const s = 16; for (let r = 0; r < 2; r++) for (let c = 0; c < Math.ceil((BX1 - BX0) / s); c++) { ctx.fillStyle = (r + c) % 2 ? '#fff' : '#0E2A33'; ctx.fillRect(BX0 + c * s, y - s + r * s, Math.min(s, BX1 - (BX0 + c * s)), s); } ctx.font = '800 26px "Baloo 2",sans-serif'; ctx.fillStyle = '#fff'; ctx.strokeStyle = 'rgba(0,0,0,.4)'; ctx.lineWidth = 4; ctx.strokeText('FINISH', LW / 2, y - 34); ctx.fillText('FINISH', LW / 2, y - 34); } }
      parts.forEach(q => { ctx.globalAlpha = Math.max(0, 1 - q.life / q.max) * .85; ctx.fillStyle = q.c; ctx.beginPath(); ctx.arc(q.x, q.y, q.s, 0, 6.283); ctx.fill(); }); ctx.globalAlpha = 1;
      if (st.boost > 0 && !reduce) { ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { const x = st.px - 34 + i * 14 + hsh(i) * 6, y = Y0 - 50 + ((st.t * 520 + i * 61) % 120); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 26); ctx.stroke(); } }
      const wob = st.slow > 0 ? Math.sin(st.t * 30) * 2.5 : 0;
      boatFrog(st.px + wob, Y0, myCol, '#E7C65A', 1, 1, (laneX(Math.min(st.pl, nLanes() - 1), nLanes()) - st.px) * .004, st.t * (st.slow > 0 ? 4 : 11));
      pops.forEach(q => { ctx.globalAlpha = Math.min(1, (1.1 - q.t) * 2.2); ctx.font = '800 24px "Baloo 2",sans-serif'; ctx.fillStyle = q.col; ctx.strokeStyle = 'rgba(0,0,0,.4)'; ctx.lineWidth = 4; const yy = q.y - q.t * 40; ctx.strokeText(q.text, q.x, yy); ctx.fillText(q.text, q.x, yy); }); ctx.globalAlpha = 1;
      /* route rechts */
      { const ya = 84, yb = LH - 120, x = LW - 15; ctx.fillStyle = 'rgba(7,40,50,.45)'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x - 9, ya - 12, 18, yb - ya + 24, 9) : ctx.rect(x - 9, ya - 12, 18, yb - ya + 24); ctx.fill();
        const at = d => yb - Math.max(0, Math.min(1, d / FIN)) * (yb - ya); rivals.forEach(r => { ctx.fillStyle = r.c; ctx.beginPath(); ctx.arc(x, at(r.d), 4.4, 0, 6.283); ctx.fill(); });
        ctx.fillStyle = '#FFC531'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, at(st.D), 6.5, 0, 6.283); ctx.fill(); ctx.stroke(); }
      if (st.mode === 'count') { const n = st.cd > 1.4 ? '3' : st.cd > .8 ? '2' : st.cd > .2 ? '1' : 'Go!', ph = (st.cd % .6) / .6; ctx.save(); ctx.translate(LW / 2, LH * .4); ctx.scale(1 + ph * .25, 1 + ph * .25); ctx.font = '800 96px "Baloo 2",sans-serif'; ctx.fillStyle = '#FFC531'; ctx.strokeStyle = 'rgba(0,0,0,.4)'; ctx.lineWidth = 8; ctx.strokeText(n, 0, 0); ctx.fillText(n, 0, 0); ctx.restore(); }
    }
    const tick = ts => { if (!run || run !== R || R.dead) { ro && ro.disconnect(); return; } const dt = Math.min(.05, (ts - (last || ts)) / 1000); last = ts; if (!R.paused) update(dt); draw(); R.raf = requestAnimationFrame(tick); };
    R.raf = requestAnimationFrame(tick);
    const move = s => { if (R.dead || st.mode === 'ready' || st.mode === 'done') return; st.pl = Math.max(0, Math.min(nLanes() - 1, st.pl + s)); try { T().SFX.tik(); } catch (e) {} };
    body.querySelector('#krl').addEventListener('pointerdown', e => { e.preventDefault(); move(-1); });
    body.querySelector('#krr').addEventListener('pointerdown', e => { e.preventDefault(); move(1); });
    krCtl = e => { if (!run || run !== R || R.dead) return false; if (e.key === 'ArrowLeft') { move(-1); return true; } if (e.key === 'ArrowRight') { move(1); return true; } return false; };
    body.querySelector('#krstart').onclick = () => { try { T().SFX.tik(); } catch (e) {} goEl.remove(); st.mode = 'count'; st.cd = 2; qs(); showQ(); };
  }

  const GAMES = {
    dash: { vak: 'mix', naam: 'Kikkerdash', sub: 'Ren en spring. Rekenen en taal door elkaar', kleur: '#2FC468', play: dash_, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#fff" opacity=".5"/><path d="M8 44h44" stroke="#0E2A33" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 6"/><circle cx="24" cy="30" r="10" fill="#17964A"/><circle cx="20" cy="22" r="4" fill="#fff"/><circle cx="28" cy="22" r="4" fill="#fff"/><path d="M38 24h12M40 30h10M38 36h12" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>' },
    kikkerrace: { vak: 'taal', naam: 'Kikkerrace', sub: 'Vaar door de poort met de goede letters', kleur: '#8DE3D4', play: kikkerrace, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#fff" opacity=".5"/><path d="M30 8c12 8 12 34 0 44C18 42 18 16 30 8z" fill="#E7C65A" stroke="#0E2A33" stroke-width="2.5"/><ellipse cx="30" cy="31" rx="7" ry="9" fill="#17964A"/><circle cx="26" cy="22" r="3.6" fill="#fff" stroke="#0E2A33" stroke-width="1.5"/><circle cx="34" cy="22" r="3.6" fill="#fff" stroke="#0E2A33" stroke-width="1.5"/><circle cx="26" cy="22.4" r="1.5" fill="#0E2A33"/><circle cx="34" cy="22.4" r="1.5" fill="#0E2A33"/></svg>' },
    dictee: { vak: 'taal', naam: 'Dictee', sub: 'Luister en typ het woord', kleur: '#FFB3CF', play: dictee, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#fff" opacity=".5"/><path d="M14 24h8l10-8v28l-10-8h-8z" fill="#0E2A33"/><path d="M38 22a10 10 0 0 1 0 16M43 17a17 17 0 0 1 0 26" stroke="#0E2A33" stroke-width="3" fill="none" stroke-linecap="round"/></svg>' },
    ontleed: { vak: 'taal', naam: 'Ontleden', sub: 'Zoek de persoonsvorm en het onderwerp', kleur: '#B39DFF', play: ontleden, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#fff" opacity=".5"/><g transform="translate(30 30) scale(0.8) translate(-30 -30)"><rect x="6" y="18" width="20" height="14" rx="4" fill="#fff"/><rect x="30" y="18" width="24" height="14" rx="4" fill="#FFC531"/><rect x="12" y="36" width="30" height="12" rx="4" fill="#fff" opacity=".7"/></g></svg>' },
    verhaal: { vak: 'rekenen', naam: 'Verhaaltjes­sommen', sub: 'Lees het verhaal en reken het uit', kleur: '#FFD27A', play: verhaaltjes, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#fff" opacity=".5"/><g transform="translate(30 30) scale(0.72) translate(-30 -30)"><rect x="8" y="10" width="44" height="34" rx="6" fill="#fff"/><path d="M14 20h32M14 27h26M14 34h18" stroke="#0E2A33" stroke-width="3" stroke-linecap="round"/><circle cx="46" cy="44" r="10" fill="#17964A"/><text x="46" y="49" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="13" fill="#fff">=?</text></g></svg>' },
    snel: { vak: 'rekenen', naam: 'Snelrekenen', sub: 'Tafels en sommen op tijd', kleur: '#7EE2A3', play: snel, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#fff" opacity=".5"/><g transform="translate(30 30) scale(0.86) translate(-30 -30)"><circle cx="30" cy="32" r="20" fill="#fff"/><path d="M30 18v14l9 6" stroke="#0E2A33" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="25" y="6" width="10" height="6" rx="2" fill="#0E2A33"/></g></svg>' },
    tafel: { vak: 'rekenen', naam: 'Tafelrace', sub: 'Spring naar het goede antwoord', kleur: '#FFC531', play: tafel, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#fff" opacity=".5"/><text x="30" y="40" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="28" fill="#0E2A33">7×8</text></svg>' },
    pizza: { vak: 'rekenen', naam: 'Breukenpizza', sub: 'Pak precies het goede deel', kleur: '#FF8A5B', play: pizza, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="#E0A04A"/><circle cx="30" cy="30" r="23" fill="#FFE3A3"/><path d="M30 30V7A23 23 0 0 1 53 30z" fill="#FF5A36"/><path d="M30 7v46M7 30h46" stroke="#C98A2B" stroke-width="2"/></svg>' },
    regen: { vak: 'taal', naam: 'Woordenregen', sub: 'd, t of dt? Kies snel, voor het woord valt', kleur: '#7EC8FF', play: regen, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#fff" opacity=".5"/><g transform="translate(30 30) scale(0.78) translate(-30 -30)"><rect x="6" y="14" width="48" height="24" rx="10" fill="#fff"/><text x="30" y="32" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="15" fill="#FF5A36">wor_</text><path d="M14 48q8-6 16 0t16 0" stroke="#fff" stroke-width="3" fill="none"/></g></svg>' },
    omreken: { vak: 'rekenen', naam: 'Omreken-race', sub: 'cm, m, km, gram, liter en uren', kleur: '#8FD3FF', play: omreken, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#fff" opacity=".5"/><rect x="7" y="22" width="46" height="17" rx="3" fill="#FFC531" stroke="#0E2A33" stroke-width="2.5"/><path d="M14 22v8M21 22v5M28 22v8M35 22v5M42 22v8" stroke="#0E2A33" stroke-width="2.5" stroke-linecap="round"/></svg>' },
    korting: { vak: 'rekenen', naam: 'Korting-race', sub: 'Procenten in de winkel', kleur: '#FFA7C4', play: korting, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#fff" opacity=".5"/><path d="M10 30L30 10h20v20L30 50z" fill="#fff" stroke="#0E2A33" stroke-width="2.5" stroke-linejoin="round"/><circle cx="42" cy="18" r="3" fill="#0E2A33"/><text x="28" y="37" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="20" fill="#FF5A36">%</text></svg>' },
    jager: { vak: 'lezen', naam: 'Woordjager', sub: 'Wat betekent dit woord?', kleur: '#FFD27A', play: jager, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#fff" opacity=".5"/><text x="24" y="36" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="22" fill="#0E2A33">Aa</text><circle cx="38" cy="28" r="10" fill="none" stroke="#FF5A36" stroke-width="4"/><path d="M45 36l8 8" stroke="#FF5A36" stroke-width="5" stroke-linecap="round"/></svg>' },
    feit: { vak: 'lezen', naam: 'Feit of mening', sub: 'Kun je het controleren?', kleur: '#B8E986', play: feitmening, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#fff" opacity=".5"/><rect x="6" y="9" width="30" height="21" rx="7" fill="#fff"/><path d="M13 20l6 6 11-12" stroke="#17964A" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="24" y="30" width="30" height="21" rx="7" fill="#FFC531"/><text x="39" y="46" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="18" fill="#0E2A33">?</text></svg>' },
    vlieg: { vak: 'pauze', naam: 'Vliegen vangen', sub: 'Geen sommen. Even pauze', kleur: '#8EE6A8', play: () => { gm.classList.remove('on'); T().openMini(); }, icon: '<svg class="gi" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#fff" opacity=".5"/><path d="M22 36l-9 7M38 36l9 7M21 41l-7 8M39 41l7 8" stroke="#0E2A33" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="20" cy="21" rx="10" ry="6.5" transform="rotate(-25 20 21)" fill="#fff" stroke="#0E2A33" stroke-width="2"/><ellipse cx="40" cy="21" rx="10" ry="6.5" transform="rotate(25 40 21)" fill="#fff" stroke="#0E2A33" stroke-width="2"/><ellipse cx="30" cy="36" rx="9" ry="11" fill="#0E2A33"/><circle cx="30" cy="22" r="6.5" fill="#0E2A33"/><circle cx="27.5" cy="21" r="2.4" fill="#FF5A36"/><circle cx="32.5" cy="21" r="2.4" fill="#FF5A36"/></svg>' }
  };


  /* uitleg van de kikker: per spel kort en duidelijk, met een voorbeeld */
  const GUIDE = {
    dash: { w: 'Je kikker rent vanzelf. Jij kiest het goede antwoord.', s: ['Houd de joystick vast om te lopen.', 'Lees de vraag bovenin. De antwoorden hangen op drie hoogtes.', 'Op de grond pak je het onderste antwoord. Met één sprong het middelste, met twee sprongen het bovenste.'], vb: 'Bij 6 × 7 hangt 42 bovenaan. Dan spring je twee keer.', tip: 'Vang onderweg vliegjes. Elke vijfde is een gouden vlieg.' },
    kikkerrace: { w: 'Je vaart in een race over de vijver en kiest de poort met de goede letters.', s: ['Lees het woord bovenin. Er mist een stukje.', 'Tik links of rechts om van baan te wisselen. Zo kies je een poort.', 'Goed? Dan krijg je een boost. Fout? Dan zit je even vast in het riet.'], vb: 'Bij "tr_n" kies je de poort met ei. Dat is "trein".', tip: 'Je speelt tegen 5 andere kikkers. Hoe meer goed, hoe sneller je bent.' },
    dictee: { w: 'Je hoort een woord en typt het.', s: ['Kies eerst wat je wilt oefenen.', 'Tik op Luister en luister goed.', 'Typ het woord en tik op Controleren.'], vb: 'Je hoort "avontuur". Je typt: avontuur.', tip: 'Je kunt ook je eigen woorden van school invullen.' },
    ontleed: { w: 'Je zoekt woorden in een zin en tikt ze aan.', s: ['Lees de opdracht bovenin, bijvoorbeeld: tik de persoonsvorm.', 'Tik het woord of de woorden aan. Per ongeluk verkeerd? Tik nog een keer om het weg te halen.', 'Tik op Klaar. Onder de zin staat een tip.'], vb: 'Lian bouwt een puzzel. Persoonsvorm: bouwt. Onderwerp: Lian.', woorden: [['Persoonsvorm', 'Het werkwoord dat verandert als de persoon verandert. Ik bouw, hij bouwt.'], ['Onderwerp', 'Wie of wat doet het? Vraag: wie of wat + persoonsvorm?'], ['Zelfstandig naamwoord', 'Je kunt er de of het voor zetten: de puzzel.'], ['Werkwoord', 'Wat iemand doet of is: bouwen, zijn.'], ['Bijvoeglijk naamwoord', 'Zegt hoe iets is: een grote puzzel.']] },
    verhaal: { w: 'Je leest een verhaaltje en rekent het uit.', s: ['Lees het verhaaltje rustig.', 'Bedenk welke som erin zit.', 'Typ je antwoord en tik op Controleren.'], vb: '"Mila koopt 3 pennen van 2 euro." De som is 3 × 2 = 6.', tip: 'Kom je er niet uit? Tik op Rekenhulp. Je hebt twee kansen per som.' },
    snel: { w: 'Typ zo snel je kunt het antwoord op de som.', s: ['Kies welke sommen je wilt oefenen.', 'Typ het antwoord zo snel je kunt.', 'Je hebt 60 seconden. Hoe meer goed, hoe beter.'], tip: 'Je tijd telt pas mee als je bijna alles goed hebt. Kijk dus goed.' },
    tafel: { w: 'Je kikker springt naar het goede antwoord.', s: ['Je ziet een tafelsom, bijvoorbeeld 7 × 6.', 'Tik het blad met het goede antwoord.', 'Fout? Dan verlies je 2 seconden.'], vb: '7 × 6 = 42. Tik het blad met 42.', tip: 'Je hebt 45 seconden. Hoe meer goed, hoe beter.' },
    pizza: { w: 'Je pakt precies het goede deel van de pizza.', s: ['Je ziet een breuk, bijvoorbeeld 3/4 deel.', 'Reken uit hoeveel stukken dat zijn. Tik precies zoveel stukken aan.', 'Tik op Klaar.'], vb: '3/4 van een pizza met 8 stukken is 6 stukken. Tik er 6 aan.', woorden: [['Breuk', '3/4 betekent: 3 van de 4 gelijke delen.']], tip: 'Te veel of te weinig? Dan zie je hoeveel het moest zijn.' },
    regen: { w: 'Maak het woord af voordat het in het water valt.', s: ['Er valt een woord waar iets aan ontbreekt, bijvoorbeeld "hij wor_".', 'Kies onderaan: d, t of dt.', 'Doe het snel. Drie keer mis en het spel is uit.'], vb: '"hij wor_" wordt "hij wordt". Kies dt.', tip: 'Bij ik schrijf je de stam. Bij hij, zij en het komt er een t bij.' },
    omreken: { w: 'Je rekent maten en gewichten om.', s: ['Je ziet een som, bijvoorbeeld hoeveel gram 1,5 kg is.', 'Tik het goede antwoord.', 'Fout? Dan verlies je 2 seconden.'], vb: '1,5 kg is 1500 gram.', woorden: [['kilo', '1 kg is 1000 gram'], ['liter', '1 l is 1000 ml'], ['kilometer', '1 km is 1000 m']], tip: 'Je hebt 60 seconden.' },
    korting: { w: 'Je rekent uit wat je moet betalen met korting.', s: ['Je ziet een prijs met een korting.', 'Reken uit wat je betaalt.', 'Tik het goede antwoord. Fout? Dan verlies je 2 seconden.'], vb: '€20 met 25% korting. 25% van 20 is 5. Je betaalt €15.', tip: '10% is delen door 10. 50% is delen door 2.' },
    jager: { w: 'Je zoekt wat een lastig woord betekent.', s: ['Je ziet een woord.', 'Kies wat het betekent.', 'Fout? Dan krijg je nog een kans.'], vb: '"aarzelen" betekent twijfelen.', tip: 'Na elk woord zie je de uitleg. Zo leer je het.' },
    feit: { w: 'Je beslist of een zin een feit of een mening is.', s: ['Je ziet een zin.', 'Kun je controleren of het waar is? Dan is het een feit.', 'Vindt iemand het gewoon leuk, mooi of lekker? Dan is het een mening.'], vb: '"Een kikker is een amfibie" kun je opzoeken: feit. "Kikkers zijn het leukste dier" vindt iemand: mening.' }
  };
  const guideHTML = (k, full = true) => {
    const g = GUIDE[k]; if (!g) return ''; const p = prof(); const fr = T().frog(p ? p.c : '#17964A', 78, 'blij', p ? p.outfit || '' : '');
    return `<div class="gguide"><div class="ggh"><span class="ggf">${fr}</span><div class="ggb"><b>Zo werkt het</b><span>${g.w}</span></div></div><ol class="ggs">${g.s.map(x => `<li>${x}</li>`).join('')}</ol>${g.vb ? `<div class="ggv"><small>Voorbeeld</small>${g.vb}</div>` : ''}${full && g.woorden ? `<dl class="ggw">${g.woorden.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>` : ''}${full && g.tip ? `<p class="ggt">${g.tip}</p>` : ''}${!full && (g.woorden || g.tip) ? '<p class="ggt more">Meer uitleg? Tik tijdens het spel op het gele vraagteken.</p>' : ''}</div>`;
  };
  const filmSkill = () => { try { return Object.keys(SK2G).find(s => SK2G[s] === helpKey && window.TKFilmHas && TKFilmHas(s)) || null; } catch (e) { return null; } };
  function openHelp() {
    if (!helpKey || !GUIDE[helpKey] || helpOpen) return; helpOpen = true; try { T().SFX.tik(); } catch (e) { }
    if (run) run.paused = true; try { G() && G().globalTimeline.pause(); } catch (e) { }
    ov.innerHTML = `<div class="govc">${guideHTML(helpKey)}${filmSkill() ? '<button class="gbtn alt" id="gOvFilm" type="button">Filmpje van de kikker</button>' : ''}<button class="gbtn" id="gOvOk" type="button">Snap ik, verder</button></div>`; ov.hidden = false;
    const fb = ov.querySelector('#gOvFilm'); if (fb) fb.onclick = () => { try { T().SFX.tik(); } catch (e) { } window.TKFilm && TKFilm(filmSkill()); };
    ov.querySelector('#gOvOk').onclick = () => { try { T().SFX.tik(); } catch (e) { } closeHelp(); };
    ov.onclick = e => { if (e.target === ov) closeHelp(); };
  }
  const fr = () => { try { const p = prof(); return T().frog(p ? p.c : '#17964A', 30, 'blij', p ? p.outfit || '' : ''); } catch (e) { return ''; } };
  const paintHelp = () => { helpBtn.innerHTML = '<span class="ghf">' + fr() + '</span><b>Hulp</b>'; };
  paintHelp(); helpBtn.setAttribute('aria-label', 'Hulp van de kikker');
  helpBtn.onclick = openHelp;

  /* korte uitleg voor elk spel, zoals bij Kikkerdash, met record en Start */
  const RULES = { ontleed: 'Tik de persoonsvorm en het onderwerp aan in de zin.', verhaal: 'Lees het verhaaltje en reken uit. Je krijgt twee kansen per som.', tafel: 'Tik de goede sprong. Een fout kost je 2 seconden.', pizza: 'Tik precies de stukken die de vraag vraagt.', regen: 'Kies de goede spelling voordat het woord het water raakt.', omreken: 'Reken om en tik het goede antwoord. Een fout kost je 2 seconden.', korting: 'Reken uit wat je betaalt. Een fout kost je 2 seconden.', jager: 'Kies bij elk woord wat het betekent. Je krijgt twee kansen.', feit: 'Is de zin een feit of een mening?' };
  Object.keys(RULES).forEach(k => {
    const g = GAMES[k], orig = g.play;
    g.play = skip => {
      if (skip === true) return orig();
      stop(); title.textContent = g.naam; stat.innerHTML = ''; hideStreak();
      body.innerHTML = `<div class="gintroc${GUIDE[k] ? ' hasg' : ''}">${g.icon}<h3>${g.naam.replace('\u00AD', '')}</h3>${GUIDE[k] ? guideHTML(k, false) : `<p>${RULES[k]}</p>`}<div class="gintrob">${rec(k) ? `<span class="grec">Record ${rec(k)}</span><br>` : ''}<button class="gbtn" id="gGo">Start</button><button class="gbtn alt" id="gBk">Terug</button></div></div>`;
      body.querySelector('#gGo').onclick = () => { T().SFX.whoosh(); orig(); };
      body.querySelector('#gBk').onclick = picker;
    };
  });

  Object.keys(GAMES).forEach(k => { const g = GAMES[k], o = g.play; g.play = function (...a) { helpKey = k; helpBtn.hidden = !GUIDE[k]; paintHelp(); return o.apply(this, a); }; });

  /* welk spel past nu het best bij dit kind? Eerst wat nog lastig gaat, daarna wat vandaag nog niet is gespeeld */
  const SK2G = { tafels: 'tafel', hoofdrekenen: 'snel', delen: 'snel', vermenigvuldigen: 'snel', afronden: 'snel', breuken: 'pizza', procenten: 'korting', meten: 'omreken', tijd: 'omreken', werkwoorden: 'regen', spelling: 'dictee', grammatica: 'ontleed', woordenschat: 'jager', feitmening: 'feit', geld: 'verhaal', schaal: 'verhaal', oppervlakte: 'verhaal', verhoudingen: 'verhaal', gemiddelde: 'verhaal', negatief: 'verhaal', inhoud: 'verhaal', kommagetallen: 'verhaal' };
  function forYou() {
    let w = []; try { w = T().gameWeak ? T().gameWeak() : []; } catch (e) {}
    for (const x of w) { const g = SK2G[x.k]; if (g && GAMES[g] && x.pct < 85) return { g, why: `${T().skillName(x.k)} gaat nog lastig (${x.pct}% goed). Hier oefen je dat.` }; }
    const today = doneToday(), order = ['dash', 'tafel', 'regen', 'verhaal', 'omreken', 'feit', 'pizza', 'jager', 'korting', 'dictee', 'kikkerrace', 'snel', 'ontleed'];
    const g = order.find(k => !today.includes(k) && GAMES[k] && !rec(k)) || order.find(k => !today.includes(k) && GAMES[k]) || 'dash';
    return { g, why: rec(g) ? 'Nog niet gespeeld vandaag.' : 'Een nieuw spel. Probeer het eens!' };
  }
  function picker() {
    helpKey = null; helpBtn.hidden = true; closeHelp();
    try { if (window.TKSeason) TKSeason.decorate(gm, { n: 12 }); } catch (e) {}
    stop(); title.textContent = 'Spellen'; stat.innerHTML = '';
    const today = doneToday();
    const chip = k => k === 'vlieg' ? '' : today.includes(k) ? '<span class="rec done">✓ Vandaag</span>' : rec(k) ? `<span class="rec">Record ${rec(k)}</span>` : '';
    const fy = forYou(), fg = GAMES[fy.g];
    const tile = ([k, g]) => `<button data-g="${k}" style="background:${g.kleur}"><span class="gtl">${g.icon}${chip(k)}</span><b>${g.naam}</b><small>${g.sub}</small></button>`;
    const sec = (t, v) => { const l = Object.entries(GAMES).filter(([k, g]) => v.includes(g.vak) && k !== fy.g); return l.length ? `<h3 class="gsec">${t}</h3><div class="gpick">${l.map(tile).join('')}</div>` : ''; };
    const hero = `<button class="gfor" data-g="${fy.g}" style="background:${fg.kleur}"><span class="gforic">${fg.icon}</span><span class="gfort"><span class="gforl">Voor jou</span><b>${fg.naam}</b><small>${fy.why}</small></span><span class="gfgo" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="#0E2A33"/></svg></span></button>`;
    const calmSw = '<label class="gcalm"><span class="gct"><b>Rustig aan</b><small>Langzamer en twee keer zo veel tijd</small></span><span class="gsw"><input type="checkbox" id="gCalm" class="gswi"' + (calm() ? ' checked' : '') + '><i></i></span></label>';
    const sndOn = (() => { try { return T().soundOn(); } catch (e) { return true; } })();
    const sndSw = '<label class="gcalm"><span class="gct"><b>Geluid</b><small>Geluidjes bij goed en fout</small></span><span class="gsw"><input type="checkbox" id="gSnd" class="gswi"' + (sndOn ? ' checked' : '') + '><i></i></span></label>';
    body.innerHTML = '<div class="gwrap">' + doelBlok() + hero + calmSw + sndSw + sec('Rekenen', ['rekenen']) + sec('Taal', ['taal']) + sec('Lezen en woorden', ['lezen']) + sec('Door elkaar en pauze', ['mix', 'pauze']) + '</div>';
    G() && !reduce && G().from(body.querySelectorAll('.gpick button, .gfor'), { y: 16, opacity: 0, duration: .3, stagger: .035, ease: 'power2.out', clearProps: 'transform,opacity' });
    body.querySelector('#gSnd').onchange = e => { try { if (T().soundOn() !== e.target.checked) T().toggleSound(); } catch (x) {} };
    body.querySelector('#gCalm').onchange = e => { try { localStorage.setItem('tk-rustig', e.target.checked ? '1' : '0'); } catch (x) {} T().SFX.tik(); };
    body.querySelector('.gwrap').onclick = e => { const b = e.target.closest('.gpick button, .gfor'); if (b) { T().SFX.tik(); GAMES[b.dataset.g].play(); } };
  }

  window.TKGames = { home: () => { const p = prof(), fy = forYou(), td = doneToday(), nm = x => x.naam.replace('\u00AD', ''), doel = doelNu(); let key = fy.g, why = fy.why, bonus = false; if (p && doel >= DOEL) { if (p.brDay !== dayK() || !GAMES[p.brKey]) { const ks = Object.keys(GAMES).filter(k => k !== 'vlieg' && rec(k) > 0); p.brDay = dayK(); p.brKey = ks.length ? ks[rnd(ks.length)] : fy.g; p.brDone = 0; T().save(); } if (!p.brDone) { key = p.brKey; bonus = true; why = `Verbreek je record${rec(key) ? ' van ' + rec(key) : ''} en vang +3 vliegjes extra.`; } } const g = GAMES[key]; return { doel, DOEL, hero: { k: key, naam: nm(g), icon: g.icon, kleur: g.kleur, why, rec: rec(key), bonus }, list: Object.entries(GAMES).filter(([k]) => k !== key && k !== 'vlieg').map(([k, x]) => ({ k, naam: nm(x), icon: x.icon, kleur: x.kleur, rec: rec(k), done: td.includes(k) })) }; }, play: k => { if (!GAMES[k]) return; gm.classList.add('on'); GAMES[k].play(); }, question: (l, seen, hist) => kdQuestion(l, seen, hist), words: () => Object.values(DICTEE).flat(), open: () => { gm.classList.add('on'); picker(); }, close: () => { stop(); gm.classList.remove('on'); } };
})();
