// Toetskikker website: 3D-vijver met springende kikker (Three.js + GSAP)
import * as THREE from './vendor/three.module.min.js';
document.body.classList.remove('no-js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) document.body.classList.add('reduce');
const G = window.gsap;

/* ---------- 3D-vijver ---------- */
const canvas = document.getElementById('pond');
const hero = document.querySelector('.hero');
if (canvas) {
  let renderer = null;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true }); } catch (e) {}
  if (renderer) {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0F6E7D');
    scene.fog = new THREE.Fog('#0F6E7D', 14, 34);
    const cam = new THREE.PerspectiveCamera(42, 1, .1, 100);
    cam.position.set(0, 9, 13); cam.lookAt(0, 0, 0);
    scene.add(new THREE.HemisphereLight('#dff6f2', '#0a3d46', 1.1));
    const sun = new THREE.DirectionalLight('#fff4d6', 1.5); sun.position.set(5, 10, 4); scene.add(sun);

    const wGeo = new THREE.PlaneGeometry(60, 40, 120, 80); wGeo.rotateX(-Math.PI / 2);
    const water = new THREE.Mesh(wGeo, new THREE.MeshStandardMaterial({ color: '#138A99', roughness: .35, metalness: .1, flatShading: true }));
    scene.add(water);
    const base = wGeo.attributes.position.array.slice();

    const pads = [];
    const shape = new THREE.Shape(); shape.moveTo(0, 0); shape.absarc(0, 0, 1, .35, Math.PI * 2 - .05, false); shape.lineTo(0, 0);
    const padGeo = new THREE.ExtrudeGeometry(shape, { depth: .08, bevelEnabled: true, bevelSize: .04, bevelThickness: .03, bevelSegments: 2, curveSegments: 40 });
    padGeo.rotateX(-Math.PI / 2);
    const greens = ['#2E9E5B', '#3DBB70', '#227A45'];
    [[-6.5, 2.5, 1.5], [-3, -1.5, 1.1], [1.5, 3, 1.3], [5, .5, 1.6], [8, 3.5, 1.1], [-8.5, -2, 1], [3.5, -3.5, .9], [-1, 5.5, 1.2], [10, -1.5, 1.2], [7, -4, 1]].forEach(([x, z, s], i) => {
      const m = new THREE.Mesh(padGeo, new THREE.MeshStandardMaterial({ color: greens[i % 3], roughness: .6 }));
      m.scale.setScalar(s); m.position.set(x, .05, z); m.rotation.y = (i * 1.7) % 6.28;
      m.userData = { x, z, s, ph: i * .9 }; scene.add(m); pads.push(m);
      if (i % 3 === 0) {
        const f = new THREE.Mesh(new THREE.ConeGeometry(.22, .35, 6), new THREE.MeshStandardMaterial({ color: i % 2 ? '#FFC531' : '#F7A6B8', roughness: .5 }));
        f.position.set(.55, .25, -.35); m.add(f);
      }
    });

    // de kikker, zelfde vorm als de mascotte
    const green = new THREE.MeshStandardMaterial({ color: '#3DBB70', roughness: .45 });
    const belly = new THREE.MeshStandardMaterial({ color: '#8EE0AE', roughness: .5 });
    const white = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .25 });
    const black = new THREE.MeshStandardMaterial({ color: '#11303A', roughness: .2 });
    const pink = new THREE.MeshStandardMaterial({ color: '#FF8A8A', roughness: .6, transparent: true, opacity: .7 });
    const frog = new THREE.Group(); const body = new THREE.Group(); frog.add(body);
    const sph = (r, mat, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); body.add(m); return m; };
    sph(.62, green, 0, .42, 0, 1.15, .78, 1);
    sph(.42, belly, 0, .36, .3, 1, .7, .6);
    const pupils = [], lids = [];
    [-1, 1].forEach(s => {
      sph(.26, green, s * .32, .86, .12);
      sph(.17, white, s * .32, .9, .24);
      pupils.push(sph(.08, black, s * .32, .91, .38));
      const lid = sph(.18, green, s * .32, 1.07, .24, 1.04, .02, 1.04); lids.push(lid);
      sph(.07, pink, s * .5, .5, .5, 1, .6, .4);
      sph(.2, green, s * .5, .1, .32, 1, .45, 1.4);
      sph(.28, green, s * .62, .14, -.25, 1, .5, 1.3);
    });
    const mouth = new THREE.Mesh(new THREE.TorusGeometry(.2, .03, 8, 24, Math.PI), black);
    mouth.rotation.set(0, 0, Math.PI); mouth.position.set(0, .52, .56); body.add(mouth);
    frog.scale.setScalar(.95);
    scene.add(frog);

    const ringMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0 });
    const ring = new THREE.Mesh(new THREE.RingGeometry(.9, 1, 48), ringMat); ring.rotation.x = -Math.PI / 2; ring.position.y = .08; scene.add(ring);
    const ripple = (x, z) => { if (!G) return; ring.position.x = x; ring.position.z = z; G.fromTo(ring.scale, { x: .4, y: .4, z: .4 }, { x: 2.4, y: 2.4, z: 2.4, duration: 1, ease: 'power2.out' }); G.fromTo(ringMat, { opacity: .55 }, { opacity: 0, duration: 1, ease: 'power1.out' }); };

    let onPad = pads[3]; const st = { yOff: 0 };
    frog.position.set(onPad.userData.x, 0, onPad.userData.z);
    let busy = false;
    const canUse = p => { const mobile = innerWidth < 760; return p !== onPad && (mobile || p.userData.x > 0) && Math.abs(p.userData.z) < 4.5; };
    function hop() {
      if (!G || reduce || busy) return;
      const d = p => Math.hypot(p.userData.x - onPad.userData.x, p.userData.z - onPad.userData.z);
      const options = pads.filter(canUse).sort((a, b) => d(a) - d(b)).slice(0, 3);
      const to = options[Math.floor(Math.random() * options.length)]; if (!to) return;
      busy = true;
      const dx = to.userData.x - frog.position.x, dz = to.userData.z - frog.position.z;
      G.timeline({ onComplete: () => { busy = false; onPad = to; } })
        .to(frog.rotation, { y: Math.atan2(dx, dz), duration: .25, ease: 'power2.inOut' })
        .to(body.scale, { x: 1.15, y: .72, z: 1.15, duration: .14, ease: 'power2.in' })
        .addLabel('jump')
        .to(frog.position, { x: to.userData.x, z: to.userData.z, duration: .62, ease: 'none' }, 'jump')
        .to(st, { yOff: 2.1, duration: .31, ease: 'power2.out' }, 'jump')
        .to(st, { yOff: 0, duration: .31, ease: 'power2.in' }, 'jump+=0.31')
        .to(body.scale, { x: .9, y: 1.18, z: .9, duration: .2, ease: 'power2.out' }, 'jump')
        .to(body.scale, { x: 1, y: 1, z: 1, duration: .2 }, 'jump+=0.3')
        .call(() => ripple(to.userData.x, to.userData.z), null, 'jump+=0.62')
        .to(body.scale, { x: 1.18, y: .78, z: 1.18, duration: .08 }, 'jump+=0.62')
        .to(body.scale, { x: 1, y: 1, z: 1, duration: .5, ease: 'elastic.out(1,.4)' });
    }
    function blink(twice) {
      if (!G) return; const tl = G.timeline();
      lids.forEach(l => { tl.to(l.scale, { y: 1, duration: .07 }, 0).to(l.position, { y: .9, duration: .07 }, 0).to(l.scale, { y: .02, duration: .11 }, .09).to(l.position, { y: 1.07, duration: .11 }, .09); });
      if (twice) G.delayedCall(.3, () => blink(false));
    }
    if (G && !reduce) {
      G.from(frog.position, { y: 6, duration: 1, ease: 'bounce.out', delay: .4 });
      const loopHop = () => G.delayedCall(2.2 + Math.random() * 2, () => { hop(); loopHop(); });
      G.delayedCall(2, loopHop);
      const loopBlink = () => G.delayedCall(2.5 + Math.random() * 3.5, () => { blink(Math.random() < .25); loopBlink(); });
      loopBlink();
    }

    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
    const setNdc = e => { const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, cam); return r; };
    hero.addEventListener('pointerdown', e => {
      if (e.target.closest('a,button')) return;
      const r = setNdc(e);
      if (!ray.intersectObject(frog, true).length) return;
      if (G && !busy) G.timeline().to(body.scale, { x: 1.2, y: .75, z: 1.2, duration: .1 }).to(body.scale, { x: .92, y: 1.15, z: .92, duration: .15, ease: 'back.out(3)' }).to(body.scale, { x: 1, y: 1, z: 1, duration: .4, ease: 'elastic.out(1,.4)' });
      blink(); ripple(frog.position.x, frog.position.z);
      const p = frog.position.clone(); p.y += 1.8; p.project(cam);
      const bub = document.createElement('div'); bub.className = 'fk-bub'; bub.textContent = 'Kwaak!';
      bub.style.left = (r.left + (p.x + 1) / 2 * r.width + scrollX) + 'px'; bub.style.top = (r.top + (1 - p.y) / 2 * r.height + scrollY - 20) + 'px';
      document.body.appendChild(bub);
      if (G) G.fromTo(bub, { opacity: 0, y: 8, scale: .6 }, { opacity: 1, y: 0, scale: 1, duration: .25, ease: 'back.out(2.5)', onComplete: () => G.to(bub, { opacity: 0, y: -14, duration: .5, delay: .5, onComplete: () => bub.remove() }) });
      else setTimeout(() => bub.remove(), 900);
    });
    hero.addEventListener('pointermove', e => { setNdc(e); hero.style.cursor = ray.intersectObject(frog, true).length ? 'pointer' : ''; });

    const resize = () => { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.position.z = w < 700 ? 17 : 13; cam.updateProjectionMatrix(); };
    new ResizeObserver(resize).observe(canvas); resize();
    let mx = 0, my = 0; addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
    let visible = true; new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(canvas);
    const clock = new THREE.Clock();
    const loop = () => {
      requestAnimationFrame(loop); if (!visible) return;
      const t = reduce ? 0 : clock.getElapsedTime();
      const p = wGeo.attributes.position.array;
      for (let i = 0; i < p.length; i += 3) { const x = base[i], z = base[i + 2]; p[i + 1] = Math.sin(x * .45 + t * .9) * .12 + Math.cos(z * .5 + t * .7) * .1; }
      wGeo.attributes.position.needsUpdate = true; wGeo.computeVertexNormals();
      pads.forEach(m => { const u = m.userData; m.position.y = .06 + Math.sin(t * 1.2 + u.ph) * .05; m.rotation.z = Math.sin(t + u.ph) * .03; m.rotation.x = Math.cos(t * .8 + u.ph) * .03; });
      frog.position.y = (busy ? .1 : onPad.position.y + .1) + st.yOff;
      pupils.forEach((pu, i) => { pu.position.x = (i ? .32 : -.32) + mx * .1; pu.position.y = .91 - my * .07; });
      cam.position.x += (mx * 1.6 - cam.position.x) * .03; cam.position.y += (9 - my * 1.2 - cam.position.y) * .03; cam.lookAt(0, 0, 0);
      renderer.render(scene, cam);
    };
    loop();
  }
}

