/* Live demo in het telefoonframe: speelt een sprong voor, en wie tikt speelt zelf. */
(function () {
  const root = document.getElementById('demoApp');
  if (!root) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const frogTpl = document.getElementById('demoFrog');
  const FROG = frogTpl ? frogTpl.innerHTML : '';
  let J = null; try { const el = document.getElementById('tkDemo'); if (el) J = JSON.parse(el.textContent); } catch (e) {}
  const Q = J || window.TK_DEMO || [
    { v: 'Rekenen · breuken', q: 'Hoeveel is <b>¾ van 60</b>?', a: ['40', '45', '50', '15'], ok: 1, wrong: 0, hint: 'Eerst 60 : 4 = 15. Hoeveel is dan 3 keer 15?' },
    { v: 'Taal · werkwoorden', q: 'Welke zin is goed?', a: ['Hij word morgen 12.', 'Hij wordt morgen 12.'], ok: 1, hint: 'Hij is één persoon: stam + t. Word + t = wordt.' },
    { v: 'Rekenen · procenten', q: 'Een jas kost €80. Je krijgt <b>25% korting</b>. Wat betaal je?', a: ['€55', '€60', '€20', '€75'], ok: 1, hint: '25% is een kwart. Een kwart van 80 is 20. Dus 80 min 20.' }
  ];
  root.innerHTML = `
    <div class="dtop"><div class="ddots">${Q.map(() => '<i></i>').join('')}</div><span class="dstar"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5-4.9-4.5 6.6-.8z" fill="#FFC531"/></svg><b>0</b></span></div>
    <div class="dbody"><small class="dvak"></small><p class="dq"></p><div class="dans"></div><div class="dhint" hidden><span class="dfrog">${FROG}</span><p></p></div></div>
    <div class="dend" hidden><span class="dfrog big">${FROG}</span><b>Sprong klaar!</b><p>3 van de 3 goed. Morgen weer een sprong.</p><a href="${(root.dataset.app || 'app/') + '#probeer'}" class="dgo">Speel nu een echte sprong</a></div>
    <span class="dfinger" aria-hidden="true"></span><span class="dtap" aria-hidden="true">Tik om zelf te spelen</span>`;
  const $ = s => root.querySelector(s);
  const ans = $('.dans'), hint = $('.dhint'), finger = $('.dfinger'), star = $('.dstar b'), dots = root.querySelectorAll('.ddots i');
  let i = 0, stars = 0, auto = !reduce, run = 0, tries = 0;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const alive = id => () => id === run;

  function render(n) {
    const q = Q[n]; tries = 0;
    $('.dvak').textContent = q.v; $('.dq').innerHTML = q.q; hint.hidden = true;
    ans.className = 'dans' + (q.a.length === 2 ? ' two' : '');
    ans.innerHTML = q.a.map((t, k) => `<button type="button" data-k="${k}" tabindex="-1">${t}</button>`).join('');
    dots.forEach((d, k) => d.className = k < n ? 'done' : k === n ? 'now' : '');
    $('.dbody').classList.remove('in'); void $('.dbody').offsetWidth; $('.dbody').classList.add('in');
  }
  function pick(k) {
    const q = Q[i], b = ans.children[k]; if (!b || ans.dataset.lock) return;
    if (k === q.ok) {
      ans.dataset.lock = 1; b.classList.add('ok'); stars++; star.textContent = stars; $('.dstar').classList.add('pop');
      setTimeout(() => $('.dstar').classList.remove('pop'), 400);
      if (!auto) setTimeout(next, 900);
      return true;
    }
    tries++; b.classList.add('no'); b.disabled = true; hint.querySelector('p').textContent = q.hint; hint.hidden = false;
    return false;
  }
  function next() {
    delete ans.dataset.lock; i++;
    if (i >= Q.length) { dots.forEach(d => d.className = 'done'); $('.dend').hidden = false; root.classList.add('fin'); return; }
    render(i);
  }
  function reset() { i = 0; stars = 0; star.textContent = 0; $('.dend').hidden = true; root.classList.remove('fin'); delete ans.dataset.lock; render(0); }

  async function tapAt(el, live) {
    const r = el.getBoundingClientRect(), p = root.getBoundingClientRect();
    finger.style.transform = `translate(${r.left - p.left + r.width * .62}px,${r.top - p.top + r.height * .55}px)`;
    finger.classList.add('on'); await wait(650); if (!live()) return false;
    finger.classList.add('press'); el.classList.add('press'); await wait(160);
    finger.classList.remove('press'); el.classList.remove('press'); return live();
  }
  async function play() {
    const id = ++run, live = alive(id);
    while (live()) {
      reset(); await wait(900);
      for (let n = 0; n < Q.length && live(); n++) {
        const q = Q[n];
        if (q.wrong !== undefined) { if (!await tapAt(ans.children[q.wrong], live)) return; pick(q.wrong); await wait(1900); if (!live()) return; }
        if (!await tapAt(ans.children[q.ok], live)) return; pick(q.ok); await wait(1000); if (!live()) return;
        finger.classList.remove('on'); next(); await wait(700);
      }
      if (!live()) return;
      await wait(3200);
    }
  }
  function takeOver() {
    if (!auto) return; auto = false; run++; finger.classList.remove('on'); root.classList.add('user'); reset();
    ans.querySelectorAll('button').forEach(b => b.tabIndex = 0);
    window.TKStat && TKStat.event('demo_play');
  }
  root.addEventListener('pointerdown', e => {
    if (e.target.closest('.dgo')) return;
    if (auto) { e.preventDefault(); takeOver(); return; }
    const b = e.target.closest('.dans button'); if (b) pick(+b.dataset.k);
    if ($('.dend') && !$('.dend').hidden && !e.target.closest('.dgo')) reset();
  });
  root.addEventListener('keydown', e => { const b = e.target.closest('.dans button'); if (b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(+b.dataset.k); } });

  render(0);
  if (reduce) { root.classList.add('user'); auto = false; ans.querySelectorAll('button').forEach(b => b.tabIndex = 0); return; }
  let started = false, inView = false;
  const sync = () => {
    const go = auto && inView && !document.hidden;
    if (go && !started) { started = true; play(); }
    else if (!go && started) { started = false; run++; finger.classList.remove('on'); }
  };
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }, { threshold: .4 }).observe(root);
  document.addEventListener('visibilitychange', sync);
})();
