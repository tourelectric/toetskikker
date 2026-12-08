/* Toetskikker kiezer: elk keuzemenu (<select>) opent een eigen keuzevenster in onze stijl,
   in plaats van het grijze menu van de telefoon. Het echte <select> blijft bestaan en krijgt
   de gekozen waarde plus een 'change'-event, dus bestaande code werkt gewoon door.
   Uitzetten voor één menu: data-native="1". */
(function () {
  if (window.__tkKiezer) return; window.__tkKiezer = 1;
  var css = '.tkk-bg{position:fixed;inset:0;z-index:2147483000;background:rgba(6,30,36,.55);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .18s}' +
    '.tkk-bg.on{opacity:1}' +
    '.tkk{width:100%;max-width:520px;max-height:78vh;display:flex;flex-direction:column;background:#FFFDF7;color:#0E2A33;border-radius:26px 26px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.25);transform:translateY(24px);transition:transform .22s cubic-bezier(.2,1.2,.4,1);padding:10px 14px calc(14px + env(safe-area-inset-bottom));font-family:Nunito,system-ui,sans-serif}' +
    '.tkk-bg.on .tkk{transform:none}' +
    '@media(min-width:700px){.tkk-bg{align-items:center}.tkk{border-radius:24px;padding-bottom:14px}}' +
    '.tkk-grip{width:44px;height:5px;border-radius:9px;background:#D8D2C4;margin:2px auto 8px}' +
    '.tkk-hd{display:flex;align-items:center;gap:10px;padding:2px 4px 10px}' +
    '.tkk-hd b{flex:1;font:800 20px/1.2 "Baloo 2",Nunito,sans-serif}' +
    '.tkk-x{width:38px;height:38px;border:0;border-radius:50%;background:#EFEADF;color:#0E2A33;display:grid;place-items:center;cursor:pointer;flex:none}' +
    '.tkk-l{overflow:auto;display:grid;gap:6px;padding:2px 2px 4px;-webkit-overflow-scrolling:touch}' +
    '.tkk-o{display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:2px solid #ECE6D8;background:#fff;border-radius:16px;padding:13px 14px;font:800 16px/1.3 Nunito,sans-serif;color:#0E2A33;cursor:pointer;transition:border-color .12s,background .12s}' +
    '.tkk-o:active{transform:scale(.99)}' +
    '.tkk-o i{flex:none;width:22px;height:22px;border-radius:50%;border:2px solid #B9C4C0;display:grid;place-items:center}' +
    '.tkk-o.on{border-color:#1FA35B;background:#EFFAF3}' +
    '.tkk-o.on i{border-color:#1FA35B;background:#1FA35B}' +
    '.tkk-o.on i::after{content:"";width:8px;height:8px;border-radius:50%;background:#fff}' +
    '.tkk-o[disabled]{opacity:.45;cursor:default}' +
    '.tkk-g{font:800 12px Nunito,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#6B7C80;padding:8px 6px 2px}' +
    'select:not([multiple]):not([data-native]){cursor:pointer}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);

  function labelOf(s) {
    var t = s.getAttribute('aria-label') || '';
    if (!t && s.id) { var l = document.querySelector('label[for="' + s.id + '"]'); if (l) t = l.textContent; }
    if (!t) { var p = s.closest('label'); if (p) { var c = p.cloneNode(true); c.querySelectorAll('select,input,small,.small,button').forEach(function (n) { n.remove(); }); t = c.textContent; } }
    if (!t) { var prev = s.previousElementSibling; if (prev && /^(B|LABEL|SPAN|DIV)$/.test(prev.tagName)) t = prev.textContent; }
    t = (t || 'Kies').replace(/\s+/g, ' ').trim();
    return t.length > 60 ? t.slice(0, 57) + '...' : t;
  }
  var esc = function (x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var openNow = null;
  function open(s) {
    if (openNow) return;
    var bg = document.createElement('div'); bg.className = 'tkk-bg'; bg.setAttribute('role', 'presentation');
    var html = '';
    Array.prototype.forEach.call(s.children, function (ch) {
      if (ch.tagName === 'OPTGROUP') { html += '<div class="tkk-g">' + esc(ch.label) + '</div>'; Array.prototype.forEach.call(ch.children, function (o) { html += opt(o); }); }
      else if (ch.tagName === 'OPTION') html += opt(ch);
    });
    function opt(o) { if (o.hidden) return ''; var on = o.selected; return '<button type="button" class="tkk-o' + (on ? ' on' : '') + '" role="option" aria-selected="' + on + '" data-v="' + esc(o.value) + '"' + (o.disabled ? ' disabled' : '') + '><i aria-hidden="true"></i><span>' + esc(o.textContent.trim()) + '</span></button>'; }
    var ttl = labelOf(s);
    bg.innerHTML = '<div class="tkk" role="dialog" aria-modal="true" aria-label="' + esc(ttl) + '"><div class="tkk-grip" aria-hidden="true"></div><div class="tkk-hd"><b>' + esc(ttl) + '</b><button type="button" class="tkk-x" aria-label="Sluiten"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="tkk-l" role="listbox">' + html + '</div></div>';
    document.body.appendChild(bg); openNow = bg;
    requestAnimationFrame(function () { bg.classList.add('on'); var c = bg.querySelector('.tkk-o.on') || bg.querySelector('.tkk-o'); if (c) { try { c.scrollIntoView({ block: 'nearest' }); c.focus({ preventScroll: true }); } catch (e) { } } });
    function close() { if (!openNow) return; openNow = null; bg.classList.remove('on'); document.removeEventListener('keydown', kd, true); setTimeout(function () { bg.remove(); }, 200); try { s.focus({ preventScroll: true }); } catch (e) { } }
    function kd(e) { if (e.key === 'Escape') { e.preventDefault(); close(); } }
    document.addEventListener('keydown', kd, true);
    bg.addEventListener('click', function (e) {
      if (e.target === bg || e.target.closest('.tkk-x')) { close(); return; }
      var b = e.target.closest('.tkk-o'); if (!b || b.disabled) return;
      var v = b.getAttribute('data-v');
      if (s.value !== v) { s.value = v; s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true })); }
      bg.querySelectorAll('.tkk-o').forEach(function (x) { x.classList.toggle('on', x === b); });
      setTimeout(close, 120);
    });
  }
  function ok(s) { return s && s.tagName === 'SELECT' && !s.multiple && !s.disabled && !s.hasAttribute('data-native') && (s.size || 1) <= 1; }
  function stop(e) { var s = e.target && e.target.closest && e.target.closest('select'); if (!ok(s)) return; e.preventDefault(); }
  document.addEventListener('mousedown', stop, true);
  document.addEventListener('pointerdown', function (e) { var s = e.target && e.target.closest && e.target.closest('select'); if (ok(s) && e.pointerType !== 'mouse') e.preventDefault(); }, true);
  document.addEventListener('click', function (e) { var s = e.target && e.target.closest && e.target.closest('select'); if (!ok(s)) return; e.preventDefault(); open(s); }, true);
  document.addEventListener('keydown', function (e) { var s = e.target; if (!ok(s)) return; if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown' && e.altKey) { e.preventDefault(); open(s); } }, true);
  window.TKKiezer = { open: function (s) { if (ok(s)) open(s); } };
})();
