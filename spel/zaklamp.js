/* Toetskikker: "Licht in de vijver". Zoek met je zaklamp het vliegje in het donker, beantwoord de vraag en
   steek een lampje aan. Acht lampjes en het Kikkerhuis is verlicht. Werkt in de app (thuis) en op het digibord (klas).
   TKZaklamp.start(root, opts) -> { stop() } */
(function () {
  const D = document, G = () => window.gsap, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd = n => Math.floor(Math.random() * n), rr = (a, b) => a + Math.random() * (b - a);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const BEWEEG = [['Kikkersprongen', 'Doe 10 kikkersprongen op je plek'], ['Reiger', 'Sta 15 tellen op één been, net als een reiger'], ['Zwemmen', 'Zwem 10 slagen door de lucht'], ['Vliegjes vangen', 'Klap 5 keer boven je hoofd: vang de vliegjes'], ['Kwaak-hurken', 'Zak 8 keer door je knieën en zeg zacht kwaak'], ['Uitschudden', 'Schud je armen en benen los, alsof je uit het water komt'], ['Tot de maan', 'Rek je uit tot aan de maan en tel tot 10']];
  const LAMPS = 8, LAMPC = ['#FFC531', '#FF6B6B', '#7EE2A3', '#7EC8FF', '#FF9F43', '#C9A2FF', '#FFE08A', '#FF8AB8'];

  const css = `
.zk{position:absolute;inset:0;overflow:hidden;background:#06142A;font-family:Nunito,system-ui,sans-serif;color:#fff;touch-action:none;user-select:none;-webkit-user-select:none;cursor:none}
.zk canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.zk-snoer{position:absolute;left:0;right:0;top:0;height:70px;pointer-events:none;z-index:3}
.zk-snoer svg{position:absolute;left:0;top:0;width:100%;height:40px}
.zk-snoer .b{position:absolute;top:18px;width:22px;height:30px;margin-left:-11px;border-radius:45% 45% 50% 50%;background:#2A3550;box-shadow:inset 0 -4px 0 rgba(0,0,0,.25);transition:background .3s,box-shadow .3s}
.zk-snoer .b::before{content:"";position:absolute;left:5px;top:-7px;width:12px;height:9px;border-radius:3px;background:#56607A}
.zk-snoer .b.on{background:var(--c);box-shadow:0 0 18px 6px var(--c),inset 0 -4px 0 rgba(0,0,0,.12)}
.zk-snoer .b.tw{animation:zktw 1.6s ease-in-out infinite;animation-delay:var(--d)}
@keyframes zktw{50%{opacity:.55;transform:scale(.9)}}
.zk-hud{position:absolute;right:12px;top:58px;z-index:4;display:flex;gap:8px;align-items:center;pointer-events:none}
.zk-hud .pill{background:rgba(6,20,42,.72);box-shadow:inset 0 0 0 2px rgba(255,255,255,.12);border-radius:999px;padding:5px 12px;font:800 15px "Baloo 2",Nunito,sans-serif;display:flex;gap:6px;align-items:center}
.zk-bat{display:inline-flex;gap:3px}.zk-bat i{width:12px;height:20px;border-radius:3px;background:#7EE2A3;box-shadow:0 0 6px rgba(126,226,163,.7);position:relative}.zk-bat i::before{content:"";position:absolute;left:3px;top:-3px;width:6px;height:3px;border-radius:1px;background:inherit}.zk-bat i.leeg{background:rgba(255,255,255,.18);box-shadow:none}
.zk-tip{position:absolute;left:50%;bottom:20px;transform:translateX(-50%);z-index:4;background:rgba(6,20,42,.78);border-radius:999px;padding:10px 18px;font:800 17px "Baloo 2",Nunito,sans-serif;white-space:nowrap;pointer-events:none;transition:opacity .4s;box-shadow:0 6px 0 rgba(0,0,0,.25)}
.zk-tip b{color:#FFC531}
.zk-card{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:6;width:min(94%,620px);background:#FFF9EC;color:#0E2A33;border-radius:26px;padding:16px 18px 18px;box-shadow:0 10px 0 rgba(0,0,0,.28),0 0 0 4px rgba(255,197,49,.35);display:none;text-align:center;cursor:auto}
.zk-card.on{display:block;animation:zkup .35s cubic-bezier(.2,1.3,.4,1)}
@keyframes zkup{from{opacity:0;transform:translate(-50%,24px) scale(.96)}}
.zk-card .k{font:800 12px Nunito;letter-spacing:.08em;text-transform:uppercase;color:#17964A;margin-bottom:4px}
.zk-card .q{font:800 clamp(20px,3.4vw,34px)/1.2 "Baloo 2",Nunito,sans-serif;margin:2px 0 12px}
.zk-card .o{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.zk-card button{flex:1 1 0;min-width:96px;max-width:200px;border:0;border-radius:18px;background:#fff;color:#0E2A33;font:800 clamp(20px,3vw,30px) "Baloo 2",Nunito,sans-serif;padding:12px 8px;box-shadow:0 5px 0 #D9CDB4,0 0 0 2px #EADFC6 inset;cursor:pointer;transition:transform .08s}
.zk-card button:active{transform:translateY(3px);box-shadow:0 2px 0 #D9CDB4}
.zk-card button.ok{background:#7EE2A3;box-shadow:0 5px 0 #3FAE6A}.zk-card button.no{background:#FFB09A;box-shadow:0 5px 0 #E07B60;opacity:.85}
.zk-card .fb{min-height:22px;margin-top:10px;font:800 17px Nunito}
.zk-card .fb.ok{color:#17964A}.zk-card .fb.no{color:#C2412A}
.zk-card.lees{bottom:10px}.zk-card.lees .k{color:#B07800}
.zk-big{position:absolute;inset:0;z-index:8;display:none;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;background:rgba(3,8,20,.86);cursor:auto}
.zk-big.on{display:flex}
.zk-big h2{font:800 clamp(30px,6vw,72px)/1.05 "Baloo 2",Nunito,sans-serif;margin:8px 0 6px;text-shadow:0 5px 0 rgba(0,0,0,.35)}
.zk-big p{font:700 clamp(17px,2.6vw,30px)/1.35 Nunito;margin:0 0 10px;max-width:900px;opacity:.95}
.zk-big .n{font:800 clamp(80px,17vw,220px)/1 "Baloo 2",Nunito,sans-serif;color:#FFC531;text-shadow:0 8px 0 rgba(0,0,0,.35)}
.zk-big .fr{width:clamp(90px,16vw,200px);animation:zkhop .7s ease-in-out infinite alternate}.zk-big .fr svg{width:100%;height:auto;display:block}
@keyframes zkhop{to{transform:translateY(-18px)}}
.zk-big .go{margin-top:12px;border:0;border-radius:999px;background:#FFC531;color:#3A2A00;font:800 clamp(18px,2.4vw,28px) "Baloo 2";padding:12px 30px;box-shadow:0 5px 0 #C99300;cursor:pointer}
.zk-big.fin{background:radial-gradient(circle at 50% 40%,rgba(255,197,49,.25),rgba(3,8,20,.35) 70%)}
.zk-pop{position:absolute;z-index:7;pointer-events:none;transform:translate(-50%,-50%);font:800 24px "Baloo 2",Nunito,sans-serif;color:#FFE08A;text-shadow:0 3px 0 rgba(0,0,0,.4);white-space:nowrap}
.zk-ff{position:absolute;z-index:7;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:#FFF2A8;box-shadow:0 0 16px 8px rgba(255,226,120,.85);pointer-events:none}
.zk.bord .zk-tip{font-size:26px;padding:14px 26px;bottom:84px}.zk.bord .zk-snoer .b{width:32px;height:44px;margin-left:-16px}.zk.bord .zk-hud .pill{font-size:22px}
@media (prefers-reduced-motion:reduce){.zk-snoer .b.tw,.zk-big .fr{animation:none}}
`;
  let cssDone = false;
  const addCss = () => { if (cssDone) return; cssDone = true; const s = D.createElement('style'); s.textContent = css; D.head.appendChild(s); };

  function start(root, opts = {}) {
    addCss();
    const O = Object.assign({ mode: 'app', groep: 8, onderwerp: 'mix', beweeg: false, levens: 3, base: '../' }, opts);
    const bord = O.mode === 'bord', V = window.TKVragen, g = +O.groep || 8;
    const st = { dead: false, raf: 0, t: 0, last: 0, score: 0, lamps: 0, lives: O.levens, nacht: 1, opdracht: 0, phase: 'zoek', dark: .965, lit: 0, seen: new Set(), lx: -999, ly: -999, tx: 0, ty: 0, moved: false, dwell: 0, timers: [] };
    const baseLv = V.niveauVoorGroep(g); const lv = () => Math.min(3, baseLv + Math.floor(st.score / 6) + (st.nacht > 2 ? 1 : 0));
    root.innerHTML = `<div class="zk${bord ? ' bord' : ''}" tabindex="0" aria-label="Zaklampspel: zoek het vliegje met je zaklamp"><canvas></canvas><div class="zk-snoer"><svg viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8 Q 62 34 125 14 T 250 14 T 375 14 T 500 14 T 625 14 T 750 14 T 875 14 T 1000 8" stroke="#2F6A4C" stroke-width="3" fill="none"/></svg></div><div class="zk-hud"><span class="pill" title="Batterij"><span class="zk-bat"></span></span><span class="pill zk-nacht">Nacht 1</span></div><div class="zk-tip">Zoek het <b>vliegje</b> met je zaklamp</div><div class="zk-card" role="dialog" aria-live="polite"></div><div class="zk-big"></div></div>`;
    const el = root.firstElementChild, cv = el.querySelector('canvas'), ctx = cv.getContext('2d'), card = el.querySelector('.zk-card'), big = el.querySelector('.zk-big'), tip = el.querySelector('.zk-tip'), snoer = el.querySelector('.zk-snoer'), batEl = el.querySelector('.zk-bat'), nachtEl = el.querySelector('.zk-nacht');
    const bulbs = []; for (let i = 0; i < LAMPS; i++) { const b = D.createElement('i'); b.className = 'b'; b.style.left = (6 + i * (88 / (LAMPS - 1))) + '%'; b.style.setProperty('--c', LAMPC[i]); b.style.setProperty('--d', (i * .19) + 's'); snoer.appendChild(b); bulbs.push(b); }
    const paintBat = () => { batEl.innerHTML = Array.from({ length: O.levens }, (_, i) => `<i class="${i < st.lives ? '' : 'leeg'}"></i>`).join(''); };
    paintBat();

    /* ---------- geluid ---------- */
    let ac = null; const tone = (f, d, type = 'sine', v = .12, slide = 0) => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), gn = ac.createGain(), t = ac.currentTime; o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(f * slide, t + d); gn.gain.setValueAtTime(v, t); gn.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(gn).connect(ac.destination); o.start(t); o.stop(t + d); } catch (e) { } };
    let kwaakA = null; const kwaak = () => { try { kwaakA = kwaakA || new Audio(O.base + 'sfx/kwaak.mp3'); kwaakA.currentTime = 0; kwaakA.volume = .7; kwaakA.play().catch(() => { }); } catch (e) { } };
    const S = { goed: () => (O.sfx && O.sfx.goed ? O.sfx.goed() : (tone(660, .12, 'triangle'), setTimeout(() => tone(990, .18, 'triangle'), 90))), fout: () => (O.sfx && O.sfx.fout ? O.sfx.fout() : tone(220, .3, 'sawtooth', .07, .6)), vind: () => tone(1200, .25, 'sine', .08, 1.6), lamp: i => tone(520 + i * 70, .22, 'triangle', .1), fin: () => { kwaak(); [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, .35, 'triangle', .11), 150 + i * 140)); }, mot: () => tone(300, .15, 'square', .04, .7) };

    /* ---------- maat en achtergrond ---------- */
    let W = 0, H = 0, dpr = 1, bgDark = null, bgLit = null, dk = null, dkx = null, R0 = 100;
    const scene = { house: null, pond: null, trees: [], stars: [] };
    function size() {
      dpr = Math.min(2, window.devicePixelRatio || 1); W = el.clientWidth || 600; H = el.clientHeight || 400; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R0 = Math.max(bord ? 0 : 70, Math.min(W, H) * (g <= 6 ? .21 : g === 7 ? .17 : .14) * (bord ? 1.15 : 1));
      dk = D.createElement('canvas'); dk.width = W * dpr; dk.height = H * dpr; dkx = dk.getContext('2d'); dkx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scene.stars = Array.from({ length: Math.round(W * H / 9000) }, () => ({ x: rr(0, W), y: rr(0, H * .55), r: rr(.5, 1.8), p: rr(0, 6) }));
      const staand = H > W * 1.15, gy = H * (staand ? .56 : .66); scene.gy = gy;
      scene.house = staand ? { x: W * .3, y: gy + H * .02, w: W * .46 } : { x: W * .2, y: gy + H * .02, w: Math.min(W * .22, H * .34) };
      scene.pond = staand ? { x: W * .56, y: H * .8, rx: W * .4, ry: H * .055 } : { x: W * .6, y: H * .84, rx: W * .27, ry: H * .085 };
      scene.trees = (staand ? [[.82, 1.0], [.93, .75], [.7, .62]] : [[.82, 1.0], [.9, .78], [.74, .7], [.06, .72]]).map(([fx, s]) => ({ x: W * fx, y: gy + H * .02, s: s * (staand ? W * .3 : Math.min(H * .26, W * .14)) }));
      bgDark = paint(false); bgLit = paint(true);
    }
    function paint(lit) {
      const c = D.createElement('canvas'); c.width = W * dpr; c.height = H * dpr; const x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0);
      const sky = x.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#0A1B3A'); sky.addColorStop(.55, '#1A4672'); sky.addColorStop(1, '#2A6A8E'); x.fillStyle = sky; x.fillRect(0, 0, W, H);
      x.fillStyle = 'rgba(255,255,255,.08)'; x.beginPath(); x.arc(W * .86, H * .16, Math.min(W, H) * .07, 0, 7); x.fill(); x.fillStyle = '#F4F1DE'; x.beginPath(); x.arc(W * .86, H * .16, Math.min(W, H) * .045, 0, 7); x.fill(); x.fillStyle = '#E2DEC4'; x.beginPath(); x.arc(W * .85, H * .15, Math.min(W, H) * .009, 0, 7); x.arc(W * .872, H * .172, Math.min(W, H) * .007, 0, 7); x.fill();
      const gy = scene.gy; // heuvels met sneeuw
      x.fillStyle = '#9CB9D4'; x.beginPath(); x.moveTo(0, gy - H * .05); x.quadraticCurveTo(W * .3, gy - H * .14, W * .62, gy - H * .04); x.quadraticCurveTo(W * .85, gy - H * .1, W, gy - H * .06); x.lineTo(W, H); x.lineTo(0, H); x.fill();
      const sn = x.createLinearGradient(0, gy - H * .04, 0, H); sn.addColorStop(0, '#EAF4FB'); sn.addColorStop(1, '#BFD6E8'); x.fillStyle = sn; x.beginPath(); x.moveTo(0, gy); x.quadraticCurveTo(W * .5, gy - H * .06, W, gy + H * .01); x.lineTo(W, H); x.lineTo(0, H); x.fill();
      // vijver met ijs en lelieblaadjes
      const p = scene.pond; x.fillStyle = '#6FA9C6'; x.beginPath(); x.ellipse(p.x, p.y, p.rx + 8, p.ry + 6, 0, 0, 7); x.fill(); const ice = x.createLinearGradient(0, p.y - p.ry, 0, p.y + p.ry); ice.addColorStop(0, '#CFEAF5'); ice.addColorStop(1, '#8FC6DD'); x.fillStyle = ice; x.beginPath(); x.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, 7); x.fill();
      x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 2; x.lineCap = 'round'; [[-.5, -.3, -.25, -.1], [.1, -.4, .35, -.25], [-.1, .2, .2, .35]].forEach(([a, b, c2, d]) => { x.beginPath(); x.moveTo(p.x + a * p.rx, p.y + b * p.ry); x.lineTo(p.x + c2 * p.rx, p.y + d * p.ry); x.stroke(); });
      [[-.62, .1], [.55, -.2], [.3, .45]].forEach(([a, b]) => { x.fillStyle = '#2E8B57'; x.beginPath(); x.ellipse(p.x + a * p.rx, p.y + b * p.ry, p.rx * .09, p.ry * .32, 0, .35, 6.1); x.lineTo(p.x + a * p.rx, p.y + b * p.ry); x.fill(); x.fillStyle = '#fff'; x.globalAlpha = .7; x.beginPath(); x.ellipse(p.x + a * p.rx, p.y + b * p.ry - p.ry * .12, p.rx * .06, p.ry * .12, 0, 3.4, 6); x.fill(); x.globalAlpha = 1; });
      // riet
      x.strokeStyle = '#5B7A3A'; x.lineWidth = 3; for (let i = 0; i < 9; i++) { const rx = p.x - p.rx * 1.05 + i * 6, ry = p.y - p.ry * .2; x.beginPath(); x.moveTo(rx, ry); x.quadraticCurveTo(rx - 6 + i, ry - H * .06, rx + (i % 3) * 3, ry - H * (.07 + (i % 4) * .015)); x.stroke(); if (i % 3 === 0) { x.fillStyle = '#6B4A2A'; x.beginPath(); x.ellipse(rx + (i % 3) * 3, ry - H * (.07 + (i % 4) * .015), 3, 8, 0, 0, 7); x.fill(); } }
      // dennen met sneeuw
      scene.trees.forEach(t => { const s = t.s; x.fillStyle = '#5A3A22'; x.fillRect(t.x - s * .05, t.y - s * .14, s * .1, s * .16); for (let k = 0; k < 3; k++) { const yy = t.y - s * .1 - k * s * .26, w = s * (.42 - k * .09); x.fillStyle = '#145A3A'; x.beginPath(); x.moveTo(t.x, yy - s * .4); x.lineTo(t.x + w, yy); x.lineTo(t.x - w, yy); x.fill(); x.fillStyle = '#F2F8FC'; x.beginPath(); x.moveTo(t.x, yy - s * .4); x.lineTo(t.x + w * .45, yy - s * .22); x.quadraticCurveTo(t.x, yy - s * .16, t.x - w * .45, yy - s * .22); x.fill(); } });
      // het Kikkerhuis
      const h = scene.house, hw = h.w, hh = hw * .62, hx = h.x - hw / 2, hy = h.y - hh;
      x.fillStyle = '#8A5A3B'; x.fillRect(hx, hy, hw, hh); x.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 1; i < 6; i++) x.fillRect(hx, hy + i * hh / 6, hw, 2);
      x.fillStyle = '#5E3A26'; x.fillRect(hx + hw * .72, hy - hw * .32, hw * .1, hw * .3); x.fillStyle = '#F2F8FC'; x.fillRect(hx + hw * .7, hy - hw * .34, hw * .14, hw * .05);
      x.fillStyle = '#B23A3A'; x.beginPath(); x.moveTo(hx - hw * .1, hy + 2); x.lineTo(h.x, hy - hw * .42); x.lineTo(hx + hw * 1.1, hy + 2); x.fill(); x.fillStyle = '#F2F8FC'; x.beginPath(); x.moveTo(hx - hw * .1, hy + 2); x.lineTo(h.x, hy - hw * .42); x.lineTo(hx + hw * 1.1, hy + 2); x.lineTo(hx + hw * .95, hy - hw * .03); x.quadraticCurveTo(h.x, hy - hw * .2, hx + hw * .05, hy - hw * .03); x.fill();
      const win = (wx, wy, ww, wh) => { if (lit) { const gl = x.createRadialGradient(wx + ww / 2, wy + wh / 2, 2, wx + ww / 2, wy + wh / 2, ww * 1.6); gl.addColorStop(0, 'rgba(255,214,107,.55)'); gl.addColorStop(1, 'rgba(255,214,107,0)'); x.fillStyle = gl; x.fillRect(wx - ww, wy - wh, ww * 3, wh * 3); } x.fillStyle = lit ? '#FFD66B' : '#22304A'; x.fillRect(wx, wy, ww, wh); x.fillStyle = '#5E3A26'; x.fillRect(wx + ww / 2 - 1.5, wy, 3, wh); x.fillRect(wx, wy + wh / 2 - 1.5, ww, 3); };
      win(hx + hw * .1, hy + hh * .22, hw * .22, hh * .3); win(hx + hw * .68, hy + hh * .22, hw * .22, hh * .3);
      x.fillStyle = '#4A2C1C'; x.beginPath(); x.moveTo(hx + hw * .4, h.y); x.lineTo(hx + hw * .4, hy + hh * .45); x.quadraticCurveTo(h.x, hy + hh * .3, hx + hw * .6, hy + hh * .45); x.lineTo(hx + hw * .6, h.y); x.fill(); x.fillStyle = '#FFC531'; x.beginPath(); x.arc(hx + hw * .56, hy + hh * .72, 2.5, 0, 7); x.fill();
      // kikkerogen boven de deur, zo herken je het Kikkerhuis
      x.fillStyle = '#2FC468'; x.beginPath(); x.arc(h.x - hw * .07, hy + hh * .18, hw * .055, 0, 7); x.arc(h.x + hw * .07, hy + hh * .18, hw * .055, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(h.x - hw * .07, hy + hh * .18, hw * .035, 0, 7); x.arc(h.x + hw * .07, hy + hh * .18, hw * .035, 0, 7); x.fill(); x.fillStyle = '#0E2A33'; x.beginPath(); x.arc(h.x - hw * .065, hy + hh * .19, hw * .018, 0, 7); x.arc(h.x + hw * .075, hy + hh * .19, hw * .018, 0, 7); x.fill();
      return c;
    }

    /* ---------- doelen: vliegje, motten en het bord om te lezen ---------- */
    let target = null, moths = [], sign = null;
    const spot = (avoid = []) => { for (let i = 0; i < 40; i++) { const x = rr(W * .07, W * .93), y = rr(H * .24, H * (st.phase === 'lees' ? .58 : .8)); if (avoid.every(a => Math.hypot(a.x - x, a.y - y) > R0 * 1.6) && Math.hypot(x - st.lx, y - st.ly) > R0 * 1.4) return { x, y }; } return { x: rr(W * .1, W * .9), y: rr(H * .3, H * .7) }; };
    function nieuweOpdracht() {
      if (st.dead) return; st.opdracht++; st.dwell = 0; card.classList.remove('on', 'lees'); sign = null;
      const lees = g >= 8 && st.opdracht % 3 === 0;
      if (lees) { st.phase = 'lees'; const it = V.lees(); const p = spot(); sign = { x: Math.min(Math.max(p.x, W * .2), W * .8), y: Math.min(p.y, H * .5), it }; moths = []; tip.style.opacity = 0; toonVraag(it, true); return; }
      st.phase = 'zoek'; const p = spot(); target = { x: p.x, y: p.y, ph: rr(0, 6), found: false };
      const nm = Math.min(4, (st.nacht - 1) + (g >= 7 ? 1 : 0) + (bord ? 0 : 0)); moths = []; for (let i = 0; i < nm; i++) { const q = spot([target, ...moths]); moths.push({ x: q.x, y: q.y, ph: rr(0, 6), dw: 0, gone: 0 }); }
      tip.innerHTML = st.opdracht === 1 ? `Zoek het <b>vliegje</b> met je zaklamp` : moths.length ? `Pas op voor <b>motten</b>. Zoek het gloeiende vliegje` : `Zoek het <b>vliegje</b>`; tip.style.opacity = 1;
    }
    function gevonden() {
      if (st.phase !== 'zoek' || !target || target.found) return; target.found = true; S.vind(); tip.style.opacity = 0; pop(target.x, target.y - 30, 'Gevonden!');
      const it = V.vraag({ niveau: lv(), onderwerp: O.onderwerp, seen: st.seen }); st.phase = 'vraag'; toonVraag(it, false);
    }
    function toonVraag(it, lees) {
      card.classList.toggle('lees', lees); card.innerHTML = `<div class="k">${lees ? 'Lees het bord met je zaklamp' : 'Opdracht ' + ((st.lamps % LAMPS) + 1) + ' van ' + LAMPS}</div><div class="q">${esc(it.q)}</div><div class="o">${it.o.map(o => `<button type="button" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="fb" aria-live="polite"></div>`;
      card.classList.add('on'); card.onpointerdown = e => e.stopPropagation(); let done = false;
      card.onclick = e => { const b = e.target.closest('button[data-v]'); if (!b || done) return; done = true; const v = b.dataset.v, ok = v === String(it.ok); card.querySelectorAll('button').forEach(x => { x.disabled = true; if (x.dataset.v === String(it.ok)) x.classList.add('ok'); else if (x === b) x.classList.add('no'); }); const fb = card.querySelector('.fb');
        try { O.onAnswer && O.onAnswer(it, ok, v); } catch (x) { }
        if (ok) { fb.className = 'fb ok'; fb.textContent = ['Goed zo!', 'Top!', 'Ja, licht aan!', 'Knap!'][rnd(4)]; S.goed(); later(() => lampAan(lees ? sign : target), 650); }
        else { fb.className = 'fb no'; fb.textContent = 'Goed was: ' + it.ok; S.fout(); st.lives--; paintBat(); flikker(); later(() => { card.classList.remove('on'); if (st.lives <= 0) return gameOver(); nieuweOpdracht(); }, 1900); } };
    }
    function lampAan(from) {
      card.classList.remove('on'); const i = st.lamps % LAMPS, b = bulbs[i]; st.score++; st.lamps++; try { O.onScore && O.onScore(st.score); } catch (e) { }
      const r = b.getBoundingClientRect(), er = el.getBoundingClientRect(), tx = r.left - er.left + r.width / 2, ty = r.top - er.top + r.height / 2, fx = from ? from.x : W / 2, fy = from ? from.y : H / 2;
      const ff = D.createElement('div'); ff.className = 'zk-ff'; ff.style.left = fx + 'px'; ff.style.top = fy + 'px'; el.appendChild(ff);
      const aan = () => { ff.remove(); b.classList.add('on'); S.lamp(i); if (G() && !reduce) G().fromTo(b, { scale: 1.8 }, { scale: 1, duration: .5, ease: 'back.out(3)' }); if (st.lamps % LAMPS === 0) return finale(); if (O.beweeg && st.lamps % 2 === 0) return beweeg(); later(nieuweOpdracht, 450); };
      if (G() && !reduce) G().to(ff, { left: tx, top: ty, duration: .7, ease: 'power2.in', onComplete: aan }); else aan();
    }
    function flikker() { if (!G() || reduce) return; G().fromTo(st, { dark: .99 }, { dark: .965, duration: .5, ease: 'steps(5)' }); el.animate && el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 350 }); }
    function pop(x, y, t) { const p = D.createElement('div'); p.className = 'zk-pop'; x = Math.max(90, Math.min(W - 90, x)); y = Math.max(90, y); p.style.left = x + 'px'; p.style.top = y + 'px'; p.textContent = t; el.appendChild(p); if (G() && !reduce) G().fromTo(p, { opacity: 0, y: 10, scale: .6 }, { opacity: 1, y: -14, scale: 1, duration: .35, ease: 'back.out(2)', onComplete: () => G().to(p, { opacity: 0, y: -40, duration: .6, delay: .5, onComplete: () => p.remove() }) }); else later(() => p.remove(), 1200); }
    const frogSvg = (m, s) => { try { return O.frog ? O.frog(m, s) : (window.Kikker ? Kikker.svg('#2FC468', s, m, '') : ''); } catch (e) { return ''; } };
    function finale() {
      st.phase = 'fin'; S.fin(); tip.style.opacity = 0; bulbs.forEach(b => b.classList.add('tw'));
      const lichtAan = () => { st.lit = 1; };
      if (G() && !reduce) G().to(st, { dark: 0, duration: 1.4, ease: 'power2.inOut', onStart: lichtAan }); else { st.dark = 0; lichtAan(); }
      big.className = 'zk-big on fin'; big.innerHTML = `<div class="fr">${frogSvg('blij', 200)}</div><h2>Het Kikkerhuis is verlicht!</h2><p>Nacht ${st.nacht} gehaald. ${st.score} ${st.score === 1 ? 'lampje' : 'lampjes'} aangestoken.</p><p style="opacity:.8">De volgende nacht is het lampje kleiner. Lukt het weer?</p>`;
      if (G() && !reduce) G().from(big.children, { y: 30, opacity: 0, stagger: .12, duration: .5, ease: 'back.out(2)' });
      later(() => { big.className = 'zk-big'; big.innerHTML = ''; st.nacht++; nachtEl.textContent = 'Nacht ' + st.nacht; R0 = Math.max(Math.min(W, H) * .085, R0 * .88); bulbs.forEach(b => b.classList.remove('on', 'tw')); st.lit = 0; if (G() && !reduce) G().to(st, { dark: .965, duration: 1 }); else st.dark = .965; later(nieuweOpdracht, 900); }, 4200);
    }
    function beweeg() {
      st.phase = 'beweeg'; const [naam, wat] = BEWEEG[rnd(BEWEEG.length)]; let n = bord ? 15 : 12;
      if (G() && !reduce) G().to(st, { dark: 1, duration: .6 }); big.className = 'zk-big on';
      big.innerHTML = `<p style="opacity:.75;margin:0">Het licht gaat uit...</p><div class="fr">${frogSvg('blij', 180)}</div><h2>${esc(naam)}</h2><p>${esc(wat)}</p><div class="n">${n}</div><button class="go" type="button">Klaar, licht aan!</button>`;
      const nEl = big.querySelector('.n'); let tmr = null; const klaar = () => { clearInterval(tmr); big.className = 'zk-big'; big.innerHTML = ''; if (G() && !reduce) G().to(st, { dark: .965, duration: .6 }); else st.dark = .965; later(nieuweOpdracht, 500); };
      big.querySelector('.go').onclick = e => { e.stopPropagation(); klaar(); }; big.onpointerdown = e => e.stopPropagation();
      tmr = setInterval(() => { if (st.dead) return clearInterval(tmr); n--; nEl.textContent = Math.max(0, n); if (n <= 3 && n > 0) tone(600, .08, 'sine', .06); if (n <= 0) { tone(880, .25, 'triangle', .1); clearInterval(tmr); later(klaar, 600); } }, 1000); st.timers.push(() => clearInterval(tmr));
    }
    function gameOver() {
      st.phase = 'over'; if (G() && !reduce) G().to(st, { dark: 1, duration: 1 }); big.className = 'zk-big on'; big.innerHTML = `<div class="fr">${frogSvg('oei', 160)}</div><h2>De batterij is leeg</h2><p>Je stak ${st.score} ${st.score === 1 ? 'lampje' : 'lampjes'} aan.</p>`;
      later(() => { if (st.dead) return; const n = st.score; try { O.onEnd && O.onEnd(n); } catch (e) { } }, 2200);
    }
    const later = (f, ms) => { const id = setTimeout(() => { if (!st.dead) f(); }, ms); st.timers.push(() => clearTimeout(id)); };

    /* ---------- invoer: de zaklamp volgt je vinger of muis ---------- */
    const pos = e => { const r = el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const move = e => { const p = pos(e); st.tx = p.x; st.ty = p.y; if (!st.moved) { st.moved = true; st.lx = p.x; st.ly = p.y; } };
    el.addEventListener('pointermove', move); el.addEventListener('pointerdown', e => { move(e); st.lx = st.tx; st.ly = st.ty; if (st.phase === 'zoek' && target && Math.hypot(target.x - st.tx, target.y - st.ty) < Math.max(40, R0 * .55)) gevonden(); });
    el.addEventListener('keydown', e => { const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (k) { e.preventDefault(); st.moved = true; st.tx = Math.max(0, Math.min(W, (st.tx || W / 2) + k[0] * 34)); st.ty = Math.max(0, Math.min(H, (st.ty || H / 2) + k[1] * 34)); } if ((e.key === 'Enter' || e.key === ' ') && st.phase === 'zoek' && target && Math.hypot(target.x - st.lx, target.y - st.ly) < R0 * .6) { e.preventDefault(); gevonden(); } });
    const ro = window.ResizeObserver ? new ResizeObserver(() => { const ow = W, oh = H; size(); if (ow && target) { target.x *= W / ow; target.y *= H / oh; } }) : null; ro && ro.observe(el);

    /* ---------- tekenen ---------- */
    function drawFly(x, y, t, glow) { const bob = Math.sin(t * 3) * 4; ctx.save(); ctx.translate(x, y + bob); if (glow) { const gl = ctx.createRadialGradient(0, 4, 1, 0, 4, 26); gl.addColorStop(0, 'rgba(255,240,150,.95)'); gl.addColorStop(1, 'rgba(255,240,150,0)'); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, 4, 26, 0, 7); ctx.fill(); }
      const wf = Math.abs(Math.sin(t * 24)); ctx.fillStyle = 'rgba(230,245,255,.85)'; ctx.beginPath(); ctx.ellipse(-7, -4, 8, 4 + wf * 2, -.5, 0, 7); ctx.ellipse(7, -4, 8, 4 + wf * 2, .5, 0, 7); ctx.fill(); ctx.fillStyle = '#1B2A3A'; ctx.beginPath(); ctx.ellipse(0, 2, 5, 7, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#FFE36B'; ctx.beginPath(); ctx.ellipse(0, 8, 4, 4, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#1B2A3A'; ctx.beginPath(); ctx.arc(0, -5, 3.5, 0, 7); ctx.fill(); ctx.restore(); }
    function drawMoth(m, t) { if (m.gone > 1) return; ctx.save(); ctx.translate(m.x + (m.gone ? m.gone * 400 : 0), m.y - (m.gone ? m.gone * 300 : 0) + Math.sin(t * 2 + m.ph) * 3); ctx.globalAlpha = 1 - m.gone; const wf = Math.abs(Math.sin(t * (m.gone ? 30 : 6) + m.ph)); ctx.fillStyle = '#8C8476'; ctx.beginPath(); ctx.ellipse(-8, 0, 10, 6 + wf * 2, -.3, 0, 7); ctx.ellipse(8, 0, 10, 6 + wf * 2, .3, 0, 7); ctx.fill(); ctx.fillStyle = '#5D564B'; ctx.beginPath(); ctx.ellipse(0, 2, 3.5, 8, 0, 0, 7); ctx.fill(); ctx.restore(); }
    function drawSign(s) { const it = s.it, lines = it.sign.regels, fs = Math.max(14, Math.min(22, W / 45)) * (bord ? 1.2 : 1); ctx.save(); ctx.font = `800 ${fs}px Nunito,sans-serif`; const w = Math.max(...lines.map(l => ctx.measureText(l).width), ctx.measureText(it.sign.titel).width) + 36, h = (lines.length + 1) * fs * 1.45 + 26, x = s.x - w / 2, y = s.y - h / 2;
      ctx.fillStyle = '#5E3A26'; ctx.fillRect(s.x - 5, y + h, 10, H * .08); ctx.fillStyle = '#F6EAD0'; ctx.strokeStyle = '#8A5A3B'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, 12) : ctx.rect(x, y, w, h); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#B23A3A'; ctx.font = `800 ${fs * 1.1}px "Baloo 2",Nunito,sans-serif`; ctx.textAlign = 'center'; ctx.fillText(it.sign.titel, s.x, y + fs * 1.3); ctx.fillStyle = '#0E2A33'; ctx.font = `800 ${fs}px Nunito,sans-serif`; ctx.textAlign = 'left'; lines.forEach((l, i) => ctx.fillText(l, x + 18, y + fs * 1.3 + (i + 1) * fs * 1.45)); ctx.restore(); }
    function frame(now) {
      if (st.dead) return; st.raf = requestAnimationFrame(frame); const dt = Math.min(.05, ((now - (st.last || now)) / 1000)); st.last = now; if (O.isPaused && O.isPaused()) return; st.t += dt; const t = st.t;
      if (!st.moved) { st.tx = W / 2 + Math.sin(t * .7) * W * .25; st.ty = H * .52 + Math.cos(t * .9) * H * .12; }
      st.lx += (st.tx - st.lx) * Math.min(1, dt * 14); st.ly += (st.ty - st.ly) * Math.min(1, dt * 14); if (st.lx < -500) { st.lx = st.tx; st.ly = st.ty; }
      ctx.drawImage(st.lit ? bgLit : bgDark, 0, 0, W, H);
      ctx.fillStyle = '#fff'; scene.stars.forEach(s => { ctx.globalAlpha = .4 + .4 * Math.sin(t * 2 + s.p); ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill(); }); ctx.globalAlpha = 1;
      if (sign) drawSign(sign);
      moths.forEach(m => { drawMoth(m, t); if (m.gone) { m.gone += dt * 1.2; return; } if (st.phase === 'zoek' && Math.hypot(m.x - st.lx, m.y - st.ly) < R0 * .45) { m.dw += dt; if (m.dw > .35) { m.gone = .01; S.mot(); pop(m.x, m.y - 26, 'Een mot! Zoek verder'); } } else m.dw = Math.max(0, m.dw - dt); });
      if (target && (st.phase === 'zoek' || (st.phase === 'vraag' && target.found))) { drawFly(target.x, target.y, t, true); if (st.phase === 'zoek') { if (Math.hypot(target.x - st.lx, target.y - st.ly) < R0 * .45) { st.dwell += dt; if (st.dwell > .45) gevonden(); } else st.dwell = Math.max(0, st.dwell - dt * 2); } }
      // de duisternis met een gat voor de zaklamp
      if (st.dark > .002) { dkx.globalCompositeOperation = 'source-over'; dkx.clearRect(0, 0, W, H); dkx.fillStyle = `rgba(3,8,20,${st.dark})`; dkx.fillRect(0, 0, W, H); dkx.globalCompositeOperation = 'destination-out';
        const r = R0 * (1 + Math.sin(t * 6) * .012) * (st.phase === 'beweeg' ? .3 : 1), gl = dkx.createRadialGradient(st.lx, st.ly, r * .35, st.lx, st.ly, r); gl.addColorStop(0, 'rgba(0,0,0,1)'); gl.addColorStop(.7, 'rgba(0,0,0,.85)'); gl.addColorStop(1, 'rgba(0,0,0,0)'); dkx.fillStyle = gl; dkx.beginPath(); dkx.arc(st.lx, st.ly, r, 0, 7); dkx.fill();
        bulbs.forEach((b, i) => { if (!b.classList.contains('on')) return; const bx = (6 + i * (88 / (LAMPS - 1))) / 100 * W, by = 32, g2 = dkx.createRadialGradient(bx, by, 2, bx, by, 70); g2.addColorStop(0, 'rgba(0,0,0,.6)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); dkx.fillStyle = g2; dkx.beginPath(); dkx.arc(bx, by, 70, 0, 7); dkx.fill(); });
        ctx.drawImage(dk, 0, 0, W, H);
        if (st.phase === 'zoek' || st.phase === 'lees') { ctx.save(); ctx.strokeStyle = 'rgba(255,240,180,.35)'; ctx.lineWidth = 2; ctx.setLineDash([5, 7]); ctx.beginPath(); ctx.arc(st.lx, st.ly, R0 * .98, 0, 7); ctx.stroke(); ctx.restore(); if (st.dwell > 0 && st.phase === 'zoek') { ctx.save(); ctx.strokeStyle = '#FFC531'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(st.lx, st.ly, R0 * .5, -Math.PI / 2, -Math.PI / 2 + Math.min(1, st.dwell / .45) * 6.283); ctx.stroke(); ctx.restore(); } }
      }
      // zaklamp-icoontje bij je vinger
      if (st.phase === 'zoek' || st.phase === 'lees') { ctx.save(); ctx.translate(st.lx + R0 * .62, st.ly + R0 * .62); ctx.rotate(-.8); ctx.fillStyle = '#2B7DE9'; ctx.fillRect(-7, 0, 14, 30); ctx.fillStyle = '#FFC531'; ctx.fillRect(-10, -8, 20, 10); ctx.fillStyle = 'rgba(255,240,180,.9)'; ctx.fillRect(-8, -11, 16, 4); ctx.restore(); }
    }
    if (/zktest/.test(location.hash)) window.__zkT = () => ({ t: target && !target.found ? { x: target.x, y: target.y } : null, phase: st.phase, lamps: st.lamps, lives: st.lives, R0 });
    size(); st.lx = W / 2; st.ly = H / 2; st.raf = requestAnimationFrame(frame);
    later(nieuweOpdracht, 400); try { el.focus({ preventScroll: true }); } catch (e) { }
    return { stop() { st.dead = true; cancelAnimationFrame(st.raf); st.timers.forEach(f => f()); ro && ro.disconnect(); try { G() && G().killTweensOf(st); } catch (e) { } try { ac && ac.close(); } catch (e) { } }, get score() { return st.score; } };
  }
  window.TKZaklamp = { start };
})();
