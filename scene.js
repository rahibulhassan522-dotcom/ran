// "What If You Could TAKE BACK Anything You Say?" - part 1 (the bus), sample.
// Every frame is computed from the time t alone, so the render is repeatable.
import * as THREE from 'three';

const W = 1280, H = 720;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd6ecff, 70, 260);
const camera = new THREE.PerspectiveCamera(45, W / H, 0.03, 600);

// ---------- helpers ----------
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const ss = (a, b, t) => { const k = clamp((t - a) / (b - a)); return k * k * (3 - 2 * k); };
const easeOut = (a, b, t) => { const k = clamp((t - a) / (b - a)); return 1 - Math.pow(1 - k, 3); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

const grad = new THREE.DataTexture(new Uint8Array([120, 175, 225, 255]), 4, 1, THREE.RedFormat);
grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.needsUpdate = true;
const matCache = {};
const M = (c, o = {}) => {
  const key = c + JSON.stringify(o);
  if (!o.map && matCache[key]) return matCache[key];
  const m = new THREE.MeshToonMaterial({ color: c, gradientMap: grad, ...o });
  if (!o.map) matCache[key] = m;
  return m;
};
const B = (c) => new THREE.MeshBasicMaterial({ color: c });

function mk(geo, mat, parent, pos = [0, 0, 0], rot = [0, 0, 0], scl) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(...pos); m.rotation.set(...rot);
  if (scl) m.scale.set(...scl);
  m.castShadow = true; m.receiveShadow = true;
  if (parent) parent.add(m);
  return m;
}
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const sph = (r, ws = 24, hs = 16) => new THREE.SphereGeometry(r, ws, hs);
const cyl = (rt, rb, h, s = 20) => new THREE.CylinderGeometry(rt, rb, h, s);
const cap = (r, len) => new THREE.CapsuleGeometry(r, Math.max(0.01, len - 2 * r), 6, 12);

// seeded random for scenery
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

// ---------- light ----------
scene.add(new THREE.HemisphereLight(0xeaf4ff, 0x8a7f70, 1.5));
scene.add(new THREE.AmbientLight(0xffffff, 0.35));
const sun = new THREE.DirectionalLight(0xfff3dd, 2.2);
sun.position.set(14, 22, -8);
sun.target.position.set(0, 0, 3);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 70 });
sun.shadow.bias = -0.0004;
scene.add(sun, sun.target);
// soft interior fill lights from the ceiling
for (const z of [0.8, 3.5, 6.5]) {
  const p = new THREE.PointLight(0xfff6e6, 2.2, 6, 1.6);
  p.position.set(0, 2.1, z); scene.add(p);
}

// ---------- sky ----------
{
  const c = document.createElement('canvas'); c.width = 4; c.height = 256;
  const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#2f7fd8'); gr.addColorStop(0.42, '#7cb8ee'); gr.addColorStop(0.5, '#d4ebff'); gr.addColorStop(1, '#d4ebff');
  g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false }));
  scene.add(sky);
}
const clouds = new THREE.Group(); scene.add(clouds);
{
  const cm = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false });
  const cs = new THREE.MeshBasicMaterial({ color: 0xe6eef7, fog: false });
  for (let i = 0; i < 16; i++) {
    const g = new THREE.Group();
    const a = rnd() * Math.PI * 2, r = 170 + rnd() * 120;
    g.position.set(Math.cos(a) * r, 45 + rnd() * 55, Math.sin(a) * r);
    const n = 5 + Math.floor(rnd() * 4);
    for (let k = 0; k < n; k++) {
      const s = 7 + rnd() * 9;
      const m = new THREE.Mesh(sph(s, 14, 10), k % 3 === 0 ? cs : cm);
      m.position.set((k - n / 2) * 8 + rnd() * 4, rnd() * 5 - (k % 3 === 0 ? 3 : 0), rnd() * 6);
      m.scale.y = 0.6; g.add(m);
    }
    g.lookAt(0, g.position.y, 0);
    clouds.add(g);
  }
}

