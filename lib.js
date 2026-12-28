// Shared engine: renderer, helpers, puppets, motion helpers.
// Every frame is computed from time alone, so renders are repeatable.
import * as THREE from 'three';
export { THREE };

const QS = new URLSearchParams(location.search);
export const W = +(QS.get('w') || 1280), H = +(QS.get('h') || 720);
// portrait (Shorts): keep about 60% of the landscape width in view by widening the vertical fov
export const FOVK = W < H ? (0.6 * (16 / 9)) / (W / H) : 1;
export const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H);
renderer.setPixelRatio(+(new URLSearchParams(location.search).get('pr') || 1));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.autoClear = false;
document.body.appendChild(renderer.domElement);
export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(45, W / H, 0.03, 600);

// ---------- helpers ----------
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const ss = (a, b, t) => { const k = clamp((t - a) / (b - a)); return k * k * (3 - 2 * k); };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const pulse = (t, at, w = 0.12) => Math.exp(-Math.pow((t - at) / w, 2));
export const yawTo = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);
export const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export const grad = new THREE.DataTexture(new Uint8Array([120, 175, 225, 255]), 4, 1, THREE.RedFormat);
grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.needsUpdate = true;
const matCache = {};
export const M = (c, o = {}) => {
  const key = c + JSON.stringify(o);
  if (!o.map && matCache[key]) return matCache[key];
  const m = new THREE.MeshToonMaterial({ color: c, gradientMap: grad, ...o });
  if (!o.map) matCache[key] = m;
  return m;
};
export const Mu = (c, o = {}) => new THREE.MeshToonMaterial({ color: c, gradientMap: grad, ...o }); // uncached
export const B = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, ...o });
export const GLASS = new THREE.MeshToonMaterial({ color: 0xcfe8f7, gradientMap: grad, transparent: true, opacity: 0.18, depthWrite: false });

export function mk(geo, mat, parent, pos = [0, 0, 0], rot = [0, 0, 0], scl) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(...pos); m.rotation.set(...rot);
  if (scl) m.scale.set(...scl);
  m.castShadow = true; m.receiveShadow = true;
  if (parent) parent.add(m);
  return m;
}
export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const sph = (r, ws = 24, hs = 16) => new THREE.SphereGeometry(r, ws, hs);
export const cyl = (rt, rb, h, s = 20) => new THREE.CylinderGeometry(rt, rb, h, s);
export const cap = (r, len) => new THREE.CapsuleGeometry(r, Math.max(0.01, len - 2 * r), 6, 12);
export const plane = (w, h) => new THREE.PlaneGeometry(w, h);

let seed = 7;
export const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
export const setSeed = (s) => { seed = s; };

