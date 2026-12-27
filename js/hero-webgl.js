// Hero — the same curved gallery corridor as hero-hall.js, rendered in WebGL.
// Smooth curved walls, lit emissive screens under warm picture lights, a
// polished reflective floor, soft bloom and fog. Falls back to the CSS hall
// when WebGL is unavailable or the visitor prefers reduced motion.
import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const root = document.getElementById('hero-gallery');

function fallback() {
  if (root && typeof window.initHeroHall === 'function') window.initHeroHall();
}

const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!root || reduce) {
  fallback();
} else {
  try {
    main();
  } catch (e) {
    console.warn('WebGL hero unavailable, using CSS hall', e);
    fallback();
  }
}

function main() {
  const W = 16 / 9, M = 480 / 1024;
  const works = [
    { src: 'assets/hero/revel-fleet.webp', ar: W, label: 'Revel' },
    { src: 'assets/hero/revel-detail.webp', ar: W, label: 'Revel' },
    { src: 'assets/hero/sk-projects.webp', ar: W, label: 'Screenkey' },
    { src: 'assets/hero/sk-grid.webp', ar: W, label: 'Screenkey' },
    { src: 'assets/hero/sk-sharing.webp', ar: W, label: 'Screenkey' },
    { src: 'assets/hero/sk-mobile.webp', ar: M, label: 'Screenkey' },
    { src: 'assets/hero/kino-web.webp', ar: W, label: 'KINO' },
    { src: 'assets/hero/kino-hub.webp', ar: M, label: 'KINO' },
    { src: 'assets/hero/kino-discover.webp', ar: M, label: 'KINO' },
    { src: 'assets/hero/kino-watch.webp', ar: M, label: 'KINO' },
    { src: 'assets/hero/kino-ai.webp', ar: M, label: 'KINO' },
    { src: 'assets/hero/odk-home.webp', ar: 1200 / 670, label: 'Ondemand Korea' },
    { src: 'assets/hero/odk-detail.webp', ar: W, label: 'Ondemand Korea' },
    { src: 'assets/hero/odk-mobile.webp', ar: 480 / 1039, label: 'Ondemand Korea' },
    { src: 'assets/hero/odk-mobile-detail.webp', ar: 480 / 1039, label: 'Ondemand Korea' }
  ];
  const phones = works.filter(w => w.ar < 1);

  // ---------- renderer ----------
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', alpha: false });
  const gl = renderer.getContext();
  if (!gl) throw new Error('no WebGL context');
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = false;
  renderer.domElement.className = 'hall-canvas';
  root.insertBefore(renderer.domElement, root.firstChild);
  root.classList.add('is-webgl');
  const scrim = document.createElement('div');
  scrim.className = 'hall-scrim-gl';
  root.appendChild(scrim);

  // ---------- scene ----------
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a0908);
  scene.fog = new THREE.FogExp2(0x0d0b09, 0.06);

  const Ro = 9.0, Ri = 5.6, Rc = 7.2, H = 4.3, EYE = 1.62;
  const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 60);

  const texLoader = new THREE.TextureLoader();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  // walls: smooth cylinders seen from inside (outer) and outside (inner)
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x2b2621, roughness: 0.92, metalness: 0.0, side: THREE.DoubleSide });
  const wallMatIn = new THREE.MeshStandardMaterial({ color: 0x27221e, roughness: 0.92, metalness: 0.0, side: THREE.DoubleSide });
  const outer = new THREE.Mesh(new THREE.CylinderGeometry(Ro, Ro, H, 256, 1, true), wallMat);
  outer.position.y = H / 2;
  scene.add(outer);
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(Ri, Ri, H, 192, 1, true), wallMatIn);
  inner.position.y = H / 2;
  scene.add(inner);
  window.__hall = { scene, camera, THREE, outer, inner };

  // ceiling with a recessed cove: dark disc + warm emissive ring near the outer wall
  const ceil = new THREE.Mesh(new THREE.RingGeometry(Ri, Ro, 256, 1), new THREE.MeshStandardMaterial({ color: 0x1c1915, roughness: 1, side: THREE.DoubleSide }));
  ceil.rotation.x = Math.PI / 2; ceil.position.y = H;
  scene.add(ceil);
  const coveMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffd9a6).multiplyScalar(2.2), toneMapped: false, side: THREE.DoubleSide });
  const cove = new THREE.Mesh(new THREE.RingGeometry(Ro - 0.42, Ro - 0.3, 256, 1), coveMat);
  cove.rotation.x = Math.PI / 2; cove.position.y = H - 0.02;
  scene.add(cove);
  const coveIn = new THREE.Mesh(new THREE.RingGeometry(Ri + 0.28, Ri + 0.36, 192, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffd9a6).multiplyScalar(1.4), toneMapped: false, side: THREE.DoubleSide }));
  coveIn.rotation.x = Math.PI / 2; coveIn.position.y = H - 0.02;
  scene.add(coveIn);
  // baseboard light line along the outer wall
  const base = new THREE.Mesh(new THREE.RingGeometry(Ro - 0.06, Ro - 0.02, 256, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffc98a).multiplyScalar(1.2), toneMapped: false, side: THREE.DoubleSide }));
  base.rotation.x = Math.PI / 2; base.position.y = 0.012;
  scene.add(base);

  // floor: planar reflection with a dark, slightly rough overlay on top
  const floorGeo = new THREE.RingGeometry(Ri - 0.02, Ro + 0.02, 256, 1);
  const reflector = new Reflector(floorGeo, {
    clipBias: 0.003,
    textureWidth: Math.round(1024 * Math.min(window.devicePixelRatio || 1, 1.5)),
    textureHeight: Math.round(1024 * Math.min(window.devicePixelRatio || 1, 1.5)),
    color: 0x6a6a6a
  });
  reflector.rotation.x = -Math.PI / 2;
  scene.add(reflector);
  const floorTop = new THREE.Mesh(floorGeo, new THREE.MeshStandardMaterial({ color: 0x141210, roughness: 0.55, metalness: 0.05, transparent: true, opacity: 0.62 }));
  floorTop.rotation.x = -Math.PI / 2; floorTop.position.y = 0.004;
  scene.add(floorTop);

  // ---------- lighting ----------
  scene.add(new THREE.HemisphereLight(0x7a6c5e, 0x16130f, 1.1));
  const amb = new THREE.AmbientLight(0x5a4e44, 0.9);
  scene.add(amb);
  // mid-height warm fill around the outer wall so it never falls to black
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.2;
    const pl = new THREE.PointLight(0xffd9b0, 3.5, 7, 1.8);
    pl.position.set(Math.cos(a) * (Ro - 1.6), 2.2, Math.sin(a) * (Ro - 1.6));
    scene.add(pl);
  }
  // warm cove lights around the ring (cheap: a handful of point lights)
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const pl = new THREE.PointLight(0xffd3a0, 9, 11, 1.6);
    pl.position.set(Math.cos(a) * (Ro - 0.6), H - 0.35, Math.sin(a) * (Ro - 0.6));
    scene.add(pl);
  }

  // ---------- screens ----------
  const frames = [];
  const bezelMat = new THREE.MeshStandardMaterial({ color: 0x0c0b0a, roughness: 0.35, metalness: 0.4 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0x8a7558, roughness: 0.4, metalness: 0.9 });
  const lampMat = new THREE.MeshStandardMaterial({ color: 0x2a2521, roughness: 0.4, metalness: 0.7 });
  const lampGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffd6a2).multiplyScalar(2.6), toneMapped: false });
  const washTex = makeWashTexture();

  function hangOne(side, R, w, angle, frameH) {
    const h = w.ar < 1 ? frameH * 1.2 : frameH;
    const wdt = h * w.ar;
    const g = new THREE.Group();
    const a = THREE.MathUtils.degToRad(angle);
    // outer wall: screens face the ring centre; inner wall: face outward
    const r = side === 'out' ? R - 0.03 : R + 0.03;
    g.position.set(Math.cos(a) * r, EYE + 0.05, Math.sin(a) * r);
    g.lookAt(side === 'out' ? new THREE.Vector3(0, EYE + 0.05, 0) : new THREE.Vector3(Math.cos(a) * (R + 5), EYE + 0.05, Math.sin(a) * (R + 5)));
    // bezel (thin box) + metal rim + lit screen
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(wdt + 0.06, h + 0.06, 0.035), bezelMat);
    g.add(bezel);
    const rim = new THREE.Mesh(new THREE.BoxGeometry(wdt + 0.075, h + 0.075, 0.02), rimMat);
    rim.position.z = -0.006;
    g.add(rim);
    const tex = texLoader.load(w.src);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(wdt, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: true, color: 0xffffff }));
    screen.position.z = 0.0185;
    g.add(screen);
    // picture light: a bar above the frame, a glowing tube, and a soft wash on the wall
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.5, wdt * 0.42), 0.035, 0.09), lampMat);
    lamp.position.set(0, h / 2 + 0.22, 0.05);
    g.add(lamp);
    const tube = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.5, wdt * 0.42) - 0.03, 0.012, 0.02), lampGlowMat);
    tube.position.set(0, h / 2 + 0.2, 0.08);
    g.add(tube);
    const wash = new THREE.Mesh(new THREE.PlaneGeometry(Math.max(wdt, h) * 2.6, Math.max(wdt, h) * 2.6), new THREE.MeshBasicMaterial({ map: washTex, transparent: true, opacity: 0.42, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    wash.position.set(0, h * 0.2, -0.012);
    g.add(wash);
    // light spilling onto the floor under the frame
    const spill = new THREE.PointLight(0xffd3a0, 1.6, 3.2, 1.8);
    spill.position.set(0, h / 2 + 0.1, 0.35);
    g.add(spill);
    scene.add(g);
    frames.push({ group: g, angle: ((angle % 360) + 360) % 360, light: spill });
  }

  function hangSpaced(side, R, list, offsetDeg, frameH) {
    const gap = frameH * 0.42, groupGap = frameH * 1.05;
    const widthOf = w => (w.ar < 1 ? frameH * 1.2 : frameH) * w.ar;
    let total = 0;
    list.forEach((w, i) => { total += widthOf(w) + (i && list[i - 1].label !== w.label ? groupGap : gap); });
    total += groupGap;
    const circ = 2 * Math.PI * R;
    const reps = Math.max(1, Math.floor(circ / total));
    let seq = [];
    for (let r = 0; r < reps; r++) seq = seq.concat(list);
    // stretch the sequence so the frame centres fill the whole ring (frames keep their size)
    const stretch = circ / (total * reps);
    let acc = 0;
    seq.forEach((w, i) => {
      if (i) acc += (seq[i - 1].label !== w.label ? groupGap : gap);
      const mid = (acc + widthOf(w) / 2) * stretch;
      acc += widthOf(w);
      hangOne(side, R, w, offsetDeg + (mid / R) * 180 / Math.PI, frameH);
    });
  }

  hangSpaced('out', Ro, works, 0, 1.16);
  hangSpaced('in', Ri, phones, 12, 1.0);

  // ---------- post ----------
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.42, 0.55, 0.78);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // ---------- motion ----------
  let walk = 0, tx = 0, ty = 0, px = 0, py = 0, last = performance.now(), visible = true;
  window.addEventListener('pointermove', e => {
    const r = root.getBoundingClientRect();
    if (e.clientY < r.top || e.clientY > r.bottom) return;
    tx = ((e.clientX - r.left) / r.width) * 2 - 1;
    ty = ((e.clientY - r.top) / r.height) * 2 - 1;
  }, { passive: true });
  if (window.IntersectionObserver) {
    new IntersectionObserver(en => { visible = en[0].isIntersecting; if (visible) { last = performance.now(); requestAnimationFrame(tick); } }).observe(root);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { last = performance.now(); requestAnimationFrame(tick); } });

  const look = new THREE.Vector3();
  function tick(now) {
    if (!visible || document.hidden) return;
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    walk -= dt * THREE.MathUtils.degToRad(3.4);
    px += (tx - px) * Math.min(1, dt * 2.5);
    py += (ty - py) * Math.min(1, dt * 2.5);

    // camera walks the ring on radius Rc, looking along the tangent so the hall
    // bends away to the left with the screen wall on the right
    const a = walk;
    camera.position.set(Math.cos(a) * Rc, EYE, Math.sin(a) * Rc);
    const ahead = a - THREE.MathUtils.degToRad(24 - px * 4);
    const lookR = Rc + 0.25 + px * 0.5;
    look.set(Math.cos(ahead) * lookR, EYE - 0.1 - py * 0.22, Math.sin(ahead) * lookR);
    camera.lookAt(look);

    // only the nearest frames keep their point light on (cheap)
    for (const f of frames) {
      const rel = Math.abs(((THREE.MathUtils.radToDeg(f.angle * Math.PI / 180 - a) % 360) + 540) % 360 - 180);
      const on = rel < 70;
      if (f.light.visible !== on) f.light.visible = on;
      f.group.visible = rel < 130;
    }
    composer.render();
    requestAnimationFrame(tick);
  }

  function resize() {
    const w = root.clientWidth, h = root.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.fov = w < 900 ? 62 : 52;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    bloom.resolution.set(Math.round(w / 2), Math.round(h / 2));
  }
  if (window.ResizeObserver) new ResizeObserver(resize).observe(root); else window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(tick);

  // a soft warm radial gradient used as the picture-light wash on the wall
  function makeWashTexture() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(128, 70, 2, 128, 70, 104);
    g.addColorStop(0, 'rgba(255,214,160,0.5)');
    g.addColorStop(0.4, 'rgba(255,214,160,0.14)');
    g.addColorStop(0.8, 'rgba(255,214,160,0.02)');
    g.addColorStop(1, 'rgba(255,214,160,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
}