// ---------- outside world (moves past the bus) ----------
const world = new THREE.Group(); scene.add(world);
function windowTex(wall, win) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 256;
  const g = c.getContext('2d'); g.fillStyle = wall; g.fillRect(0, 0, 128, 256);
  for (let y = 18; y < 240; y += 44) for (let x = 14; x < 120; x += 38) {
    g.fillStyle = '#ffffff'; g.fillRect(x - 3, y - 3, 30, 34);
    g.fillStyle = win; g.fillRect(x, y, 24, 28);
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x, y, 10, 28);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
{
  mk(box(400, 0.1, 400), M(0x5d6168), world, [0, -0.46, -60]);                 // road
  for (let z = -200; z < 60; z += 6) mk(box(0.18, 0.02, 2.5), B(0xf4f1e6), world, [-2.6, -0.4, z]); // lane marks
  mk(box(5, 0.3, 400), M(0xc9c2b4), world, [4.4, -0.3, -60]);                   // sidewalk right
  mk(box(5, 0.3, 400), M(0xc9c2b4), world, [-9.6, -0.3, -60]);                  // sidewalk left
  mk(box(0.25, 0.32, 400), M(0x9a948a), world, [1.95, -0.29, -60]);             // curb
  mk(box(30, 0.2, 400), M(0x8cc46a), world, [22, -0.35, -60]);                  // grass right
  mk(box(30, 0.2, 400), M(0x8cc46a), world, [-27, -0.35, -60]);                 // grass left
  const walls = ['#f2c7a5', '#e9dcb8', '#b9d6c9', '#f0b9b0', '#c9c4e6', '#f5e2a8'];
  const wins = ['#6c94b8', '#5d86a8', '#7aa0c2'];
  for (const side of [1, -1]) {
    let z = 40;
    while (z > -230) {
      const w = 6 + rnd() * 6, h = 6 + rnd() * 12, d = 7 + rnd() * 5;
      const x = side > 0 ? 8 + d / 2 + rnd() * 2 : -13 - d / 2 - rnd() * 2;
      const tex = windowTex(walls[Math.floor(rnd() * walls.length)], wins[Math.floor(rnd() * wins.length)]);
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(w / 4, h / 8);
      const b = mk(box(d, h, w), M(0xffffff, { map: tex }), world, [x, h / 2 - 0.4, z - w / 2]);
      mk(box(d + 0.4, 0.4, w + 0.4), M(0x8a7f76), world, [x, h - 0.2, z - w / 2]); // roof edge
      z -= w + 1 + rnd() * 3;
    }
    for (let tz = 30; tz > -230; tz -= 9 + rnd() * 5) {           // trees
      const tx = side > 0 ? 6.0 : -11;
      mk(cyl(0.12, 0.16, 2.2, 8), M(0x7a5634), world, [tx, 0.7, tz]);
      const top = mk(sph(1.3, 14, 10), M(0x5fa64a), world, [tx, 2.6, tz]);
      mk(sph(0.9, 12, 8), M(0x6db654), world, [tx + 0.5, 3.1, tz + 0.3]);
    }
  }
  // bus stop shelter at the start
  const st = new THREE.Group(); st.position.set(4.6, -0.15, 2.2); world.add(st);
  mk(box(0.08, 2.3, 0.08), M(0x4b5563), st, [-0.6, 1.15, -1.2]);
  mk(box(0.08, 2.3, 0.08), M(0x4b5563), st, [-0.6, 1.15, 1.2]);
  mk(box(1.4, 0.08, 2.8), M(0x4b5563), st, [0, 2.3, 0]);
  mk(box(0.05, 1.6, 2.4), new THREE.MeshToonMaterial({ color: 0xbfe3ff, gradientMap: grad, transparent: true, opacity: 0.35 }), st, [0.6, 1.2, 0]);
  mk(box(0.5, 0.08, 1.8), M(0x8b5e3c), st, [0.3, 0.5, 0]);
  const pole = mk(cyl(0.04, 0.04, 2.6, 8), M(0x4b5563), world, [2.5, 1.0, 0.2]);
  mk(cyl(0.3, 0.3, 0.05, 20), M(0x2f80ed), world, [2.5, 2.3, 0.2], [0, 0, Math.PI / 2]);
}

// ---------- the bus (interior) ----------
const bus = new THREE.Group(); scene.add(bus);
const C = { wall: 0xf3e9d2, lower: 0xdccfb3, dash: 0x434a54, floor: 0x6f747c, seat: 0x2f8f8a, seatDark: 0x24706c, pole: 0xf2c230 };
{
  const L = -0.7, R = 10.3, len = R - L, mid = (L + R) / 2;
  mk(box(2.6, 0.1, len), M(C.floor), bus, [0, -0.05, mid]);
  for (let z = L + 0.3; z < R; z += 0.35) mk(box(2.5, 0.006, 0.05), M(0x60656d), bus, [0, 0.003, z]);
  mk(box(2.6, 0.12, len), M(0xfaf6ec), bus, [0, 2.36, mid]);                       // ceiling
  for (const z of [0.8, 3.5, 6.5, 9]) mk(box(0.5, 0.03, 1.2), new THREE.MeshBasicMaterial({ color: 0xfffbea }), bus, [0, 2.29, z]);
  // walls with window openings
  const doorA = 1.35, doorB = 2.45;
  for (const s of [-1, 1]) {
    const x = s * 1.3;
    const segs = s > 0 ? [[L, doorA], [doorB, R]] : [[L, R]];
    for (const [a, b] of segs) mk(box(0.1, 0.95, b - a), M(C.lower), bus, [x, 0.475, (a + b) / 2]);
    mk(box(0.1, 0.5, len), M(C.wall), bus, [x, 2.1, mid]);
    mk(box(0.12, 0.05, len), M(0xb9ab8e), bus, [x - s * 0.01, 0.97, mid]);     // window sill
    for (let z = L + 0.05; z < R; z += 1.4) {
      if (s > 0 && z > doorA - 0.1 && z < doorB + 0.1) continue;
      mk(box(0.12, 0.92, 0.12), M(C.wall), bus, [x, 1.4, z]);
    }
    if (s > 0) { mk(box(0.12, 1.9, 0.1), M(C.wall), bus, [x, 0.95, doorA]); mk(box(0.12, 1.9, 0.1), M(C.wall), bus, [x, 0.95, doorB]); }
  }
  // front: dashboard and windshield frame
  mk(box(2.6, 1.0, 0.25), M(C.dash), bus, [0, 0.5, L]);
  mk(box(2.6, 0.12, 0.55), M(0x2f343b), bus, [0, 1.02, L + 0.2]);
  mk(box(2.6, 0.45, 0.1), M(C.wall), bus, [0, 2.13, L]);
  for (const x of [-1.25, 1.25]) mk(box(0.1, 1.3, 0.12), M(C.wall), bus, [x, 1.5, L]);
  mk(box(0.06, 1.0, 0.06), M(0x2f343b), bus, [0.15, 1.55, L]);
  // back wall
  mk(box(2.6, 1.0, 0.1), M(C.lower), bus, [0, 0.5, R]);
  mk(box(2.6, 0.45, 0.1), M(C.wall), bus, [0, 2.13, R]);
  // poles and rails
  for (const [x, z] of [[0.45, 2.95], [-0.45, 3.4], [0.45, 5.6], [-0.45, 6.6], [0.45, 8.3], [0.36, 1.2]])
    mk(cyl(0.024, 0.024, 2.3, 10), M(C.pole), bus, [x, 1.15, z]);
  for (const x of [-0.45, 0.45]) mk(cyl(0.02, 0.02, 8.6, 8), M(C.pole), bus, [x, 1.98, 5.9], [Math.PI / 2, 0, 0]);
  // seats
  const seat = (x, z, bh = 0.58) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); bus.add(g);
    mk(box(0.88, 0.14, 0.46), M(C.seat), g, [0, 0.46, 0]);
    mk(box(0.88, bh, 0.1), M(C.seat), g, [0, 0.49 + bh / 2, 0.24], [-0.08, 0, 0]);
    mk(box(0.9, 0.08, 0.12), M(C.seatDark), g, [0, 0.5 + bh, 0.27]);
    mk(box(0.7, 0.4, 0.3), M(0x3d434b), g, [0, 0.2, 0]);
    return g;
  };
  for (let z = 3.7; z < 10; z += 0.9) { seat(0.8, z); seat(-0.8, z); }
  seat(0.78, 0.55, 0.3); // the old ladies' front seat (low back so their heads read)
  // driver's cab
  mk(box(0.9, 1.05, 0.06), M(C.dash), bus, [-0.85, 0.525, 1.05]);
  mk(box(0.06, 1.05, 0.5), M(C.dash), bus, [-0.4, 0.525, 0.82]);
  const ds = new THREE.Group(); ds.position.set(-0.82, 0, 0.32); bus.add(ds);
  mk(box(0.5, 0.12, 0.45), M(0x30343a), ds, [0, 0.5, 0]);
  mk(box(0.5, 0.7, 0.1), M(0x30343a), ds, [0, 0.9, 0.24]);
  mk(cyl(0.05, 0.05, 0.5, 8), M(0x30343a), ds, [0, 0.22, 0]);
  mk(new THREE.TorusGeometry(0.2, 0.025, 8, 24), M(0x1f2328), bus, [-0.82, 1.0, -0.22], [-1.0, 0, 0]);
  mk(cyl(0.03, 0.03, 0.4, 8), M(0x1f2328), bus, [-0.82, 0.85, -0.35], [-1.0, 0, 0]);
  // ticket machine on the cab corner
  const tm = new THREE.Group(); tm.position.set(-0.36, 1.05, 0.95); bus.add(tm);
  mk(box(0.2, 0.26, 0.16), M(0x50565f), tm, [0, 0.13, 0]);
  bus.userData.screen = mk(box(0.12, 0.08, 0.01), new THREE.MeshBasicMaterial({ color: 0x1d4d2c }), tm, [0.02, 0.18, 0.081]);
  mk(box(0.1, 0.04, 0.01), M(0xf2c230), tm, [0.02, 0.07, 0.081]);
  bus.userData.machine = tm;
  // door panels
  const dp = [];
  for (const k of [0, 1]) {
    const p = mk(box(0.05, 1.85, 0.53), M(0x9aa3ad), bus, [1.3, 0.95, doorA + 0.28 + k * 0.54]);
    mk(box(0.06, 1.0, 0.36), new THREE.MeshBasicMaterial({ color: 0xcfe6f7, transparent: true, opacity: 0.25 }), p, [0, 0.25, 0]);
    dp.push(p);
  }
  bus.userData.doors = dp; bus.userData.doorA = doorA;
  // step down at the door
  mk(box(0.4, 0.12, 1.1), M(0x5a5f66), bus, [1.45, -0.18, 1.9]);
}

