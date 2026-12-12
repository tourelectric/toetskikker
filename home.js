// Startpagina: aanmelden voor gratis digiborden en werkbladen.
(function () {
  var F = document.getElementById('tipsF');
  if (!F) return;
  var URL = 'https://kkigybjlqkebbcwziqae.supabase.co/functions/v1/sprong-mail-tips';
  var M = document.getElementById('tipsM'), W = document.getElementById('tipsW'), msg = document.getElementById('tipsMsg');
  var say = function (t, c) { msg.textContent = t; msg.className = 'tmsg ' + c; };
  F.addEventListener('submit', function (e) {
    e.preventDefault();
    var m = M.value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(m)) { say('Vul een geldig e-mailadres in.', 'err'); M.focus(); return; }
    var btn = F.querySelector('button'); btn.disabled = true; btn.textContent = 'Even geduld...'; say('', '');
    fetch(URL, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: m, bron: 'home', website: W ? W.value : '' }) })
      .then(function (r) { return r.json().catch(function () { return null; }); })
      .then(function (j) {
        btn.textContent = 'Stuur me het kerstpakket';
        if (j && j.ok) {
          F.reset();
          say(j.al ? 'Je stond er al op. Het kerstpakket is eerder naar je gemaild.' : 'Gelukt! Het kerstpakket staat in je mail. Niets gezien? Kijk even bij reclame of spam.', 'ok');
        } else { btn.disabled = false; say(j && j.reden === 'druk' ? 'Het is even druk. Probeer het over een paar minuten.' : 'Dat lukte niet. Probeer het nog een keer.', 'err'); }
      })
      .catch(function () { btn.disabled = false; btn.textContent = 'Stuur me het kerstpakket'; say('Geen verbinding. Probeer het zo nog een keer.', 'err'); });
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
// Probeervraag bij "Dezelfde stof als op school".
(function () {
  var box = document.querySelector('.tq2'); if (!box) return;
  var f = box.querySelector('.tq2f'), fout = 0;
  box.querySelector('.mo').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || b.disabled) return;
    var all = box.querySelectorAll('.mo button');
    if (b.dataset.ok) {
      b.classList.add('ok'); [].forEach.call(all, function (x) { x.disabled = true; });
      f.className = 'tq2f'; f.innerHTML = '<b>Goed!</b> Gisteren is verleden tijd. Fiets eindigt op een s uit \'t ex-kofschip, dus: fietste.';
    } else {
      fout++; b.classList.add('no'); b.disabled = true; f.className = 'tq2f h';
      if (fout < 2) f.innerHTML = '<b>Bijna.</b> Tip: het gebeurde gisteren, en het gaat over één persoon.';
      else { [].forEach.call(all, function (x) { x.disabled = true; if (x.dataset.ok) x.classList.add('ok'); }); f.className = 'tq2f'; f.innerHTML = '<b>Zo zit het:</b> verleden tijd, één persoon. Fiets eindigt op een s uit \'t ex-kofschip, dus -te: fietste.'; }
    }
  });
})();
