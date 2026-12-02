/* Toetskikker mascotte, gedeeld door website en app.
   Vaste, herkenbare bewegingen met GSAP:
   knipperen, ogen volgen je, omhoog gluren, huppen, wiebelen en "Kwaak!" bij tikken. */
(function () {
  const W = window;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const g = () => W.gsap;

  const ACC = {
    feest: '<path d="M38 22L50 -4 62 22z" fill="#7B5CE0"/><path d="M42 14l16-6M40 19l20-7" stroke="#FFC531" stroke-width="3"/><circle cx="50" cy="-4" r="4" fill="#FF5A36"/><path d="M36 22h28" stroke="#5B3FC4" stroke-width="3" stroke-linecap="round"/>',
    konijn: '<path d="M38 22c-8-14-8-26-2-28s8 14 8 26z" fill="#fff" stroke="#E5E0D4" stroke-width="2"/><path d="M62 22c8-14 8-26 2-28s-8 14-8 26z" fill="#fff" stroke="#E5E0D4" stroke-width="2"/><path d="M39 18c-4-8-4-16-1-18M61 18c4-8 4-16 1-18" stroke="#FFB3CF" stroke-width="3" fill="none" stroke-linecap="round"/>',
    cowboy: '<path d="M14 22c10 6 62 6 72 0-4 6-10 8-12 8H26c-2 0-8-2-12-8z" fill="#9A5B2C"/><path d="M32 22c0-12 6-18 18-18s18 6 18 18z" fill="#B5722E"/><path d="M32 18h36" stroke="#5B3414" stroke-width="3"/>',
    koks: '<rect x="34" y="12" width="32" height="12" rx="3" fill="#fff" stroke="#E5E0D4" stroke-width="2"/><circle cx="38" cy="8" r="8" fill="#fff"/><circle cx="50" cy="4" r="9" fill="#fff"/><circle cx="62" cy="8" r="8" fill="#fff"/>',
    heks: '<path d="M14 24c12 4 60 4 72 0-6 6-66 6-72 0z" fill="#3A2A5C"/><path d="M34 24l14-26c2-4 6-2 6 2l12 24z" fill="#4B3678"/><path d="M36 20h28" stroke="#FFC531" stroke-width="4"/>',
    viking: '<path d="M30 24c0-12 8-18 20-18s20 6 20 18z" fill="#9AA8AE"/><path d="M30 24h40" stroke="#6E7C82" stroke-width="4" stroke-linecap="round"/><path d="M30 18c-10-2-14-10-12-18 4 6 8 8 14 10z" fill="#F3EEE2"/><path d="M70 18c10-2 14-10 12-18-4 6-8 8-14 10z" fill="#F3EEE2"/><circle cx="50" cy="14" r="2.5" fill="#6E7C82"/>',
    tiara: '<path d="M32 22l4-10 7 6 7-12 7 12 7-6 4 10z" fill="#E6E6F0" stroke="#B8B8CC" stroke-width="1.5"/><circle cx="50" cy="10" r="3" fill="#E8559A"/><circle cx="39" cy="16" r="2" fill="#7EC8FF"/><circle cx="61" cy="16" r="2" fill="#7EC8FF"/>',
    leesbril: '<g fill="none" stroke="#0E2A33" stroke-width="3"><circle cx="31" cy="35" r="10"/><circle cx="69" cy="35" r="10"/><path d="M41 34h18"/></g>',
    hartjes: '<g><path d="M31 46c-14-8-16-18-10-22 4-2 8 0 10 4 2-4 6-6 10-4 6 4 4 14-10 22z" fill="#FF5A8A" opacity=".9"/><path d="M69 46c-14-8-16-18-10-22 4-2 8 0 10 4 2-4 6-6 10-4 6 4 4 14-10 22z" fill="#FF5A8A" opacity=".9"/><path d="M42 33h16" stroke="#C23C6C" stroke-width="3"/></g>',
    ooglap: '<path d="M14 24L86 40" stroke="#0E2A33" stroke-width="3"/><ellipse cx="69" cy="35" rx="12" ry="11" fill="#0E2A33"/>',
    sterbril: '<g><path d="M31 22l3.6 7.4 8.2 1.2-6 5.8 1.4 8.2L31 40.8l-7.3 3.8 1.4-8.2-6-5.8 8.2-1.2z" fill="#FFC531" opacity=".92"/><path d="M69 22l3.6 7.4 8.2 1.2-6 5.8 1.4 8.2L69 40.8l-7.3 3.8 1.4-8.2-6-5.8 8.2-1.2z" fill="#FFC531" opacity=".92"/><path d="M40 33h20" stroke="#E0A300" stroke-width="3"/></g>',
    ketting: '<path d="M32 76c6 8 30 8 36 0" stroke="#FFC531" stroke-width="3" fill="none"/><circle cx="50" cy="84" r="5" fill="#FFC531" stroke="#E0A300" stroke-width="1.5"/>',
    stropdas: '<path d="M46 78h8l-2 4 4 14-6 4-6-4 4-14z" fill="#2B7DE9"/><path d="M47 86l6 3" stroke="#fff" stroke-width="1.5" opacity=".6"/>',
    rugzak: '<path d="M80 50c8 2 10 10 8 22l-8 2z" fill="#FF8A5B"/><path d="M78 48c-4 8-4 18 0 26" stroke="#C9401F" stroke-width="4" fill="none"/>',
    ballon: '<path d="M88 50c0 8-2 18-6 30" stroke="#0E2A33" stroke-width="1.5" fill="none"/><ellipse cx="90" cy="36" rx="9" ry="11" fill="#FF5A36"/><path d="M87 30c1-2 3-3 4-3" stroke="#fff" stroke-width="2" opacity=".6" stroke-linecap="round"/>',
    hoed: '<path d="M22 20l28-12 28 12-28 10z" fill="#0E2A33"/><path d="M36 24v8c8 4 20 4 28 0v-8" fill="#0E2A33"/><path d="M74 20v14" stroke="#FFC531" stroke-width="3"/><circle cx="74" cy="36" r="3" fill="#FFC531"/>',
    bloem: '<g transform="translate(72 18)"><circle r="5" cx="0" cy="-7" fill="#FF8AB8"/><circle r="5" cx="7" cy="-2" fill="#FF8AB8"/><circle r="5" cx="4" cy="6" fill="#FF8AB8"/><circle r="5" cx="-4" cy="6" fill="#FF8AB8"/><circle r="5" cx="-7" cy="-2" fill="#FF8AB8"/><circle r="4" fill="#FFC531"/></g>',
    vlinder: '<path d="M50 84l-13-8v16zM50 84l13-8v16z" fill="#2B7DE9"/><circle cx="50" cy="84" r="4" fill="#1A5FBF"/><circle cx="42" cy="82" r="1.6" fill="#fff"/><circle cx="58" cy="86" r="1.6" fill="#fff"/>',
    ster: '<path d="M50 2l3.6 7.4 8.2 1.2-6 5.8 1.4 8.2L50 20.8l-7.3 3.8 1.4-8.2-6-5.8 8.2-1.2z" fill="#FFC531" stroke="#E0A300" stroke-width="1.5"/>',
    zwem: '<g><ellipse cx="31" cy="34" rx="12" ry="10" fill="#7EC8FF" opacity=".55" stroke="#FF5A36" stroke-width="3"/><ellipse cx="69" cy="34" rx="12" ry="10" fill="#7EC8FF" opacity=".55" stroke="#FF5A36" stroke-width="3"/><path d="M43 34h14" stroke="#FF5A36" stroke-width="3"/></g>',
    pet: '<path d="M30 22c4-14 36-14 40 0z" fill="#FF5A36"/><path d="M66 21c8 0 14 1 16 4H64z" fill="#C9401F"/><circle cx="50" cy="10" r="3" fill="#C9401F"/>',
    bril: '<g><circle cx="31" cy="34" r="11" fill="#0E2A33" opacity=".88"/><circle cx="69" cy="34" r="11" fill="#0E2A33" opacity=".88"/><path d="M42 33h16" stroke="#0E2A33" stroke-width="3"/><path d="M25 29l5-3" stroke="#fff" stroke-width="2" opacity=".6" stroke-linecap="round"/><path d="M63 29l5-3" stroke="#fff" stroke-width="2" opacity=".6" stroke-linecap="round"/></g>',
    strik: '<path d="M50 84l-14-7v14zM50 84l14-7v14z" fill="#E8559A"/><circle cx="50" cy="84" r="4" fill="#C23C7C"/>',
    koptel: '<path d="M18 36a32 30 0 0 1 64 0" stroke="#2B7DE9" stroke-width="6" fill="none"/><rect x="11" y="32" width="12" height="18" rx="5" fill="#2B7DE9"/><rect x="77" y="32" width="12" height="18" rx="5" fill="#2B7DE9"/>',
    kroon: '<path d="M32 22l4-16 8 9 6-11 6 11 8-9 4 16z" fill="#FFC531" stroke="#D99A00" stroke-width="2" stroke-linejoin="round"/><circle cx="50" cy="16" r="2.5" fill="#FF5A36"/>',
    cape: '',
    muts: '<path d="M26 26c2-20 46-20 48 0z" fill="#2B7DE9"/><rect x="24" y="22" width="52" height="8" rx="4" fill="#1A5FBF"/><circle cx="50" cy="6" r="6" fill="#fff"/>',
    sjaal: '<path d="M18 74c18 10 46 10 64 0l2 8c-20 10-48 10-68 0z" fill="#FF5A36"/><path d="M64 80l6 16h-9l-3-14z" fill="#C9401F"/>',
    medaille: '<path d="M44 70l-6 14M56 70l6 14" stroke="#2B7DE9" stroke-width="4"/><circle cx="50" cy="88" r="8" fill="#FFC531" stroke="#D99A00" stroke-width="2"/><text x="50" y="91.5" text-anchor="middle" font-size="9" font-weight="800" fill="#7A5400">TK</text>'
  };
  const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); const f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => f(v).toString(16).padStart(2, '0')).join(''); };
  function svg(c = '#17964A', s = 90, mood = 'blij', acc = '') {
    const d = shade(c, -.28), l = shade(c, .22);
    const accs = String(acc || '').split('+').filter(Boolean);
    const wings = accs.includes('vleugels') ? '<path d="M24 58C4 40 -2 54 6 66c-8 2-6 14 4 14 2 6 12 6 16-2z" fill="#E9F6FF" stroke="#9CCFF0" stroke-width="2"/><path d="M76 58c20-18 26-4 18 8 8 2 6 14-4 14-2 6-12 6-16-2z" fill="#E9F6FF" stroke="#9CCFF0" stroke-width="2"/>' : '';
    const cape = accs.includes('cape') ? '<path d="M18 46C2 66 4 86 10 98h80c6-12 8-32-8-52z" fill="#FF5A36"/><path d="M18 46C8 62 8 80 12 96" stroke="#C9401F" stroke-width="3" fill="none"/>' : '';
    const mouth = mood === 'oei'
      ? '<path class="fk-mouth" d="M40 69q10-6 20 0" stroke="#0E2A33" stroke-width="3.4" fill="none" stroke-linecap="round"/>'
      : '<path class="fk-mouth" d="M35 62q15 13 30 0" stroke="#0E2A33" stroke-width="3.6" fill="none" stroke-linecap="round"/>';
    return `<svg class="fk" width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="94" rx="28" ry="4.5" fill="rgba(0,0,0,.14)"/><g class="fk-all">${wings}${cape}`
      + `<path d="M22 88c-6-2-8-8-3-11 4-2 9 1 10 5zM78 88c6-2 8-8 3-11-4-2-9 1-10 5z" fill="${d}"/><path d="M50 34c-22 0-38 12-38 30 0 16 15 26 38 26s38-10 38-26c0-18-16-30-38-30z" fill="${c}"/><path d="M24 74c7 8 18 11 26 11s19-3 26-11c-6 3-15 5-26 5s-20-2-26-5z" fill="${d}" opacity=".5"/><ellipse cx="27" cy="50" rx="7" ry="3.2" fill="#fff" opacity=".45" transform="rotate(-30 27 50)"/><circle cx="31" cy="34" r="16" fill="${c}"/><circle cx="69" cy="34" r="16" fill="${c}"/><circle cx="31" cy="34" r="12" fill="#fff"/><circle cx="69" cy="34" r="12" fill="#fff"/><g class="fk-pup"><ellipse cx="32.5" cy="35.5" rx="6" ry="6.6" fill="#0E2A33"/><ellipse cx="70.5" cy="35.5" rx="6" ry="6.6" fill="#0E2A33"/><circle cx="34.8" cy="32.6" r="2.2" fill="#fff"/><circle cx="72.8" cy="32.6" r="2.2" fill="#fff"/><circle cx="30.6" cy="38.4" r="1" fill="#fff"/><circle cx="68.6" cy="38.4" r="1" fill="#fff"/></g><g class="fk-lid"><ellipse cx="31" cy="34" rx="12.6" ry="12.6" fill="${c}" transform="scale(1 0)"/><ellipse cx="69" cy="34" rx="12.6" ry="12.6" fill="${c}" transform="scale(1 0)"/></g><circle cx="46" cy="54" r="1.3" fill="${d}"/><circle cx="54" cy="54" r="1.3" fill="${d}"/><ellipse cx="23" cy="62" rx="5.5" ry="3.2" fill="#FF6F91" opacity=".6"/><ellipse cx="77" cy="62" rx="5.5" ry="3.2" fill="#FF6F91" opacity=".6"/>`
      + `${mouth}${accs.map(a => ACC[a] || '').join('')}</g></svg>`;
  }

  const next = new WeakMap();
  const inView = el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && r.width > 0; };

  function blink(el, twice) {
    const G = g(); if (!G) return;
    const lids = el.querySelectorAll('.fk-lid ellipse'); if (!lids.length) return;
    G.set(lids, { transformOrigin: '50% 0%' });
    const tl = G.timeline();
    tl.to(lids, { scaleY: 1, duration: .07, ease: 'power2.in' }).to(lids, { scaleY: 0, duration: .11, ease: 'power2.out' });
    if (twice) tl.to(lids, { scaleY: 1, duration: .07, delay: .08 }).to(lids, { scaleY: 0, duration: .11 });
  }
  function hop(el) { const G = g(); const b = el && el.querySelector('.fk-all'); if (!G || !b || reduce) return; G.timeline().to(b, { scaleX: 1.12, scaleY: .84, duration: .1, ease: 'power2.in' }).to(b, { y: -22, scaleX: .94, scaleY: 1.08, duration: .22, ease: 'power2.out' }).to(b, { y: 0, scaleX: 1, scaleY: 1, duration: .45, ease: 'bounce.out' }); }
  function wobble(el) { const G = g(); const b = el && el.querySelector('.fk-all'); if (!G || !b || reduce) return; G.fromTo(b, { rotation: 0 }, { rotation: 7, duration: .09, yoyo: true, repeat: 5, ease: 'sine.inOut', transformOrigin: '50% 100%', onComplete: () => G.set(b, { rotation: 0 }) }); }
  function kwaak(el, text = 'Kwaak!') {
    const G = g(); const b = el.querySelector('.fk-all');
    if (G && b && !reduce) G.timeline().to(b, { scaleX: 1.14, scaleY: .82, duration: .09 }).to(b, { scaleX: .94, scaleY: 1.1, duration: .14, ease: 'back.out(3)' }).to(b, { scaleX: 1, scaleY: 1, duration: .3, ease: 'elastic.out(1,.4)' });
    blink(el);
    const r = el.getBoundingClientRect(); const bub = document.createElement('div');
    bub.className = 'fk-bub'; bub.textContent = text; bub.style.left = (r.left + r.width / 2 + scrollX) + 'px'; bub.style.top = (r.top + scrollY - 30) + 'px';
    document.body.appendChild(bub);
    if (G && !reduce) G.fromTo(bub, { opacity: 0, y: 8, scale: .6 }, { opacity: 1, y: 0, scale: 1, duration: .25, ease: 'back.out(2.5)' }).then(() => G.to(bub, { opacity: 0, y: -14, duration: .5, delay: .5, onComplete: () => bub.remove() }));
    else setTimeout(() => bub.remove(), 1000);
    if (W.Kikker.onKwaak) W.Kikker.onKwaak(el);
  }
  function peek(wrap) {
    const G = g(); const f = wrap.querySelector('.fk'); if (!f) return;
    if (!G || reduce) { f.style.transform = 'translateY(8%)'; return; }
    G.set(f, { y: 0, yPercent: 105 });
    G.timeline().to(f, { yPercent: 62, duration: .45, ease: 'power2.out' }).call(() => blink(f)).to(f, { yPercent: 8, duration: .7, ease: 'back.out(2.2)', delay: .35 });
    wrap.dataset.shown = '1';
  }
  function duck(wrap) {
    const G = g(); const f = wrap.querySelector('.fk'); if (!G || !f || reduce) return;
    G.timeline().to(f, { yPercent: 100, duration: .3, ease: 'power2.in' }).to(f, { yPercent: 62, duration: .4, ease: 'power2.out', delay: .9 }).call(() => blink(f, true)).to(f, { yPercent: 8, duration: .6, ease: 'back.out(2.2)', delay: .3 });
  }

  // ogen volgen de vinger of muis (en kijken bij scrollen naar het midden)
  let px = innerWidth / 2, py = innerHeight / 3, raf = 0;
  const look = () => {
    raf = 0; const G = g(); if (!G) return;
    document.querySelectorAll('.fk').forEach(el => {
      if (!inView(el)) return; const p = el.querySelector('.fk-pup'); if (!p) return;
      const r = el.getBoundingClientRect(); const dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height * .34);
      const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260);
      G.to(p, { x: dx / d * 3.2 * k, y: dy / d * 2.6 * k, duration: .35, ease: 'power3.out', overwrite: 'auto' });
    });
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(look); };
  addEventListener('pointermove', e => { px = e.clientX; py = e.clientY; queue(); }, { passive: true });
  addEventListener('pointerdown', e => { px = e.clientX; py = e.clientY; queue(); }, { passive: true });
  addEventListener('scroll', queue, { passive: true });

  // vaste ritmes: knipperen op willekeurige momenten, gluurders komen terug
  const tick = () => {
    const now = performance.now();
    document.querySelectorAll('.fk').forEach(el => {
      if (!next.has(el)) { next.set(el, now + 800 + Math.random() * 3000); return; }
      if (now > next.get(el) && inView(el)) { blink(el, Math.random() < .2); next.set(el, now + 2600 + Math.random() * 4200); }
    });
    document.querySelectorAll('.fk-peek').forEach(w => {
      if (!w.dataset.shown) { if (inView(w)) peek(w); return; }
      const t = +(w.dataset.t || 0);
      if (!t) w.dataset.t = now + 9000 + Math.random() * 6000;
      else if (now > t && inView(w)) { duck(w); w.dataset.t = now + 10000 + Math.random() * 8000; }
    });
  };
  setInterval(tick, 350);
  if (!W.gsap) document.documentElement.classList.add('no-gsap');

  document.addEventListener('click', e => { const t = e.target.closest('[data-kwaak]'); if (!t) return; const f = t.matches('.fk') ? t : t.querySelector('.fk'); if (f) kwaak(f, t.dataset.kwaak || 'Kwaak!'); });

  W.Kikker = { svg, blink, hop, wobble, kwaak, peek, duck, shade };
})();
