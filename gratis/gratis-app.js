// Gratis-pagina: subtiele balk naar de app, uitklapper voor de passen, en meten.
(function () {
  var pw = document.querySelector('.pwrap');
  function openPassen() { if (pw && !pw.open) { pw.open = true; try { TKStat && TKStat.event('gratis_passen_open'); } catch (e) {} } }
  if (/^#(passen|lid)$/.test(location.hash)) openPassen();
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href$="#passen"]');
    if (a && pw) { openPassen(); }
  });
  if (pw) pw.addEventListener('toggle', function () { if (pw.open) { try { TKStat && TKStat.event('gratis_passen_open'); } catch (e) {} } });

  // demo op deze pagina apart tellen
  var demo = document.getElementById('demoApp');
  if (demo) demo.addEventListener('pointerdown', function () { try { TKStat && TKStat.event('gratis_demo'); } catch (e) {} }, { once: true });

  // de balk: pas na halverwege scrollen of na een download, niet als het app-blok of de passen in beeld zijn
  var off = false;
  try { off = sessionStorage.getItem('tkGBar') === 'x'; } catch (e) {}
  if (off) return;
  var css = '.gbar{position:fixed;left:12px;right:84px;bottom:12px;z-index:80;display:flex;align-items:center;gap:12px;background:#fff;color:#0E2A33;border:1px solid #DDE7E9;border-radius:18px;padding:10px 12px 10px 14px;box-shadow:0 14px 34px rgba(8,40,48,.18);transform:translateY(140%);transition:transform .4s cubic-bezier(.2,1.2,.4,1);font-family:Nunito,system-ui,sans-serif;max-width:620px;margin:0 auto}' +
    '.gbar.on{transform:none}.gbar p{margin:0;flex:1;min-width:0;font-size:14.5px;line-height:1.3}.gbar p b{font-weight:800}.gbar a{flex:none;background:#FFC531;color:#3A2A00;text-decoration:none;font:800 15px "Baloo 2",Nunito,sans-serif;border-radius:999px;padding:7px 14px;box-shadow:0 3px 0 #C99300;white-space:nowrap}' +
    '.gbar button{flex:none;width:28px;height:28px;border:0;border-radius:50%;background:#F1F5F6;color:#5B7178;font:800 16px/1 Nunito,sans-serif;cursor:pointer}' +
    '@media(min-width:760px){.gbar{left:50%;right:auto;width:600px;transform:translate(-50%,140%)}.gbar.on{transform:translate(-50%,0)}}' +
    '@media(max-width:380px){.gbar .gl{display:none}}@media(prefers-reduced-motion:reduce){.gbar{transition:none}}';
  var bar = null, shownOnce = false, blockers = 0, armed = false;
  function make() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    bar = document.createElement('div'); bar.className = 'gbar'; bar.setAttribute('role', 'complementary'); bar.setAttribute('aria-label', 'Probeer de app');
    bar.innerHTML = '<p><b>Elke dag nieuwe vragen</b><span class="gl"> op het niveau van je kind</span></p><a href="../app/?bron=gratis-balk" data-track="Gratis balk app">Probeer gratis</a><button type="button" aria-label="Verbergen">×</button>';
    document.body.appendChild(bar);
    bar.querySelector('button').addEventListener('click', function () { bar.classList.remove('on'); off = true; try { sessionStorage.setItem('tkGBar', 'x'); } catch (e) {} });
  }
  function update() {
    if (off || !armed) return;
    var toast = document.querySelector('.wbcta.on');
    var show = blockers === 0 && !toast;
    if (show && !bar) make();
    if (!bar) return;
    if (show) { requestAnimationFrame(function () { bar.classList.add('on'); }); if (!shownOnce) { shownOnce = true; try { TKStat && TKStat.event('gratis_balk_zien'); } catch (e) {} } }
    else bar.classList.remove('on');
  }
  var watch = [document.getElementById('probeer-app'), document.getElementById('lid'), document.querySelector('.xh')].filter(Boolean);
  if ('IntersectionObserver' in window) {
    var vis = new Map();
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { vis.set(e.target, e.isIntersecting); });
      blockers = 0; vis.forEach(function (v) { if (v) blockers++; });
      update();
    }, { threshold: .15 });
    watch.forEach(function (el) { io.observe(el); });
  }
  function onScroll() {
    var h = document.documentElement;
    if (!armed && (h.scrollTop + innerHeight) / h.scrollHeight > .45) { armed = true; update(); }
  }
  addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('a[download], a[href$=".pdf"]')) { setTimeout(function () { armed = true; update(); }, 15500); }
  });
  setInterval(update, 1500);
})();
