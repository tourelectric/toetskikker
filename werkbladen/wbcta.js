// Na een download: korte melding met de app. Eén keer per bezoek.
(function () {
  var shown = false;
  try { shown = sessionStorage.getItem('tkWbCta') === '1'; } catch (e) {}
  var base = location.pathname.indexOf('/gratis') === 0 || location.pathname.indexOf('/werkbladen') === 0 ? '../' : '/';
  var css = '.wbcta{position:fixed;left:50%;bottom:16px;transform:translate(-50%,140%);width:min(520px,calc(100% - 24px));background:#0B4A57;color:#fff;border-radius:22px;padding:16px 18px 16px 16px;box-shadow:0 24px 50px rgba(8,40,48,.35);z-index:90;display:flex;gap:14px;align-items:center;transition:transform .45s cubic-bezier(.2,1.3,.4,1);font-family:Nunito,system-ui,sans-serif}' +
    '.wbcta.on{transform:translate(-50%,0)}.wbcta svg{flex:none;width:54px;height:54px}.wbcta b{display:block;font:800 19px/1.15 "Baloo 2",Nunito,sans-serif;margin-bottom:2px}' +
    '.wbcta p{margin:0 0 10px;font-size:14.5px;line-height:1.35;opacity:.92}.wbcta a{display:inline-block;background:#FFC531;color:#3A2A00;font:800 16px "Baloo 2",Nunito,sans-serif;border-radius:999px;padding:7px 16px;text-decoration:none;box-shadow:0 3px 0 #C99300}' +
    '.wbcta button{position:absolute;right:8px;top:8px;width:30px;height:30px;border:0;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;font:800 18px/1 Nunito,sans-serif;cursor:pointer}' +
    '@media(prefers-reduced-motion:reduce){.wbcta{transition:none}}';
  function show() {
    if (shown) return; shown = true;
    try { sessionStorage.setItem('tkWbCta', '1'); } catch (e) {}
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var d = document.createElement('div'); d.className = 'wbcta'; d.setAttribute('role', 'status');
    d.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 34c-22 0-38 12-38 30 0 16 15 26 38 26s38-10 38-26c0-18-16-30-38-30z" fill="#2FC468"/><circle cx="31" cy="34" r="16" fill="#2FC468"/><circle cx="69" cy="34" r="16" fill="#2FC468"/><circle cx="31" cy="34" r="12" fill="#fff"/><circle cx="69" cy="34" r="12" fill="#fff"/><circle cx="33" cy="36" r="6" fill="#0E2A33"/><circle cx="71" cy="36" r="6" fill="#0E2A33"/><path d="M35 62q15 13 30 0" stroke="#0E2A33" stroke-width="3.6" fill="none" stroke-linecap="round"/></svg>' +
      '<div><b>Je download is gestart</b><p>Is het blad af? In de app krijgt je kind elke dag nieuwe vragen op zijn eigen niveau, met een hint bij elke fout.</p>' +
      '<a href="' + base + 'app/?bron=na-download" data-track="Na download app">Probeer 7 dagen gratis</a></div><button type="button" aria-label="Sluiten">×</button>';
    document.body.appendChild(d);
    requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add('on'); }); });
    d.querySelector('button').addEventListener('click', function () { d.classList.remove('on'); setTimeout(function () { d.remove(); }, 500); });
    setTimeout(function () { if (d.isConnected) { d.classList.remove('on'); setTimeout(function () { d.remove(); }, 500); } }, 14000);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[download], a[href$=".pdf"]');
    if (a) setTimeout(show, 900);
  });
})();
