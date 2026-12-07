// Startpagina: probeervraag en aanmelden voor gratis digiborden en werkbladen.
(function () {
  var q = document.querySelector('.tqo'), f = document.getElementById('tqF'), n = document.getElementById('tqN');
  if (q) {
    var fout = 0;
    q.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || b.disabled) return;
      var all = q.querySelectorAll('button');
      if (b.dataset.a === '300') {
        b.classList.add('ok');
        [].forEach.call(all, function (x) { x.disabled = true; });
        f.className = 'tqf';
        f.innerHTML = '<b>Goed!</b> 200 gram voor 4 personen is 50 gram per persoon. Voor 6 personen is dat 6 × 50 = 300 gram.';
        n.hidden = false;
      } else {
        fout++;
        b.classList.add('no'); b.disabled = true;
        f.className = 'tqf hint';
        if (fout === 1) {
          f.innerHTML = '<b>Bijna.</b> Tip: reken eerst uit hoeveel rijst 1 persoon krijgt.';
        } else {
          [].forEach.call(all, function (x) { x.disabled = true; if (x.dataset.a === '300') x.classList.add('ok'); });
          f.className = 'tqf';
          f.innerHTML = '<b>Zo doe je het:</b> 200 : 4 = 50 gram per persoon. Voor 6 personen is dat 6 × 50 = 300 gram.';
          n.hidden = false;
        }
      }
    });
  }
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
