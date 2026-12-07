// Toetskikker website: 3D-vijver met springende kikker (Three.js + GSAP)
// de 3D-vijver is vervangen door een rustige hero in de stijl van de app
document.body.classList.remove('no-js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) document.body.classList.add('reduce');
const G = window.gsap;

/* ---------- 3D-vijver ---------- */
const canvas = document.getElementById('pond');
const hero = document.querySelector('.hero');
if (canvas) {
  let renderer = null;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' }); } catch (e) {}
  if (renderer) {
    const MOB = () => innerWidth < 760;
    let DPR = Math.min(devicePixelRatio, MOB() ? 1.5 : 1.75); renderer.setPixelRatio(DPR);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#1290A0');
    scene.fog = new THREE.Fog('#5CC8D2', 15, 34);
    const cam = new THREE.PerspectiveCamera(40, 1, .1, 100);
    cam.position.set(0, 8, 13); cam.lookAt(0, 0, 0);
    scene.add(new THREE.HemisphereLight('#f4fffd', '#0a5560', 1.35));
    const sun = new THREE.DirectionalLight('#fff4d6', 1.7); sun.position.set(5, 10, 6); scene.add(sun);
    const rim = new THREE.DirectionalLight('#c8fbff', 1.1); rim.position.set(-4, 5, -8); scene.add(rim);
    const tex = (draw, w = 128, h = 128) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };

    // water: glad en glanzend, met zwembadlijntjes erop
    const wGeo = MOB() ? new THREE.PlaneGeometry(40, 30, 50, 36) : new THREE.PlaneGeometry(60, 40, 90, 60); wGeo.rotateX(-Math.PI / 2);
    const water = new THREE.Mesh(wGeo, new THREE.MeshStandardMaterial({ color: '#22B3C0', roughness: .45, metalness: .05 }));
    scene.add(water);
    const base = wGeo.attributes.position.array.slice();
    const cTex = tex((g, w) => { g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3; g.lineCap = 'round';
      for (let i = 0; i < 46; i++) { const x = Math.random() * w, y = Math.random() * w, r = 18 + Math.random() * 34; g.beginPath(); for (let k = 0; k <= 7; k++) { const a = k / 7 * Math.PI * 2, rr = r * (.7 + Math.random() * .5); const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr * .8; k ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); } }, 256, 256);
    cTex.wrapS = cTex.wrapT = THREE.RepeatWrapping; cTex.repeat.set(7, 5);
    const caust = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), new THREE.MeshBasicMaterial({ map: cTex, transparent: true, opacity: .028, depthWrite: false, blending: THREE.AdditiveBlending }));
    caust.rotation.x = -Math.PI / 2; caust.position.y = .16; scene.add(caust);

    // lichtvlek onder de kikker
    const glowTex = tex((g, w) => { const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, 'rgba(255,250,210,.85)'); r.addColorStop(1, 'rgba(255,250,210,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); });
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, opacity: .45, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.rotation.x = -Math.PI / 2; glow.position.y = .22; scene.add(glow);

    // bladeren met nerven, lichte rand en twee tinten
    const leafTex = c1 => { const t = tex((g, w) => { const c = w / 2; const r = g.createRadialGradient(c * .8, c * .8, 0, c, c, c); r.addColorStop(0, c1[1]); r.addColorStop(.85, c1[0]); r.addColorStop(1, c1[2]); g.fillStyle = r; g.fillRect(0, 0, w, w);
      g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = 3; for (let k = 0; k < 11; k++) { const a = .5 + k / 11 * (Math.PI * 2 - .6); g.beginPath(); g.moveTo(c, c); g.quadraticCurveTo(c + Math.cos(a + .15) * c * .5, c + Math.sin(a + .15) * c * .5, c + Math.cos(a) * c * .96, c + Math.sin(a) * c * .96); g.stroke(); } }, 256, 256);
      t.repeat.set(.5, .5); t.offset.set(.5, .5); return t; };
    const LEAF = [['#22A858', '#4FDB86', '#8BEFB0'], ['#1B9A4D', '#3DD47A', '#7FE8A6']].map(c => new THREE.MeshStandardMaterial({ map: leafTex(c), roughness: .5 }));
    const pads = [];
    const shape = new THREE.Shape(); shape.moveTo(0, 0); shape.absarc(0, 0, 1, .35, Math.PI * 2 - .05, false); shape.lineTo(0, 0);
    const padGeo = new THREE.ExtrudeGeometry(shape, { depth: .08, bevelEnabled: true, bevelSize: .04, bevelThickness: .03, bevelSegments: 2, curveSegments: 40 });
    padGeo.rotateX(-Math.PI / 2);
    const petal = new THREE.SphereGeometry(.16, 12, 8); const flowers = [];
    const PADS = [[9.2, -2.6, 1.35], [4.9, .4, 2.25], [9.4, 2.9, 1.3], [12.6, .1, 1.05]];
    PADS.forEach(([x, z, s], i) => {
      const m = new THREE.Mesh(padGeo, LEAF[i % 2]);
      m.scale.setScalar(s); m.position.set(x, .05, z); m.rotation.y = (i * 1.7 + 2.6) % 6.28;
      m.userData = { x, z, s, ph: i * .9, dip: 0 }; scene.add(m); pads.push(m);
      if (i % 2 === 0) { const dm = new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), new THREE.MeshStandardMaterial({ color: '#E9FCFF', roughness: .05, metalness: .2, transparent: true, opacity: .9 })); dm.position.set(-.35, .14, .25); dm.scale.set(1 / s, .6 / s, 1 / s); m.add(dm); const dm2 = dm.clone(); dm2.position.set(-.15, .14, .42); dm2.scale.multiplyScalar(.6); m.add(dm2); }
      if (i === 2 || i === 4) {
        const fl = new THREE.Group(); fl.position.set(.5, .14, -.35); fl.scale.setScalar(1.1 / s); m.add(fl); fl.userData.pet = []; flowers.push(fl);
        const pc = i === 2 ? '#FFB3C7' : '#FFFFFF';
        for (let k = 0; k < 8; k++) { const p = new THREE.Mesh(petal, new THREE.MeshStandardMaterial({ color: pc, roughness: .5 })); const a = k / 8 * Math.PI * 2; p.position.set(Math.cos(a) * .17, .08, Math.sin(a) * .17); p.scale.set(.8, 1.4, .5); p.rotation.set(Math.sin(a) * .7, -a, Math.cos(a) * .7); p.userData.a = a; fl.add(p); fl.userData.pet.push(p); }
        const hart = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 8), new THREE.MeshStandardMaterial({ color: '#FFC531' })); hart.position.y = .14; fl.add(hart);
      }
    });

    // riet aan de rechterkant
    const reeds = [];
    const reedMat = new THREE.MeshStandardMaterial({ color: '#1E7F45', roughness: .7 }), catMat = new THREE.MeshStandardMaterial({ color: '#8A5A2B', roughness: .8 });
    [[16.2, -5.2, 3.6], [16.9, -4.6, 4.2], [17.4, -5.6, 3.4]].forEach(([x, z, h], i) => {
      const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
      const st2 = new THREE.Mesh(new THREE.CylinderGeometry(.04, .06, h, 6), reedMat); st2.position.y = h / 2; g.add(st2);
      if (i % 2 === 0) { const ct = new THREE.Mesh(new THREE.CapsuleGeometry(.11, .5, 4, 8), catMat); ct.position.y = h - .2; g.add(ct); }
      const lf = new THREE.Mesh(new THREE.ConeGeometry(.08, h * .8, 4), reedMat); lf.position.set(.15, h * .4, 0); lf.rotation.z = -.2; g.add(lf);
      g.userData.ph = i; reeds.push(g);
    });

    // de kikker
    const F = build({ color: '#3DD47A', acc: 'pet' });
    let lookHold = 0;
    const frog = new THREE.Group(); frog.add(F.root); const body = F.body;
    frog.scale.setScalar(1.55);
    scene.add(frog);

    // kringen en druppels
    const rings = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(.9, 1, 48), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = .12; scene.add(m); return m; });
    let ri = 0;
    const ripple = (x, z, s = 2.6) => { if (!G) return; const ring = rings[ri++ % rings.length]; ring.position.x = x; ring.position.z = z; G.fromTo(ring.scale, { x: .4, y: .4, z: .4 }, { x: s, y: s, z: s, duration: 1, ease: 'power2.out' }); G.fromTo(ring.material, { opacity: .6 }, { opacity: 0, duration: 1, ease: 'power2.out' }); };
    const dropGeo = new THREE.SphereGeometry(.07, 8, 6), dropMat = new THREE.MeshBasicMaterial({ color: '#E8FBFF', transparent: true });
    const drops = (x, z, n = 9, h = 1.3) => { if (!G || reduce) return; for (let k = 0; k < n; k++) { const d = new THREE.Mesh(dropGeo, dropMat.clone()); d.position.set(x, .2, z); scene.add(d); const a = k / n * Math.PI * 2 + Math.random() * .4, r = .8 + Math.random() * .7; G.timeline({ onComplete: () => { scene.remove(d); d.material.dispose(); } }).to(d.position, { x: x + Math.cos(a) * r, z: z + Math.sin(a) * r, duration: .55, ease: 'none' }, 0).to(d.position, { y: h * (.6 + Math.random() * .5), duration: .26, ease: 'power2.out' }, 0).to(d.position, { y: .1, duration: .29, ease: 'power2.in' }, .26).to(d.material, { opacity: 0, duration: .15 }, .42); } };

    // geluidjes, pas na een tik van de bezoeker
    let AC = null, sound = false;
    const note = (f, d, tt = 0, type = 'triangle', v = .06, f2) => { if (!sound) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), gg = AC.createGain(), n = AC.currentTime + tt; o.type = type; o.frequency.setValueAtTime(f, n); if (f2) o.frequency.exponentialRampToValueAtTime(f2, n + d); gg.gain.setValueAtTime(.0001, n); gg.gain.exponentialRampToValueAtTime(v, n + .01); gg.gain.exponentialRampToValueAtTime(.0001, n + d); o.connect(gg).connect(AC.destination); o.start(n); o.stop(n + d + .02); } catch (e) {} };
    const sPop = () => { note(700, .07, 0, 'sine', .06, 1300); note(1320, .12, .06, 'triangle', .04); };
    const sKwaak = () => { note(180, .09, 0, 'sawtooth', .03, 140); note(150, .12, .1, 'sawtooth', .03, 110); };
    const sPlons = () => note(500, .25, 0, 'sine', .04, 120);

    // bubbels met oefenstof, altijd voor de kikker
    const LABELS = ['7×8', '½', 'dt', '%', '¾', '3,5', 'd/t', '12:4', '?', 'Aa'];
    const COLORS = ['#FFC531', '#FFFFFF', '#FF8A5B', '#7EC8FF', '#B9F5C9'];
    const bubTex = (txt, c) => tex((g, w) => { g.fillStyle = c; g.beginPath(); g.arc(w / 2, w / 2, w / 2 - 6, 0, Math.PI * 2); g.fill(); g.lineWidth = 6; g.strokeStyle = '#0E2A33'; g.stroke(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(w * .34, w * .3, w * .14, w * .07, -.6, 0, Math.PI * 2); g.fill(); g.fillStyle = '#0E2A33'; g.font = `800 ${txt.length > 3 ? 44 : 58}px "Baloo 2", Nunito, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, w / 2 + 4); }, 160, 160);
    const bubbles = []; let li = 0;
    const pv = new THREE.Vector3(), fv = new THREE.Vector3();
    const place = b => {
      const fx = frog.position.x, fz = frog.position.z, mobile = innerWidth < 760;
      fv.set(fx, 2.1, fz).project(cam);
      let x, z, y, ok = false, tries = 0;
      while (!ok && tries++ < 40) {
        const side = Math.random() < (mobile ? .5 : .7) ? 1 : -1;
        x = fx + side * ((mobile ? 2.1 : 2.6) + Math.random() * 1.3); z = fz - .8 + Math.random() * 1.8; y = 1.9 + Math.random() * 1.3;
        pv.set(x, y, z).project(cam);
        const face = Math.abs(pv.x - fv.x) > (mobile ? .34 : .17) || pv.y - fv.y > .42;
        const free = !bubbles.some(o => o !== b && o.userData.alive && Math.hypot(o.position.x - x, o.position.y - y, o.position.z - z) < 2.3);
        const inText = !mobile && x < 3.4;
        ok = face && free && !inText && (mobile || pv.x > .34) && Math.abs(pv.x) < (mobile ? .62 : .86) && pv.y < (mobile ? .7 : .82) && pv.y > -.6;
      }
      b.position.set(x, y, z); b.userData.y0 = y;
    };
    const spawn = b => {
      const txt = LABELS[li++ % LABELS.length];
      if (b.material.map) b.material.map.dispose();
      b.material.map = bubTex(txt, COLORS[li % COLORS.length]); b.material.needsUpdate = true;
      place(b); b.userData.alive = true;
      if (G && !reduce) G.fromTo(b.scale, { x: .01, y: .01 }, { x: .9, y: .9, duration: .5, ease: 'back.out(2.5)' }); else b.scale.set(.9, .9, 1);
    };
    for (let i = 0; i < 3; i++) { const b = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false })); b.userData.ph = i * 1.7; scene.add(b); bubbles.push(b); }

    // tong met bolletje en sterretjes
    const tongue = new THREE.Group(); scene.add(tongue); tongue.visible = false;
    const tMat = new THREE.MeshToonMaterial({ color: '#FF6F91' });
    const tStem = new THREE.Mesh(new THREE.CylinderGeometry(.055, .07, 1, 10), tMat); tStem.geometry.translate(0, .5, 0); tongue.add(tStem);
    const tTip = new THREE.Mesh(new THREE.SphereGeometry(.15, 14, 10), tMat); tongue.add(tTip);
    const starTex = tex((g, w) => { g.fillStyle = '#fff'; g.beginPath(); const c = w / 2; for (let k = 0; k < 10; k++) { const r = k % 2 ? c * .42 : c; const a = k / 10 * Math.PI * 2 - Math.PI / 2; g.lineTo(c + Math.cos(a) * r, c + Math.sin(a) * r); } g.fill(); }, 64, 64);
    const burst = pos => { if (!G || reduce) return; for (let k = 0; k < 7; k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTex, color: k % 2 ? '#FFC531' : '#FFFFFF', transparent: true, depthWrite: false })); s.position.copy(pos); s.scale.setScalar(.3); scene.add(s); const a = k / 7 * Math.PI * 2; G.to(s.position, { x: pos.x + Math.cos(a) * 1, y: pos.y + Math.sin(a) * 1, duration: .5, ease: 'power2.out' }); G.to(s.material, { rotation: 2, opacity: 0, duration: .5, delay: .1, onComplete: () => { scene.remove(s); s.material.dispose(); } }); } };

    // libelle die rondvliegt
    const dfly = new THREE.Group(); scene.add(dfly);
    const dBody = new THREE.Mesh(new THREE.CapsuleGeometry(.05, .6, 4, 8), new THREE.MeshStandardMaterial({ color: '#2B7DE9', roughness: .3, metalness: .3 })); dBody.rotation.z = Math.PI / 2; dfly.add(dBody);
    const dHead = new THREE.Mesh(new THREE.SphereGeometry(.08, 10, 8), new THREE.MeshStandardMaterial({ color: '#1A5FBF' })); dHead.position.x = .36; dfly.add(dHead);
    const wingMat = new THREE.MeshBasicMaterial({ color: '#E6F7FF', transparent: true, opacity: .6, side: THREE.DoubleSide, depthWrite: false });
    const wings = [];
    [[.12, 1], [.12, -1], [-.02, 1], [-.02, -1]].forEach(([x, s]) => { const w = new THREE.Mesh(new THREE.PlaneGeometry(.18, .55), wingMat); w.geometry.translate(0, .28, 0); w.position.set(x, .02, 0); w.rotation.x = s * 1.45; w.userData.s = s; dfly.add(w); wings.push(w); });
    dfly.scale.setScalar(1.3); dfly.visible = false;
    const dPath = { t: 0, on: false };
    const flyDragon = () => { if (!G || reduce) return; dfly.visible = true; dPath.on = true; dPath.tw = G.fromTo(dPath, { t: 0 }, { t: 1, duration: 9, ease: 'none', onComplete: () => { dfly.visible = false; dPath.on = false; G.delayedCall(6 + Math.random() * 6, flyDragon); } }); };

    // visje dat af en toe springt
    const fish = new THREE.Group(); scene.add(fish); fish.visible = false;
    const fMat = new THREE.MeshToonMaterial({ color: '#FF8A3D' });
    const fBody = new THREE.Mesh(new THREE.SphereGeometry(.22, 16, 12), fMat); fBody.scale.set(1.6, .9, .7); fish.add(fBody);
    const fTail = new THREE.Mesh(new THREE.ConeGeometry(.18, .3, 4), fMat); fTail.rotation.z = Math.PI / 2; fTail.position.x = -.42; fish.add(fTail);
    const fEye = new THREE.Mesh(new THREE.SphereGeometry(.04, 8, 6), new THREE.MeshBasicMaterial({ color: '#0E2A33' })); fEye.position.set(.2, .06, .14); fish.add(fEye);
    const jumpFish = () => {
      if (!G || reduce) return;
      const x = MOB() ? frog.position.x + (Math.random() < .5 ? -2.5 : 2.5) : 6 + Math.random() * 6, z = MOB() ? frog.position.z - 1.5 - Math.random() : -1 - Math.random() * 3, dir = Math.random() < .5 ? 1 : -1;
      fish.visible = true; fish.position.set(x, -.3, z); if (!busy) setTimeout(() => F.surprised(), 250); fish.rotation.set(0, dir > 0 ? 0 : Math.PI, .9 * dir);
      ripple(x, z, 1.6); drops(x, z, 6, .9); sPlons();
      G.timeline({ onComplete: () => { fish.visible = false; ripple(x + dir * 1.6, z, 1.6); drops(x + dir * 1.6, z, 6, .8); G.delayedCall(7 + Math.random() * 6, jumpFish); } })
        .to(fish.position, { x: x + dir * 1.6, duration: .9, ease: 'none' }, 0)
        .to(fish.position, { y: 1.5, duration: .45, ease: 'power2.out' }, 0).to(fish.position, { y: -.3, duration: .45, ease: 'power2.in' }, .45)
        .to(fish.rotation, { z: -.9 * dir, duration: .9, ease: 'none' }, 0);
    };


    // waterjuffers: twee kleine die om elkaar heen dansen
    const mkDamsel = c => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CapsuleGeometry(.025, .4, 4, 6), new THREE.MeshStandardMaterial({ color: c, roughness: .3, metalness: .4 })); b.rotation.z = Math.PI / 2; g.add(b); const w = []; [[.06, 1], [.06, -1], [-.04, 1], [-.04, -1]].forEach(([x, s]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.1, .32), wingMat); m.geometry.translate(0, .16, 0); m.position.set(x, .01, 0); m.rotation.x = s * 1.45; m.userData.s = s; g.add(m); w.push(m); }); g.userData.w = w; scene.add(g); return g; };
    const damsels = [mkDamsel('#E83E5C'), mkDamsel('#22C7D6')];
    // schaatsenrijders: glijden met kleine kringetjes
    const striders = [];
    for (let i = 0; i < 3; i++) { const g = new THREE.Group(); const bd = new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), new THREE.MeshBasicMaterial({ color: '#173A44' })); bd.scale.set(1.8, .6, .8); g.add(bd); const lm = new THREE.LineBasicMaterial({ color: '#173A44' }); [[.18, .2], [.18, -.2], [-.2, .24], [-.2, -.24]].forEach(([x, z]) => { g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(x, -.03, z)]), lm)); }); g.position.set(3 + i * 2.5, .14, 2 - i * 1.6); g.userData.home = g.position.clone(); scene.add(g); striders.push(g); }
    const zip = (g, far) => { if (!G || reduce || g.userData.busy) return; g.userData.busy = true; const a = Math.random() * Math.PI * 2, r = far ? 2.2 : .7 + Math.random() * .8, h = g.userData.home; let x = g.position.x + Math.cos(a) * r, z = g.position.z + Math.sin(a) * r; if (Math.hypot(x - h.x, z - h.z) > 2.5) { x = h.x; z = h.z; } g.rotation.y = -a; G.to(g.position, { x, z, duration: far ? .35 : .5, ease: 'power3.out', onComplete: () => { g.userData.busy = false; ripple(x, z, .5); } }); };
    // visschaduwen onder het water
    const shadowMat = new THREE.MeshBasicMaterial({ color: '#0A4F5A', transparent: true, opacity: .32, depthWrite: false });
    const fishShadows = [0, 1].map(i => { const m = new THREE.Mesh(new THREE.CircleGeometry(.3, 16), shadowMat); m.scale.set(1.8, .7, 1); m.rotation.x = -Math.PI / 2; m.position.y = .03; m.userData = { cx: 6 + i * 2.5, cz: -1 + i * 2, r: 1.6 + i * .6, sp: .25 + i * .1, ph: i * 2 }; scene.add(m); return m; });
    // tijd van de dag: avond en nacht krijgen een warme gloed en vuurvliegjes
    const hr = new Date().getHours(), evening = hr >= 18 && hr < 22, night = hr >= 22 || hr < 6, morning = hr >= 6 && hr < 10;
    if (evening || night) { scene.background = new THREE.Color(night ? '#0B3F57' : '#126F86'); scene.fog.color.set(night ? '#1F5D77' : '#E79A6E'); sun.color.set(night ? '#9EC3FF' : '#FFB070'); sun.intensity = night ? .8 : 1.4; water.material.color.set(night ? '#16708A' : '#1E9AAE'); }
    else if (morning) { sun.color.set('#FFF7E6'); scene.fog.color.set('#9FE0E6'); }
    const flies = [];
    if (evening || night) { const fTex = tex((g, w) => { const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, 'rgba(255,240,140,1)'); r.addColorStop(.3, 'rgba(255,220,90,.6)'); r.addColorStop(1, 'rgba(255,220,90,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); }, 64, 64);
      for (let i = 0; i < 18; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: fTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); s.scale.setScalar(.45); s.userData = { x: 1 + Math.random() * 12, y: .8 + Math.random() * 2.6, z: -4 + Math.random() * 8, ph: Math.random() * 6, sp: .3 + Math.random() * .5 }; scene.add(s); flies.push(s); } }
    let onPad = pads[1]; const st = { yOff: 0 };
    frog.position.set(onPad.userData.x, 0, onPad.userData.z);
    let busy = false;
    bubbles.forEach((b, i) => setTimeout(() => spawn(b), 900 + i * 350));
    const mouthPos = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    const clampY = a => Math.max(-.8, Math.min(.8, a));
    function catchBubble(b) {
      if (!G || reduce || busy || !b.userData.alive) return false;
      busy = true; F.st.busy = true; b.userData.alive = false;
      const target = b.position.clone();
      const dx = target.x - frog.position.x, dz = target.z - frog.position.z;
      G.timeline({ onComplete: () => { busy = false; F.st.busy = false; setTimeout(() => spawn(b), 1300); } })
        .to(frog.rotation, { y: clampY(Math.atan2(dx, dz)), duration: .22, ease: 'power2.out' })
        .to(body.scale, { x: 1.06, y: .92, z: 1.06, duration: .12 })
        .call(() => {
          F.mouth.getWorldPosition(mouthPos);
          const dir = target.clone().sub(mouthPos), len = dir.length();
          tongue.position.copy(mouthPos); tongue.quaternion.setFromUnitVectors(up, dir.normalize()); tongue.visible = true;
          tStem.scale.set(1, .01, 1); tTip.position.set(0, 0, 0);
          G.timeline()
            .to(tStem.scale, { y: len, duration: .16, ease: 'power2.out' }).to(tTip.position, { y: len, duration: .16, ease: 'power2.out' }, '<')
            .call(() => { sPop(); burst(target); })
            .to({}, { duration: .06 })
            .to(tStem.scale, { y: .01, duration: .18, ease: 'power2.in' }).to(tTip.position, { y: 0, duration: .18, ease: 'power2.in' }, '<')
            .to(b.position, { x: mouthPos.x, y: mouthPos.y, z: mouthPos.z, duration: .18, ease: 'power2.in' }, '<')
            .to(b.scale, { x: .01, y: .01, duration: .18 }, '<').call(() => { tongue.visible = false; });
        })
        .to(body.scale, { x: 1, y: 1, z: 1, duration: .3, ease: 'elastic.out(1,.5)' }, '+=.45')
        .call(() => (Math.random() < .5 ? F.kwaak() : F.happy()), null, '<')
        .to(frog.rotation, { y: 0, duration: .45, ease: 'power2.inOut' }, '+=.25');
      return true;
    }
    const canUse = p => { const mobile = innerWidth < 760; const dz = p.userData.z - onPad.userData.z; return p !== onPad && dz > -2.5 && (mobile ? Math.hypot(p.userData.x - onPad.userData.x, p.userData.z - onPad.userData.z) < 4.5 : (p.userData.x > 3 && p.userData.z < 2.2)) && Math.abs(p.userData.z) < 4.5 && p.userData.x < 11; };
    function hop() {
      if (!G || reduce || busy) return;
      const d = p => Math.hypot(p.userData.x - onPad.userData.x, p.userData.z - onPad.userData.z);
      const options = pads.filter(canUse).sort((a, b) => d(a) - d(b)).slice(0, 2);
      const to = options[Math.floor(Math.random() * options.length)]; if (!to) return;
      busy = true; F.st.busy = true;
      const dx = to.userData.x - frog.position.x, dz = to.userData.z - frog.position.z;
      G.timeline({ onComplete: () => { busy = false; F.st.busy = false; onPad = to; G.to(frog.rotation, { y: 0, duration: .4 }); } })
        .to(frog.rotation, { y: clampY(Math.atan2(dx, Math.max(.3, dz))), duration: .25, ease: 'power2.inOut' })
        .to(body.scale, { x: 1.15, y: .72, z: 1.15, duration: .14, ease: 'power2.in' })
        .call(() => F.leap())
        .addLabel('jump')
        .to(frog.position, { x: to.userData.x, z: to.userData.z, duration: .62, ease: 'none' }, 'jump')
        .to(st, { yOff: 2.1, duration: .31, ease: 'power2.out' }, 'jump')
        .to(st, { yOff: 0, duration: .31, ease: 'power2.in' }, 'jump+=0.31')
        .to(body.scale, { x: .9, y: 1.18, z: .9, duration: .2, ease: 'power2.out' }, 'jump')
        .to(body.scale, { x: 1, y: 1, z: 1, duration: .2 }, 'jump+=0.3')
        .call(() => { ripple(to.userData.x, to.userData.z); drops(to.userData.x, to.userData.z); to.userData.dip = 1; G.to(to.userData, { dip: 0, duration: .8, ease: 'elastic.out(1,.35)' }); pads.forEach(n => { if (n === to) return; const dx = n.position.x - to.position.x, dz = n.position.z - to.position.z, d = Math.hypot(dx, dz); if (d < 4.2) { n.userData.dip = .35; G.to(n.userData, { dip: 0, duration: 1, ease: 'elastic.out(1,.4)' }); G.fromTo(n.position, { x: n.userData.x + dx / d * .25, z: n.userData.z + dz / d * .25 }, { x: n.userData.x, z: n.userData.z, duration: 1.4, ease: 'elastic.out(1,.5)' }); } }); }, null, 'jump+=0.62')
        .to(body.scale, { x: 1.18, y: .78, z: 1.18, duration: .08 }, 'jump+=0.62')
        .to(body.scale, { x: 1, y: 1, z: 1, duration: .5, ease: 'elastic.out(1,.4)' });
    }
    if (G && !reduce) {
      G.from(frog.position, { y: 6, duration: 1, ease: 'bounce.out', delay: .4, onComplete: () => { ripple(frog.position.x, frog.position.z); drops(frog.position.x, frog.position.z); } });
      const loop = () => G.delayedCall(2.6 + Math.random() * 1.6, () => {
        const live = bubbles.filter(b => b.userData.alive);
        if (live.length && Math.random() < .65) { const near = live.sort((a, b) => a.position.distanceTo(frog.position) - b.position.distanceTo(frog.position))[0]; catchBubble(near); }
        else { const r = Math.random(); if (r < .35) { F.st.look.set(0, .2); lookHold = performance.now() + 2200; F.wave(); } else if (r < .62) F.happy(); else if (r < .85) F.kwaak(); else F.wink(); }
        loop();
      });
      G.delayedCall(2.2, loop);
      const loopBlink = () => G.delayedCall(2.5 + Math.random() * 3.5, () => { F.blink(Math.random() < .25); loopBlink(); });
      loopBlink();
      G.delayedCall(4, flyDragon); G.delayedCall(6, jumpFish);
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
      if (ray.intersectObject(fish, true).length && fish.visible) { sPlons(); return; }
      if (dfly.visible && ray.intersectObject(dfly, true).length) { if (dPath.tw) dPath.tw.timeScale(4); F.surprised(); note(1200, .2, 0, 'sine', .03, 2400); return; }
      const fh = ray.intersectObjects(flowers, true)[0]; if (fh) { let f = fh.object; while (f && !flowers.includes(f)) f = f.parent; if (f && G) { G.fromTo(f.rotation, { y: 0 }, { y: Math.PI * 2, duration: .8, ease: 'back.out(1.5)' }); G.fromTo(f.scale, { x: f.scale.x * 1.3, y: f.scale.y * 1.3, z: f.scale.z * 1.3 }, { x: f.scale.x, y: f.scale.y, z: f.scale.z, duration: .6, ease: 'elastic.out(1,.4)' }); burst(fh.point); F.happy(); note(880, .1, 0, 'triangle', .04); note(1320, .16, .08, 'triangle', .04); } return; }
      const sh = ray.intersectObjects(striders, true)[0]; if (sh) { let g = sh.object; while (g && !striders.includes(g)) g = g.parent; if (g) { zip(g, true); note(1500, .06, 0, 'sine', .03); } return; }
      if (!ray.intersectObject(frog, true).length) { const hit = ray.intersectObject(water)[0]; if (hit) { ripple(hit.point.x, hit.point.z, 1.4); sPlons(); } return; }
      if (!busy) [F.cheer, F.kwaak, F.wave, F.wink][Math.floor(Math.random() * 4)]();
      sKwaak(); ripple(frog.position.x, frog.position.z); bubble(r, 'Kwaak!');
    });
    hero.addEventListener('pointermove', e => { setNdc(e); hero.style.cursor = (ray.intersectObject(frog, true).length || ray.intersectObjects(bubbles).length) ? 'pointer' : ''; });
    try { if (!sessionStorage.getItem('tk-hint') && !reduce) setTimeout(() => { sessionStorage.setItem('tk-hint', 1); bubble(canvas.getBoundingClientRect(), 'Tik op mij!'); }, 3200); } catch (e) {}

    let lookY = 0; const tgt = new THREE.Vector3(5, 0, .3);
    let lastW = 0, lastH = 0;
    const resize = () => { const w = canvas.clientWidth, h = canvas.clientHeight; lastW = w; lastH = h; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; frog.scale.setScalar(w < 760 ? 1.25 : 1.35); cam.fov = w < 760 ? 34 : 40; cam.updateProjectionMatrix(); };
    new ResizeObserver(resize).observe(canvas); resize();
    if (MOB()) { tgt.set(frog.position.x, 0, frog.position.z); cam.position.set(tgt.x, 5.6, tgt.z + 7.4); }
    let mx = 0, my = 0, lastMove = 0; addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; lastMove = performance.now(); }, { passive: true });
    let visible = true; new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(canvas);
    const clock = new THREE.Clock(), v3 = new THREE.Vector3();
    let slow = 0, frames = 0, acc = 0, last = performance.now();
    const frame = () => {
      requestAnimationFrame(frame); if (!visible || document.hidden) return;
      const now = performance.now(), dt = now - last; last = now;
      // te traag? dan rustiger tekenen
      if (frames < 120) { frames++; acc += dt; if (frames === 120 && acc / 120 > 28 && DPR > 1) { DPR = 1; renderer.setPixelRatio(1); resize(); } }
      const t = reduce ? 0 : clock.getElapsedTime();
      const p = wGeo.attributes.position.array;
      for (let i = 0; i < p.length; i += 3) { const x = base[i], z = base[i + 2]; p[i + 1] = Math.sin(x * .45 + t * .9) * .1 + Math.cos(z * .5 + t * .7) * .08; }
      wGeo.attributes.position.needsUpdate = true; wGeo.computeVertexNormals();
      cTex.offset.set(t * .012, t * .008);
      pads.forEach(m => { const u = m.userData; m.position.y = .06 + Math.sin(t * 1.2 + u.ph) * .05 - u.dip * .12; m.rotation.z = Math.sin(t + u.ph) * .03; m.rotation.x = Math.cos(t * .8 + u.ph) * .03; });
      reeds.forEach(r => { r.rotation.z = Math.sin(t * 1.1 + r.userData.ph) * .05; r.rotation.x = Math.cos(t * .9 + r.userData.ph) * .03; });
      bubbles.forEach(b => { if (b.userData.alive) b.position.y = b.userData.y0 + Math.sin(t * 1.4 + b.userData.ph) * .15; });
      const dcx = MOB() ? frog.position.x + 2 : 11.5, dcz = MOB() ? frog.position.z - 1.5 : -2.4;
      damsels.forEach((d, i) => { const a = t * (1.6 + i * .3) + i * Math.PI; d.position.set(dcx + Math.cos(a) * (.9 + Math.sin(t * .8) * .3), 1.6 + Math.sin(t * 2.3 + i) * .35, dcz + Math.sin(a) * .7); d.rotation.y = -a + (i ? Math.PI : 0); d.userData.w.forEach(w => { w.rotation.x = w.userData.s * (1.45 + Math.sin(t * 70 + i) * .5); }); });
      if (!reduce && Math.random() < .012) zip(striders[Math.floor(Math.random() * striders.length)]);
      fishShadows.forEach(m => { const u = m.userData, a = t * u.sp + u.ph; m.position.x = u.cx + Math.cos(a) * u.r; m.position.z = u.cz + Math.sin(a) * u.r * .6; m.rotation.z = -a - Math.PI / 2; });
      flies.forEach(f => { const u = f.userData; f.position.set(u.x + Math.sin(t * u.sp + u.ph) * .8, u.y + Math.sin(t * u.sp * 1.7 + u.ph) * .3, u.z + Math.cos(t * u.sp + u.ph) * .6); f.material.opacity = .3 + Math.max(0, Math.sin(t * 2 + u.ph * 3)) * .7; });
      flowers.forEach((f, i) => { const open = .55 + Math.sin(t * .35 + i * 2) * .35; f.userData.pet.forEach(p => { const a = p.userData.a; p.rotation.x = Math.sin(a) * open; p.rotation.z = Math.cos(a) * open; }); });
      if (dPath.on) {
        const k = dPath.t, x = MOB() ? frog.position.x + 4 - k * 8 : 14.5 - k * 10, z = (MOB() ? frog.position.z - 1 : -2.5) + Math.sin(k * 7) * 1.8, y = 2.6 + Math.sin(k * 11) * .6;
        dfly.position.set(x, y, z); dfly.rotation.y = Math.PI + Math.cos(k * 7) * .4;
        wings.forEach(w => { w.rotation.x = w.userData.s * (1.45 + Math.sin(t * 60) * .5); });
        // de kikker volgt de libelle met zijn ogen
        if (!busy && performance.now() > lookHold) { v3.copy(dfly.position).sub(frog.position); F.st.look.set(Math.max(-1, Math.min(1, v3.x / 5)), Math.max(-1, Math.min(1, (v3.y - 2) / 4))); }
      } else if (now - lastMove < 2500) F.st.look.set(mx * 2, -my * 2);
      else F.st.look.set(Math.sin(t * .55) * .8 + Math.sin(t * 1.3) * .2, Math.sin(t * .37) * .4);
      frog.position.y = onPad.position.y + .1 + st.yOff;
      glow.position.x += (frog.position.x - glow.position.x) * .05; glow.position.z += (frog.position.z - glow.position.z) * .05;
      F.update(t);
      if (MOB()) { tgt.x += (frog.position.x - tgt.x) * .05; tgt.z += (frog.position.z - tgt.z) * .05; cam.position.x += (tgt.x - cam.position.x) * .05; cam.position.y += (5.6 - cam.position.y) * .05; cam.position.z += (tgt.z + 7.4 - cam.position.z) * .05; cam.lookAt(tgt.x, .9, tgt.z - .4); }
      else { cam.position.x += (mx * 1.4 - cam.position.x) * .03; cam.position.y += (8 - my * 1 - cam.position.y) * .03; cam.position.z += (13 - cam.position.z) * .05; cam.lookAt(0, 0, 0); }
      renderer.render(scene, cam);
      if (frames === 4) canvas.classList.add('live');
      if (canvas.clientWidth !== lastW || canvas.clientHeight !== lastH) resize();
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

/* ---------- echte reviews (alleen goedgekeurd, aan/uit en drempel in beheer) ---------- */
(async () => {
  try {
    const call = n => fetch('https://kkigybjlqkebbcwziqae.supabase.co/rest/v1/rpc/' + n, { method: 'POST', headers: { apikey: 'sb_publishable_WAt4lMh8TB8kU1tTePtjLg_LMV0SvIM', 'Content-Type': 'application/json' }, body: '{}' }).then(r => r.ok ? r.json() : null);
    const [list, st] = await Promise.all([call('sprong_public_reviews'), call('sprong_public_review_stats').catch(() => null)]);
    const min = st && st.min ? st.min : 3;
    if (!Array.isArray(list) || !list.length || list.length < Math.min(min, 3) || (st && (st.tonen === false || st.n < min))) return;
    const box = document.getElementById('revs');
    list.forEach(v => {
      const d = document.createElement('div'); d.className = 'rev';
      const s = document.createElement('div'); s.className = 'st'; s.textContent = '★'.repeat(v.stars) + '☆'.repeat(5 - v.stars); s.setAttribute('aria-label', v.stars + ' van 5 sterren');
      d.append(s);
      if (v.text) { const p = document.createElement('p'); p.textContent = v.text; d.append(p); }
      if (Array.isArray(v.chips) && v.chips.length) { const c = document.createElement('p'); c.style.cssText = 'font-size:13px;color:var(--soft);margin:4px 0'; c.textContent = v.chips.join(' · '); d.append(c); }
      const m = document.createElement('small'); m.textContent = (v.name || (v.rol === 'leraar' ? 'Leraar' : 'Ouder')) + ' · ' + new Date(v.date).toLocaleDateString('nl-NL', { month: 'long', year: 'numeric' });
      d.append(m); box.append(d);
    });
    document.getElementById('reviews').hidden = false;
    const n = st && st.n ? st.n : list.length, avg = st && st.avg != null ? +st.avg : list.reduce((a, v) => a + v.stars, 0) / list.length;
    const tr = document.querySelector('.hero .trust');
    if (tr) { const sp = document.createElement('span'); sp.textContent = avg.toFixed(1).replace('.', ',') + ' van 5 uit ' + n + ' reviews van ouders en leraren'; tr.prepend(sp); }
  } catch (e) {}
})();

/* ---------- vaste startknop op mobiel ---------- */
{
  const st = document.getElementById('stick'), heroEl = document.querySelector('.demo') || document.querySelector('.hero'), pr = document.getElementById('prijzen');
  if (st && heroEl) {
    let pastHero = false, atPrice = false;
    const upd = () => { const on = pastHero && !atPrice; st.classList.toggle('on', on); st.setAttribute('aria-hidden', !on); st.querySelector('a').tabIndex = on ? 0 : -1; };
    new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; upd(); }).observe(heroEl);
    if (pr) new IntersectionObserver(([e]) => { atPrice = e.isIntersecting; upd(); }, { rootMargin: '0px 0px -30% 0px' }).observe(pr);
    const ft = document.querySelector('footer'); if (ft) new IntersectionObserver(([e]) => { if (e.isIntersecting) { atPrice = true; upd(); } else if (pr && pr.getBoundingClientRect().top > innerHeight) { atPrice = false; upd(); } }).observe(ft);
  }
}


/* ---------- eigen groeicijfers: pas zichtbaar bij genoeg kinderen ---------- */
(async () => {
  try {
    const r = await fetch('https://kkigybjlqkebbcwziqae.supabase.co/rest/v1/rpc/sprong_public_growth', { method: 'POST', headers: { apikey: 'sb_publishable_WAt4lMh8TB8kU1tTePtjLg_LMV0SvIM', 'Content-Type': 'application/json' }, body: '{}' });
    if (!r.ok) return; const g = await r.json();
    if (!g || g.n < 30 || g.later <= g.start || g.vooruit < 50) return;
    const sec = document.getElementById('bewijs'); if (!sec) return;
    document.getElementById('bewPct').textContent = g.vooruit + '%';
    document.getElementById('bewKop').textContent = 'gaat vooruit binnen vier weken';
    document.getElementById('bewTxt').textContent = 'Van de ' + g.n + ' kinderen die minstens vier weken oefenden, had ' + g.vooruit + '% daarna meer vragen goed. Gemiddeld ging het van ' + g.start + '% naar ' + g.later + '% goed, terwijl de vragen moeilijker werden.';
    sec.hidden = false;
  } catch (e) {}
})();
