/* Toetskikker: vraag om meldingen, voor kinderen zonder account.
   Eerst een eigen schermpje (de ouder tikt ja), pas daarna de vraag van de telefoon.
   Zo verspeelt "Nu niet" niets: de telefoon vraagt het maar één keer.
   TKMeldVraag.vraag({naam, kikker, keer, reeks, ios}) -> Promise<'ja'|'nee'|'ios'>
   TKMeldVraag.klaar(kikker) toont de bedankjes, TKMeldVraag.dicht() sluit. */
(function () {
  const CSS = `.mv{position:fixed;inset:0;z-index:9000;display:flex;align-items:flex-end;justify-content:center;background:rgba(14,42,51,.55);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);animation:mvIn .25s ease}
.mvc{position:relative;width:min(440px,100%);background:#FFFDF7;border-radius:28px 28px 0 0;padding:20px 22px calc(18px + env(safe-area-inset-bottom));text-align:center;box-shadow:0 -10px 40px rgba(0,0,0,.22);animation:mvUp .5s cubic-bezier(.2,1.25,.4,1)}
@media(min-width:600px){.mv{align-items:center}.mvc{border-radius:28px;padding-bottom:20px}}
.mvf{position:relative;width:124px;height:104px;margin:-74px auto 2px}.mvf>svg{width:124px;height:auto;filter:drop-shadow(0 6px 10px rgba(14,42,51,.18));animation:mvHop 2.4s ease-in-out infinite}
.mvbel{position:absolute;right:-10px;top:-2px;width:44px;height:44px;border-radius:50%;background:#FFC531;display:grid;place-items:center;box-shadow:0 4px 0 #D99A00;transform-origin:50% 12%;animation:mvRing 1.8s ease-in-out infinite}.mvbel svg{width:24px;height:24px}
.mvc:focus{outline:none}.mvc h3{font:800 25px/1.12 "Baloo 2",Nunito,sans-serif;color:#0E2A33;margin:4px 0 6px;letter-spacing:-.2px}
.mvc>p{font:600 16px/1.45 Nunito,sans-serif;color:#3F5960;margin:0 auto 14px;max-width:340px}
.mvo{display:flex;gap:12px;align-items:flex-start;background:#EAF6EE;border-radius:16px;padding:12px 14px;text-align:left;margin:0 0 16px}.mvo>i{flex:none;width:34px;height:34px;border-radius:50%;background:#fff;display:grid;place-items:center}.mvo>i svg{width:20px;height:20px}
.mvo b{display:block;font:800 15px/1.3 Nunito,sans-serif;color:#0B6E4F}.mvo span{display:block;font:600 13px/1.45 Nunito,sans-serif;color:#3F5960;margin-top:2px}
.mvja{width:100%;border:0;border-radius:999px;background:#17964A;color:#fff;font:800 18px Nunito,sans-serif;padding:16px 20px;box-shadow:0 5px 0 #0F6B38;cursor:pointer;transition:transform .12s,box-shadow .12s}.mvja:active{transform:translateY(4px);box-shadow:0 1px 0 #0F6B38}.mvja[disabled]{opacity:.7}
.mvnee{display:block;width:100%;background:none;border:0;padding:14px 10px 6px;font:800 15px Nunito,sans-serif;color:#5B7178;cursor:pointer}
.mvst{display:flex;gap:12px;align-items:center;text-align:left;background:#F4F1EA;border-radius:14px;padding:12px 14px;margin:0 0 10px;font:700 15px/1.4 Nunito,sans-serif;color:#0E2A33}.mvst>i{flex:none;width:30px;height:30px;border-radius:50%;background:#17964A;color:#fff;font:800 15px Nunito,sans-serif;font-style:normal;display:grid;place-items:center}.mvst svg{width:20px;height:20px;vertical-align:-4px;margin:0 2px}
.mvst+.mvja{margin-top:8px}
.mvc.feest .mvf>svg{animation:mvJump .7s cubic-bezier(.3,1.6,.5,1) 2}
.mvsp{position:fixed;width:9px;height:9px;border-radius:2px;pointer-events:none;z-index:9001}
.mv.weg{animation:mvOut .25s ease forwards}.mv.weg .mvc{animation:mvDown .25s ease forwards}
@keyframes mvIn{from{opacity:0}}@keyframes mvOut{to{opacity:0}}@keyframes mvUp{from{transform:translateY(100%)}}@keyframes mvDown{to{transform:translateY(40%)}}
@keyframes mvRing{0%,55%,100%{transform:rotate(0)}8%,24%{transform:rotate(16deg)}16%,32%{transform:rotate(-16deg)}40%{transform:rotate(6deg)}}
@keyframes mvHop{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}@keyframes mvJump{0%{transform:translateY(0) scale(1)}40%{transform:translateY(-26px) scale(1.06,.96)}100%{transform:translateY(0)}}
@media(prefers-reduced-motion:reduce){.mv,.mvc,.mvbel,.mvf>svg,.mvc.feest .mvf>svg{animation:none}}`;
  const BEL = '<svg viewBox="0 0 24 24" fill="none" stroke="#0E2A33" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';
  const OUDER = '<svg viewBox="0 0 24 24" fill="none" stroke="#0B6E4F" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7.5" r="3.2"/><path d="M3 20c.6-3.6 3-5.6 6-5.6s5.4 2 6 5.6"/><circle cx="17.5" cy="10" r="2.3"/><path d="M15.6 14.6c2.6.2 4.4 2 4.9 5.4"/></svg>';
  const DEEL = '<svg viewBox="0 0 24 24" fill="none" stroke="#2B7DE9" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5v10h14V11h-1"/></svg>';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let ov = null, kies = null;

  function stijl() { if (document.getElementById('mvCss')) return; const s = document.createElement('style'); s.id = 'mvCss'; s.textContent = CSS; document.head.appendChild(s); }
  function dicht(keuze) {
    if (!ov) return; const o = ov; ov = null; document.removeEventListener('keydown', toets);
    o.classList.add('weg'); setTimeout(() => o.remove(), 260);
    const k = kies; kies = null; if (k) k(keuze || 'nee');
  }
  const toets = e => { if (e.key === 'Escape') dicht('nee'); };
  function open(html) {
    stijl(); if (ov) ov.remove();
    ov = document.createElement('div'); ov.className = 'mv'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-labelledby', 'mvT');
    ov.innerHTML = `<div class="mvc">${html}</div>`;
    ov.addEventListener('click', e => { if (e.target === ov) dicht('nee'); });
    document.body.appendChild(ov); document.addEventListener('keydown', toets);
    const c = ov.querySelector('.mvc'); c.tabIndex = -1; setTimeout(() => { if (ov) c.focus({ preventScroll: true }); }, 80);
    return ov;
  }
  const kop = (kikker, bel) => `<div class="mvf" aria-hidden="true">${kikker || ''}${bel ? `<span class="mvbel">${BEL}</span>` : ''}</div>`;

  function vraag(o) {
    o = o || {}; const naam = String(o.naam || '').trim();
    const tweede = o.keer >= 2 && o.reeks >= 2;
    const titel = tweede ? `Al ${o.reeks} dagen op rij${naam ? ', ' + esc(naam) : ''}!` : `Zal ik je herinneren${naam ? ', ' + esc(naam) : ''}?`;
    const tekst = tweede ? 'Zal ik je helpen je vlammetje aan te houden? Dan stuur ik een seintje op je oefendagen.' : 'Op je oefendagen stuur ik een seintje, zodat je vlammetje blijft branden.';
    open(`${kop(o.kikker, true)}<h3 id="mvT">${titel}</h3><p>${tekst}</p>
      <div class="mvo"><i>${OUDER}</i><div><b>Vraag het even aan je ouder</b><span>Voor ouders: we bewaren alleen de kikkernaam, de oefendagen en wanneer er geoefend is, gekoppeld aan dit apparaat. Geen echte naam of mailadres. Uitzetten kan altijd in de instellingen van de telefoon.</span></div></div>
      <button type="button" class="mvja">Mijn ouder zegt ja</button><button type="button" class="mvnee">Nu niet</button>`);
    return new Promise(res => {
      kies = res;
      ov.querySelector('.mvnee').onclick = () => dicht('nee');
      ov.querySelector('.mvja').onclick = ev => {
        if (o.ios) { iosStappen(o.kikker); return; }
        ev.currentTarget.disabled = true; ev.currentTarget.textContent = 'Even geduld...';
        const k = kies; kies = null; k('ja');
      };
    });
  }
  function iosStappen(kikker) {
    const k = kies; kies = null;
    open(`${kop(kikker, false)}<h3 id="mvT">Eerst op je beginscherm</h3><p>Op een iPhone werken seintjes alleen als de kikker op je beginscherm staat.</p>
      <div class="mvst"><i>1</i><span>Tik onderin op Deel ${DEEL}</span></div>
      <div class="mvst"><i>2</i><span>Kies <b>Zet op beginscherm</b></span></div>
      <div class="mvst"><i>3</i><span>Open de kikker vanaf je beginscherm. Dan vraag ik het nog één keer.</span></div>
      <button type="button" class="mvja">Snap ik</button>`);
    kies = k;
    ov.querySelector('.mvja').onclick = () => dicht('ios');
  }
  function klaar(kikker) {
    open(`${kop(kikker, true)}<h3 id="mvT">Top, afgesproken!</h3><p>Op je oefendagen krijg je een seintje van mij. Kwaak!</p><button type="button" class="mvja">Kwaak!</button>`);
    ov.querySelector('.mvc').classList.add('feest');
    ov.querySelector('.mvja').onclick = () => dicht('ok');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const r = ov.querySelector('.mvf').getBoundingClientRect(), C = ['#FFC531', '#2FC468', '#FF5A8A', '#2B7DE9', '#FF8A2B'];
      for (let i = 0; i < 26; i++) {
        const s = document.createElement('i'); s.className = 'mvsp'; s.style.background = C[i % 5]; s.style.left = (r.left + r.width / 2) + 'px'; s.style.top = (r.top + r.height / 2) + 'px'; document.body.appendChild(s);
        const a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 90;
        s.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 40}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }], { duration: 900 + Math.random() * 300, easing: 'cubic-bezier(.2,.8,.4,1)' }).onfinish = () => s.remove();
      }
    }
  }
  window.TKMeldVraag = { vraag, klaar, dicht: () => dicht('nee'), open: () => !!ov };
})();
