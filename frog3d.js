// Toetskikker 3D-kikker: cartoonstijl met Three.js, bewegingen met GSAP.
// Gebruik: Frog3D.build(THREE, {color, acc}) geeft een figuur met acties,
// of Frog3D.mount(element, {color, acc, size}) zet hem in een eigen canvas.
import * as THREE from './vendor/three.module.min.js';

const G = () => window.gsap;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

function shade(hex, k) {
  const c = new THREE.Color(hex); const hsl = {}; c.getHSL(hsl);
  c.setHSL(hsl.h, hsl.s, Math.max(0, Math.min(1, hsl.l + k))); return c;
}
let grad = null;
function gradient() {
  if (grad) return grad;
  const d = new Uint8Array([90, 90, 90, 255, 170, 170, 170, 255, 255, 255, 255, 255]);
  grad = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat); grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.needsUpdate = true; return grad;
}
const toon = c => new THREE.MeshToonMaterial({ color: c, gradientMap: gradient() });
const OUT = new THREE.MeshBasicMaterial({ color: '#0E2A33', side: THREE.BackSide });

export function build(opts = {}) {
  const col = opts.color || '#2FC468';
  const mBody = toon(col), mDark = toon(shade(col, -.14)), mLight = toon(shade(col, .18));
  const mWhite = new THREE.MeshBasicMaterial({ color: '#ffffff' }), mInk = new THREE.MeshBasicMaterial({ color: '#0E2A33' });
  const root = new THREE.Group(), body = new THREE.Group(), head = new THREE.Group();
  root.add(body); body.add(head);
  const add = (geo, mat, parent, pos, scl = [1, 1, 1], outline = .035) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(...pos); m.scale.set(...scl); parent.add(m);
    if (outline) { const o = new THREE.Mesh(geo, OUT); o.scale.setScalar(1 + outline / Math.max(...scl) * 2.2); m.add(o); }
    return m;
  };
  const S = (r, w = 40, h = 28) => new THREE.SphereGeometry(r, w, h);
  // lijf: breed en wat plat, met donkere band onderaan
  add(S(.7), mBody, body, [0, .55, 0], [1.18, .82, 1]);
  add(S(.5, 32, 20), mLight, body, [0, .42, .3], [1.15, .62, .7], 0);
  // vlekjes op de rug, voor als hij even opzij kijkt
  [[-.32, .82, -.42, .13], [.28, .7, -.5, .1], [.05, .95, -.36, .08], [-.5, .5, -.4, .09], [.52, .5, -.38, .08]].forEach(([x, y, z, r]) => { const v = new THREE.Mesh(S(r, 14, 10), mDark); v.position.set(x, y, z); v.scale.set(1, .8, .4); v.lookAt(x * 3, y * 2, z * 4); body.add(v); });
  // voeten en handjes
  const feet = [], arms = [];
  [-1, 1].forEach(s => {
    feet.push(add(S(.24, 24, 16), mDark, body, [s * .5, .08, .28], [1.2, .42, 1.5]));
    const arm = new THREE.Group(); arm.position.set(s * .78, .55, .15); body.add(arm);
    add(new THREE.CapsuleGeometry(.1, .28, 6, 12), mDark, arm, [0, -.16, 0], [1, 1, 1], .03);
    arm.rotation.z = s * .5; arm.userData.s = s; arms.push(arm);
  });
  // kop met grote, wakkere ogen
  head.position.set(0, .7, 0); head.scale.setScalar(1.12);
  const pupils = [], lids = [];
  [-1, 1].forEach(s => {
    add(S(.34), mBody, head, [s * .37, .4, .02]);
    const eye = add(S(.25, 32, 24), mWhite, head, [s * .37, .44, .2], [1, 1.05, 1], .02);
    const pup = new THREE.Mesh(S(.125, 20, 14), mInk); pup.position.set(0, .01, .205); pup.scale.set(.9, 1.05, .6); eye.add(pup);
    const gl = new THREE.Mesh(S(.045, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff' })); gl.position.set(.05, .06, .08); pup.add(gl);
    const gl2 = new THREE.Mesh(S(.02, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff' })); gl2.position.set(-.04, -.05, .08); pup.add(gl2);
    pupils.push(pup);
    // dun ooglid, alleen voor knipperen en een klein beetje karakter
    const lidGeo = new THREE.SphereGeometry(.262, 32, 16, 0, Math.PI * 2, 0, Math.PI * .2);
    const lid = new THREE.Mesh(lidGeo, mBody); lid.position.copy(eye.position); lid.rotation.x = .18; head.add(lid);
    lid.userData.base = .18; lids.push(lid);
  });
  // glimlichtje op de kop, zoals bij speelgoed
  const gloss = new THREE.Mesh(S(.16, 16, 10), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: .45 }));
  gloss.position.set(-.42, .82, .42); gloss.scale.set(1.3, .5, .3); gloss.rotation.z = .55; body.add(gloss);
  // wangetjes, neusgaten en een brede lach
  [-1, 1].forEach(s => { const n = new THREE.Mesh(S(.025, 8, 6), mInk); n.position.set(s * .1, .14, .7); head.add(n);
    const ch = new THREE.Mesh(S(.08, 12, 8), new THREE.MeshBasicMaterial({ color: '#FF6F91', transparent: true, opacity: .75 })); ch.position.set(s * .5, -.02, .55); ch.scale.set(1.3, .7, .4); head.add(ch); });
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(-.32, .06, .6), new THREE.Vector3(-.15, -.1, .7), new THREE.Vector3(.15, -.1, .7), new THREE.Vector3(.32, .06, .6)]);
  const mouth = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, .03, 8), mInk); head.add(mouth);
  const mouthO = new THREE.Mesh(new THREE.TorusGeometry(.07, .028, 8, 20), mInk); mouthO.position.set(0, -.07, .7); mouthO.visible = false; head.add(mouthO);
  const sac = new THREE.Mesh(S(.22, 24, 16), toon(shade(col, .32))); sac.position.set(0, .5, .55); sac.scale.set(1, .55, .5); body.add(sac);
  // accessoire: pet met de klep naar voren en het kikkeroog als logo
  if (opts.acc === 'pet') {
    const cap = new THREE.Group(); cap.position.set(0, .74, -.18); head.add(cap);
    add(new THREE.SphereGeometry(.34, 32, 16, 0, Math.PI * 2, 0, Math.PI * .5), toon('#FF5A36'), cap, [0, 0, 0], [1.1, .8, 1]);
    const vis = add(new THREE.CylinderGeometry(.3, .3, .035, 32, 1, false, 0, Math.PI), toon('#E04424'), cap, [0, .01, .18], [1, 1, 1.25], .02); vis.rotation.y = Math.PI / 2;
    const logo = new THREE.Mesh(new THREE.CircleGeometry(.075, 24), new THREE.MeshBasicMaterial({ color: '#fff' })); logo.position.set(0, .14, .3); logo.rotation.x = -.5; cap.add(logo);
    const ld = new THREE.Mesh(new THREE.CircleGeometry(.036, 16), mInk); ld.position.z = .002; logo.add(ld);
    cap.rotation.set(-.35, 0, 0);
  }
  // kerstmuts: rode kegel met witte rand en pompon
  if (opts.acc === 'kerstmuts') {
    const hat = new THREE.Group(); hat.position.set(0, .78, -.06); hat.rotation.set(-.22, 0, -.28); head.add(hat);
    add(new THREE.ConeGeometry(.4, .78, 32), toon('#E53935'), hat, [0, .33, 0]);
    const rim = add(new THREE.TorusGeometry(.4, .12, 14, 36), toon('#FFFFFF'), hat, [0, .0, 0]); rim.rotation.x = Math.PI / 2;
    add(new THREE.SphereGeometry(.13, 16, 12), toon('#FFFFFF'), hat, [0, .74, 0]);
  }
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(.8, 32), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .18 }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = .01; shadow.scale.set(1.2, 1, 1); root.add(shadow);

  const st = { look: new THREE.Vector2(), busy: false };
  const sq = (sx, sy, d, ease = 'power2.out') => ({ x: sx, y: sy, z: sx, duration: d, ease });
  const api = {
    root, body, head, arms, shadow, st, mouth, feet,
    blink(twice) {
      const g = G(); if (!g) return; const tl = g.timeline();
      lids.forEach(l => tl.to(l.rotation, { x: 2.4, duration: .07, ease: 'power2.in' }, 0).to(l.rotation, { x: l.userData.base, duration: .12 }, .09));
      if (twice) g.delayedCall(.3, () => api.blink());
    },
    // licht in- en uitademen, kop volgt de vinger
    update(t) {
      if (!reduce && !st.busy) { const b = Math.sin(t * 2.2) * .025; body.scale.set(1 + b, 1 - b, 1 + b); }
      if (!reduce && !st.sacBusy) { const k = .55 + Math.max(0, Math.sin(t * 3.1)) * .12; sac.scale.set(1 + (k - .55) * .6, k, .5 + (k - .55)); }
      head.rotation.y += (st.look.x * .45 - head.rotation.y) * .08;
      head.rotation.x += (-st.look.y * .25 - head.rotation.x) * .08;
      pupils.forEach(p => { p.position.x += (st.look.x * .07 - p.position.x) * .15; p.position.y += (st.look.y * .06 + .01 - p.position.y) * .15; });
    },
    hop(h = .9) {
      const g = G(); if (!g || reduce) return g && g.timeline(); st.busy = true;
      return g.timeline({ onComplete: () => st.busy = false })
        .to(body.scale, sq(1.18, .72, .12, 'power2.in'))
        .to(body.position, { y: h, duration: .28, ease: 'power2.out' }).to(body.scale, sq(.88, 1.16, .2), '<')
        .to(arms.map(a => a.rotation), { z: i => i ? -1.2 : 1.2, duration: .2 }, '<')
        .to(body.position, { y: 0, duration: .26, ease: 'power2.in' })
        .to(arms.map(a => a.rotation), { z: i => i ? .5 : -.5, duration: .3 }, '<')
        .to(body.scale, sq(1.2, .78, .08)).to(body.scale, sq(1, 1, .55, 'elastic.out(1,.4)'));
    },
    cheer() {
      const g = G(); if (!g || reduce) return; st.busy = true;
      g.timeline({ onComplete: () => st.busy = false })
        .to(arms.map(a => a.rotation), { z: i => i ? 2.6 : -2.6, duration: .2, ease: 'back.out(2)' })
        .to(body.scale, sq(1.15, .8, .1, 'power2.in'), '<')
        .to(body.position, { y: 1.1, duration: .32, ease: 'power2.out' }).to(body.rotation, { y: Math.PI * 2, duration: .64, ease: 'power1.inOut' }, '<')
        .to(body.position, { y: 0, duration: .32, ease: 'power2.in' })
        .to(body.scale, sq(1.2, .78, .08)).to(body.scale, sq(1, 1, .5, 'elastic.out(1,.4)'))
        .to(arms.map(a => a.rotation), { z: i => i ? -.5 : .5, duration: .4 }, '-=.3')
        .set(body.rotation, { y: 0 });
      api.blink(true);
    },
    wave() {
      const g = G(); if (!g || reduce) return; const a = arms[1];
      g.timeline().to(a.rotation, { z: 2.4, duration: .2, ease: 'back.out(2)' }).to(a.rotation, { z: 1.8, duration: .14, yoyo: true, repeat: 5, ease: 'sine.inOut' }).to(a.rotation, { z: -.5, duration: .3 });
      g.fromTo(body.rotation, { z: 0 }, { z: .08, duration: .3, yoyo: true, repeat: 3, ease: 'sine.inOut' });
    },
    oops() {
      const g = G(); if (!g || reduce) return;
      g.timeline().to(head.rotation, { z: .25, duration: .15 }).to(head.rotation, { z: -.25, duration: .25, yoyo: true, repeat: 2, ease: 'sine.inOut' }).to(head.rotation, { z: 0, duration: .2 });
      g.to(arms.map(a => a.rotation), { z: i => i ? -1.6 : 1.6, duration: .2, yoyo: true, repeat: 1 });
    },
    leap() {
      const g = G(); if (!g || reduce) return;
      g.timeline().to(feet.map(f => f.position), { z: -.25, y: .02, duration: .12 }).to(feet.map(f => f.scale), { z: 2, duration: .12 }, '<')
        .to(feet.map(f => f.position), { z: .28, y: .08, duration: .35, ease: 'power2.out' }).to(feet.map(f => f.scale), { z: 1.5, duration: .35 }, '<');
      g.timeline().to(arms.map(a => a.rotation), { x: -1.2, duration: .2 }).to(arms.map(a => a.rotation), { x: .6, duration: .25, delay: .2 }).to(arms.map(a => a.rotation), { x: 0, duration: .35 });
    },
    surprised(d = .9) {
      const g = G(); if (!g || reduce) return;
      mouth.visible = false; mouthO.visible = true;
      g.timeline({ onComplete: () => { mouth.visible = true; mouthO.visible = false; } })
        .to(pupils.map(p => p.scale), { x: .6, y: .7, duration: .12 }, 0).to(head.scale, { x: 1.2, y: 1.24, z: 1.2, duration: .15, ease: 'back.out(3)' }, 0)
        .to(lids.map(l => l.rotation), { x: -.4, duration: .12 }, 0)
        .to(pupils.map(p => p.scale), { x: .9, y: 1.05, duration: .3 }, d).to(head.scale, { x: 1.12, y: 1.12, z: 1.12, duration: .3 }, d).to(lids.map(l => l.rotation), { x: i => lids[i].userData.base, duration: .3 }, d);
    },
    wink() {
      const g = G(); if (!g || reduce) return; const l = lids[1];
      g.timeline().to(l.rotation, { x: 2.4, duration: .09 }).to(l.rotation, { x: l.userData.base, duration: .16, delay: .35 });
      g.fromTo(head.rotation, { z: 0 }, { z: -.15, duration: .2, yoyo: true, repeat: 1 });
    },
    happy() {
      const g = G(); if (!g || reduce) return;
      g.timeline().to(lids.map(l => l.rotation), { x: 1.1, duration: .15 }).to(lids.map(l => l.rotation), { x: i => lids[i].userData.base, duration: .3, delay: .6 });
      g.fromTo(head.rotation, { z: -.12 }, { z: .12, duration: .18, yoyo: true, repeat: 3, ease: 'sine.inOut', onComplete: () => head.rotation.z = 0 });
    },
    kwaak() {
      const g0 = G(); if (g0 && !reduce) { st.sacBusy = true; g0.timeline({ onComplete: () => st.sacBusy = false }).to(sac.scale, { x: 1.8, y: 1.5, z: 1.3, duration: .14, ease: 'back.out(3)' }).to(sac.scale, { x: 1, y: .55, z: .5, duration: .3, delay: .12 }); }
      const g = G(); if (!g || reduce) return;
      g.timeline().to(body.scale, sq(1.2, .76, .09)).to(body.scale, sq(.92, 1.14, .14, 'back.out(3)')).to(body.scale, sq(1, 1, .4, 'elastic.out(1,.4)'));
      api.blink();
    }
  };
  return api;
}

