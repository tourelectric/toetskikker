// Werkbladen filteren per soort (Rekenen, Taal en lezen, Extra).
(function () {
  var bar = document.querySelector('.wfil'); if (!bar) return;
  var cards = document.querySelectorAll('.wgrid .wb');
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    [].forEach.call(bar.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    var f = b.dataset.f, want = f === 'alles' ? null : f.split(' ').length && f;
    [].forEach.call(cards, function (c) {
      var t = (c.querySelector('.wbi') || {}).textContent || '';
      c.hidden = !!want && want.indexOf(t) === -1;
    });
  });
})();
