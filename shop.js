// Schakelaar Per maand / Per jaar in het prijsblok (zelfde gedrag als in de app).
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('.tkshop [data-mj]'); if (!b) return;
  var w = b.closest('.tkshop');
  w.querySelectorAll('[data-mj]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
  w.querySelectorAll('[data-mjp]').forEach(function (x) { x.hidden = x.dataset.mjp !== b.dataset.mj; });
});
