// Werkbladen filteren per soort, en seizoensbladen alleen in hun maanden tonen.
(function () {
  var cards = document.querySelectorAll('.wgrid .wb');
  // data-maand="van-tot" in maandnummers 0 (jan) t/m 11 (dec); "11-0" = december en januari
  var m = new Date().getMonth();
  function inSeason(c) {
    var v = c.getAttribute('data-maand'); if (!v) return true;
    var a = +v.split('-')[0], b = +v.split('-')[1];
    return a <= b ? (m >= a && m <= b) : (m >= a || m <= b);
  }
  [].forEach.call(cards, function (c) { if (!inSeason(c)) { c.hidden = true; c.setAttribute('data-off', '1'); } });
  var bar = document.querySelector('.wfil'); if (!bar) return;
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    [].forEach.call(bar.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    var f = b.dataset.f, want = f === 'alles' ? null : f;
    [].forEach.call(cards, function (c) {
      if (c.getAttribute('data-off')) return;
      var t = ((c.querySelector('.wbi') || {}).textContent || '').trim();
      c.hidden = !!want && want.split(' ').join('|').split('|').indexOf(t) === -1 && want.indexOf(t) === -1;
    });
  });
  var h = location.hash.slice(1).toLowerCase();
  if (h) { var hb = [].filter.call(bar.querySelectorAll('button'), function (x) { return x.dataset.f.toLowerCase() === h; })[0]; if (hb) hb.click(); }
})();
