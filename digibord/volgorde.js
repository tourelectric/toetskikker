// Zet de thema's in een volgorde die bij de tijd van het jaar past (Sinterklaas na 5 december naar achteren).
(function () {
  var d = new Date(), m = d.getMonth(), n = d.getDate(), o;
  if (m === 10 || (m === 11 && n <= 5)) return; // november t/m 5 dec: Sinterklaas blijft bovenaan
  if (m === 11) o = ['kerst', 'aftellen', 'in-de-klas', 'feestdagen', 'sinterklaas'];
  else if (m <= 1) o = ['in-de-klas', 'aftellen', 'feestdagen', 'kerst', 'sinterklaas'];
  else o = ['in-de-klas', 'aftellen', 'feestdagen', 'sinterklaas', 'kerst'];
  var main = document.querySelector('main'), nav = document.querySelector('nav.jump');
  o.forEach(function (id) {
    var s = document.getElementById(id); if (s && main) main.appendChild(s);
    var a = nav && nav.querySelector('a[href="#' + id + '"]'); if (a) nav.appendChild(a);
  });
})();
