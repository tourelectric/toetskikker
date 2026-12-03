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
