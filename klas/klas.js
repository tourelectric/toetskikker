(() => {
  const $ = s => document.getElementById(s);
  const q = new URLSearchParams(location.search);
  const code = (q.get('c') || '').trim().toUpperCase();
  const naam = (q.get('n') || '').replace(/[<>]/g, '').trim().slice(0, 40);
  if (!/^[A-Z0-9]{6}$/.test(code)) { $('err').hidden = false; return; }
  $('ok').hidden = false;
  $('cd').textContent = code;
  if (naam) $('sub').textContent = 'Voor de ouders van ' + naam + '. Kopieer het met één tik of stuur het meteen door. De klascode staat er al in.';
  const tekst = 'Beste ouders,\n\n'
    + (naam ? naam + ' oefent' : 'Onze klas oefent') + ' voor de doorstroomtoets met Toetskikker. Het is reclamevrij en uw kind oefent een paar minuten per dag.\n\n'
    + 'Zo doet u mee:\n'
    + '1. Open deze link: https://toetskikker.nl/app/?klas=' + code + '\n'
    + '2. Maak een account en voeg uw kind toe.\n'
    + '3. Bij Klas staat de code ' + code + ' dan al klaar. Tik op Opslaan.\n\n'
    + 'Ik zie alleen de bijnaam en de oefenresultaten van uw kind.';
  const tx = $('tx'); tx.value = tekst;
  const fit = () => { tx.style.height = 'auto'; tx.style.height = Math.max(290, tx.scrollHeight + 4) + 'px'; };
  fit(); tx.addEventListener('input', () => { fit(); links(); });
  const to = $('to'); let tt;
  const toast = m => { to.textContent = m; to.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => to.classList.remove('on'), 2600); };
  const links = () => {
    const t = tx.value;
    $('wa').href = 'https://wa.me/?text=' + encodeURIComponent(t);
    $('ml').href = 'mailto:?subject=' + encodeURIComponent('Oefenen voor de doorstroomtoets met Toetskikker') + '&body=' + encodeURIComponent(t);
  };
  links();
  const cp = $('cp');
  cp.onclick = async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(tx.value); ok = true; } catch (e) {
      try { tx.focus(); tx.select(); ok = document.execCommand('copy'); } catch (x) { }
    }
    if (ok) { cp.classList.add('ok'); cp.querySelector('span').textContent = 'Gekopieerd!'; toast('Gekopieerd. Plak het in de klassenapp of nieuwsbrief.'); setTimeout(() => { cp.classList.remove('ok'); cp.querySelector('span').textContent = 'Kopieer bericht'; }, 2600); }
    else { tx.focus(); tx.select(); toast('Kopiëren lukt hier niet. De tekst is geselecteerd.'); }
  };
  if (navigator.share) {
    const sh = $('sh'); sh.hidden = false;
    sh.onclick = () => navigator.share({ title: 'Toetskikker voor onze klas', text: tx.value }).catch(() => { });
  }
})();