export function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
}
// a room shell: floor, ceiling and inward-facing walls (cameras outside a wall see through it)
export function room(parent, { w, d, h, floor, wall, ceil = 0xfaf7f0, floorMap, wallMap, skip = [] }) {
  const g = new THREE.Group(); parent.add(g);
  const fm = floorMap ? M(0xffffff, { map: floorMap }) : M(floor);
  mk(plane(w, d), fm, g, [0, 0, 0], [-Math.PI / 2, 0, 0]);
  mk(plane(w, d), M(ceil), g, [0, h, 0], [Math.PI / 2, 0, 0]);
  const wm = wallMap ? M(0xffffff, { map: wallMap }) : M(wall);
  const walls = { back: [[0, h / 2, -d / 2], [0, 0, 0], w], front: [[0, h / 2, d / 2], [0, Math.PI, 0], w],
    left: [[-w / 2, h / 2, 0], [0, Math.PI / 2, 0], d], right: [[w / 2, h / 2, 0], [0, -Math.PI / 2, 0], d] };
  g.userData.walls = {};
  for (const [k, [p, r, len]] of Object.entries(walls)) {
    if (skip.includes(k)) continue;
    const m = mk(plane(len, h), wm, g, p, r); m.castShadow = false; g.userData.walls[k] = m;
  }
  // skirting
  for (const [k, [p, r, len]] of Object.entries(walls)) {
    if (skip.includes(k)) continue;
    const s = mk(plane(len, 0.1), M(0xffffff), g, [p[0], 0.05, p[2]], r);
    s.position.add(V(0, 0, 0)); s.translateZ(0.005);
  }
  return g;
}
// a window opening drawn on a wall: frame + glass + light through it (the sky shows through the gap we leave)
export function windowFrame(parent, pos, rot, w, h, color = 0xffffff) {
  const g = new THREE.Group(); g.position.set(...pos); g.rotation.set(...rot); parent.add(g);
  const t = 0.07;
  mk(box(w + t * 2, t, 0.1), M(color), g, [0, h / 2, 0]);
  mk(box(w + t * 2, t * 1.4, 0.16), M(color), g, [0, -h / 2, 0.03]);
  mk(box(t, h, 0.1), M(color), g, [-w / 2, 0, 0]);
  mk(box(t, h, 0.1), M(color), g, [w / 2, 0, 0]);
  mk(box(t * 0.6, h, 0.08), M(color), g, [0, 0, 0]);
  mk(plane(w, h), GLASS, g, [0, 0, 0]);
  return g;
}
// wall with a rectangular hole (built from 4 planes facing +z in local space)
export function holeWall(parent, pos, rot, w, h, hx, hy, hw, hh, mat) {
  const g = new THREE.Group(); g.position.set(...pos); g.rotation.set(...rot); parent.add(g);
  const L = hx - hw / 2 + w / 2, R = w / 2 - (hx + hw / 2), Bt = hy - hh / 2, T = h - (hy + hh / 2);
  if (L > 0) mk(plane(L, h), mat, g, [-w / 2 + L / 2, h / 2, 0]);
  if (R > 0) mk(plane(R, h), mat, g, [w / 2 - R / 2, h / 2, 0]);
  if (Bt > 0) mk(plane(hw, Bt), mat, g, [hx, Bt / 2, 0]);
  if (T > 0) mk(plane(hw, T), mat, g, [hx, h - T / 2, 0]);
  g.children.forEach((m) => { m.castShadow = false; });
  return g;
}

// ---------- overlay (flashback tint, fades) ----------
const ovScene = new THREE.Scene();
const ovCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const ovMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0, depthTest: false });
ovScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), ovMat));
export function draw(over) {
  renderer.clear();
  renderer.render(scene, camera);
  for (const o of over) {
    if (o.a <= 0.001) continue;
    ovMat.color.setHex(o.c); ovMat.opacity = o.a; ovMat.blending = o.mul ? THREE.MultiplyBlending : THREE.NormalBlending;
    ovMat.premultipliedAlpha = !!o.mul;
    renderer.clearDepth();
    renderer.render(ovScene, ovCam);
  }
}