// ---------- puppets ----------
function person(o) {
  const P = { o, root: new THREE.Group(), legs: [], arms: {} };
  const skin = M(o.skin);
  const hipY = o.thigh + o.shin;
  for (const s of [1, -1]) {
    const hip = new THREE.Group(); hip.position.set(s * o.hipW, hipY, 0); P.root.add(hip);
    mk(cap(o.legR, o.thigh + 0.04), M(o.legColor), hip, [0, -o.thigh / 2, 0]);
    const knee = new THREE.Group(); knee.position.y = -o.thigh; hip.add(knee);
    mk(cap(o.legR * 0.92, o.shin + 0.04), M(o.legColor), knee, [0, -o.shin / 2, 0]);
    const shoe = new THREE.Group(); shoe.position.set(0, -o.shin + 0.035, 0.03); knee.add(shoe);
    mk(sph(1, 16, 10), M(o.shoe), shoe, [0, 0, 0], [0, 0, 0], [o.legR * 1.3, o.legR * 0.75, o.legR * 2.1]);
    if (o.loafer) {
      mk(box(o.legR * 2.4, 0.016, o.legR * 4.0), M(0xc8955a), shoe, [0, -o.legR * 0.62, 0]);   // tan sole
      mk(box(o.legR * 1.6, 0.012, 0.018), M(0x3a2418), shoe, [0, o.legR * 0.45, o.legR * 0.9]); // strap
      mk(sph(0.008, 8, 6), M(0xe0b33a), shoe, [0, o.legR * 0.55, o.legR * 0.95]);            // gold bit
    }
    P.legs.push({ hip, knee, side: s });
  }
  const torso = new THREE.Group(); torso.position.y = hipY; P.root.add(torso); P.torso = torso;
  const coatM = M(o.coat);
  if (o.round) {
    mk(sph(o.torsoR, 28, 20), coatM, torso, [0, o.torsoH * 0.45, 0], [0, 0, 0], [1, o.torsoH / (2 * o.torsoR) * 1.05, 0.9]);
    mk(cyl(o.torsoR * 0.55, o.torsoR * 0.55, 0.06, 16), M(0x3b3b36), torso, [0, o.torsoH * 0.18, 0]);
  } else {
    mk(cyl(o.torsoR * 0.82, o.torsoR * 1.12, o.torsoH, 24), coatM, torso, [0, o.torsoH / 2 - 0.05, 0]);
    mk(new THREE.SphereGeometry(o.torsoR * 0.82, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), coatM, torso, [0, o.torsoH - 0.05, 0]);
    // buttons
    for (let i = 0; i < 3; i++) mk(sph(0.012, 8, 6), M(o.button || 0xffffff), torso, [0, o.torsoH * (0.25 + i * 0.22), o.torsoR * (1.02 - i * 0.07)]);
  }
  const shY = o.torsoH - (o.round ? 0.14 : 0.1);
  const shX = o.round ? o.torsoR * 0.92 : o.torsoR * 0.86 + o.armR * 0.5;
  for (const [name, s] of [['L', 1], ['R', -1]]) {
    const sh = new THREE.Group(); sh.position.set(s * shX, shY, 0); torso.add(sh);
    mk(sph(o.armR * 1.15, 12, 10), coatM, sh);
    mk(cap(o.armR, o.upper + 0.02), M(o.sleeve || o.coat), sh, [0, -o.upper / 2, 0]);
    const el = new THREE.Group(); el.position.y = -o.upper; sh.add(el);
    mk(cap(o.armR * 0.93, o.fore + 0.02), M(o.sleeve || o.coat), el, [0, -o.fore / 2, 0]);
    mk(cyl(o.armR * 1.08, o.armR * 1.08, 0.03, 12), M(o.cuff || o.coat), el, [0, -o.fore + 0.01, 0]);
    const hand = mk(sph(o.armR * 1.2, 14, 10), skin, el, [0, -o.fore - o.armR * 0.7, 0], [0, 0, 0], [1, 1.1, 0.9]);
    P.arms[name] = { sh, el, hand, side: s };
  }
  // head
  const neck = new THREE.Group(); neck.position.y = o.torsoH - 0.04; torso.add(neck); P.neck = neck;
  const hr = o.headR;
  const head = new THREE.Group(); head.position.y = hr * 0.95; neck.add(head); P.head = head;
  mk(sph(hr, 32, 24), skin, head);
  for (const s of [1, -1]) mk(sph(hr * 0.18, 12, 8), skin, head, [s * hr * 0.97, -hr * 0.05, 0], [0, 0, 0], [0.5, 1, 0.8]); // ears
  mk(sph(hr * 0.1, 12, 8), M(o.nose || o.skin), head, [0, -hr * 0.06, hr * 0.99]);
  P.eyes = [];
  for (const s of [1, -1]) {
    const e = new THREE.Group(); e.position.set(s * hr * 0.34, hr * (o.eyeY ?? 0.12), hr * 0.92); head.add(e);
    mk(sph(hr * 0.105, 14, 10), B(0x1c1a1f), e, [0, 0, 0], [0, 0, 0], [1, 1.4, 0.55]);
    mk(sph(hr * 0.035, 8, 6), B(0xffffff), e, [hr * 0.035, hr * 0.05, hr * 0.05]);
    e.rotation.y = s * 0.33; P.eyes.push(e);
    const brow = mk(cap(hr * 0.028, hr * 0.26), M(o.brow || 0x3a2a20), head, [s * hr * 0.34, hr * (o.browY ?? 0.38), hr * 0.9], [0, 0, Math.PI / 2 - s * 0.12]);
    (P.brows ||= []).push(brow);
  }
  // mouth: a smile arc + an open mouth
  P.smile = mk(new THREE.TorusGeometry(hr * 0.2, hr * 0.032, 6, 20, Math.PI), B(0x5b2330), head, [0, -hr * 0.28, hr * 0.955], [0.25, 0, Math.PI]);
  P.mouth = mk(sph(hr * 0.15, 16, 12), B(0x6b2433), head, [0, -hr * 0.33, hr * 0.92], [0.3, 0, 0], [1, 0.6, 0.45]);
  P.flat = mk(cap(hr * 0.028, hr * 0.26), B(0x5b2330), head, [0, -hr * 0.3, hr * 0.955], [0.3, 0, Math.PI / 2]);
  P.root.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  P.hr = hr;
  return P;
}

