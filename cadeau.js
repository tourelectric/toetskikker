/* Cadeaubon kopen en tonen. */
(function () {
  const FN = 'https://kkigybjlqkebbcwziqae.supabase.co/functions/v1/sprong-gift';
  const KEY = 'sb_publishable_WAt4lMh8TB8kU1tTePtjLg_LMV0SvIM';
  const H = { apikey: KEY, 'Content-Type': 'application/json' };
  const $ = s => document.querySelector(s);
  const form = $('#cf'), msg = $('#cmsg'), btn = $('#cbtn');
  const track = n => window.TKStat && TKStat.event(n);

  if (form) form.addEventListener('submit', async e => {
    e.preventDefault(); msg.textContent = '';
    const product = form.querySelector('input[name=p]:checked').value;
    btn.disabled = true; const old = btn.textContent; btn.textContent = 'Even geduld...';
    track('gift_start_' + product);
    try {
      const r = await fetch(FN, { method: 'POST', headers: H, body: JSON.stringify({ product, to: $('#cto').value, from: $('#cfrom').value }) });
      const d = await r.json();
      if (d.checkout) { location.href = d.checkout; return; }
      msg.textContent = d.error === 'betalen_niet_ingesteld' ? 'Betalen is nog niet beschikbaar. Probeer het later nog eens.' : 'Er ging iets mis. Probeer het opnieuw.';
    } catch (_) { msg.textContent = 'Geen verbinding. Probeer het opnieuw.'; }
    btn.disabled = false; btn.textContent = old;
  });

  const t = new URLSearchParams(location.search).get('t');
  if (!t || !/^[0-9a-f-]{36}$/.test(t)) return;
  const sec = $('#bon'), wrap = sec.querySelector('.bonwrap');
  sec.hidden = false;
  wrap.innerHTML = '<div class="bwait"><i></i><b>We checken je betaling...</b></div>';
  sec.scrollIntoView({ block: 'start' });
  let n = 0;
  async function poll() {
    let d = null;
    try { d = await fetch(FN + '?t=' + t, { headers: { apikey: KEY } }).then(r => r.json()); } catch (_) {}
    if (d && d.code) return show(d);
    if (d && ['canceled', 'expired', 'failed'].includes(d.status)) {
      wrap.innerHTML = '<h2>De betaling is niet gelukt</h2><p>Er is niets afgeschreven. Probeer het gerust opnieuw.</p><a class="cta" href="./#kies">Opnieuw proberen</a>'; return;
    }
    if (++n < 20) return setTimeout(poll, 2500);
    wrap.innerHTML = '<h2>Je betaling wordt nog verwerkt</h2><p>Dit duurt soms een paar minuten. Bewaar deze pagina en ververs hem straks. Je bon verschijnt dan vanzelf.</p>';
  }
  function show(d) {
    track('gift_paid_' + d.product);
    wrap.innerHTML = '<h2>Je cadeaubon is klaar</h2><p>Print hem uit of stuur hem door. Bewaar deze pagina, de code staat hier ook later nog.</p>';
    const bon = $('#bonTpl').content.firstElementChild.cloneNode(true);
    bon.querySelector('.bprod').textContent = d.product === 'jaar' ? 'Jaarpas: een jaar lang alles' : 'Toetspas: alles tot en met de doorstroomtoets';
    const names = [d.to ? 'Voor ' + d.to : '', d.from ? 'van ' + d.from : ''].filter(Boolean).join(', ');
    bon.querySelector('.bnames').textContent = names ? names.charAt(0).toUpperCase() + names.slice(1) : 'Fijne feestdagen!';
    bon.querySelector('.bcode').textContent = d.code;
    wrap.appendChild(bon);
    const act = document.createElement('div'); act.className = 'bact';
    act.innerHTML = '<button class="pri" data-a="share">Doorsturen</button><button data-a="print">Printen</button><button data-a="copy">Kopieer code</button>';
    wrap.appendChild(act);
    const text = `${d.to ? 'Voor ' + d.to + ': ' : ''}een cadeaubon van Toetskikker (${d.name})${d.from ? ' van ' + d.from : ''}. Je code: ${d.code}. Wissel hem in op https://toetskikker.nl/app/ onder Voor ouders, Account.`;
    act.addEventListener('click', async e => {
      const a = e.target.closest('button'); if (!a) return;
      if (a.dataset.a === 'print') window.print();
      if (a.dataset.a === 'copy') { try { await navigator.clipboard.writeText(d.code); a.textContent = 'Gekopieerd!'; } catch (_) {} }
      if (a.dataset.a === 'share') {
        if (navigator.share) { try { await navigator.share({ title: 'Cadeaubon Toetskikker', text }); } catch (_) {} }
        else location.href = 'https://wa.me/?text=' + encodeURIComponent(text);
      }
    });
    if (d.factuur) { const p = document.createElement('p'); p.className = 'bfact'; const a = document.createElement('a'); a.href = 'https://kkigybjlqkebbcwziqae.supabase.co/functions/v1/sprong-factuur?t=' + encodeURIComponent(d.factuur); a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Download de factuur (pdf)'; p.appendChild(a); wrap.appendChild(p); }
    if (window.Kikker && Kikker.confetti) Kikker.confetti();
  }
  poll();
})();