/* ---------- scroll-animaties ---------- */
if (G && !reduce) {
  G.registerPlugin(window.ScrollTrigger);
  G.from('.hero h1', { y: 30, opacity: 0, duration: .8, ease: 'power3.out' });
  G.from('.hero .sub, .hero .ctas, .hero .trust', { y: 20, opacity: 0, duration: .7, stagger: .12, delay: .2, ease: 'power3.out' });
  G.utils.toArray('.reveal').forEach((el, i) => G.to(el, { opacity: 1, y: 0, duration: .7, ease: 'power3.out', delay: (i % 3) * .08, scrollTrigger: { trigger: el, start: 'top 88%' } }));
  G.utils.toArray('.ill').forEach(el => G.from(el.querySelectorAll('.p'), { scale: 0, rotation: -20, transformOrigin: '50% 50%', duration: .6, stagger: .08, ease: 'back.out(2.5)', scrollTrigger: { trigger: el, start: 'top 88%' } }));
  G.utils.toArray('.blocks .blk').forEach((b, i) => G.from(b, { y: -160, rotation: (i % 2 ? 14 : -14), opacity: 0, duration: .9, delay: i * .12, ease: 'bounce.out', scrollTrigger: { trigger: '.blocks', start: 'top 95%' } }));
} else {
  document.querySelectorAll('.reveal').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
}