// two-bone IK. target is in the torso frame of the puppet.
const _u = new THREE.Vector3(), _f = new THREE.Vector3(), _x = new THREE.Vector3(), _y = new THREE.Vector3(), _z = new THREE.Vector3(), _m = new THREE.Matrix4();
function reach(P, name, target, pole) {
  const A = P.arms[name], a = P.o.upper, b = P.o.fore + P.o.armR * 0.7;
  const t = target.clone().sub(A.sh.position);
  let d = t.length(); const dir = t.clone().normalize();
  d = clamp(d, Math.abs(a - b) + 0.01, a + b - 0.002);
  const alpha = Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1));
  const pp = pole.clone().sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
  _u.copy(dir).multiplyScalar(Math.cos(alpha)).addScaledVector(pp, Math.sin(alpha));
  _f.copy(dir).multiplyScalar(d).addScaledVector(_u, -a).normalize();
  _y.copy(_u).negate();
  _z.copy(_f).addScaledVector(_u, -_f.dot(_u));
  if (_z.lengthSq() < 1e-6) _z.copy(pp); _z.normalize();
  _x.crossVectors(_y, _z).normalize();
  _m.makeBasis(_x, _y, _z);
  A.sh.quaternion.setFromRotationMatrix(_m);
  A.el.rotation.set(-Math.acos(clamp(_u.dot(_f), -1, 1)), 0, 0);
}
function reachWorld(P, name, wp, poleLocal) {
  P.root.updateMatrixWorld(true);
  reach(P, name, P.torso.worldToLocal(wp.clone()), poleLocal);
}
function restArms(P, swing = 0, out = 0.07) {
  for (const n of ['L', 'R']) {
    const s = P.arms[n].side;
    const y = P.arms[n].sh.position.y - (P.o.upper + P.o.fore) * 0.97;
    const sw = (n === 'L' ? 1 : -1) * swing;
    reach(P, n, V(P.arms[n].sh.position.x + s * out, y + Math.abs(sw) * 0.06, sw * 0.22 + 0.02), V(s * 0.3, 0, -1));
  }
}
function face(P, { blink = 0, smile = 1, talk = 0, flat = 0, wide = 0, brow = 0 }) {
  for (const e of P.eyes) e.scale.set(1 + wide * 0.18, Math.max(0.08, (1 - blink)) * (1 + wide * 0.25), 1);
  P.smile.visible = smile > 0.05 && talk < 0.05;
  P.smile.scale.set(0.7 + 0.5 * smile, 0.7 + 0.6 * smile, 1);
  P.flat.visible = !P.smile.visible && talk < 0.05;
  P.flat.scale.set(1, 1 - flat * 0.3, 1);
  P.mouth.visible = talk >= 0.05;
  P.mouth.scale.set(1, 0.25 + 0.75 * talk, 0.45);
  P.brows.forEach((b, i) => { b.position.y = P.hr * ((P.o.browY ?? 0.38) + brow * 0.06); });
}
function walkLegs(P, phase, amt) {
  for (const L of P.legs) {
    const s = Math.sin(phase + (L.side > 0 ? 0 : Math.PI));
    L.hip.rotation.x = -s * 0.45 * amt;
    L.knee.rotation.x = Math.max(0, Math.cos(phase + (L.side > 0 ? 0 : Math.PI))) * 0.7 * amt;
  }
}
function sit(P) {
  for (const L of P.legs) { L.hip.rotation.x = -Math.PI / 2; L.knee.rotation.x = Math.PI / 2; }
}

