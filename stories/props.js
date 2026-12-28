// Props for the shorts. All are registered, so beginFrame hides them like the built-in props.
import { THREE, mk, cyl, sph, box, M, Mu } from '../lib.js';
import { registerProp } from '../world.js';
const glow = (c) => new THREE.MeshBasicMaterial({ color: c });
function jar() {
  const g = new THREE.Group();
  mk(cyl(0.075, 0.075, 0.17, 24), new THREE.MeshToonMaterial({ color: 0xcfeeff, transparent: true, opacity: 0.38, depthWrite: false }), g, [0, 0.085, 0]);
  mk(cyl(0.077, 0.077, 0.012, 24), Mu(0xbfe6fb, { transparent: true, opacity: 0.6 }), g, [0, 0.006, 0]);
  const lid = mk(cyl(0.082, 0.082, 0.035, 24), M(0xd94a4a), g, [0, 0.19, 0]); g.userData.lid = lid;
  const core = mk(sph(0.035, 16, 12), glow(0xfff2a0), g, [0, 0.085, 0]); g.userData.core = core;
  const halo = mk(sph(0.06, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.35, depthWrite: false }), core, [0, 0, 0]);
  g.userData.sparks = Array.from({ length: 5 }, () => mk(sph(0.008, 8, 6), glow(0xffffff), g, [0, 0.085, 0]));
  g.userData.setGlow = (k, t) => { core.visible = k > 0.01; core.scale.setScalar(0.4 + 0.8 * k); g.userData.sparks.forEach((s, i) => { s.visible = k > 0.01; const a = t * 3 + i * 1.26; s.position.set(Math.cos(a) * 0.045, 0.085 + Math.sin(a * 1.7) * 0.04, Math.sin(a) * 0.045); }); };
  return g;
}
// a laugh: a glowing ball with a halo (no words)
function laughBall() {
  const g = new THREE.Group();
  mk(sph(0.04, 16, 12), glow(0xfff2a0), g);
  mk(sph(0.075, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffd84a, transparent: true, opacity: 0.35, depthWrite: false }), g);
  for (let i = 0; i < 4; i++) mk(sph(0.01, 8, 6), glow(0xffffff), g, [Math.cos(i * 1.57) * 0.07, Math.sin(i * 1.57) * 0.07, 0]);
  return g;
}
function flower(kind = 'daisy', color = 0xffffff) {
  const g = new THREE.Group();
  mk(cyl(0.006, 0.006, 0.08, 6), M(0x3f9a3f), g, [0, 0.04, 0]);
  mk(box(0.035, 0.004, 0.018), M(0x4caf50), g, [0.018, 0.035, 0], [0, 0, 0.5]);
  const head = new THREE.Group(); head.position.y = 0.085; g.add(head);
  if (kind === 'tulip') {
    for (let i = 0; i < 3; i++) mk(sph(0.022, 12, 10), M(color), head, [Math.cos(i * 2.09) * 0.012, 0.012, Math.sin(i * 2.09) * 0.012], [0, 0, 0], [0.8, 1.4, 0.8]);
  } else {
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; mk(sph(0.014, 10, 8), M(color), head, [Math.cos(a) * 0.022, 0, Math.sin(a) * 0.022], [0, -a, 0], [1.5, 0.45, 0.8]); }
    mk(sph(0.013, 12, 10), M(0xf5c518), head, [0, 0.005, 0]);
  }
  g.userData.head = head; g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}
