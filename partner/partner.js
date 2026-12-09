/* Pagina voor de partner zelf (meester of juf): toetskikker.nl/partner/?t=geheime-link
   Laat alleen totalen zien: kliks, gezinnen, leden en tegoed. Geen namen, geen gegevens van ouders of kinderen. */
(function () {
  const API = 'https://kkigybjlqkebbcwziqae.supabase.co/rest/v1/rpc/';
  const KEY = 'sb_publishable_WAt4lMh8TB8kU1tTePtjLg_LMV0SvIM';
  const $ = id => document.getElementById(id);
  const nf = n => (+n || 0).toLocaleString('nl-NL');
  const eur = n => '€' + (+n || 0).toLocaleString('nl-NL', { minimumFractionDigits: (+n || 0) % 1 ? 2 : 0, maximumFractionDigits: 2 });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fout = () => { $('laad').hidden = true; $('fout').hidden = false; $('hoi').textContent = 'Partnerpagina'; $('sub').hidden = true; };
  const t = new URLSearchParams(location.search).get('t') || '';
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t)) return fout();

  function tel(el, tot, fmt) {
    tot = +tot || 0; if (reduce || !tot) { el.textContent = fmt(tot); return; }
    const t0 = performance.now(), duur = 700;
    const stap = nu => { const p = Math.min(1, (nu - t0) / duur), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(tot % 1 ? Math.round(tot * e * 100) / 100 : Math.round(tot * e)); if (p < 1) requestAnimationFrame(stap); };
    requestAnimationFrame(stap);
  }
  async function kopieer(tekst, btn) {
    try { await navigator.clipboard.writeText(tekst); } catch (e) { return; }
    const oud = btn.textContent; btn.textContent = 'Gekopieerd'; btn.classList.add('ok'); setTimeout(() => { btn.textContent = oud; if (btn.id !== 'deelBtn') btn.classList.remove('ok'); }, 1500);
  }

  fetch(API + 'sprong_partner_dash', { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_token: t }) })
    .then(r => r.json()).then(d => {
      if (!d || !d.ok) return fout();
      const link = 'https://toetskikker.nl/welkom/?van=' + String(d.code).toLowerCase();
      $('laad').hidden = true; $('inhoud').hidden = false;
      $('hoi').textContent = 'Hoi ' + d.naam;
      document.title = d.naam + ' | Partner van Toetskikker';
      try { if (window.Kikker) { $('k').innerHTML = Kikker.svg('#2FC468', 130, 'blij', ''); setTimeout(() => { try { Kikker.hop($('k')); } catch (e) {} }, 500); } } catch (e) {}
      tel($('tKlik'), d.kliks, nf); tel($('tGez'), d.gezinnen, nf); tel($('tLid'), d.lid, nf); tel($('tGeld'), d.tegoed, eur);
      $('tGezS').textContent = +d.proef ? nf(d.proef) + ' nu in de proef' : 'met jouw code';
      $('tGeldS').textContent = +d.uitbetaald ? 'al uitbetaald: ' + eur(d.uitbetaald) : (d.start_open ? 'start na de eerste ' + nf(d.start_totaal) : 'nog niet uitbetaald');
      $('dgn').textContent = d.dagen || 14;
      $('lnk').textContent = link.replace('https://', ''); $('lnk').dataset.v = link;
      $('cod').textContent = d.code; $('cod').dataset.v = d.code;
      const deel = `Tip voor ouders van groep 6, 7 en 8: met Toetskikker oefent je kind rustig voor de doorstroomtoets, op eigen niveau en zonder reclame. Via mijn link krijg je ${d.dagen || 14} dagen gratis in plaats van 7:\n${link}\n\n#samenwerking`;
      $('deel').textContent = deel; $('deel').dataset.v = deel;
      if (d.klaspas) {
        $('kpCard').hidden = false; $('kp').textContent = d.klaspas; $('kp').dataset.v = d.klaspas;
        const tot = d.klaspas_tot ? new Date(d.klaspas_tot).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' }) : '';
        $('kpS').textContent = `Klaspas · ${nf(d.klaspas_gebruikt)} van 40 gezinnen${tot ? ' · geldig tot ' + tot : ''}`;
      }
      const w = d.weken || [], max = Math.max(1, ...w.map(x => (+x.kliks || 0)), ...w.map(x => (+x.gezinnen || 0)));
      $('chart').innerHTML = w.map((x, i) => `<div class="col" title="Week van ${x.w}: ${nf(x.kliks)} kliks, ${nf(x.gezinnen)} gezinnen"><div class="st"><i style="height:${Math.round((+x.kliks || 0) / max * 100)}%;animation-delay:${i * 45}ms"></i>${+x.gezinnen ? `<i class="g" style="height:${Math.max(8, Math.round(+x.gezinnen / max * 100))}%;animation-delay:${i * 45 + 80}ms"></i>` : ''}</div><small>${x.w}</small></div>`).join('');
      const pct = String(+d.pct).replace('.', ',');
      const regels = [
        'Een ouder komt via jouw link of vult jouw code in. Dat gezin krijgt 14 dagen gratis en telt hier mee.',
        d.start_open
          ? `Toetskikker is net begonnen. De eerste ${nf(d.start_totaal)} gezinnen krijgen een startersprijs. Over die gezinnen is er geen vergoeding. Er zijn nog ${nf(d.start_over)} plekken.`
          : 'De startfase is voorbij. Vanaf nu telt elk nieuw lid via jouw code mee voor je vergoeding.',
        `Daarna krijg je ${pct}% van elke betaling (zonder btw) van nieuwe leden via jouw code, ${nf(d.maanden)} maanden lang. Wordt een betaling teruggeboekt, dan vervalt dat deel.`,
        'We betalen uit zodra je tegoed €25 of meer is. Je krijgt dan bericht van ons. Wil je liever geen geld? Dat kan ook, laat het weten.',
      ];
      $('uit').innerHTML = ''; regels.forEach(r => { const li = document.createElement('li'); li.textContent = r; $('uit').appendChild(li); });
      document.addEventListener('click', e => {
        const b = e.target.closest('[data-c]'); if (b) return kopieer($(b.dataset.c).dataset.v, b);
        if (e.target.id === 'deelBtn') { if (navigator.share) navigator.share({ text: deel }).catch(() => {}); else kopieer(deel, e.target); }
      });
    }).catch(fout);
})();