/* ---------- kikker springt mee bij scrollen, spullen zweven ---------- */
if (G && !reduce && window.ScrollTrigger) {
  const hl = document.querySelector('.hopline');
  if (hl) {
    const f = hl.querySelector('.hfrog'), pads = [...hl.querySelectorAll('.hpad')];
    const xs = () => pads.map(p => p.offsetLeft - pads[0].offsetLeft);
    const tl = G.timeline({ scrollTrigger: { trigger: hl, start: 'top 85%', end: 'bottom 35%', scrub: .6 } });
    [1, 2].forEach(i => {
      tl.to(f, { x: () => xs()[i], duration: 1, ease: 'none' }, i - 1)
        .to(f, { y: -55, duration: .5, ease: 'power2.out' }, i - 1)
        .to(f, { y: 0, duration: .5, ease: 'power2.in' }, i - .5)
        .fromTo(pads[i], { scaleY: 1 }, { scaleY: .7, duration: .12, yoyo: true, repeat: 1, transformOrigin: '50% 100%' }, i - .02);
    });
  }
  G.utils.toArray('.floaty .fl').forEach((el, i) => G.to(el, { y: i % 2 ? -14 : 14, rotation: i % 2 ? 10 : -10, duration: 2 + i * .3, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
  G.utils.toArray('.gcard').forEach((c, i) => { const fr = c.querySelector('.fk'); c.addEventListener('mouseenter', () => window.Kikker && Kikker.hop(fr)); });
}


/* ---------- bewegende plaatjes: school en fouten maken ---------- */
if (G && !reduce && window.ScrollTrigger) {
  const sc = document.querySelector('.sc-school');
  if (sc) {
    const w = sc.querySelector('.sc-walker'), wins = sc.querySelectorAll('.sb-win');
    const tl = G.timeline({ scrollTrigger: { trigger: sc, start: 'top 80%' } });
    tl.from(sc.querySelector('.sb-body'), { scaleY: 0, transformOrigin: '50% 100%', duration: .5, ease: 'back.out(1.6)' })
      .from(sc.querySelector('.sb-roof'), { y: -60, opacity: 0, duration: .5, ease: 'bounce.out' }, '-=.1')
      .from(sc.querySelector('.sb-door'), { scaleY: 0, transformOrigin: '50% 100%', duration: .3 })
      .from(wins, { scale: 0, transformOrigin: '50% 50%', stagger: .12, duration: .3, ease: 'back.out(3)' })
      .from(sc.querySelector('.sb-flag'), { y: 30, opacity: 0, duration: .5, ease: 'power2.out' })
      .add(() => {
        // kikker huppelt naar de deur, gaat naar binnen en komt terug
        const hopTo = (x) => G.timeline().to(w, { x, duration: .45, ease: 'none' }).to(w, { y: -18, duration: .22, ease: 'power2.out' }, '<').to(w, { y: 0, duration: .23, ease: 'power2.in' }, '>-.01');
        const walk = () => {
          const door = sc.clientWidth * .45;
          const t = G.timeline({ onComplete: () => G.delayedCall(1.5, walk) });
          [door * .35, door * .7, door].forEach(x => t.add(hopTo(x)));
          t.to(w, { scale: .6, opacity: 0, duration: .35 }).to(wins, { fill: '#FFE28A', duration: .3, stagger: .1 }, '<')
           .set(w, { x: 0, scale: 1 }).to(w, { opacity: 1, duration: .3, delay: 1.2 }).to(wins, { fill: '#BFE9F2', duration: .4 }, '<');
        };
        walk();
      });
    G.to(sc.querySelector('.sb-flag'), { scaleX: .82, transformOrigin: '0% 50%', duration: .5, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    G.to(sc.querySelectorAll('.sc-cloud'), { x: 24, duration: 6, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 1.5 });
    G.to(sc.querySelector('.sc-sun'), { scale: 1.12, transformOrigin: '50% 50%', duration: 2.2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  }
  const sf = document.querySelector('.sc-fout');
  if (sf) {
    const hero = sf.querySelector('.sc-hero'), x = sf.querySelector('.sc-x'), v = sf.querySelector('.sc-v'), card = sf.querySelector('.sc-card');
    G.from(hero, { x: -160, y: 40, rotation: -15, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: sf, start: 'top 80%' } });
    G.to(hero, { y: -12, rotation: 3, duration: 1.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    const cape = hero.querySelector('.fk-all path');
    if (cape) G.to(cape, { scaleX: .9, skewY: 4, transformOrigin: '50% 0%', duration: .35, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    G.to(sf.querySelectorAll('.sc-lines line'), { x: -14, opacity: .3, duration: .6, yoyo: true, repeat: -1, stagger: .15, ease: 'sine.inOut' });
    const flip = G.timeline({ repeat: -1, repeatDelay: 1.2, delay: 1.5 });
    flip.to(card, { scaleX: 0, transformOrigin: '50% 50%', duration: .2, ease: 'power2.in' })
        .set(x, { opacity: 0 }).set(v, { opacity: 1 })
        .to(card, { scaleX: 1, duration: .25, ease: 'back.out(2)' })
        .call(() => window.Kikker && Kikker.hop(hero.querySelector('.fk')))
        .to(card, { scale: 1.15, duration: .15, yoyo: true, repeat: 1 }, '+=.1')
        .to({}, { duration: 1.6 })
        .to(card, { scaleX: 0, duration: .2 }).set(v, { opacity: 0 }).set(x, { opacity: 1 }).to(card, { scaleX: 1, duration: .25 });
  }
}

/* ---------- echte reviews (alleen goedgekeurd) ---------- */
(async () => {
  try {
    const r = await fetch('https://kkigybjlqkebbcwziqae.supabase.co/rest/v1/rpc/sprong_public_reviews', { method: 'POST', headers: { apikey: 'sb_publishable_WAt4lMh8TB8kU1tTePtjLg_LMV0SvIM', 'Content-Type': 'application/json' }, body: '{}' });
    if (!r.ok) return;
    const list = await r.json();
    if (!Array.isArray(list) || list.length < 3) return;
    const box = document.getElementById('revs');
    list.forEach(v => {
      const d = document.createElement('div'); d.className = 'rev';
      const st = document.createElement('div'); st.className = 'st'; st.textContent = '★'.repeat(v.stars) + '☆'.repeat(5 - v.stars); st.setAttribute('aria-label', v.stars + ' van 5 sterren');
      const p = document.createElement('p'); p.textContent = v.text;
      const s = document.createElement('small'); s.textContent = (v.name || 'Ouder') + ' · ' + new Date(v.date).toLocaleDateString('nl-NL', { month: 'long', year: 'numeric' });
      d.append(st, p, s); box.append(d);
    });
    document.getElementById('reviews').hidden = false;
    const avg = list.reduce((a, v) => a + v.stars, 0) / list.length;
    const tr = document.querySelector('.hero .trust');
    if (tr) { const sp = document.createElement('span'); sp.textContent = avg.toFixed(1).replace('.', ',') + ' van 5 uit ' + list.length + ' reviews van ouders'; tr.prepend(sp); }
  } catch (e) {}
})();
