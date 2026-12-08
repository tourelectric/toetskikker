/* Toetskikker beheer: meldingen voor de beheerder.
   Pushmelding op elk apparaat dat je aanzet, kwaak in de pagina als beheer open staat, schakelaars in je account.
   Er staan nooit namen of mailadressen in een melding. */
(function () {
  const $ = s => document.querySelector(s);
  const supported = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const secure = location.protocol === 'https:' || location.hostname === 'localhost';
  const IC = {"signup": "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"10\" cy=\"8\" r=\"4\"/><path d=\"M3 20c1.2-3.6 4-5.4 7-5.4s5.8 1.8 7 5.4M19 7v6M16 10h6\"/></svg>", "pay_start": "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 4h2l2.4 11h11l2-8H6.3\"/><circle cx=\"9\" cy=\"19.5\" r=\"1.4\"/><circle cx=\"17\" cy=\"19.5\" r=\"1.4\"/></svg>", "pay_done": "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 12.5l2.8 2.8L16.5 9\"/></svg>", "online": "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M5.6 5.6a9 9 0 000 12.8M18.4 5.6a9 9 0 010 12.8M8.5 8.5a5 5 0 000 7M15.5 8.5a5 5 0 010 7\"/></svg>", "trial_end": "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"4\" y=\"5\" width=\"16\" height=\"16\" rx=\"3\"/><path d=\"M8 3v4M16 3v4M4 10h16M12 14v3l2 1\"/></svg>", "sound": "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 9v6h4l5 4V5L8 9z\"/><path d=\"M16.5 8.5a5 5 0 010 7\"/></svg>", "quiet": "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z\"/></svg>", "test": "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v6M12 16.5v.5\"/></svg>"};
  Object.assign(IC, {"abo": "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"6\" width=\"18\" height=\"13\" rx=\"2.5\"/><path d=\"M3 10h18M7 15h4\"/></svg>", "geld_terug": "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 14l-4-4 4-4\"/><path d=\"M5 10h9a5 5 0 0 1 0 10h-2\"/></svg>", "mails": "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2.5\"/><path d=\"M3.5 7l8.5 6 8.5-6\"/></svg>"});
  const ROWS = [
    ['signup', IC.signup, 'Nieuw account', 'Een ouder of leraar meldt zich aan'],
    ['pay_start', IC.pay_start, 'Iemand gaat betalen', 'Zodra de betaling wordt geopend'],
    ['pay_done', IC.pay_done, 'Betaling gelukt', 'Zodra Mollie "betaald" meldt'],
    ['trial_end', IC.trial_end, 'Proefweek eindigt morgen', 'Elke ochtend om 10 uur, als ouders morgen hun laatste proefdag hebben'],
    ['abo', IC.abo, 'Abonnement', 'Opzeggen, pauzeren, nieuwe rekening of mislukte incasso'],
    ['geld_terug', IC.geld_terug, 'Geld teruggestort', 'Een terugbetaling en de creditnota'],
    ['mails', IC.mails, 'Mails', 'Een mail die niet aankwam, of een verstuurde nieuwsbrief'],
    ['online', IC.online, 'Iemand is online', 'Nieuwe bezoeker op de site of in de app'],
  ];
  let sb = null, prefs = null, devOn = false, perm = supported ? Notification.permission : 'denied', panel = null, bell = null, busy = false, toastEl = null, toastT = 0;

  // ---------- geluid ----------
  const au = new Audio('/sfx/kwaak.mp3'); au.preload = 'auto';
  let unlocked = false;
  // browsers laten pas geluid toe na een klik of toets op de pagina
  function unlock() {
    if (unlocked) return; unlocked = true;
    au.muted = true;
    au.play().then(() => { au.pause(); au.currentTime = 0; au.muted = false; }).catch(() => { au.muted = false; unlocked = false; });
  }
  ['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, unlock, { passive: true }));
  function quak(rate, vol) {
    const a = au.cloneNode(); a.preservesPitch = false; a.playbackRate = rate; a.volume = vol;
    a.play().catch(() => {});
  }
  // elke soort klinkt net anders, zodat je het hoort zonder te kijken
  function kwaak(kind) {
    if (kind === 'pay_done') { quak(1.15, 1); setTimeout(() => quak(1.4, 1), 420); }
    else if (kind === 'signup') quak(1, .9);
    else if (kind === 'pay_start') quak(.85, .6);
    else if (kind === 'online') quak(1.6, .35);
    else quak(1, 1);
  }

  // ---------- melding in beeld ----------
  const TAB = { signup: 'mensen', trial_end: 'mensen', pay_start: 'geld', pay_done: 'geld', abo: 'geld', geld_terug: 'geld', mails: 'mails', online: 'gebruik' };
  function toast(d) {
    if (toastEl) toastEl.remove(); clearTimeout(toastT);
    const t = document.createElement('button'); t.type = 'button'; t.className = 'mtoast k-' + (d.kind || 'test'); t.setAttribute('role', 'status');
    const e = document.createElement('span'); e.className = 'e'; e.innerHTML = IC[d.kind] || IC.test;
    const w = document.createElement('span'); w.className = 'tx'; const b = document.createElement('b'); const s = document.createElement('small');
    b.textContent = String(d.title || '').replace(/^[\p{Extended_Pictographic}\uFE0F\s]+/u, ''); s.textContent = d.body || '';
    const go = document.createElement('span'); go.className = 'go'; go.setAttribute('aria-hidden', 'true'); go.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
    w.append(b, s); t.append(e, w, go); document.body.append(t); toastEl = t;
    const gone = () => { t.classList.add('out'); setTimeout(() => t.remove(), 280); };
    // tik = naar de plek waar het over gaat
    t.onclick = () => { const tb = TAB[d.kind]; gone(); if (tb) { const btn = document.querySelector(`#tabs button[data-t="${tb}"]`); if (btn) btn.click(); else location.hash = tb; } };
    // omhoog vegen = weg
    let y0 = null; t.addEventListener('touchstart', ev => { y0 = ev.touches[0].clientY; }, { passive: true });
    t.addEventListener('touchmove', ev => { if (y0 == null) return; const dy = ev.touches[0].clientY - y0; if (dy < 0) t.style.transform = `translate(-50%,${dy}px)`; }, { passive: true });
    t.addEventListener('touchend', ev => { const dy = (ev.changedTouches[0].clientY - (y0 ?? 0)); y0 = null; if (dy < -30) { ev.preventDefault(); gone(); } else t.style.transform = ''; });
    toastT = setTimeout(gone, d.kind === 'pay_done' || d.kind === 'abo' ? 7000 : 4000);
  }
  if (supported) navigator.serviceWorker.addEventListener('message', e => {
    const d = e.data; if (!d || !d.tkAdmin) return;
    toast(d); if (d.sound !== false) kwaak(d.kind);
  });

  // ---------- push ----------
  const b64 = s => { const p = '='.repeat((4 - s.length % 4) % 4), r = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from([...r].map(c => c.charCodeAt(0))); };
  function label() {
    const u = navigator.userAgent;
    const os = /Android/.test(u) ? 'Android' : /iPhone|iPad/.test(u) ? 'iOS' : /Windows/.test(u) ? 'Windows' : /Mac/.test(u) ? 'Mac' : /Linux/.test(u) ? 'Linux' : 'Apparaat';
    const br = /Edg\//.test(u) ? 'Edge' : /Firefox/.test(u) ? 'Firefox' : /Chrome/.test(u) ? 'Chrome' : /Safari/.test(u) ? 'Safari' : 'browser';
    return os + ' · ' + br;
  }
  async function reg() {
    if (!supported || !secure) return null;
    try { return await navigator.serviceWorker.register('/sw.js', { scope: '/', updateViaCache: 'none' }); } catch (e) { return null; }
  }
  async function currentSub() {
    if (!supported) return null;
    const r = await navigator.serviceWorker.getRegistration('/');
    return r ? r.pushManager.getSubscription() : null;
  }
  async function syncDevice() {
    perm = supported ? Notification.permission : 'denied';
    const sub = await currentSub().catch(() => null);
    devOn = !!(sub && perm === 'granted' && prefs && (prefs.endpoints || []).includes(sub.endpoint));
  }
  async function turnOn() {
    if (!supported || !secure) return 'unsupported';
    const p = await Notification.requestPermission(); perm = p;
    if (p !== 'granted') return 'denied';
    await reg();
    const r = await navigator.serviceWorker.ready;
    const { data: key } = await sb.rpc('sprong_push_key'); if (!key) return 'error';
    let sub = await r.pushManager.getSubscription();
    if (!sub) sub = await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(key) });
    const { data: ok } = await sb.rpc('sprong_admin_sub', { p_sub: sub.toJSON(), p_label: label() });
    if (!ok) return 'error';
    prefs.endpoints = [...new Set([...(prefs.endpoints || []), sub.endpoint])];
    return 'ok';
  }
  async function turnOff() {
    const sub = await currentSub().catch(() => null);
    if (sub) { await sb.rpc('sprong_admin_unsub', { p_endpoint: sub.endpoint }); prefs.endpoints = (prefs.endpoints || []).filter(x => x !== sub.endpoint); }
  }

  // ---------- paneel ----------
  const sw = (id, on, lab, dis) => `<button class="sw" role="switch" aria-checked="${on}" aria-label="${lab}" data-sw="${id}"${dis ? ' disabled' : ''}></button>`;
  function devText() {
    if (!supported || !secure) return ['bad', 'Deze browser kan dit niet. Probeer Chrome.'];
    if (perm === 'denied') return ['bad', 'Geblokkeerd. Zet meldingen voor deze site aan in de instellingen van je browser.'];
    if (devOn) { const n = (prefs.endpoints || []).length; return ['on', 'Aan' + (n > 1 ? ` (${n} apparaten in totaal)` : '')]; }
    return ['', 'Uit. Zet aan om meldingen te krijgen, ook als beheer dicht is.'];
  }
  function render() {
    if (!panel || !prefs) return;
    const [cls, txt] = devText();
    panel.innerHTML = `
      <div class="mp-h"><button class="mp-back" data-act="close" aria-label="Terug"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><b>Meldingen</b><button class="mp-x" data-act="close" aria-label="Sluiten">×</button></div>
      <div class="mp-dev ${cls}"><div class="tx"><b>Op dit apparaat</b><small>${txt}</small></div>${sw('dev', devOn, 'Meldingen op dit apparaat', !supported || !secure || perm === 'denied')}</div>
      <div class="mp-sec">Wat wil je horen?</div>
      ${ROWS.map(([k, ic, t, s]) => `<div class="mp-row ${prefs[k] ? '' : 'off'}"><span class="ic" aria-hidden="true">${ic}</span><div class="tx"><b>${t}</b><small>${s}</small>${k === 'online' ? `<select data-every aria-label="Hoe vaak melden"${prefs.online ? '' : ' disabled'}>${[[0, 'Direct'], [5, 'Max 1 per 5 min'], [15, 'Max 1 per kwartier'], [60, 'Max 1 per uur']].map(([v, l]) => `<option value="${v}"${+prefs.online_every === v ? ' selected' : ''}>${l}</option>`).join('')}</select>` : ''}</div>${sw(k, prefs[k], t)}</div>`).join('')}
      <div class="mp-sec">Geluid</div>
      <div class="mp-row ${prefs.sound ? '' : 'off'}"><span class="ic" aria-hidden="true">${IC.sound}</span><div class="tx"><b>Kwaak en meldingsgeluid</b><small>In beheer hoor je de kwaak. Op je telefoon bepaalt Android het geluid.</small></div>${sw('sound', prefs.sound, 'Geluid')}</div>
      <div class="mp-row ${prefs.quiet !== false ? '' : 'off'}"><span class="ic" aria-hidden="true">${IC.quiet}</span><div class="tx"><b>Nachtrust</b><small>Tussen 22.00 en 7.00 alleen meldingen over betalingen.</small></div>${sw('quiet', prefs.quiet !== false, 'Nachtrust')}</div>
      <div class="mp-foot"><button class="mp-test" data-act="test">Stuur een testmelding</button><div class="mp-msg" id="mpmsg" aria-live="polite"></div>
      <div class="mp-note">In een melding staan nooit namen of mailadressen.</div></div>`;
    const b = $('#bell'); if (b) { b.querySelector('.bdot').hidden = !devOn; b.setAttribute('aria-label', devOn ? 'Meldingen, aan op dit apparaat' : 'Meldingen, uit op dit apparaat'); }
  }
  const say = t => { const m = $('#mpmsg'); if (m) m.textContent = t; };

  async function setPref(k, v) {
    const old = prefs[k]; prefs[k] = v; render();
    const { data: ok, error } = await sb.rpc('sprong_admin_prefs_set', { p: { [k]: v } });
    if (error || !ok) { prefs[k] = old; render(); say('Opslaan lukte niet. Probeer het nog eens.'); }
  }
  async function onClick(e) {
    const act = e.target.closest('[data-act]'), s = e.target.closest('[data-sw]');
    if (act && act.dataset.act === 'close') return close(true);
    if (act && act.dataset.act === 'test') {
      unlock();
      if (!devOn) { kwaak('test'); say('Zo klinkt de kwaak. Zet dit apparaat aan voor echte meldingen.'); return; }
      say('Testmelding onderweg...');
      const { data: ok } = await sb.rpc('sprong_admin_test');
      say(ok ? 'Verstuurd. Je ziet hem zo.' : 'Versturen lukte niet.'); return;
    }
    if (!s || busy) return;
    const id = s.dataset.sw;
    if (id === 'dev') {
      busy = true; s.disabled = true;
      try {
        if (devOn) { await turnOff(); } else { const r = await turnOn(); if (r === 'denied') say('Je hebt meldingen geweigerd. Zet ze aan in je browserinstellingen.'); else if (r !== 'ok') say('Aanzetten lukte niet. Probeer het nog eens.'); }
      } catch (err) { say('Aanzetten lukte niet: ' + (err && err.message ? err.message : 'onbekende fout')); }
      busy = false; await syncDevice(); render(); return;
    }
    setPref(id, s.getAttribute('aria-checked') !== 'true');
  }
  function onChange(e) { if (e.target.matches('[data-every]')) { prefs.online_every = +e.target.value; sb.rpc('sprong_admin_prefs_set', { p: { online_every: +e.target.value } }); } }
  function onKey(e) { if (e.key === 'Escape') close(true); }
  function onDoc(e) { if (panel && !panel.hidden && !panel.contains(e.target) && !bell.contains(e.target)) close(false); }

  async function open() {
    await syncDevice(); render();
    panel.hidden = false; bell.setAttribute('aria-expanded', 'true'); document.body.classList.add('mp-open');
    if (matchMedia('(max-width: 700px)').matches && !(history.state && history.state.mp)) { try { history.pushState({ mp: 1 }, ''); } catch (_) {} }
    const f = panel.querySelector('.sw:not(:disabled)'); if (f) f.focus({ preventScroll: true });
  }
  function close(focusBack, fromPop) { if (!panel || panel.hidden) return; panel.hidden = true; bell.setAttribute('aria-expanded', 'false'); document.body.classList.remove('mp-open'); if (!fromPop && history.state && history.state.mp) { try { history.back(); } catch (_) {} } if (focusBack) bell.focus(); }
  addEventListener('popstate', () => { if (panel && !panel.hidden) close(false, true); });

  window.tkMeldingen = {
    async init(client) {
      sb = client;
      const { data } = await sb.rpc('sprong_admin_prefs_get');
      if (!data) return;
      prefs = data; bell = $('#bell');
      if (!panel) {
        panel = document.createElement('div'); panel.className = 'mp'; panel.id = 'mpanel'; panel.hidden = true;
        panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Meldingen');
        document.body.append(panel);
        panel.addEventListener('click', onClick); panel.addEventListener('change', onChange);
        document.addEventListener('keydown', onKey); document.addEventListener('pointerdown', onDoc);
        bell.addEventListener('click', () => panel.hidden ? open() : close(false));
      }
      bell.hidden = false;
      await reg(); await syncDevice(); render();
    },
    hide() { if (bell) bell.hidden = true; if (panel) panel.hidden = true; },
  };
})();
