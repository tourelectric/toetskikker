// 3D-kikker in de kop van de groeps- en uitlegpagina's (valt terug op de getekende kikker)
import { mount } from './frog3d.js';
const el = document.querySelector('.heroimg [data-kwaak]');
if (el && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const sz = window.TKSeason && window.TKSeason.now(), acc = el.dataset.acc === 'pet' ? 'pet' : sz && (sz.id === 'kerst' || sz.id === 'nieuwjaar') ? 'kerstmuts' : '';
  const box = document.createElement('div'); box.style.cssText = 'width:min(300px,70vw);height:min(300px,70vw);margin:0 auto';
  const svg = el.innerHTML; el.innerHTML = ''; el.appendChild(box); el.removeAttribute('data-kwaak');
  const f = mount(box, { color: '#2FC468', acc });
  if (!f) { el.innerHTML = svg; el.setAttribute('data-kwaak', 'Kwaak!'); }
  else setTimeout(() => f.wave(), 1200);
}
