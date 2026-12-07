// Mobiel menu (alle pagina's)
(function(){const G=window.gsap;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mb = document.getElementById('menuBtn'), mm = document.getElementById('mMenu');
if (mb && mm) {
  const items = mm.querySelectorAll('.vsq, .glist a, .mlinks a, .mcta a');
  const open = () => {
    mm.hidden = false; mb.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden';
    if (G && !reduce) { G.fromTo(mm, { clipPath: 'circle(0% at 92% 4%)' }, { clipPath: 'circle(150% at 92% 4%)', duration: .55, ease: 'power3.inOut' }); G.fromTo(items, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .4, stagger: .05, delay: .2, ease: 'back.out(2)' }); }
    const pk = mm.querySelector('.fk-peek'); if (pk) { delete pk.dataset.shown; delete pk.dataset.t; }
  };
  const close = () => { mb.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; if (G && !reduce) G.to(mm, { clipPath: 'circle(0% at 92% 4%)', duration: .4, ease: 'power3.in', onComplete: () => mm.hidden = true }); else mm.hidden = true; };
  mb.addEventListener('click', () => mb.getAttribute('aria-expanded') === 'true' ? close() : open());
  mm.addEventListener('click', e => { if (e.target.closest('a') || e.target.closest('.mclose')) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !mm.hidden) close(); });
}

})();

// aftellen naar de doorstroomtoets in het menu, met een korte telanimatie
(function () {
  const c = document.querySelector('.mcount'); if (!c) return;
  const d = Math.ceil((new Date(c.dataset.date + 'T08:00:00') - new Date()) / 864e5);
  if (d < 1 || d > 300) return;
  c.hidden = false; const b = c.querySelector('.mcd'); b.textContent = d;
  const btn = document.getElementById('menuBtn');
  if (btn && window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches) btn.addEventListener('click', () => { const o = { v: Math.max(0, d - 20) }; gsap.to(o, { v: d, duration: .9, delay: .25, ease: 'power2.out', onUpdate: () => b.textContent = Math.round(o.v) }); gsap.from(c, { y: 20, opacity: 0, duration: .45, delay: .2, ease: 'back.out(1.7)' }); });
})();

/* aftelbalk: dagen tot de doorstroomtoets, weg te klikken */
(function () {
  const b = document.getElementById('xbar'); if (!b) return;
  const d = Math.ceil((Date.parse('2027-01-25T09:00:00+01:00') - Date.now()) / 864e5);
  let hide = false; try { hide = localStorage.getItem('tk-xbar') === 'toets2027'; } catch (e) {}
  if (hide || d < 1 || d > 120) return;
  const n = b.querySelector('.xcd'); if (n) { n.textContent = d; if (d === 1) n.nextSibling.textContent = ' dag'; }
  b.hidden = false;
  b.querySelector('.xclose').addEventListener('click', () => { b.hidden = true; try { localStorage.setItem('tk-xbar', 'toets2027'); } catch (e) {} });
})();

/* sticker op de groep 8-kaart: dagen tot de doorstroomtoets */
(function () {
  const st = document.querySelector('.gsticker'); if (!st) return;
  const d = Math.ceil((Date.parse('2027-01-25T09:00:00+01:00') - Date.now()) / 864e5);
  if (d > 0 && d < 200) { st.querySelector('.gcd').textContent = d; st.hidden = false; }
})();

/* footer: op de computer alle linkgroepen open */
(function () {
  const ds = document.querySelectorAll('footer details'); if (!ds.length) return;
  const mq = matchMedia('(min-width: 760px)');
  const set = () => ds.forEach(d => { if (mq.matches) d.open = true; });
  set(); mq.addEventListener && mq.addEventListener('change', set);
})();

/* uitklapmenu's in de bovenbalk (klik voor touch, Escape sluit) */
(function () {
  const dds = [...document.querySelectorAll('.nav .dd')]; if (!dds.length) return;
  const close = ex => dds.forEach(d => { if (d !== ex) { d.classList.remove('open'); d.querySelector('.ddb').setAttribute('aria-expanded', 'false'); } });
  dds.forEach(d => d.querySelector('.ddb').addEventListener('click', e => {
    e.stopPropagation(); const on = !d.classList.contains('open'); close(d);
    d.classList.toggle('open', on); e.currentTarget.setAttribute('aria-expanded', on);
  }));
  document.addEventListener('click', e => { if (!e.target.closest('.nav .dd')) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { close(); } });
})();

/* Seizoensaanbod: alleen tonen in de genoemde maanden (bijvoorbeeld 8-10) */
document.querySelectorAll('[data-season]').forEach(function(e){var r=e.dataset.season.split('-').map(Number),m=new Date().getMonth()+1;if(m>=r[0]&&m<=r[1])e.hidden=false;});

document.addEventListener('click', e => { if (e.target.closest('[data-print]')) window.print(); });