// eigen canvasje voor een kikker op een pagina of in de app
export function mount(el, opts = {}) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return null; }
  if (!renderer.getContext()) return null;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const cv = renderer.domElement; cv.style.width = '100%'; cv.style.height = '100%'; cv.style.display = 'block'; cv.style.touchAction = 'manipulation';
  el.innerHTML = ''; el.appendChild(cv);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(32, 1, .1, 50); cam.position.set(0, 1.6, 6.2); cam.lookAt(0, .75, 0);
  scene.add(new THREE.HemisphereLight('#ffffff', '#5a7d86', 1.4));
  const sun = new THREE.DirectionalLight('#fff3dc', 1.6); sun.position.set(3, 5, 4); scene.add(sun);
  const f = build(opts); scene.add(f.root);
  if (opts.pad !== false) {
    const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.absarc(0, 0, 1.25, .4, Math.PI * 2 - .1, false); sh.lineTo(0, 0);
    const pg = new THREE.ExtrudeGeometry(sh, { depth: .1, bevelEnabled: true, bevelSize: .05, bevelThickness: .04, bevelSegments: 2, curveSegments: 40 }); pg.rotateX(-Math.PI / 2);
    const pad = new THREE.Mesh(pg, toon('#17964A')); pad.position.y = -.12; pad.rotation.y = 2.2; scene.add(pad);
    const o = new THREE.Mesh(pg, OUT); o.scale.setScalar(1.03); pad.add(o);
  }
  const size = () => { const w = el.clientWidth || 200, h = el.clientHeight || w; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  new ResizeObserver(size).observe(el); size();
  addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); f.st.look.set(Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 400)), Math.max(-1, Math.min(1, -(e.clientY - (r.top + r.height / 3)) / 400))); }, { passive: true });
  let vis = true; new IntersectionObserver(([e]) => vis = e.isIntersecting).observe(el);
  const clock = new THREE.Clock(); let alive = true;
  const loop = () => { if (!alive) return; requestAnimationFrame(loop); if (!vis) return; f.update(clock.getElapsedTime()); renderer.render(scene, cam); };
  loop();
  if (G() && !reduce) {
    G().from(f.root.position, { y: 3, duration: .9, ease: 'bounce.out' });
    const idle = () => G().delayedCall(2.4 + Math.random() * 3, () => { if (!alive) return; const r = Math.random(); r < .5 ? f.blink(r < .15) : r < .7 ? f.wave() : f.hop(.5); idle(); });
    idle();
  }
  if (opts.interactive !== false) cv.addEventListener('pointerdown', () => { const acts = [f.cheer, f.kwaak, f.wave, () => f.hop()]; acts[Math.floor(Math.random() * acts.length)](); opts.onTap && opts.onTap(); });
  return Object.assign(f, { destroy() { alive = false; renderer.dispose(); el.innerHTML = ''; } });
}

window.Frog3D = { build, mount, THREE };
window.dispatchEvent(new Event('frog3d'));
