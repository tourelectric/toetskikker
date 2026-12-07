// Startpagina: aanmelden voor gratis digiborden en werkbladen.
(function () {
  var F = document.getElementById('tipsF');
  if (!F) return;
  var URL = 'https://kkigybjlqkebbcwziqae.supabase.co/rest/v1/rpc/sprong_mail_tips_aanmelden';
  var KEY = 'sb_publishable_WAt4lMh8TB8kU1tTePtjLg_LMV0SvIM';
  var M = document.getElementById('tipsM'), OK = document.getElementById('tipsOk'), msg = document.getElementById('tipsMsg');
  var say = function (t, c) { msg.textContent = t; msg.className = 'tmsg ' + c; };
  F.addEventListener('submit', function (e) {
    e.preventDefault();
    var m = M.value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(m)) { say('Vul een geldig e-mailadres in.', 'err'); M.focus(); return; }
    if (!OK.checked) { say('Zet eerst het vinkje, dan weten we dat je mail wilt.', 'err'); return; }
    var btn = F.querySelector('button'); btn.disabled = true; say('Even geduld...', '');
    fetch(URL, { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_email: m, p_toestemming: true, p_bron: 'home' }) })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (j && j.ok) { F.reset(); say('Gelukt! Je hoort van ons zodra er iets nieuws is.', 'ok'); }
        else { btn.disabled = false; say('Dat lukte niet. Probeer het nog een keer.', 'err'); }
      })
      .catch(function () { btn.disabled = false; say('Geen verbinding. Probeer het zo nog een keer.', 'err'); });
  });
})();
// Schermen-strook: stipjes volgen het swipen op de telefoon.
(function () {
  var r = document.getElementById('srow'), d = document.getElementById('sdots');
  if (!r || !d) return;
  var dots = d.querySelectorAll('i'), figs = r.querySelectorAll('.sfig'), t = 0;
  r.addEventListener('scroll', function () {
    if (t) return;
    t = requestAnimationFrame(function () {
      t = 0;
      var mid = r.scrollLeft + r.clientWidth / 2, best = 0, bd = 1e9;
      [].forEach.call(figs, function (f, i) { var c = f.offsetLeft + f.offsetWidth / 2, x = Math.abs(c - mid); if (x < bd) { bd = x; best = i; } });
      [].forEach.call(dots, function (e, i) { e.classList.toggle('on', i === best); });
    });
  }, { passive: true });
})();