/* naar-boven-knop: de kikker kijkt over de rand en springt mee omhoog */
(function () {
  if (document.getElementById('toTop')) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = document.createElement('style');
  css.textContent = '#toTop{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:calc(max(14px,env(safe-area-inset-bottom)) + var(--ttl,0px));z-index:39;width:58px;height:58px;padding:0;border-radius:50%;border:3px solid #FFC531;background:#0B4A57;box-shadow:0 10px 24px -8px rgba(0,0,0,.5);cursor:pointer;overflow:hidden;opacity:0;visibility:hidden;transform:translateY(24px) scale(.7);transition:opacity .25s,transform .4s cubic-bezier(.2,.9,.3,1.4),visibility 0s .4s,bottom .3s;-webkit-tap-highlight-color:transparent}' +
    '#toTop.on{opacity:1;visibility:visible;transform:none;transition:opacity .25s,transform .4s cubic-bezier(.2,.9,.3,1.4),bottom .3s}' +
    '#toTop svg{position:absolute;left:0;top:0;width:100%;height:100%;display:block}' +
    '#toTop .tf{transition:transform .35s cubic-bezier(.2,.9,.3,1.4)}#toTop .ta{transition:transform .25s}' +
    '#toTop:hover .tf,#toTop:focus-visible .tf{transform:translateY(-5px)}#toTop:hover .ta,#toTop:focus-visible .ta{transform:translateY(-2px)}' +
    '#toTop:focus-visible{outline:3px solid #fff;outline-offset:3px}#toTop:active{transform:scale(.94)}' +
    '#toTop.go .tf{transform:translateY(-62px);transition:transform .45s cubic-bezier(.5,-.4,.7,1)}#toTop.go .ta{transform:translateY(-30px);transition:transform .3s}' +
    '@media(max-width:760px){#toTop{width:48px;height:48px}}@media print{#toTop{display:none}}@media(prefers-reduced-motion:reduce){#toTop,#toTop *{transition:none!important}}';
  document.head.appendChild(css);
  const b = document.createElement('button');
  b.id = 'toTop'; b.type = 'button'; b.setAttribute('aria-label', 'Naar boven'); b.title = 'Naar boven';
  b.innerHTML = '<svg viewBox="0 0 58 58" aria-hidden="true"><path class="ta" d="M22 19l7-7 7 7" fill="none" stroke="#FFC531" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><g class="tf"><g transform="translate(6.5 21) scale(.45)"><path d="M50 34c-22 0-38 12-38 30 0 16 15 26 38 26s38-10 38-26c0-18-16-30-38-30z" fill="#2FC468"/><circle cx="31" cy="34" r="16" fill="#2FC468"/><circle cx="69" cy="34" r="16" fill="#2FC468"/><circle cx="31" cy="34" r="12" fill="#fff"/><circle cx="69" cy="34" r="12" fill="#fff"/><ellipse cx="32" cy="32" rx="6" ry="6.6" fill="#0E2A33"/><ellipse cx="70" cy="32" rx="6" ry="6.6" fill="#0E2A33"/><circle cx="34.4" cy="29.2" r="2.2" fill="#fff"/><circle cx="72.4" cy="29.2" r="2.2" fill="#fff"/><ellipse cx="23" cy="62" rx="5.5" ry="3.2" fill="#FF6F91" opacity=".6"/><ellipse cx="77" cy="62" rx="5.5" ry="3.2" fill="#FF6F91" opacity=".6"/><path d="M35 62q15 13 30 0" stroke="#0E2A33" stroke-width="3.6" fill="none" stroke-linecap="round"/></g></g></svg>';
  document.body.appendChild(b);
  const st = document.getElementById('stick');
  let tick = false;
  const upd = () => {
    tick = false;
    const stOn = !!(st && st.classList.contains('on') && getComputedStyle(st).display !== 'none');
    // Op de telefoon niet tegelijk met de vaste balk onderin: dan valt de knop over tekst en knoppen.
    const hide = stOn && innerWidth < 761;
    b.classList.toggle('on', !hide && scrollY > Math.max(600, innerHeight * .9));
    b.style.setProperty('--ttl', stOn ? (st.offsetHeight + 10) + 'px' : '0px');
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  if (st) new MutationObserver(upd).observe(st, { attributes: true, attributeFilter: ['class'] });
  b.addEventListener('click', () => {
    b.classList.add('go');
    scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    setTimeout(() => b.classList.remove('go'), 900);
  });
  upd();
})();

/* menu: label "Nog X dagen" op de knop Groep 8 */
(function () {
  const g = document.querySelector('.mmenu .glist a[href*="groep-8"]'); if (!g || g.querySelector('.gdays')) return;
  const d = Math.ceil((Date.parse('2027-01-25T09:00:00+01:00') - Date.now()) / 864e5);
  if (d < 1 || d > 300) return;
  const s = document.createElement('span'); s.className = 'gdays'; s.textContent = 'Nog ' + d + ' dagen';
  g.appendChild(s);
})();
