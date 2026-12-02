/* Aankoop herroepen: zonder inloggen, met directe bevestiging. */
(function () {
  const URL_ = 'https://kkigybjlqkebbcwziqae.supabase.co/rest/v1/rpc/sprong_withdraw';
  const KEY = 'sb_publishable_WAt4lMh8TB8kU1tTePtjLg_LMV0SvIM';
  const $ = s => document.querySelector(s);
  const form = $('#hf'), msg = $('#hmsg'), btn = $('#hbtn'), done = $('#hdone');
  if (!form) return;
  const NAAM = { maandpas: 'Maandpas', jaarpas: 'Jaarpas', toetspas: 'Toetspas', uitbreiding: 'Uitbreiding', cadeaubon: 'Cadeaubon' };
  const ERR = { naam: 'Vul je naam in.', email: 'Dit e-mailadres klopt niet. Kijk het even na.', product: 'Kies wat je hebt gekocht.', te_vaak: 'Je hebt dit vandaag al een paar keer verstuurd. Je eerdere bericht is aangekomen.' };
  form.addEventListener('submit', async e => {
    e.preventDefault(); msg.textContent = '';
    const name = $('#hname').value.trim(), email = $('#hmail').value.trim(), product = $('#hprod').value, date = $('#hdate').value || null, note = $('#hnote').value.trim();
    if (name.length < 2) { msg.textContent = ERR.naam; $('#hname').focus(); return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { msg.textContent = ERR.email; $('#hmail').focus(); return; }
    btn.disabled = true; btn.textContent = 'Bezig...';
    try {
      const r = await fetch(URL_, { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_name: name, p_email: email, p_product: product, p_date: date, p_note: note }) });
      const d = await r.json();
      if (!r.ok || !d || d.error) { msg.textContent = ERR[d && d.error] || 'Versturen lukte niet. Probeer het nog een keer of mail ons.'; btn.disabled = false; btn.textContent = 'Herroeping bevestigen'; return; }
      const when = new Date(d.at || Date.now()).toLocaleString('nl-NL', { dateStyle: 'long', timeStyle: 'short' });
      const tekst = ['Bevestiging herroeping Toetskikker', '', 'Nummer: ' + d.ref, 'Ontvangen op: ' + when, 'Naam: ' + name, 'E-mailadres: ' + email, 'Aankoop: ' + NAAM[product] + (date ? ' van ' + new Date(date).toLocaleDateString('nl-NL') : ''), note ? 'Toelichting: ' + note : '', '', 'Wij hebben je herroeping ontvangen. Je krijgt het bedrag binnen 14 dagen terug op de rekening waarmee je betaalde.', 'Toetskikker is een handelsnaam van BouwMijnShop.nl, Stephanusstraat 21, 6363 BM Wijnandsrade, KvK 95665293.'].filter(x => x !== '').join('\n');
      form.hidden = true; done.hidden = false;
      $('#href').textContent = d.ref; $('#hwhen').textContent = when; $('#hwhat').textContent = NAAM[product];
      const a = $('#hsave'); a.href = URL.createObjectURL(new Blob([tekst], { type: 'text/plain;charset=utf-8' })); a.download = 'herroeping-toetskikker-' + d.ref + '.txt';
      done.scrollIntoView({ block: 'center' }); done.focus();
      window.TKStat && TKStat.event('herroeping');
    } catch (x) { msg.textContent = 'Geen verbinding. Probeer het nog een keer.'; btn.disabled = false; btn.textContent = 'Herroeping bevestigen'; }
  });
})();
