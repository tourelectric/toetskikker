// Toon de foutmelding als de afmeldlink niet klopte (?fout=1).
if (/[?&]fout=1/.test(location.search)) {
  document.getElementById('ok').className = 'hidden';
  document.getElementById('fout').className = '';
}
// Afgemeld via een mail van je ouder- of leraaraccount (?account=1): je account blijft bestaan.
if (/[?&]account=1/.test(location.search)) {
  var p = document.querySelector('#ok p');
  if (p) p.textContent = 'Je krijgt geen weekoverzicht, tips of nieuwsbrief meer. Je account blijft gewoon werken. Mails over betalingen krijg je wel, want die zijn nodig. Aanzetten kan altijd weer in de app, bij Account.';
}
// Afgemeld voor alleen de nieuwsbrief (?nb=1)
if (/[?&]nb=1/.test(location.search)) {
  var q = document.querySelector('#ok p');
  if (q) q.textContent = 'Je krijgt de nieuwsbrief niet meer. Het weekoverzicht en mails over je betaling krijg je gewoon nog. Aanzetten kan altijd weer in de app, bij Account.';
}