// --- the hero: pink beanie, pink coat, flying scarf
const hero = person({ skin: 0xf6cda8, nose: 0xf0b48e, coat: 0xff7eb6, cuff: 0xe85d98, button: 0xffe1ef, legColor: 0x3f4a6b, shoe: 0x5a3520, loafer: true,
  thigh: 0.25, shin: 0.23, legR: 0.055, hipW: 0.075, torsoH: 0.42, torsoR: 0.17, headR: 0.215, armR: 0.045, upper: 0.2, fore: 0.18, brow: 0x6b4a32, eyeY: 0.02, browY: 0.22 });
{
  const h = hero.head, hr = hero.hr;
  const pink = M(0xff5fa2), pinkD = M(0xe2448a);
  mk(new THREE.SphereGeometry(hr * 1.07, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), pink, h, [0, hr * 0.3, -hr * 0.04]);
  mk(new THREE.TorusGeometry(hr * 1.0, hr * 0.12, 10, 32), pinkD, h, [0, hr * 0.4, -hr * 0.06], [Math.PI / 2 - 0.12, 0, 0]);
  mk(sph(hr * 0.24, 14, 10), M(0xffb3d4), h, [0, hr * 1.34, -hr * 0.06]);
  for (const s of [1, -1]) mk(sph(hr * 0.22, 12, 8), M(0x6b4a32), h, [s * hr * 0.78, -hr * 0.02, -hr * 0.25], [0, 0, 0], [0.7, 1, 1]); // hair at the sides
  // pocket on the hero's right front
  const pk = new THREE.Group(); pk.position.set(-0.085, 0.1, 0.17); pk.rotation.y = -0.3; hero.torso.add(pk);
  hero.pocket = mk(box(0.11, 0.1, 0.03), M(0xf0629f), pk);
  mk(box(0.12, 0.022, 0.035), M(0xe2448a), pk, [0, 0.05, 0.004]);
  hero.pocketG = pk;
  // scarf
  const sc = M(0xc2185b), sc2 = M(0xf8bbd0);
  mk(new THREE.TorusGeometry(0.115, 0.045, 10, 24), sc, hero.torso, [0, 0.38, 0.0], [Math.PI / 2, 0, 0]);
  const tail = new THREE.Group(); tail.position.set(0.06, 0.37, -0.1); hero.torso.add(tail);
  const s1 = mk(box(0.075, 0.2, 0.025), sc, tail, [0, -0.1, 0]);
  const t2 = new THREE.Group(); t2.position.y = -0.2; tail.add(t2);
  mk(box(0.075, 0.16, 0.025), sc, t2, [0, -0.08, 0]);
  mk(box(0.078, 0.03, 0.027), sc2, t2, [0, -0.14, 0]);
  hero.tail = tail; hero.tail2 = t2;
  hero.root.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
}
bus.add(hero.root);

// --- the paper note
const note = new THREE.Group();
{
  const pm = M(0xfffdf4);
  mk(box(0.075, 0.055, 0.004), pm, note, [0.0, 0, 0], [0, 0.25, 0]);
  mk(box(0.075, 0.055, 0.004), M(0xf1ead6), note, [0.0, 0, -0.012], [0, -0.25, 0]);
  mk(box(0.04, 0.003, 0.005), M(0xd9cfb6), note, [0, 0.01, 0.003]);
}
bus.add(note);

// --- the bus driver: big and round, moustache, cap, always chewing
const driver = person({ skin: 0xdca47c, nose: 0xcf8f66, coat: 0x6e8a6c, sleeve: 0x6e8a6c, cuff: 0x5a7358, legColor: 0x3d4a3c, shoe: 0x222222,
  thigh: 0.26, shin: 0.25, legR: 0.075, hipW: 0.12, torsoH: 0.62, torsoR: 0.3, round: true, headR: 0.2, armR: 0.065, upper: 0.24, fore: 0.22, brow: 0x2a1d16 });
{
  const h = driver.head, hr = driver.hr;
  const cg = M(0x55705a), cd = M(0x2f3a30);
  mk(cyl(hr * 1.0, hr * 1.02, hr * 0.42, 28), cg, h, [0, hr * 0.62, -hr * 0.05], [-0.08, 0, 0]);
  mk(cyl(hr * 1.07, hr * 1.07, hr * 0.06, 28), cg, h, [0, hr * 0.85, -hr * 0.08], [-0.08, 0, 0]);
  mk(new THREE.CylinderGeometry(hr * 0.75, hr * 0.75, 0.02, 24, 1, false, -Math.PI / 2, Math.PI), cd, h, [0, hr * 0.44, hr * 0.62], [0.18, 0, 0]);
  mk(box(hr * 0.3, hr * 0.12, 0.01), M(0xe8c547), h, [0, hr * 0.64, hr * 0.98]);
  for (const s of [1, -1]) mk(sph(hr * 0.2, 14, 10), M(0x2a1d16), h, [s * hr * 0.17, -hr * 0.2, hr * 0.93], [0, 0, s * 0.35], [1.3, 0.55, 0.6]);
  driver.chewG = driver.mouth;
  driver.root.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
}
driver.root.position.set(-0.82, 0.12, 0.3);
bus.add(driver.root);