// ---------- puppets ----------
export function person(o) {
  const P = { o, root: new THREE.Group(), legs: [], arms: {} };
  P.skinM = Mu(o.skin); P.skinBase = new THREE.Color(o.skin);
  const skin = P.skinM;
  const hipY = o.thigh + o.shin; P.hipY = hipY;
  const legM = o.legMap ? M(0xffffff, { map: o.legMap }) : M(o.legColor);
  for (const s of [1, -1]) {
    const hip = new THREE.Group(); hip.position.set(s * o.hipW, hipY, 0); P.root.add(hip);
    mk(cap(o.legR, o.thigh + 0.04), legM, hip, [0, -o.thigh / 2, 0]);
    const knee = new THREE.Group(); knee.position.y = -o.thigh; hip.add(knee);
    mk(cap(o.legR * 0.92, o.shin + 0.04), legM, knee, [0, -o.shin / 2, 0]);
    const shoe = new THREE.Group(); shoe.position.set(0, -o.shin + 0.035, 0.03); knee.add(shoe);
    mk(sph(1, 16, 10), M(o.shoe), shoe, [0, 0, 0], [0, 0, 0], [o.legR * 1.3, o.legR * 0.75, o.legR * 2.1]);
    if (o.loafer) {
      mk(box(o.legR * 2.4, 0.016, o.legR * 4.0), M(0xc8955a), shoe, [0, -o.legR * 0.62, 0]);
      mk(box(o.legR * 1.6, 0.012, 0.018), M(0x3a2418), shoe, [0, o.legR * 0.45, o.legR * 0.9]);
      mk(sph(0.008, 8, 6), M(0xe0b33a), shoe, [0, o.legR * 0.55, o.legR * 0.95]);
    }
    P.legs.push({ hip, knee, side: s });
  }
  const torso = new THREE.Group(); torso.position.y = hipY; P.root.add(torso); P.torso = torso;
  const coatM = o.coatMap ? M(0xffffff, { map: o.coatMap }) : M(o.coat);
  P.coatM = coatM;
  if (o.round) {
    mk(sph(o.torsoR, 28, 20), coatM, torso, [0, o.torsoH * 0.45, 0], [0, 0, 0], [1, o.torsoH / (2 * o.torsoR) * 1.05, 0.9]);
    mk(cyl(o.torsoR * 0.55, o.torsoR * 0.55, 0.06, 16), M(0x3b3b36), torso, [0, o.torsoH * 0.18, 0]);
  } else {
    const flare = o.dress ? 1.45 : 1.12;
    mk(cyl(o.torsoR * 0.82, o.torsoR * flare, o.torsoH, 24), coatM, torso, [0, o.torsoH / 2 - 0.05, 0]);
    mk(new THREE.SphereGeometry(o.torsoR * 0.82, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), coatM, torso, [0, o.torsoH - 0.05, 0]);
    if (o.buttons !== false) for (let i = 0; i < 3; i++) mk(sph(0.012, 8, 6), M(o.button || 0xffffff), torso, [0, o.torsoH * (0.25 + i * 0.22), o.torsoR * (1.02 - i * 0.07)]);
  }
  const shY = o.torsoH - (o.round ? 0.14 : 0.1);
  const shX = o.round ? o.torsoR * 0.92 : o.torsoR * 0.86 + o.armR * 0.5;
  for (const [name, s] of [['L', 1], ['R', -1]]) {
    const sh = new THREE.Group(); sh.position.set(s * shX, shY, 0); torso.add(sh);
    const sleeveM = o.sleeve ? M(o.sleeve) : coatM;
    mk(sph(o.armR * 1.15, 12, 10), sleeveM, sh);
    mk(cap(o.armR, o.upper + 0.02), sleeveM, sh, [0, -o.upper / 2, 0]);
    const el = new THREE.Group(); el.position.y = -o.upper; sh.add(el);
    mk(cap(o.armR * 0.93, o.fore + 0.02), sleeveM, el, [0, -o.fore / 2, 0]);
    mk(cyl(o.armR * 1.08, o.armR * 1.08, 0.03, 12), M(o.cuff || o.coat), el, [0, -o.fore + 0.01, 0]);
    const hand = mk(sph(o.armR * 1.2, 14, 10), skin, el, [0, -o.fore - o.armR * 0.7, 0], [0, 0, 0], [1, 1.1, 0.9]);
    const grip = new THREE.Group(); grip.position.set(0, -o.fore - o.armR * 0.9, o.armR * 0.6); el.add(grip);
    P.arms[name] = { sh, el, hand, grip, side: s };
  }
  const neck = new THREE.Group(); neck.position.y = o.torsoH - 0.04; torso.add(neck); P.neck = neck;
  const hr = o.headR;
  const head = new THREE.Group(); head.position.y = hr * 0.95; neck.add(head); P.head = head;
  mk(sph(hr, 32, 24), skin, head);
  P.earM = o.bigEars ? Mu(o.skin) : skin;
  const es = o.bigEars ? 1.9 : 1;
  for (const s of [1, -1]) mk(sph(hr * 0.18 * es, 12, 8), P.earM, head, [s * hr * (0.97 + (es - 1) * 0.1), -hr * 0.05, 0], [0, 0, 0], [0.5, 1, 0.8]);
  mk(sph(hr * 0.1, 12, 8), M(o.nose || o.skin), head, [0, -hr * 0.06, hr * 0.99]);
  P.eyes = []; P.brows = [];
  const eyeS = o.bigEyes ? 1.35 : 1;
  for (const s of [1, -1]) {
    const e = new THREE.Group(); e.position.set(s * hr * 0.34, hr * (o.eyeY ?? 0.12), hr * 0.92); head.add(e);
    mk(sph(hr * 0.105 * eyeS, 14, 10), B(0x1c1a1f), e, [0, 0, 0], [0, 0, 0], [1, 1.4, 0.55]);
    mk(sph(hr * 0.035 * eyeS, 8, 6), B(0xffffff), e, [hr * 0.035, hr * 0.05, hr * 0.05]);
    e.rotation.y = s * 0.33; P.eyes.push(e);
    const brow = mk(cap(hr * 0.028, hr * 0.26), M(o.brow || 0x3a2a20), head, [s * hr * 0.34, hr * (o.browY ?? 0.38), hr * 0.9], [0, 0, Math.PI / 2 - s * 0.12]);
    brow.userData.s = s; P.brows.push(brow);
  }
  P.smile = mk(new THREE.TorusGeometry(hr * 0.2, hr * 0.032, 6, 20, Math.PI), B(0x5b2330), head, [0, -hr * 0.28, hr * 0.955], [0.25, 0, Math.PI]);
  P.frown = mk(new THREE.TorusGeometry(hr * 0.16, hr * 0.03, 6, 20, Math.PI), B(0x5b2330), head, [0, -hr * 0.36, hr * 0.93], [0.3, 0, 0]);
  P.mouth = mk(sph(hr * 0.15, 16, 12), B(0x6b2433), head, [0, -hr * 0.33, hr * 0.92], [0.3, 0, 0], [1, 0.6, 0.45]);
  P.flat = mk(cap(hr * 0.028, hr * 0.26), B(0x5b2330), head, [0, -hr * 0.3, hr * 0.955], [0.3, 0, Math.PI / 2]);
  P.root.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  P.hr = hr;
  return P;
}
export function finish(P) { P.root.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return P; }

