// Lanceringsactie: live tellers voor "nog X van 100 plekken" en de huidige prijzen.
// De server (Supabase, functie sprong_launch) is de bron. Zonder verbinding blijft de tekst op de pagina staan.
(function () {
  var URL = 'https://kkigybjlqkebbcwziqae.supabase.co/rest/v1/rpc/sprong_launch';
  var KEY = 'sb_publishable_WAt4lMh8TB8kU1tTePtjLg_LMV0SvIM';
  var eur = function (n) { return '€' + Number(n).toFixed(2).replace('.', ','); };
  function fill(L) {
    var q = function (sel, fn) { [].forEach.call(document.querySelectorAll(sel), fn); };
    q('[data-tk="left"]', function (e) { e.textContent = L.left; });
    q('[data-tk="taken"]', function (e) { e.textContent = L.taken; });
    q('[data-tk="total"]', function (e) { e.textContent = L.total; });
    // Teller en balk pas tonen als er minder dan 40 plekken over zijn. Eerder werkt het tegen ("nog 99 van 100").
    var few = !!L.open && L.left < 40;
    q('.lbar', function (e) { e.hidden = !few; });
    q('.lcount', function (e) { e.textContent = 'Nog ' + L.left + ' plekken voor ' + eur(L.maand_now); });
    q('[data-tk="maand"]', function (e) { e.textContent = eur(L.maand_now); });
    q('[data-tk="jaar"]', function (e) { e.textContent = eur(L.jaar_now); });
    q('[data-tk="jaar-pm"]', function (e) { e.textContent = eur(Math.round(L.jaar_now / 12 * 100) / 100); });
    q('[data-tk="maand-normal"]', function (e) { e.textContent = eur(L.maand_normal); });
    q('[data-tk="jaar-normal"]', function (e) { e.textContent = eur(L.jaar_normal); });
    q('[data-tk-bar]', function (e) { e.style.width = (L.taken > 0 ? Math.max(3, Math.round(L.taken / L.total * 100)) : 0) + '%'; });
    q('[data-tk-show="open"]', function (e) { e.hidden = !L.open; });
    q('[data-tk-show="closed"]', function (e) { e.hidden = !!L.open; });
    q('.lcount,.lleft', function (e) { e.hidden = !few; });
  }
  try {
    fetch(URL, { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: '{}' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (L) { if (L && typeof L.left === 'number') fill(L); })
      .catch(function () {});
  } catch (e) {}
})();
