/* Welkomstpagina voor volgers van een partner (meester of juf): toetskikker.nl/welkom/?van=code
   Haalt de naam bij de code op, telt de klik en onthoudt de code 30 dagen op dit apparaat,
   zodat hij vanzelf ingaat zodra de ouder een account maakt. Geen cookie, geen gegevens van kinderen. */
(function () {
  const API = 'https://kkigybjlqkebbcwziqae.supabase.co/rest/v1/rpc/';
  const KEY = 'sb_publishable_WAt4lMh8TB8kU1tTePtjLg_LMV0SvIM';
  const $ = id => document.getElementById(id);
  const kik = $('k');
  try { if (kik && window.Kikker) { kik.innerHTML = Kikker.svg('#2FC468', 210, 'blij', ''); const f = kik.querySelector('.fk'); if (f) f.classList.add('fk-live'); setTimeout(() => { try { Kikker.hop(kik); } catch (e) {} }, 700); } } catch (e) {}

  const raw = (new URLSearchParams(location.search).get('van') || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  const fout = () => { $('hero').hidden = true; $('uitleg').hidden = true; document.querySelector('.wave').hidden = true; $('fout').hidden = false; };
  if (!raw) { // zonder code: gewone uitleg, de code vult de ouder zelf in
    $('lead').textContent = 'Heb je een code van je juf of meester? Vul hem in de app in bij Voor ouders en dan Account. Dan krijg je 14 dagen gratis in plaats van 7.';
    return;
  }
  if (raw.length < 4 || raw.length > 20) return fout();

  let eigen = false; try { eigen = !!localStorage.getItem('tk_nostat'); } catch (e) {}
  fetch(API + 'sprong_partner_welkom', { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_code: raw, p_tel: !eigen }) })
    .then(r => r.json()).then(d => {
      if (!d || !d.ok) return fout();
      const naam = String(d.naam || '').slice(0, 60), dagen = +d.dagen || 14;
      try { localStorage.setItem('tk_partner', JSON.stringify({ c: d.code, t: Date.now() })); } catch (e) {}
      $('via').hidden = false; $('viaT').textContent = 'Via ' + naam;
      $('viaI').textContent = (naam.replace(/^(juf|meester)\s+/i, '').charAt(0) || 'J').toUpperCase();
      $('dagen').textContent = dagen;
      $('lead').textContent = `Normaal krijg je 7 dagen. Via ${naam} krijg je er 7 bij. Rustig oefenen op eigen niveau, voor groep 6, 7 en 8.`;
      $('codeRow').hidden = false; const cb = $('codeBtn'); cb.textContent = d.code;
      cb.onclick = async () => { try { await navigator.clipboard.writeText(d.code); cb.textContent = 'Gekopieerd'; setTimeout(() => { cb.textContent = d.code; }, 1400); } catch (e) {} };
      const ee = $('eerlijk'); ee.hidden = false; ee.textContent = '';
      const b = document.createElement('b'); b.textContent = naam + ' is partner van Toetskikker.';
      ee.append(b, ' Word je later lid, dan kan ' + naam + ' daar een vergoeding voor krijgen. ' + naam + ' ziet alleen aantallen, nooit wie je bent of hoe je kind oefent.');
      document.title = `14 dagen gratis via ${naam} | Toetskikker`;
      if (window.Kikker && kik) setTimeout(() => { try { Kikker.say(kik, 'Welkom!'); } catch (e) {} }, 1500);
      document.querySelectorAll('.cta').forEach(a => a.addEventListener('click', () => { try { window.TKStat && TKStat.event('partner_start'); } catch (e) {} }));
    }).catch(() => { /* geen verbinding: de pagina werkt ook zonder naam, de code vult de ouder dan zelf in */ });
})();
