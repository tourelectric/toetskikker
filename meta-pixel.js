/* Meta-pixel (Facebook en Instagram advertenties meten).
   Alleen op de pagina's voor ouders en leraren. Nooit in de app waar kinderen oefenen.
   Laadt pas na een duidelijke "Ja". Bij "niet volgen" of Global Privacy Control laadt niets en vragen we niets. */
(function () {
  var ID = '1641568560338849', KEY = 'tk_meta_toestemming';
  if (/^\/app(\/|$)/.test(location.pathname)) return;
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;
  if (/localhost|127\.0\.0\.1/.test(location.hostname) && !window.TK_META_TEST) return;
  var get = function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  var set = function (v) { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch (e) {} };

  function laad() {
    if (window.fbq) return;
    var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!window._fbq) window._fbq = n;
    n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
    var t = document.createElement('script'); t.async = true; t.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(t);
    n('init', ID); n('track', 'PageView');
    // Wie op "Start gratis" of naar de app klikt, telt als interesse (Lead)
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href*="/app/"], a[href^="app/"], a[href^="../app/"], a.cta');
      if (a && window.fbq) window.fbq('track', 'Lead');
    }, true);
  }

  function vraag() {
    if (document.getElementById('tkMetaBalk')) return;
    var css = document.createElement('style');
    css.textContent = '#tkMetaBalk{position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;max-width:560px;margin:0 auto;background:#0B4A57;color:#fff;border-radius:18px;padding:16px 18px;box-shadow:0 10px 34px rgba(0,0,0,.35);font:600 15px/1.45 Nunito,system-ui,sans-serif;display:flex;gap:14px;flex-wrap:wrap;align-items:center}#tkMetaBalk p{margin:0;flex:1 1 260px}#tkMetaBalk b{font-family:"Baloo 2",Nunito,sans-serif;font-size:17px;display:block;margin-bottom:2px}#tkMetaBalk a{color:#FFC531}#tkMetaBalk .kn{display:flex;gap:8px;width:100%}#tkMetaBalk button{flex:1;min-height:46px;border-radius:999px;border:2px solid rgba(255,255,255,.4);background:transparent;color:#fff;font:800 15px Nunito,system-ui,sans-serif;cursor:pointer}#tkMetaBalk button.ja{background:#2FC468;border-color:#2FC468;color:#08331c}#tkMetaBalk button:focus-visible{outline:3px solid #FFC531;outline-offset:2px}';
    document.head.appendChild(css);
    var b = document.createElement('div');
    b.id = 'tkMetaBalk'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Meten voor advertenties');
    b.innerHTML = '<p><b>Mogen we meten of onze advertenties werken?</b>Dan laden we de Meta-pixel (Facebook en Instagram). Alleen op deze informatiepagina\'s, nooit in de app voor kinderen. <a href="/privacy.html#meten">Lees meer</a></p><div class="kn"><button type="button" class="nee">Nee, liever niet</button><button type="button" class="ja">Ja, prima</button></div>';
    document.body.appendChild(b);
    b.querySelector('.ja').onclick = function () { set('ja'); b.remove(); laad(); };
    b.querySelector('.nee').onclick = function () { set('nee'); b.remove(); };
  }

  function start() {
    var v = get();
    if (v === 'ja') laad(); else if (v !== 'nee') vraag();
    // Keuze wijzigen kan via een knop op de privacypagina
    var w = document.getElementById('tkMetaWijzig');
    if (w) w.addEventListener('click', function () { set(null); location.reload(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
