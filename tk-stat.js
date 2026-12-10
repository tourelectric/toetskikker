/* Toetskikker meten zonder cookies.
   Stuurt alleen: pagina, waar je vandaan kwam (domein), soort apparaat en klikken op knoppen.
   Telt pas mee als er echt iemand kijkt: na een tik, scroll of toets, of na 15 seconden zichtbaar.
   Bots en voorvertoningen vallen daardoor af. Alleen op het apparaat van de beheerder staat een
   vlaggetje (tk_nostat) zodat eigen bezoek niet meetelt. */
(function () {
  // Kwam je via een schoolmail (?sl=nummer)? Dan onthouden we 30 dagen welke school, alleen op dit apparaat,
  // zodat een nieuw leraar-account aan die mail gekoppeld kan worden. Geen cookie, niets anders.
  try {
    const sl = new URLSearchParams(location.search).get('sl');
    if (sl && /^\d{1,9}$/.test(sl)) {
      localStorage.setItem('tk-sl', JSON.stringify({ i: +sl, t: Date.now() }));
      const u = new URL(location.href); u.searchParams.delete('sl'); history.replaceState(history.state, '', u.pathname + u.search + u.hash);
    }
  } catch (e) {}
  const API = 'https://kkigybjlqkebbcwziqae.supabase.co/rest/v1/rpc/';
  const KEY = 'sb_publishable_WAt4lMh8TB8kU1tTePtjLg_LMV0SvIM';
  const noop = { event() {}, view() {} };
  if (navigator.doNotTrack === '1' || navigator.webdriver || /localhost|127\.0\.0\.1/.test(location.hostname) && !window.TK_STAT_TEST) { window.TKStat = noop; return; }
  try { if (localStorage.getItem('tk_nostat')) { window.TKStat = noop; return; } } catch (e) {}

  const app = location.pathname.startsWith('/app');
  const w = Math.min(screen.width, innerWidth);
  const dev = w < 760 ? 'mobiel' : w < 1100 ? 'tablet' : 'desktop';
  let ref = '';
  try { const r = new URL(document.referrer); if (r.hostname !== location.hostname) ref = r.hostname.replace(/^www\./, ''); } catch (e) {}
  const qs = new URLSearchParams(location.search);
  let src = (qs.get('utm_source') || qs.get('bron') || '').slice(0, 40);
  // Kwam je via een meetbare link (?bron=...)? Dan onthouden we die bron tot je het tabblad sluit,
  // zodat ook een download of een aanmelding bij die link telt. Geen cookie, alleen in dit tabblad.
  try { if (src) sessionStorage.setItem('tk-src', src); else src = sessionStorage.getItem('tk-src') || ''; } catch (e) {}
  const path = () => location.pathname.replace(/index\.html$/, '') || '/';

  const post = (fn, body) => {
    try {
      fetch(API + fn, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', apikey: KEY, Authorization: 'Bearer ' + KEY }, body: JSON.stringify(body) }).catch(() => {});
    } catch (e) {}
  };

  // tot er een mens is: bewaren, niet versturen
  let human = false, queue = [], beat = null, seen = 0, last = 0;
  const send = (kind, name) => {
    const row = { p_kind: kind, p_name: String(name).slice(0, 120), p_ref: ref, p_src: src, p_dev: dev, p_app: app };
    if (human) post('sprong_track', row); else if (queue.length < 20) queue.push(row);
  };
  const ping = () => { if (human && !document.hidden) post('sprong_ping', { p_app: app, p_name: path(), p_nick: window.__tkNick || null, p_where: window.__tkWhere || null }); };
  const SIG = ['pointerdown', 'pointermove', 'keydown', 'scroll', 'touchstart', 'wheel'];
  const go = () => {
    if (human) return;
    human = true;
    SIG.forEach(t => removeEventListener(t, go, true));
    clearInterval(wait);
    queue.forEach(row => post('sprong_track', row)); queue = [];
    ping();
    beat = setInterval(ping, 20000);
  };
  SIG.forEach(t => addEventListener(t, go, { capture: true, passive: true }));
  // vangnet voor wie alleen leest: 15 seconden echt zichtbaar
  const wait = setInterval(() => {
    const now = Date.now();
    if (!document.hidden && last) seen += Math.min(now - last, 1500);
    last = now;
    if (seen >= 15000) go();
  }, 1000);
  document.addEventListener('visibilitychange', () => { last = 0; ping(); });

  send('view', path());
  // klikken op knoppen en links die ertoe doen
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-track], a.cta, .cta, a[href*="/app/"], a[href^="app/"], [data-install]');
    if (!a) return;
    go();
    const label = a.dataset.track || (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40) || a.getAttribute('href') || 'knop';
    send('click', path() + ' | ' + label);
  }, { capture: true, passive: true });
  // downloads van pdf's apart tellen, met het bestand
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    let u; try { u = new URL(a.getAttribute('href'), location.href); } catch (x) { return; }
    if (u.hostname !== location.hostname || !/\.pdf$/i.test(u.pathname)) return;
    go();
    send('event', 'dl:' + u.pathname);
  }, { capture: true, passive: true });
  // gebeurtenissen vanuit app en site
  window.TKStat = { event: name => send('event', name), view: name => send('view', name) };
  addEventListener('appinstalled', () => send('event', 'install'));
})();
