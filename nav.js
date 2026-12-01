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
