/* Antwoorden Kerstdoeboek 2: één knop om alles open of dicht te klappen. De antwoorden zelf werken zonder script. */
(function () {
  const b = document.getElementById('awAll'); if (!b) return;
  const all = () => [...document.querySelectorAll('details.a')];
  const paint = () => { b.textContent = all().every(d => d.open) ? 'Klap alles dicht' : 'Klap alles open'; };
  b.addEventListener('click', () => { const open = !all().every(d => d.open); all().forEach(d => { d.open = open; }); paint(); try { window.TKStat && TKStat.event('antw_alles_' + (open ? 'open' : 'dicht')); } catch (e) { } });
  document.addEventListener('toggle', paint, true);
  // Eén keer per bezoek meten dat er echt een antwoord is bekeken.
  let gemeten = false;
  document.addEventListener('toggle', e => { if (!gemeten && e.target.open) { gemeten = true; try { window.TKStat && TKStat.event('antw_bekeken'); } catch (x) { } } }, true);
})();