// --- two old ladies: matching lilac coats and white curls, one tall, one short
function lady(scale) {
  const L = person({ skin: 0xf4d2b8, nose: 0xe9b89a, coat: 0xb79bd9, cuff: 0x9d7fc4, button: 0xf5f0ff, legColor: 0x8f84a3, shoe: 0x4a3b55,
    thigh: 0.24, shin: 0.22, legR: 0.055, hipW: 0.075, torsoH: 0.44, torsoR: 0.18, headR: 0.19, armR: 0.045, upper: 0.2, fore: 0.18, brow: 0xd8d8d8 });
  const h = L.head, hr = L.hr, wm = M(0xffffff), wg = M(0xeeeef3);
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2, up = i % 2 ? 0.75 : 0.55;
    const r = hr * (i % 2 ? 0.75 : 0.95);
    const yy = hr * up, zz = Math.sin(a) * r * 0.95 - hr * 0.05;
    if (zz > hr * 0.55 && yy < hr * 0.7) continue; // keep the face clear
    mk(sph(hr * 0.28, 12, 8), i % 3 ? wm : wg, h, [Math.cos(a) * r, yy, zz]);
  }
  mk(sph(hr * 0.5, 14, 10), wm, h, [0, hr * 0.95, -hr * 0.1]);
  for (const s of [1, -1]) mk(new THREE.TorusGeometry(hr * 0.17, hr * 0.022, 6, 18), B(0x6b5a7a), h, [s * hr * 0.34, hr * 0.1, hr * 0.97]);
  mk(box(hr * 0.22, hr * 0.02, 0.01), B(0x6b5a7a), h, [0, hr * 0.12, hr * 1.0]);
  L.root.scale.setScalar(scale);
  L.root.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  sit(L);
  bus.add(L.root);
  return L;
}
const lady1 = lady(1.0), lady2 = lady(0.9);
lady1.root.position.set(0.58, 0.0, 0.66); lady2.root.position.set(1.0, 0.03, 0.66);
for (const L of [lady1, lady2]) { L.root.rotation.y = Math.PI; L.root.position.y = 0.5 - (L.o.thigh + L.o.shin) * L.root.scale.y + 0.02; }
sit(driver);
driver.root.position.y = 0.56 - (driver.o.thigh + driver.o.shin);

// ---------- timeline ----------
const T = {
  lines: [0.4, 2.6, 4.7, 6.6, 8.5, 11.3, 13.9, 16.6, 19.6, 23.2], end: 27.0,
};
// hero path keyframes [t, x, y, z]
const heroPath = [
  [0, 1.95, -0.33, 1.9], [0.35, 1.95, -0.33, 1.9], [0.95, 1.55, -0.33, 1.9], [1.35, 1.0, 0, 1.9], [2.35, 0.05, 0, 1.38],
  [16.7, 0.05, 0, 1.38], [17.4, 0.06, 0, 1.75], [18.4, 0.2, 0, 2.95],
];
function samplePath(path, t) {
  if (t <= path[0][0]) return V(path[0][1], path[0][2], path[0][3]);
  for (let i = 1; i < path.length; i++) {
    if (t <= path[i][0]) {
      const a = path[i - 1], b = path[i], k = (t - a[0]) / (b[0] - a[0]);
      return V(lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k));
    }
  }
  const l = path[path.length - 1]; return V(l[1], l[2], l[3]);
}
function walkDist(t) { // distance walked so far (for leg phase)
  let d = 0, p = samplePath(heroPath, 0);
  for (let s = 0; s <= t; s += 1 / 60) { const q = samplePath(heroPath, s); d += Math.hypot(q.x - p.x, q.z - p.z); p = q; }
  return d;
}
const busDist = (t) => { const s = t - 16.4; if (s <= 0) return 0; return s < 3 ? s * s : 9 + (s - 3) * 6; };
const busSpeed = (t) => { const s = t - 16.4; if (s <= 0) return 0; return s < 3 ? 2 * s : 6; };
const pulse = (t, at, w = 0.12) => Math.exp(-Math.pow((t - at) / w, 2));
const talking = (t, a, b, rate = 11) => (t > a && t < b) ? (0.35 + 0.65 * Math.abs(Math.sin((t - a) * rate))) * ss(a, a + 0.05, t) * (1 - ss(b - 0.05, b, t)) : 0;
const blinkAt = (t, list) => Math.max(0, ...list.map((b) => 1 - Math.abs(t - b) / 0.08));

function setYaw(P, yaw) { P.root.rotation.y = yaw; }
const yawTo = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);

