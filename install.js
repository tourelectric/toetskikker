/* Toetskikker als app op het beginscherm.
   Android en Chrome: de echte installeerknop van de browser.
   iPhone en iPad: een kort stappenplan, want Safari heeft geen knop. */
(function () {
  const W = window, D = document;
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (standalone) { D.documentElement.classList.add('is-app'); return; }

  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const iosSafari = ios && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|GSA|FBAN|FBAV|Instagram/.test(ua);
  const inApp = /FBAN|FBAV|Instagram|Line\//.test(ua);
  let deferred = null;
  const KEY = 'tk-inst-x';
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };

  const css = `
.tk-inst{display:flex;align-items:center;gap:14px;background:#fff;border:2px solid #CFE9DA;border-radius:22px;padding:14px 14px 14px 16px;margin:14px auto 0;max-width:560px;box-shadow:0 8px 24px -16px rgba(17,48,58,.35);position:relative;text-align:left}
.tk-inst img{width:52px;height:52px;border-radius:14px;flex:none}
.tk-inst div{flex:1;min-width:0}.tk-inst b{display:block;font:800 18px/1.15 "Baloo 2",system-ui;color:#0E2A33}
.tk-inst span{display:block;font:600 14px/1.35 Nunito,system-ui;color:#4A6670;margin-top:2px}
.tk-inst .go{flex:none;font:800 16px "Baloo 2",system-ui;background:#17964A;color:#fff;border:0;border-radius:999px;padding:10px 16px;cursor:pointer;box-shadow:0 4px 0 #0F7438;transition:transform .12s}
.tk-inst .go:active{transform:translateY(3px);box-shadow:0 1px 0 #0F7438}
.tk-inst .x{position:absolute;top:-9px;right:-9px;width:28px;height:28px;border-radius:50%;border:2px solid #CFE9DA;background:#fff;color:#4A6670;font:800 15px/1 system-ui;cursor:pointer}
.tk-sheet{position:fixed;inset:0;z-index:9999;display:flex;align-items:flex-end;justify-content:center;background:rgba(17,48,58,.45);opacity:0;transition:opacity .2s}
.tk-sheet.on{opacity:1}
.tk-sheet .card{background:#F8F6F0;width:100%;max-width:480px;border-radius:26px 26px 0 0;padding:22px 22px calc(22px + env(safe-area-inset-bottom));transform:translateY(40px);transition:transform .25s cubic-bezier(.2,.9,.3,1.2);font-family:Nunito,system-ui;color:#0E2A33}
.tk-sheet.on .card{transform:none}
.tk-sheet h3{font:800 24px/1.1 "Baloo 2",system-ui;margin:0 0 14px}
.tk-sheet ol{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.tk-sheet li{display:flex;gap:12px;align-items:center;background:#fff;border-radius:16px;padding:12px 14px;font-weight:700;font-size:16px}
.tk-sheet li i{flex:none;width:30px;height:30px;border-radius:50%;background:#0B4A57;color:#fff;display:grid;place-items:center;font:800 16px "Baloo 2";font-style:normal}
.tk-sheet li svg{flex:none;margin-left:auto}
.tk-sheet .ok{width:100%;margin-top:16px;font:800 18px "Baloo 2";background:#17964A;color:#fff;border:0;border-radius:999px;padding:13px;cursor:pointer}
@media (prefers-reduced-motion:reduce){.tk-sheet,.tk-sheet .card{transition:none}}`;
  const st = D.createElement('style'); st.textContent = css; D.head.appendChild(st);

  const shareIcon = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0B4A57" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
  const plusIcon = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0B4A57" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';

  function iosSheet() {
    const s = D.createElement('div'); s.className = 'tk-sheet'; s.setAttribute('role', 'dialog'); s.setAttribute('aria-modal', 'true'); s.setAttribute('aria-label', 'Op je beginscherm zetten');
    s.innerHTML = `<div class="card"><h3>Zet Toetskikker op je beginscherm</h3><ol>
<li><i>1</i>Tik onderin op de deelknop${shareIcon}</li>
<li><i>2</i>Kies "Zet op beginscherm"${plusIcon}</li>
<li><i>3</i>Tik rechtsboven op "Voeg toe"</li></ol>
<button class="ok" type="button">Ik snap het</button></div>`;
    const close = () => { s.classList.remove('on'); setTimeout(() => s.remove(), 220); };
    s.addEventListener('click', e => { if (e.target === s || e.target.closest('.ok')) close(); });
    D.body.appendChild(s); requestAnimationFrame(() => s.classList.add('on'));
    s.querySelector('.ok').focus();
  }

  async function install() {
    if (deferred) {
      deferred.prompt();
      const r = await deferred.userChoice.catch(() => null);
      deferred = null;
      if (r && r.outcome === 'accepted') { set(KEY, 'ja'); refresh(); }
      return;
    }
    if (iosSafari) return iosSheet();
        location.href = '/app/';
  }

  const can = () => !!deferred || iosSafari;

  function refresh() {
    D.querySelectorAll('[data-install]').forEach(el => {
      el.hidden = !can();
      if (!el.dataset.bound) { el.dataset.bound = '1'; el.addEventListener('click', e => { e.preventDefault(); install(); }); }
    });
    // kaart in de app, op het welkomscherm
    const slot = D.querySelector('#v-welkom .hero .wrap');
    const old = D.querySelector('.tk-inst');
    const x = get(KEY), snoozed = x === 'ja' || (x && Date.now() - +x < 14 * 864e5);
    if (!slot || !can() || snoozed || inApp) { if (old) old.remove(); return; }
    if (old) return;
    const c = D.createElement('div'); c.className = 'tk-inst';
    c.innerHTML = `<img src="/icon-192.png" alt=""><div><b>Zet de app erop</b><span>Eigen icoon, opent meteen. Werkt ook zonder internet.</span></div><button class="go" type="button">Zet erop</button><button class="x" type="button" aria-label="Niet nu">×</button>`;
    c.querySelector('.go').onclick = install;
    c.querySelector('.x').onclick = () => { set(KEY, String(Date.now())); c.remove(); };
    slot.appendChild(c);
  }

  W.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; refresh(); });
  W.addEventListener('appinstalled', () => { deferred = null; set(KEY, 'ja'); refresh(); });
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', refresh); else refresh();
  W.TKInstall = { install, refresh };
})();
