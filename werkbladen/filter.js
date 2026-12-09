// Werkbladen filteren per groep en per soort. Seizoensbladen alleen in hun maanden.
(function () {
  var cards = [].slice.call(document.querySelectorAll('.wgrid .wb'));
  // data-maand="van-tot" in maandnummers 0 (jan) t/m 11 (dec); "11-0" = december en januari
  var m = new Date().getMonth();
  function inSeason(c) {
    var v = c.getAttribute('data-maand'); if (!v) return true;
    var a = +v.split('-')[0], b = +v.split('-')[1];
    return a <= b ? (m >= a && m <= b) : (m >= a || m <= b);
  }
  cards.forEach(function (c) { if (!inSeason(c)) { c.hidden = true; c.setAttribute('data-off', '1'); } });
  var state = { g: 'alle', v: 'alles' };
  var out = document.getElementById('wCount');
  function apply() {
    var n = 0;
    cards.forEach(function (c) {
      if (c.getAttribute('data-off')) return;
      if (c.getAttribute('data-always')) { c.hidden = false; return; }
      var groups = (c.getAttribute('data-groep') || '').split(' ');
      var t = ((c.querySelector('.wbi') || {}).textContent || '').trim();
      var okG = state.g === 'alle' || groups.indexOf(state.g) !== -1;
      var okV = state.v === 'alles' || (' ' + state.v + ' ').indexOf(' ' + t + ' ') !== -1 || state.v === t;
      c.hidden = !(okG && okV);
      if (!c.hidden) n++;
    });
    if (out) out.textContent = (state.g === 'alle' && state.v === 'alles') ? '' : n + (n === 1 ? ' blad' : ' bladen') + (state.g !== 'alle' ? ' voor groep ' + state.g : '');
  }
  [].forEach.call(document.querySelectorAll('.wfil'), function (bar) {
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      [].forEach.call(bar.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      state[bar.getAttribute('data-dim') || 'v'] = b.dataset.f;
      apply();
      if (bar.getAttribute('data-dim') === 'g') {
        try { history.replaceState(null, '', b.dataset.f === 'alle' ? location.pathname : '#groep-' + b.dataset.f); } catch (x) {}
      }
    });
  });
  function press(dim, f) {
    var bar = document.querySelector('.wfil[data-dim="' + dim + '"]'); if (!bar) return;
    var b = [].filter.call(bar.querySelectorAll('button'), function (x) { return x.dataset.f.toLowerCase() === f; })[0];
    if (b) b.click();
  }
  var h = decodeURIComponent(location.hash.slice(1)).toLowerCase();
  if (/^groep-[678]$/.test(h)) press('g', h.slice(6));
  else if (h) press('v', h);
  apply();
})();
