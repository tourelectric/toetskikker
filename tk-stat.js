/* Toetskikker meten zonder cookies en zonder iets op te slaan in de browser.
   Stuurt alleen: pagina, waar je vandaan kwam (domein), soort apparaat en klikken op knoppen. */
(function () {
  const URL = 'https://kkigybjlqkebbcwziqae.supabase.co/rest/v1/rpc/sprong_track';
  const KEY = 'sb_publishable_WAt4lMh8TB8kU1tTePtjLg_LMV0SvIM';
  if (navigator.doNotTrack === '1' || /localhost|127\.0\.0\.1/.test(location.hostname) && !window.TK_STAT_TEST) return;
  const app = location.pathname.startsWith('/app');
  const w = Math.min(screen.width, innerWidth);
  const dev = w < 760 ? 'mobiel' : w < 1100 ? 'tablet' : 'desktop';
  let ref = '';
  try { const r = new URL(document.referrer); if (r.hostname !== location.hostname) ref = r.hostname.replace(/^www\./, ''); } catch (e) {}
  const qs = new URLSearchParams(location.search);
  const src = qs.get('utm_source') || qs.get('bron') || '';
  const send = (kind, name) => {
    try {
      fetch(URL, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', apikey: KEY, Authorization: 'Bearer ' + KEY },
        body: JSON.stringify({ p_kind: kind, p_name: String(name).slice(0, 120), p_ref: ref, p_src: src, p_dev: dev, p_app: app }) }).catch(() => {});
    } catch (e) {}
  };
  const path = () => location.pathname.replace(/index\.html$/, '') || '/';
  send('view', path());
  // klikken op knoppen en links die ertoe doen
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-track], a.cta, .cta, a[href*="/app/"], a[href^="app/"], [data-install]');
    if (!a) return;
    const label = a.dataset.track || (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40) || a.getAttribute('href') || 'knop';
    send('click', path() + ' | ' + label);
  }, { capture: true, passive: true });
  // gebeurtenissen vanuit app en site
  window.TKStat = { event: name => send('event', name), view: name => send('view', name) };
  addEventListener('appinstalled', () => send('event', 'install'));
})();
