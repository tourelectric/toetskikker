// Toetskikker website: 3D-vijver met springende kikker (Three.js + GSAP)
import * as THREE from './vendor/three.module.min.js';
import { build } from './frog3d.js';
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
    scene.background = new THREE.Color('#0E7C8C');
    scene.fog = new THREE.Fog('#0E7C8C', 16, 36);
    const cam = new THREE.PerspectiveCamera(40, 1, .1, 100);
    cam.position.set(0, 8, 13); cam.lookAt(0, 0, 0);
    scene.add(new THREE.HemisphereLight('#f0fffb', '#0a4f5a', 1.35));
    const sun = new THREE.DirectionalLight('#fff4d6', 1.6); sun.position.set(5, 10, 6); scene.add(sun);
    const rim = new THREE.DirectionalLight('#c8fbff', 1.1); rim.position.set(-4, 5, -8); scene.add(rim);

    const wGeo = new THREE.PlaneGeometry(60, 40, 110, 70); wGeo.rotateX(-Math.PI / 2);
    const water = new THREE.Mesh(wGeo, new THREE.MeshStandardMaterial({ color: '#1CA6B5', roughness: .3, metalness: .1, flatShading: true }));
    scene.add(water);
    const base = wGeo.attributes.position.array.slice();

    // zachte lichtvlek waar de kikker zit
    const tex = (draw, w = 128, h = 128) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
    const glowTex = tex((g, w) => { const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, 'rgba(255,250,210,.9)'); r.addColorStop(1, 'rgba(255,250,210,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); });
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.rotation.x = -Math.PI / 2; glow.position.y = .2; scene.add(glow);

    // bladen en waterlelies
    const pads = [];
    const shape = new THREE.Shape(); shape.moveTo(0, 0); shape.absarc(0, 0, 1, .35, Math.PI * 2 - .05, false); shape.lineTo(0, 0);
    const padGeo = new THREE.ExtrudeGeometry(shape, { depth: .08, bevelEnabled: true, bevelSize: .04, bevelThickness: .03, bevelSegments: 2, curveSegments: 40 });
    padGeo.rotateX(-Math.PI / 2);
    const greens = ['#2FC468', '#3DD47A', '#22A858'];
    const petal = new THREE.SphereGeometry(.16, 12, 8);
    [[-6.5, 3, 1.5], [-2.5, -2.2, 1.1], [1.8, 3.2, 1.3], [5, .4, 1.9], [8.4, 3.4, 1.2], [-8.5, -1.5, 1], [4, -3.6, 1], [9.6, -1.8, 1.3]].forEach(([x, z, s], i) => {
      const m = new THREE.Mesh(padGeo, new THREE.MeshStandardMaterial({ color: greens[i % 3], roughness: .55 }));
      m.scale.setScalar(s); m.position.set(x, .05, z); m.rotation.y = (i * 1.7) % 6.28;
      m.userData = { x, z, s, ph: i * .9 }; scene.add(m); pads.push(m);
      if (i % 3 === 1) {
        const fl = new THREE.Group(); fl.position.set(.5, .14, -.35); fl.scale.setScalar(1 / s); m.add(fl);
        const pc = i % 2 ? '#FFB3C7' : '#FFFFFF';
        for (let k = 0; k < 7; k++) { const p = new THREE.Mesh(petal, new THREE.MeshStandardMaterial({ color: pc, roughness: .5 })); const a = k / 7 * Math.PI * 2; p.position.set(Math.cos(a) * .17, .08, Math.sin(a) * .17); p.scale.set(.8, 1.4, .5); p.rotation.set(Math.sin(a) * .7, -a, Math.cos(a) * .7); fl.add(p); }
        const hart = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 8), new THREE.MeshStandardMaterial({ color: '#FFC531' })); hart.position.y = .14; fl.add(hart);
      }
    });

    // glinsteringen op het water
    const starTex = tex((g, w) => { g.fillStyle = '#fff'; g.beginPath(); const c = w / 2; for (let k = 0; k < 8; k++) { const r = k % 2 ? c * .18 : c; const a = k / 8 * Math.PI * 2; g.lineTo(c + Math.cos(a) * r, c + Math.sin(a) * r); } g.fill(); }, 64, 64);
    const sparks = [];
    for (let i = 0; i < 26; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTex, transparent: true, depthWrite: false })); sp.position.set((Math.random() - .3) * 24, .25, (Math.random() - .5) * 12); sp.scale.setScalar(.22 + Math.random() * .2); sp.userData.ph = Math.random() * 6; scene.add(sp); sparks.push(sp); }

    // de kikker
    const F = build({ color: '#3DD47A', acc: 'pet' });
    const frog = new THREE.Group(); frog.add(F.root); const body = F.body;
    frog.scale.setScalar(1.55);
    scene.add(frog);

    const ringMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0 });
    const ring = new THREE.Mesh(new THREE.RingGeometry(.9, 1, 48), ringMat); ring.rotation.x = -Math.PI / 2; ring.position.y = .08; scene.add(ring);
    const ripple = (x, z) => { if (!G) return; ring.position.x = x; ring.position.z = z; G.fromTo(ring.scale, { x: .4, y: .4, z: .4 }, { x: 2.6, y: 2.6, z: 2.6, duration: 1, ease: 'power2.out' }); G.fromTo(ringMat, { opacity: .6 }, { opacity: 0, duration: 1, ease: 'power2.out' }); };

    // geluidjes, alleen na een tik van de bezoeker
    let AC = null;
    const note = (f, d, tt = 0, type = 'triangle', v = .06, f2) => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), gg = AC.createGain(), n = AC.currentTime + tt; o.type = type; o.frequency.setValueAtTime(f, n); if (f2) o.frequency.exponentialRampToValueAtTime(f2, n + d); gg.gain.setValueAtTime(.0001, n); gg.gain.exponentialRampToValueAtTime(v, n + .01); gg.gain.exponentialRampToValueAtTime(.0001, n + d); o.connect(gg).connect(AC.destination); o.start(n); o.stop(n + d + .02); } catch (e) {} };
    let sound = false;
    const sPop = () => sound && (note(700, .07, 0, 'sine', .06, 1300), note(1320, .12, .06, 'triangle', .04));
    const sKwaak = () => sound && (note(180, .09, 0, 'sawtooth', .03, 140), note(150, .12, .1, 'sawtooth', .03, 110));

    // bubbels met oefenstof die de kikker vangt
    const LABELS = ['7×8', '½', 'dt', '?', '%', '3,5', '¾', 'd/t', '12:4', 'Aa'];
    const COLORS = ['#FFC531', '#FFFFFF', '#FF8A5B', '#7EC8FF', '#B9F5C9'];
    const bubTex = (txt, c) => tex((g, w) => { g.fillStyle = c; g.beginPath(); g.arc(w / 2, w / 2, w / 2 - 6, 0, Math.PI * 2); g.fill(); g.lineWidth = 6; g.strokeStyle = '#0E2A33'; g.stroke(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(w * .34, w * .3, w * .14, w * .07, -.6, 0, Math.PI * 2); g.fill(); g.fillStyle = '#0E2A33'; g.font = `800 ${txt.length > 3 ? 44 : 58}px "Baloo 2", Nunito, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, w / 2 + 4); }, 160, 160);
    const bubbles = [];
    let li = 0;
    const place = b => {
      const fx = frog.position.x, fz = frog.position.z, mobile = innerWidth < 760;
      let x, z, tries = 0;
      do { const ang = Math.random() * Math.PI * 2, r = 2.9 + Math.random() * 1.7; x = fx + Math.cos(ang) * r; z = fz + Math.sin(ang) * r * .5; tries++; } while ((x < (mobile ? -4.5 : 1.4) || bubbles.some(o => o !== b && o.userData.alive && Math.hypot(o.position.x - x, o.position.z - z) < 1.6)) && tries < 20);
      b.position.set(x, 2.6 + Math.random() * 1.5, Math.max(-3.5, Math.min(3.5, z)));
      b.userData.y0 = b.position.y;
    };
    const spawn = (b) => {
      const txt = LABELS[li++ % LABELS.length];
      if (b.material.map) b.material.map.dispose();
      b.material.map = bubTex(txt, COLORS[li % COLORS.length]); b.material.needsUpdate = true;
      place(b); b.userData.alive = true;
      if (G && !reduce) G.fromTo(b.scale, { x: .01, y: .01 }, { x: .95, y: .95, duration: .5, ease: 'back.out(2.5)' }); else b.scale.set(.95, .95, 1);
    };
    for (let i = 0; i < 4; i++) { const b = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false })); b.userData.ph = i * 1.7; scene.add(b); bubbles.push(b); }

    // tong en sterretjes
    const tongue = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 1, 10), new THREE.MeshToonMaterial({ color: '#FF6F91' }));
    tongue.geometry.translate(0, .5, 0); tongue.visible = false; scene.add(tongue);
    const burst = pos => { if (!G || reduce) return; for (let k = 0; k < 8; k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTex, color: k % 2 ? '#FFC531' : '#FFFFFF', transparent: true, depthWrite: false })); s.position.copy(pos); s.scale.setScalar(.3); scene.add(s); const a = k / 8 * Math.PI * 2; G.to(s.position, { x: pos.x + Math.cos(a) * 1.1, y: pos.y + Math.sin(a) * 1.1, duration: .5, ease: 'power2.out' }); G.to(s.material, { opacity: 0, duration: .5, delay: .1, onComplete: () => { scene.remove(s); s.material.dispose(); } }); } };

    let onPad = innerWidth < 760 ? pads[2] : pads[3]; const st = { yOff: 0 };
    frog.position.set(onPad.userData.x, 0, onPad.userData.z);
    let busy = false;
    bubbles.forEach((b, i) => setTimeout(() => spawn(b), 900 + i * 350));
    const mouthPos = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    function catchBubble(b) {
      if (!G || reduce || busy || !b.userData.alive) return false;
      busy = true; F.st.busy = true; b.userData.alive = false;
      const target = b.position.clone();
      const dx = target.x - frog.position.x, dz = target.z - frog.position.z;
      const tl = G.timeline({ onComplete: () => { busy = false; F.st.busy = false; setTimeout(() => spawn(b), 1400); } });
      tl.to(frog.rotation, { y: Math.atan2(dx, dz), duration: .2, ease: 'power2.out' })
        .call(() => {
          F.mouth.getWorldPosition(mouthPos);
          const dir = target.clone().sub(mouthPos), len = dir.length();
          tongue.position.copy(mouthPos); tongue.quaternion.setFromUnitVectors(up, dir.normalize()); tongue.scale.set(1, .01, 1); tongue.visible = true;
          G.timeline().to(tongue.scale, { y: len, duration: .12, ease: 'power2.out' })
            .call(() => { sPop(); burst(target); })
            .to(tongue.scale, { y: .01, duration: .14, ease: 'power2.in' }).to(b.position, { x: mouthPos.x, y: mouthPos.y, z: mouthPos.z, duration: .14, ease: 'power2.in' }, '<')
            .to(b.scale, { x: .01, y: .01, duration: .14 }, '<').call(() => { tongue.visible = false; });
        })
        .to({}, { duration: .32 })
        .call(() => { F.kwaak(); })
        .to(frog.rotation, { y: 0, duration: .4, ease: 'power2.inOut' }, '+=.3');
      return true;
    }
    const canUse = p => { const mobile = innerWidth < 760; return p !== onPad && (mobile || p.userData.x > 1) && Math.abs(p.userData.z) < 4; };
    function hop() {
      if (!G || reduce || busy) return;
      const d = p => Math.hypot(p.userData.x - onPad.userData.x, p.userData.z - onPad.userData.z);
      const options = pads.filter(canUse).sort((a, b) => d(a) - d(b)).slice(0, 2);
      const to = options[Math.floor(Math.random() * options.length)]; if (!to) return;
      busy = true; F.st.busy = true;
      const dx = to.userData.x - frog.position.x, dz = to.userData.z - frog.position.z;
      G.timeline({ onComplete: () => { busy = false; F.st.busy = false; onPad = to; G.to(frog.rotation, { y: 0, duration: .4 }); } })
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
    if (G && !reduce) {
      G.from(frog.position, { y: 6, duration: 1, ease: 'bounce.out', delay: .4 });
      const loop = () => G.delayedCall(2.6 + Math.random() * 1.8, () => {
        const live = bubbles.filter(b => b.userData.alive);
        if (live.length && Math.random() < .7) { const near = live.sort((a, b) => a.position.distanceTo(frog.position) - b.position.distanceTo(frog.position))[0]; catchBubble(near); }
        else if (Math.random() < .5) hop(); else F.wave();
        loop();
      });
      G.delayedCall(2.2, loop);
      const loopBlink = () => G.delayedCall(2.5 + Math.random() * 3.5, () => { F.blink(Math.random() < .25); loopBlink(); });
      loopBlink();
    }

    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
    const setNdc = e => { const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, cam); return r; };
    const bubble = (r, txt) => {
      const p = frog.position.clone(); p.y += 3.2; p.project(cam);
      const el = document.createElement('div'); el.className = 'fk-bub'; el.textContent = txt;
      el.style.left = (r.left + (p.x + 1) / 2 * r.width + scrollX) + 'px'; el.style.top = (r.top + (1 - p.y) / 2 * r.height + scrollY - 20) + 'px';
      document.body.appendChild(el);
      const bw = el.offsetWidth / 2 + 8; el.style.left = Math.max(bw, Math.min(innerWidth - bw, parseFloat(el.style.left))) + 'px';
      if (G) G.fromTo(el, { opacity: 0, y: 8, scale: .6 }, { opacity: 1, y: 0, scale: 1, duration: .25, ease: 'back.out(2.5)', onComplete: () => G.to(el, { opacity: 0, y: -14, duration: .5, delay: txt.length > 7 ? 1.6 : .6, onComplete: () => el.remove() }) });
      else setTimeout(() => el.remove(), 1500);
    };
    hero.addEventListener('pointerdown', e => {
      if (e.target.closest('a,button')) return;
      const r = setNdc(e); sound = true;
      const hitB = ray.intersectObjects(bubbles.filter(b => b.userData.alive))[0];
      if (hitB) { if (!catchBubble(hitB.object)) sPop(); return; }
      if (!ray.intersectObject(frog, true).length) return;
      if (!busy) [F.cheer, F.kwaak, F.wave][Math.floor(Math.random() * 3)]();
      sKwaak(); ripple(frog.position.x, frog.position.z); bubble(r, 'Kwaak!');
    });
    hero.addEventListener('pointermove', e => { setNdc(e); hero.style.cursor = (ray.intersectObject(frog, true).length || ray.intersectObjects(bubbles).length) ? 'pointer' : ''; });
    // eenmalige hint
    try { if (!sessionStorage.getItem('tk-hint') && !reduce) setTimeout(() => { sessionStorage.setItem('tk-hint', 1); bubble(canvas.getBoundingClientRect(), 'Tik op mij of op een bubbel!'); }, 3200); } catch (e) {}

    let lookY = 0;
    const resize = () => { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.position.z = w < 700 ? 17 : 13; lookY = w < 700 ? 3.9 : 0; cam.updateProjectionMatrix(); };
    new ResizeObserver(resize).observe(canvas); resize();
    let mx = 0, my = 0; addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
    let visible = true; new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(canvas);
    const clock = new THREE.Clock();
    const frame = () => {
      requestAnimationFrame(frame); if (!visible) return;
      const t = reduce ? 0 : clock.getElapsedTime();
      const p = wGeo.attributes.position.array;
      for (let i = 0; i < p.length; i += 3) { const x = base[i], z = base[i + 2]; p[i + 1] = Math.sin(x * .45 + t * .9) * .12 + Math.cos(z * .5 + t * .7) * .1; }
      wGeo.attributes.position.needsUpdate = true; wGeo.computeVertexNormals();
      pads.forEach(m => { const u = m.userData; m.position.y = .06 + Math.sin(t * 1.2 + u.ph) * .05; m.rotation.z = Math.sin(t + u.ph) * .03; m.rotation.x = Math.cos(t * .8 + u.ph) * .03; });
      sparks.forEach(s => { s.material.opacity = Math.max(0, Math.sin(t * 1.6 + s.userData.ph)) * .9; });
      bubbles.forEach(b => { if (b.userData.alive) b.position.y = b.userData.y0 + Math.sin(t * 1.4 + b.userData.ph) * .15; });
      frog.position.y = (busy ? onPad.position.y + .1 : onPad.position.y + .1) + st.yOff;
      glow.position.x += (frog.position.x - glow.position.x) * .05; glow.position.z += (frog.position.z - glow.position.z) * .05;
      F.st.look.set(mx * 2, -my * 2); F.update(t);
      cam.position.x += (mx * 1.6 - cam.position.x) * .03; cam.position.y += (8 - my * 1.2 - cam.position.y) * .03; cam.lookAt(0, lookY, 0);
      renderer.render(scene, cam);
    };
    frame();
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