function bee() {
  const g = new THREE.Group();
  mk(sph(0.018, 12, 10), M(0xf5c518), g, [0, 0, 0], [0, 0, 0], [1.4, 1, 1]);
  mk(cyl(0.0185, 0.0185, 0.008, 12), M(0x222222), g, [0.004, 0, 0], [0, 0, Math.PI / 2]);
  mk(cyl(0.016, 0.016, 0.007, 12), M(0x222222), g, [-0.012, 0, 0], [0, 0, Math.PI / 2]);
  const wm = new THREE.MeshToonMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 });
  g.userData.w = [mk(sph(0.014, 8, 6), wm, g, [0, 0.016, 0.008], [0, 0, 0], [1, 0.25, 0.6]), mk(sph(0.014, 8, 6), wm, g, [0, 0.016, -0.008], [0, 0, 0], [1, 0.25, 0.6])];
  return g;
}
function puddle() { const g = new THREE.Group(); mk(cyl(0.16, 0.16, 0.004, 24), M(0xf5a623), g, [0, 0.002, 0], [0, 0, 0], [1, 1, 0.7]); mk(cyl(0.06, 0.06, 0.004, 16), M(0xf5a623), g, [0.17, 0.002, 0.05]); return g; }
function teddy() {
  const g = new THREE.Group(), c = M(0xa86b3c), l = M(0xd9a77a);
  mk(sph(0.07, 16, 12), c, g, [0, 0.07, 0], [0, 0, 0], [1, 1.1, 0.9]);
  const h = mk(sph(0.055, 16, 12), c, g, [0, 0.17, 0]);
  for (const s of [-1, 1]) { mk(sph(0.02, 10, 8), c, h, [s * 0.04, 0.04, 0]); mk(sph(0.03, 10, 8), c, g, [s * 0.07, 0.09, 0.01]); mk(sph(0.032, 10, 8), c, g, [s * 0.04, 0.01, 0.03]); mk(sph(0.007, 8, 6), M(0x1a1a1a), h, [s * 0.018, 0.012, 0.05]); }
  mk(sph(0.022, 10, 8), l, h, [0, -0.012, 0.045]); mk(sph(0.008, 8, 6), M(0x1a1a1a), h, [0, -0.004, 0.065]);
  return g;
}
function paper() { const g = new THREE.Group(); mk(box(0.21, 0.002, 0.28), M(0xfdfbf3), g); for (let i = 0; i < 6; i++) mk(box(0.16, 0.0025, 0.004), M(0x9db8d8), g, [0, 0.001, -0.1 + i * 0.04]); return g; }
function scribble() { const g = paper(); for (let i = 0; i < 7; i++) mk(box(0.12, 0.003, 0.008), M(i % 2 ? 0xe74c3c : 0x8e44ad), g, [(i % 3 - 1) * 0.03, 0.002, -0.09 + i * 0.03], [0, i * 0.9, 0]); return g; }
export const SP = {
  jar: registerProp(jar()), laugh: registerProp(laughBall()), puddle: registerProp(puddle()), teddy: registerProp(teddy()),
  paper: registerProp(paper()), scribble: registerProp(scribble()),
  flowers: [['daisy', 0xffffff], ['tulip', 0xe8445a], ['daisy', 0xffd1e8], ['tulip', 0xf5c518], ['daisy', 0xc9a0ff], ['tulip', 0xff8a3d], ['daisy', 0x8fd3ff], ['tulip', 0xff5fa2], ['daisy', 0xffffff], ['tulip', 0x9b59b6], ['daisy', 0xfff0a0], ['tulip', 0xe8445a]].map(([k, c]) => registerProp(flower(k, c))),
  kipFlower: registerProp(flower('daisy', 0xffd84a)),
  bees: Array.from({ length: 5 }, () => registerProp(bee())),
};
// flowers on a puppet's head (n of them, the newest growing with k)
export function headFlowers(P, n, kNewest = 1, list = SP.flowers, t = 0) {
  const top = P.hr * 1.18;
  for (let i = 0; i < n; i++) {
    const f = list[i]; P.head.add(f); f.visible = true;
    const a = i * 2.4, r = i === 0 ? 0 : Math.min(0.9, 0.35 + i * 0.05) * P.hr;
    const tilt = i === 0 ? 0 : 0.45 + (i % 3) * 0.12;
    f.position.set(Math.cos(a) * r * 0.9, top - (i === 0 ? 0 : 0.02 + (r / P.hr) * 0.12 * P.hr), Math.sin(a) * r * 0.9);
    f.rotation.set(Math.sin(a) * tilt, 0, -Math.cos(a) * tilt);
    const k = i === n - 1 ? kNewest : 1;
    f.scale.setScalar(2.3 * Math.max(0.001, k) * (1 + 0.25 * Math.sin(Math.min(1, k) * Math.PI)));
    f.userData.head.rotation.y = Math.sin(t * 2 + i) * 0.2;
  }
}
// pop timing: 0 -> 1 with a small overshoot
export const popK = (t, t0) => (t < t0 ? 0 : Math.min(1, (t - t0) / 0.25));
// a white flash overlay (swaps) and a cool rewind tint
export const flash = (c, t0, w = 0.12) => { const a = Math.exp(-Math.pow((c.t - t0) / w, 2)); if (a > 0.01) c.over.push({ c: 0xffffff, a: Math.min(1, a * 1.1) }); };
export const rewindTint = (c, a) => { if (a > 0.01) c.over.push({ c: 0x6fa8ff, a: 0.28 * a }); };
