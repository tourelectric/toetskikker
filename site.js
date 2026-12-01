// Toetskikker website: 3D-vijver (Three.js) en animaties (GSAP)
import * as THREE from './vendor/three.module.min.js';
document.body.classList.remove('no-js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) document.body.classList.add('reduce');

/* ---------- 3D-vijver ---------- */
const canvas = document.getElementById('pond');
if (canvas) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false }); } catch (e) { renderer = null; }
  if (renderer) {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0F6E7D');
    scene.fog = new THREE.Fog('#0F6E7D', 14, 34);
    const cam = new THREE.PerspectiveCamera(42, 1, .1, 100);
    cam.position.set(0, 9, 13); cam.lookAt(0, 0, 0);
    scene.add(new THREE.HemisphereLight('#dff6f2', '#0a3d46', 1.1));
    const sun = new THREE.DirectionalLight('#fff4d6', 1.4); sun.position.set(5, 10, 4); scene.add(sun);

    // water met golven
    const wGeo = new THREE.PlaneGeometry(60, 40, 120, 80); wGeo.rotateX(-Math.PI / 2);
    const wMat = new THREE.MeshStandardMaterial({ color: '#138A99', roughness: .35, metalness: .1, flatShading: true });
    const water = new THREE.Mesh(wGeo, wMat); scene.add(water);
    const base = wGeo.attributes.position.array.slice();

    // lelieblaadjes
    const pads = [];
    const padShape = new THREE.Shape(); const R = 1;
    padShape.moveTo(0, 0); padShape.absarc(0, 0, R, .35, Math.PI * 2 - .05, false); padShape.lineTo(0, 0);
    const padGeo = new THREE.ExtrudeGeometry(padShape, { depth: .08, bevelEnabled: true, bevelSize: .04, bevelThickness: .03, bevelSegments: 2, curveSegments: 40 });
    padGeo.rotateX(-Math.PI / 2);
    const greens = ['#2E9E5B', '#3DBB70', '#227A45'];
    const spots = [[-6.5, 2.5, 1.5], [-3, -1.5, 1.1], [1.5, 3, 1.3], [5, .5, 1.6], [8, 3.5, 1.1], [-8.5, -2, 1], [3.5, -3.5, .9], [-1, 5.5, 1.2], [10, -1.5, 1.2]];
    spots.forEach(([x, z, s], i) => {
      const m = new THREE.Mesh(padGeo, new THREE.MeshStandardMaterial({ color: greens[i % 3], roughness: .6 }));
      m.scale.setScalar(s); m.position.set(x, .05, z); m.rotation.y = Math.random() * Math.PI * 2;
      m.userData = { x, z, ph: Math.random() * 6 }; scene.add(m); pads.push(m);
      if (i % 3 === 0) { // bloem
        const f = new THREE.Mesh(new THREE.ConeGeometry(.22 * s, .35 * s, 6), new THREE.MeshStandardMaterial({ color: i % 2 ? '#FFC531' : '#F7A6B8', roughness: .5 }));
        f.position.set(.3 * s, .25, -.2 * s); m.add(f);
      }
    });
    const resize = () => { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.position.z = w < 700 ? 17 : 13; cam.updateProjectionMatrix(); };
    new ResizeObserver(resize).observe(canvas); resize();
    let mx = 0, my = 0; addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
    let visible = true; new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(canvas);
    const clock = new THREE.Clock();
    const loop = () => {
      requestAnimationFrame(loop); if (!visible) return;
      const t = reduce ? 0 : clock.getElapsedTime();
      const p = wGeo.attributes.position.array;
      for (let i = 0; i < p.length; i += 3) { const x = base[i], z = base[i + 2]; p[i + 1] = Math.sin(x * .45 + t * .9) * .12 + Math.cos(z * .5 + t * .7) * .1; }
      wGeo.attributes.position.needsUpdate = true; wGeo.computeVertexNormals();
      pads.forEach(m => { const u = m.userData; m.position.y = .06 + Math.sin(t * 1.2 + u.ph) * .05; m.rotation.z = Math.sin(t + u.ph) * .03; m.rotation.x = Math.cos(t * .8 + u.ph) * .03; });
      cam.position.x += (mx * 1.6 - cam.position.x) * .03; cam.position.y += (9 - my * 1.2 - cam.position.y) * .03; cam.lookAt(0, 0, 0);
      renderer.render(scene, cam);
    };
    loop();
  }
}

/* ---------- kikker en scroll-animaties ---------- */
const g = window.gsap;
if (g && !reduce) {
  g.registerPlugin(window.ScrollTrigger);
  const frog = document.getElementById('heroFrog');
  if (frog) {
    const hop = () => {
      const tl = g.timeline({ onComplete: () => g.delayedCall(1.6 + Math.random() * 1.4, hop) });
      const dx = (Math.random() - .5) * 220;
      tl.to(frog, { scaleY: .8, scaleX: 1.1, duration: .12, transformOrigin: '50% 100%', ease: 'power2.in' })
        .to(frog, { x: '+=' + dx, y: -120, scaleY: 1.1, scaleX: .92, duration: .38, ease: 'power2.out' })
        .to(frog, { y: 0, duration: .34, ease: 'bounce.out', scaleY: 1, scaleX: 1 })
        .set(frog, { x: Math.max(-260, Math.min(260, g.getProperty(frog, 'x'))) });
    };
    g.from(frog, { y: -300, opacity: 0, duration: .9, ease: 'bounce.out', delay: .3, onComplete: () => g.delayedCall(1.2, hop) });
  }
  g.from('.hero h1', { y: 30, opacity: 0, duration: .8, ease: 'power3.out' });
  g.from('.hero .sub, .hero .ctas, .hero .trust', { y: 20, opacity: 0, duration: .7, stagger: .12, delay: .2, ease: 'power3.out' });
  g.utils.toArray('.reveal').forEach((el, i) => g.to(el, { opacity: 1, y: 0, duration: .7, ease: 'power3.out', delay: (i % 3) * .08, scrollTrigger: { trigger: el, start: 'top 88%' } }));
} else {
  document.querySelectorAll('.reveal').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
}

/* ---------- echte reviews (alleen goedgekeurd) ---------- */
(async () => {
  try {
    const r = await fetch('https://kkigybjlqkebbcwziqae.supabase.co/rest/v1/rpc/sprong_public_reviews', { method: 'POST', headers: { apikey: 'sb_publishable_WAt4lMh8TB8kU1tTePtjLg_LMV0SvIM', 'Content-Type': 'application/json' }, body: '{}' });
    if (!r.ok) return;
    const list = await r.json();
    if (!Array.isArray(list) || list.length < 3) return; // pas tonen vanaf 3 echte reviews
    const box = document.getElementById('revs');
    list.forEach(v => {
      const d = document.createElement('div'); d.className = 'rev';
      const st = document.createElement('div'); st.className = 'st'; st.textContent = '★'.repeat(v.stars) + '☆'.repeat(5 - v.stars); st.setAttribute('aria-label', v.stars + ' van 5 sterren');
      const p = document.createElement('p'); p.textContent = v.text;
      const s = document.createElement('small'); s.textContent = (v.name || 'Ouder') + ' · ' + new Date(v.date).toLocaleDateString('nl-NL', { month: 'long', year: 'numeric' });
      d.append(st, p, s); box.append(d);
    });
    document.getElementById('reviews').hidden = false;
  } catch (e) {}
})();