// ---------- cameras ----------
const shots = [
  { a: 0.0, b: 2.6, pos: [-0.75, 1.85, 4.7], look: [0.55, 0.85, 1.6], fov: 52, push: 0.4 },
  { a: 2.6, b: 4.6, pos: [0.8, 1.6, 2.75], look: [-0.45, 1.0, 0.75], fov: 46, push: 0.15 },
  { a: 4.6, b: 6.5, pos: [-0.3, 1.36, 0.3], look: [0.05, 1.13, 1.38], fov: 40, push: 0.1 },
  { a: 6.5, b: 8.4, pos: [0.12, 1.5, 0.82], look: [-0.8, 1.2, 0.3], fov: 46, push: 0.1 },
  { a: 8.4, b: 11.2, pos: [0.4, 1.6, 2.1], look: [0.8, 1.0, 0.66], fov: 40, push: 0.2 },
  { a: 11.2, b: 13.9, pos: [-0.12, 1.32, 0.2], look: [0.05, 1.16, 1.38], fov: 42, push: 0.1 },
  { a: 13.9, b: 16.6, pos: [0.85, 1.65, 2.95], look: [-0.35, 1.05, 0.75], fov: 42, push: 0.15 },
  { a: 16.6, b: 19.6, pos: [0.05, 1.62, 6.8], look: [0.1, 0.95, 1.8], fov: 48, push: 0.5 },
  { a: 19.6, b: 23.0, pos: null, fov: 34 },
  { a: 23.0, b: 99, pos: [0.22, 1.32, 5.3], look: [0.22, 1.16, 2.95], fov: 40, push: 0.6 },
];
function setCamera(t) {
  const s = shots.find((s) => t >= s.a && t < s.b) || shots[shots.length - 1];
  const k = ss(s.a, s.b, t);
  if (s.pos === null) { // pocket insert, follows the hero's pocket
    hero.root.updateMatrixWorld(true);
    const pk = hero.pocketG.getWorldPosition(V(0, 0, 0));
    const fwd = V(Math.sin(hero.root.rotation.y), 0, Math.cos(hero.root.rotation.y));
    const side = V(fwd.z, 0, -fwd.x);
    camera.position.copy(pk).addScaledVector(fwd, 0.62 - 0.08 * k).addScaledVector(side, -0.12).add(V(0, 0.16, 0));
    camera.fov = s.fov; camera.updateProjectionMatrix();
    camera.lookAt(pk.clone().add(V(0, 0.05, 0)));
    return;
  }
  const p = V(...s.pos), l = V(...s.look);
  const dir = l.clone().sub(p).normalize();
  p.addScaledVector(dir, s.push * k);
  camera.position.copy(p);
  camera.fov = s.fov; camera.updateProjectionMatrix();
  camera.lookAt(l);
}

