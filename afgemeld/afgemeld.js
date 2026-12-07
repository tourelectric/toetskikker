// Toon de foutmelding als de afmeldlink niet klopte (?fout=1).
if (/[?&]fout=1/.test(location.search)) {
  document.getElementById('ok').className = 'hidden';
  document.getElementById('fout').className = '';
}
