// Sfeerborden in een volgorde die bij de tijd van het jaar past, en de actieve soort oplichten in de bovenbalk.
(function () {
  var d = new Date(), m = d.getMonth(), n = d.getDate(), o;
  if (m === 10 || (m === 11 && n <= 5)) o = ['sinterklaas', 'kerst', 'aftellen', 'feestdagen'];
  else if (m === 11) o = ['kerst', 'aftellen', 'feestdagen', 'sinterklaas'];
  else if (m === 0) o = ['aftellen', 'feestdagen', 'kerst', 'sinterklaas'];
  else o = ['feestdagen', 'aftellen', 'sinterklaas', 'kerst'];
  var box = document.getElementById('sfeer'), nav = box && box.querySelector('nav.jump');
  o.forEach(function (id) {
    var s = document.getElementById(id); if (s && box) box.appendChild(s);
    var a = nav && nav.querySelector('a[href="#' + id + '"]'); if (a) nav.appendChild(a);
  });
  // Kerst-rekenen of Sinterklaas-rekenen buiten het seizoen naar achteren
  var g = document.querySelector('#spellen .g');
  if (g) [].slice.call(g.querySelectorAll('a.c')).forEach(function (a) {
    var h = a.getAttribute('href');
    if ((h.indexOf('kerstrekenen') > -1 && m !== 11) || (h.indexOf('dobbelspel') > -1 && !(m === 11 || (m === 0 && n <= 6))) || (h.indexOf('sintrekenen') > -1 && !(m === 10 || (m === 11 && n <= 5)))) g.appendChild(a);
  });
  var links = [].slice.call(document.querySelectorAll('nav.kind a'));
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (l) { l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id); });
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  ['spellen', 'klashulp', 'sfeer'].forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
})();