// ---------- one frame ----------
const machineWorld = V(-0.3, 1.2, 1.04);
function renderAt(t) {
  // world outside moves +z when the bus drives forward
  world.position.z = busDist(t);
  clouds.rotation.y = t * 0.002;
  const v = busSpeed(t);
  bus.rotation.z = v > 0 ? Math.sin(t * 1.7) * 0.004 * Math.min(1, v / 3) : 0;

  // doors: open until 15.9, close by 16.4
  const dk = ss(15.9, 16.4, t);
  bus.userData.doors.forEach((p, i) => {
    const open = 1 - dk;
    p.scale.z = lerp(1, 0.18, open);
    p.position.z = bus.userData.doorA + (i === 0 ? lerp(0.28, 0.05, open) : lerp(0.82, 1.05, open));
  });
  // ticket machine screen beeps green
  bus.userData.screen.material.color.setHex(t > 3.25 && t < 3.9 ? 0x46e07a : 0x1d4d2c);

  // ----- hero
  const hp = samplePath(heroPath, t);
  const hpPrev = samplePath(heroPath, t - 0.05);
  const moving = Math.hypot(hp.x - hpPrev.x, hp.z - hpPrev.z) / 0.05;
  hero.root.position.copy(hp);
  const toMachine = yawTo(hp, V(-0.6, 0, 0.55));
  let yaw;
  if (t < 0.35) yaw = -Math.PI / 2;
  else if (t < 2.35) yaw = Math.atan2(hp.x - hpPrev.x, hp.z - hpPrev.z);
  else if (t < 16.7) yaw = toMachine;
  else if (t < 18.4) yaw = lerp(toMachine + 2 * Math.PI, Math.atan2(0.15, 1.2) + 2 * Math.PI, ss(16.7, 17.4, t));
  else yaw = lerp(Math.atan2(0.15, 1.2), 0, ss(18.4, 19.0, t));
  if (t > 2.2 && t < 2.6) yaw = lerp(Math.atan2(-0.95, -0.52), toMachine, ss(2.2, 2.6, t));
  if (t >= 11.2 && t < 13.9) yaw = toMachine - 0.28; // cheat a little toward the close-up camera
  setYaw(hero, yaw);
  const wd = walkDist(t);
  const wamt = clamp(moving / 0.6);
  walkLegs(hero, wd * (Math.PI * 2 / 0.62), wamt);
  hero.root.position.y += Math.abs(Math.sin(wd * Math.PI * 2 / 0.62)) * 0.018 * wamt;
  hero.torso.rotation.set(0.04 * wamt, 0, 0);
  hero.neck.rotation.set(0, 0, 0);
  if (v > 0) hero.torso.rotation.z = Math.sin(t * 1.7 + 0.5) * 0.015;
  // arms
  restArms(hero, Math.sin(wd * Math.PI * 2 / 0.62) * wamt, 0.07);
  // pay: right hand to the machine
  const pay = ss(2.75, 3.15, t) * (1 - ss(3.8, 4.2, t));
  if (pay > 0) {
    hero.root.updateMatrixWorld(true);
    const rest = hero.arms.R.hand.getWorldPosition(V(0, 0, 0));
    reachWorld(hero, 'R', rest.lerp(machineWorld, pay), V(-0.6, -1, -0.2));
  }
  // lip tap: right hand comes up, taps twice, goes out first, then down
  const hr = hero.hr, mouthL = V(0, hero.o.torsoH - 0.04 + hr * 0.95 - hr * 0.3, hr * 0.95);
  const up = ss(11.45, 11.8, t), outk = ss(13.1, 13.35, t), down = ss(13.3, 13.7, t);
  if (up > 0 && down < 1) {
    const tap = pulse(t, 11.98, 0.07) + pulse(t, 12.72, 0.07);
    const target = mouthL.clone().add(V(-0.02, -0.035, 0.09 + 0.06 * (1 - tap) + 0.12 * outk));
    const rest = V(-0.2, 0.0, 0.05);
    reach(hero, 'R', rest.clone().lerp(target, up * (1 - down)), V(-1, -0.6, 0));
  }
  // hold the pole
  const hold = ss(18.1, 18.6, t);
  if (hold > 0) reachWorld(hero, 'L', V(0.43, 1.22, 2.95), V(1, -0.5, -0.5));
  // hand into the pocket
  const pocketIn = ss(23.1, 23.6, t);
  if (pocketIn > 0) {
    const pkL = hero.pocketG.position.clone().add(V(0, 0.01, 0.05));
    const restR = V(-0.24, -0.02, 0.03);
    reach(hero, 'R', restR.lerp(pkL, pocketIn), V(-1, 0, -0.4));
  }
  // face
  let smile = 1, talk = 0, flat = 0, wide = 0, brow = 0;
  talk = talking(t, 4.75, 5.95);
  if (t > 6.6 && t < 13.5) { smile = 1 - ss(6.6, 7.0, t); wide = ss(8.8, 9.4, t) * (1 - ss(13.2, 13.6, t)); brow = wide; }
  if (t >= 13.5) smile = ss(13.6, 14.1, t);
  if (t > 20.0 && t < 22.4) { wide = pulse(t, 21.2, 0.5) * 0.7; brow = wide; }
  face(hero, { blink: blinkAt(t, [1.2, 3.9, 6.2, 10.6, 14.8, 17.9, 20.4, 24.6]), smile, talk, flat, wide, brow });
  // look at the camera during the question
  if (t > 23.0) hero.neck.rotation.x = -0.05;
  // scarf lags behind movement and flutters
  const lag = clamp(moving / 0.8) * 0.9 + (v > 0 ? 0.15 : 0);
  hero.tail.rotation.x = -0.15 - lag * 0.5 + Math.sin(t * 6) * 0.08 * (0.3 + lag);
  hero.tail2.rotation.x = -lag * 0.4 + Math.sin(t * 6 - 1) * 0.12 * (0.3 + lag);
  // pocket gets fatter after the note drops in
  const fat = ss(21.25, 21.45, t);
  hero.pocket.scale.set(1 + fat * 0.08, 1 + fat * 0.06, 1 + fat * 1.6 + pulse(t, 21.4, 0.06) * 0.6);

  // ----- note: appears above the pocket and drops in
  hero.root.updateMatrixWorld(true);
  const pkW = hero.pocketG.getWorldPosition(V(0, 0, 0));
  const nd = ss(20.75, 21.3, t);
  note.visible = t > 20.55 && t < 21.32;
  note.position.copy(pkW).add(V(0, 0.2 * (1 - nd * nd) + 0.02, 0));
  note.rotation.set(0.2, hero.root.rotation.y + Math.sin(t * 9) * 0.3 * (1 - nd), Math.sin(t * 7) * 0.4 * (1 - nd));
  note.scale.setScalar(ss(20.55, 20.75, t) * (1 - ss(21.2, 21.32, t) * 0.6));

  // ----- driver
  const heroHead = hero.root.position.clone().add(V(0, 1.1, 0));
  const dYawBody = t < 16.1 ? 1.55 : lerp(1.55, Math.PI, ss(16.1, 16.6, t));
  setYaw(driver, dYawBody);
  const want = yawTo(driver.root.position, heroHead) - dYawBody;
  driver.neck.rotation.y = t < 16.1 ? clamp(want, -1.1, 1.1) * ss(0.8, 1.6, t) : lerp(clamp(want, -1.1, 1.1), 0, ss(16.0, 16.4, t));
  driver.neck.rotation.x = t < 16.1 ? -0.06 : 0;
  const chewing = t < 7.25 || t > 15.95;
  const chew = chewing ? 0.45 + 0.4 * Math.abs(Math.sin(t * 7.5)) : 0;
  const dTalk = talking(t, 15.35, 15.75, 9);
  face(driver, { blink: blinkAt(t, [2.0, 9.9]) || (t > 14.25 && t < 14.62 ? Math.max(0, 1 - Math.abs(((t - 14.25) % 0.18) - 0.09) / 0.09) : 0),
    smile: 0, talk: dTalk > 0 ? dTalk : chew * 0.5, flat: 0, wide: t > 7.25 && t < 14.2 ? 0.5 : 0, brow: t > 7.25 && t < 14.2 ? 0.6 : 0 });
  driver.head.position.y = driver.hr * 0.95 + (chewing ? Math.sin(t * 15) * 0.004 : 0);
  // driver arms: on the wheel when driving, on the knees otherwise
  if (t < 16.3) {
    reach(driver, 'L', V(0.2, 0.12, 0.3), V(1, -0.5, 0));
    reach(driver, 'R', V(-0.2, 0.12, 0.3), V(-1, -0.5, 0));
  } else {
    reachWorld(driver, 'L', V(-0.65, 1.02, -0.24), V(1, -1, 0));
    reachWorld(driver, 'R', V(-0.99, 1.02, -0.24), V(-1, -1, 0));
  }

  // ----- old ladies turn around together, slowly, then back
  const turn = ss(8.9, 10.5, t) * (1 - ss(13.3, 14.3, t));
  for (const L of [lady1, lady2]) {
    const want = yawTo(L.root.position, heroHead) - Math.PI;
    const w = Math.atan2(Math.sin(want), Math.cos(want));
    L.torso.rotation.y = w * 0.4 * turn;
    L.neck.rotation.y = w * 0.6 * turn;
    restArms(L, 0, 0.04);
    reach(L, 'L', V(0.06, 0.1, 0.24), V(1, -0.3, 0));
    reach(L, 'R', V(-0.06, 0.1, 0.24), V(-1, -0.3, 0));
    face(L, { blink: blinkAt(t, [3.1, 12.0, 18.2].map((b) => b + (L === lady2 ? 0.25 : 0))), smile: 0.4, talk: 0, wide: turn * 0.6, brow: turn * 0.7 });
  }

  setCamera(t);
  renderer.render(scene, camera);
}

window.renderAt = renderAt;
window.TOTAL = T.end;
const q = new URLSearchParams(location.search);
renderAt(parseFloat(q.get('t') || '0'));
window.ready = true;