const _u = new THREE.Vector3(), _f = new THREE.Vector3(), _x = new THREE.Vector3(), _y = new THREE.Vector3(), _z = new THREE.Vector3(), _m = new THREE.Matrix4();
export function reach(P, name, target, pole) {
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
export function reachWorld(P, name, wp, poleLocal) {
  P.root.updateMatrixWorld(true);
  reach(P, name, P.torso.worldToLocal(wp.clone()), poleLocal);
}
export function handWorld(P, name) { P.root.updateMatrixWorld(true); return P.arms[name].grip.getWorldPosition(V(0, 0, 0)); }
export function restArms(P, swing = 0, out = 0.07) {
  for (const n of ['L', 'R']) {
    const s = P.arms[n].side;
    const y = P.arms[n].sh.position.y - (P.o.upper + P.o.fore) * 0.97;
    const sw = (n === 'L' ? 1 : -1) * swing;
    reach(P, n, V(P.arms[n].sh.position.x + s * out, y + Math.abs(sw) * 0.06, sw * 0.22 + 0.02), V(s * 0.3, 0, -1));
  }
}
// arm targets in torso space, handy presets
export function armTo(P, n, x, y, z, pole) { reach(P, n, V(x, y, z), pole || V(P.arms[n].side * 1, -0.6, -0.2)); }
export function face(P, { blink = 0, smile = 0.5, talk = 0, frown = 0, wide = 0, brow = 0, sad = 0 } = {}) {
  for (const e of P.eyes) e.scale.set(1 + wide * 0.18, Math.max(0.08, (1 - blink)) * (1 + wide * 0.25), 1);
  const showSmile = smile > 0.05 && talk < 0.05 && frown < 0.05;
  P.smile.visible = showSmile;
  P.smile.scale.set(0.7 + 0.5 * smile, 0.7 + 0.6 * smile, 1);
  P.frown.visible = frown >= 0.05 && talk < 0.05;
  P.frown.scale.set(0.7 + 0.4 * frown, 0.6 + 0.6 * frown, 1);
  P.flat.visible = !showSmile && !P.frown.visible && talk < 0.05;
  P.mouth.visible = talk >= 0.05;
  P.mouth.scale.set(1, 0.25 + 0.75 * talk, 0.45);
  P.brows.forEach((b) => {
    b.position.y = P.hr * ((P.o.browY ?? 0.38) + brow * 0.06);
    b.rotation.z = Math.PI / 2 - b.userData.s * (0.12 - sad * 0.35);
  });
}
export function walkLegs(P, phase, amt) {
  for (const L of P.legs) {
    const ph = phase + (L.side > 0 ? 0 : Math.PI);
    L.hip.rotation.set(-Math.sin(ph) * 0.45 * amt, 0, 0);
    L.knee.rotation.set(Math.max(0, Math.cos(ph)) * 0.7 * amt, 0, 0);
  }
}
export function sit(P) { for (const L of P.legs) { L.hip.rotation.set(-Math.PI / 2, 0, 0); L.knee.rotation.set(Math.PI / 2, 0, 0); } }
export function sitCross(P) {
  for (const L of P.legs) { L.hip.rotation.set(-Math.PI / 2 + 0.15, 0, -L.side * 1.0); L.knee.rotation.set(2.5, 0, 0); }
}
export function resetPerson(P) {
  P.root.visible = true; P.root.rotation.set(0, 0, 0);
  for (const L of P.legs) { L.hip.rotation.set(0, 0, 0); L.knee.rotation.set(0, 0, 0); }
  P.torso.position.set(0, P.hipY, 0); P.torso.rotation.set(0, 0, 0);
  P.neck.rotation.set(0, 0, 0); P.head.position.set(0, P.hr * 0.95, 0); P.head.rotation.set(0, 0, 0);
  P.skinM.color.copy(P.skinBase);
  if (P.earM !== P.skinM) P.earM.color.copy(P.skinBase);
  restArms(P);
  face(P, {});
  if (P.reset) P.reset();
}
// stand a puppet on a floor point
export function place(P, x, y, z, yaw = 0) { P.root.position.set(x, y, z); P.root.rotation.y = yaw; }
// sit on a seat whose top is at height seatY
export function seat(P, x, seatY, z, yaw = 0) {
  sit(P); P.root.position.set(x, seatY - P.hipY * P.root.scale.y + 0.02, z); P.root.rotation.y = yaw;
}
export function talking(t, a, b, rate = 11) {
  return (t > a && t < b) ? (0.35 + 0.65 * Math.abs(Math.sin((t - a) * rate))) * ss(a, a + 0.05, t) * (1 - ss(b - 0.05, b, t)) : 0;
}
export const blinkAt = (t, list) => Math.max(0, ...list.map((b) => 1 - Math.abs(t - b) / 0.08));

// walk along a path of [t, x, z] keys (y = floor). returns {moving}
export function walkPath(P, keys, t, y = 0, stride = 0.6) {
  const at = (s) => {
    if (s <= keys[0][0]) return [keys[0][1], keys[0][2]];
    for (let i = 1; i < keys.length; i++) if (s <= keys[i][0]) {
      const a = keys[i - 1], b = keys[i], k = ss(a[0], b[0], s) * 0.25 + (s - a[0]) / (b[0] - a[0]) * 0.75;
      return [lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
    }
    const l = keys[keys.length - 1]; return [l[1], l[2]];
  };
  const [x, z] = at(t), [px, pz] = at(t - 0.04);
  let dist = 0, [qx, qz] = at(keys[0][0]);
  for (let s = keys[0][0]; s <= t; s += 1 / 50) { const [ax, az] = at(s); dist += Math.hypot(ax - qx, az - qz); qx = ax; qz = az; }
  const sp = Math.hypot(x - px, z - pz) / 0.04;
  const amt = clamp(sp / 0.5);
  P.root.position.set(x, y + Math.abs(Math.sin(dist * Math.PI * 2 / stride)) * 0.016 * amt, z);
  if (sp > 0.05) P.root.rotation.y = Math.atan2(x - px, z - pz);
  walkLegs(P, dist * Math.PI * 2 / stride, amt);
  restArms(P, Math.sin(dist * Math.PI * 2 / stride) * amt);
  return { moving: amt, x, z };
}
