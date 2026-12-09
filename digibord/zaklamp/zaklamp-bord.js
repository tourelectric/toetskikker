/* Digibord-schil voor Licht in de vijver: instellingen, klasrecord en opnieuw spelen */
(function () {
  const $ = s => document.querySelector(s);
  const KEY = 'tk_zaklamp_bord';
  let cfg = { groep: '8', ond: 'mix', beweeg: '1', teams: '0' }; try { Object.assign(cfg, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { }
  const rec = () => { try { return +localStorage.getItem(KEY + '_rec_' + cfg.groep) || 0; } catch (e) { return 0; } };
  const frog = (m, s) => (window.Kikker ? Kikker.svg('#2FC468', s, m, 'muts') : '');
  const paint = () => { document.querySelectorAll('.ch').forEach(c => c.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(cfg[c.dataset.k] === b.dataset.v)))); const r = rec(); $('#sRec').innerHTML = r ? `<span class="rec">Klasrecord groep ${cfg.groep}: ${r} lampjes</span>` : ''; };
  document.querySelectorAll('.ch').forEach(c => c.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; cfg[c.dataset.k] = b.dataset.v; try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (x) { } paint(); }));
  $('#sFr').innerHTML = frog('blij', 180); paint();
  let game = null;
  function speel() {
    $('#set').hidden = true; $('#eind').hidden = true; game && game.stop();
    game = TKZaklamp.start($('#spel'), { mode: 'bord', groep: +cfg.groep, onderwerp: cfg.ond, beweeg: cfg.beweeg === '1', levens: 5, tijd: false, teams: +cfg.teams === 2 ? 2 : 0, rondes: 16, base: '../../', frog: (m, s) => frog(m, s),
      onEnd: (n, x) => { if (x && x.teams) { $('#eFr').innerHTML = frog('blij', 160); $('#eT').textContent = x.win < 0 ? 'Gelijkspel!' : (x.win ? 'Team Libel' : 'Team Kikker') + ' wint!'; $('#eP').textContent = `Team Kikker ${x.teams[0]} punten, Team Libel ${x.teams[1]} punten.`; $('#eind').hidden = false; return; } const oud = rec(), nieuw = n > oud; if (nieuw) try { localStorage.setItem(KEY + '_rec_' + cfg.groep, n); } catch (e) { }
        $('#eFr').innerHTML = frog(n ? 'blij' : 'oei', 160); $('#eT').textContent = nieuw && n ? 'Nieuw klasrecord!' : n ? 'Goed gedaan!' : 'Volgende keer beter'; $('#eP').textContent = `Jullie staken ${n} ${n === 1 ? 'lampje' : 'lampjes'} aan.${!nieuw && oud ? ' Het klasrecord is ' + oud + '.' : ''}`; $('#eind').hidden = false; } });
  }
  $('#go').onclick = speel; $('#again').onclick = speel; $('#toSet').onclick = () => { game && game.stop(); game = null; $('#spel').innerHTML = ''; $('#eind').hidden = true; $('#set').hidden = false; paint(); };
  const fs = $('#bFs'); fs.onclick = () => { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); } catch (e) { } };
})();
