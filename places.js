// Places and props for video 2. Every place is built around the origin; only one is visible at a time.
import { THREE, scene, M, Mu, B, GLASS, mk, box, sph, cyl, cap, plane, rnd, setSeed, canvasTex, room, windowFrame, holeWall, V } from './lib.js';
import { makeCrowd } from './cast.js';

// ---------- light and sky ----------
export const hemi = new THREE.HemisphereLight(0xeaf4ff, 0x8a7f70, 1.5);
export const amb = new THREE.AmbientLight(0xffffff, 0.35);
export const sun = new THREE.DirectionalLight(0xfff3dd, 2.2);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 80 });
sun.shadow.bias = -0.0004;
scene.add(hemi, amb, sun, sun.target);
const skyTex = canvasTex(4, 256, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#2f7fd8'); gr.addColorStop(0.42, '#7cb8ee'); gr.addColorStop(0.5, '#d4ebff'); gr.addColorStop(1, '#d4ebff');
  g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
});
export const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false }));
scene.add(sky);
export const clouds = new THREE.Group(); scene.add(clouds);
{
  setSeed(7);
  const cm = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false }), cs = new THREE.MeshBasicMaterial({ color: 0xe6eef7, fog: false });
  for (let i = 0; i < 18; i++) {
    const g = new THREE.Group(); const a = rnd() * Math.PI * 2, r = 170 + rnd() * 120;
    g.position.set(Math.cos(a) * r, 40 + rnd() * 55, Math.sin(a) * r);
    const n = 5 + Math.floor(rnd() * 4);
    for (let k = 0; k < n; k++) { const s = 7 + rnd() * 9; const m = new THREE.Mesh(sph(s, 14, 10), k % 3 === 0 ? cs : cm); m.position.set((k - n / 2) * 8 + rnd() * 4, rnd() * 5 - (k % 3 === 0 ? 3 : 0), rnd() * 6); m.scale.y = 0.6; g.add(m); }
    g.lookAt(0, g.position.y, 0); clouds.add(g);
  }
}
const stars = new THREE.Group(); scene.add(stars);
{ setSeed(99); for (let i = 0; i < 160; i++) { const a = rnd() * Math.PI * 2, e = 0.15 + rnd() * 1.2; const m = new THREE.Mesh(sph(0.6 + rnd() * 0.6, 6, 4), new THREE.MeshBasicMaterial({ color: 0xfff8dd, fog: false })); m.position.set(Math.cos(a) * Math.cos(e) * 350, Math.sin(e) * 350, Math.sin(a) * Math.cos(e) * 350); stars.add(m); } }
scene.fog = new THREE.Fog(0xd6ecff, 70, 260);
export function setLight(mode) {
  const night = mode === 'night', eve = mode === 'evening';
  sky.material.color.setHex(night ? 0x1a2a55 : eve ? 0xffc9a0 : 0xffffff);
  clouds.visible = !night; stars.visible = night;
  sun.intensity = night ? 0 : eve ? 1.3 : 2.2;
  sun.color.setHex(eve ? 0xffb37a : 0xfff3dd);
  hemi.intensity = night ? 0.45 : eve ? 1.1 : 1.5;
  hemi.color.setHex(night ? 0x6a7cb0 : 0xeaf4ff);
  amb.intensity = night ? 0.25 : 0.35;
  scene.fog.color.setHex(night ? 0x1a2a55 : eve ? 0xf0c8a8 : 0xd6ecff);
}
export function setSun(x, y, z, tx = 0, ty = 0, tz = 0) { sun.position.set(x, y, z); sun.target.position.set(tx, ty, tz); }

// ---------- props ----------
export function makeNote() {
  const g = new THREE.Group();
  mk(box(0.075, 0.055, 0.004), M(0xfffdf4), g, [0, 0, 0], [0, 0.25, 0]);
  mk(box(0.075, 0.055, 0.004), M(0xf1ead6), g, [0, 0, -0.012], [0, -0.25, 0]);
  return g;
}
export function makeOpenNote() { // an opened note: paper with fold marks only, no written words
  const g = new THREE.Group();
  mk(box(0.15, 0.11, 0.003), M(0xfffdf4), g);
  mk(box(0.003, 0.11, 0.004), M(0xe6dcc4), g, [0, 0, 0.001]);
  mk(box(0.15, 0.003, 0.004), M(0xe6dcc4), g, [0, 0, 0.001]);
  return g;
}
export function makeShoebox() {
  const g = new THREE.Group();
  const bm = M(0x7a9ec7), bd = M(0x5f84ad);
  mk(box(0.42, 0.03, 0.26), bm, g, [0, 0.015, 0]);
  mk(box(0.42, 0.15, 0.02), bm, g, [0, 0.09, 0.12]); mk(box(0.42, 0.15, 0.02), bm, g, [0, 0.09, -0.12]);
  mk(box(0.02, 0.15, 0.26), bm, g, [0.2, 0.09, 0]); mk(box(0.02, 0.15, 0.26), bm, g, [-0.2, 0.09, 0]);
  g.userData.fill = new THREE.Group(); g.add(g.userData.fill);
  setSeed(5);
  for (let i = 0; i < 60; i++) { const n = makeNote(); n.position.set((rnd() - 0.5) * 0.34, 0.04 + rnd() * 0.1, (rnd() - 0.5) * 0.19); n.rotation.set(-Math.PI / 2 + rnd() * 0.5, rnd() * 3, 0); g.userData.fill.add(n); }
  g.userData.heap = new THREE.Group(); g.add(g.userData.heap);
  for (let i = 0; i < 40; i++) { const n = makeNote(); n.position.set((rnd() - 0.5) * 0.3, 0.16 + rnd() * 0.08, (rnd() - 0.5) * 0.16); n.rotation.set(rnd() * 3, rnd() * 3, 0); g.userData.heap.add(n); }
  const lid = new THREE.Group(); lid.position.set(0, 0.165, -0.13); g.add(lid);
  mk(box(0.44, 0.02, 0.28), bd, lid, [0, 0.01, 0.13]);
  mk(box(0.44, 0.05, 0.02), bd, lid, [0, -0.015, 0.27]);
  g.userData.lid = lid;
  // level: 0 empty, 1 some, 2 full, 3 overflowing (lid won't close)
  g.userData.set = (level, lidOpen) => {
    g.userData.fill.visible = level >= 1;
    g.userData.fill.children.forEach((n, i) => { n.visible = level >= 2 || i < 18; });
    g.userData.heap.visible = level >= 3;
    lid.rotation.x = lidOpen ? -1.9 : level >= 3 ? -0.45 : 0;
    lid.position.y = level >= 3 && !lidOpen ? 0.2 : 0.165;
  };
  g.userData.set(1, false);
  return g;
}
// Kip's rocket, a real child's crayon drawing. state: 'plain' | 'moon' | 'folded' | 'foldedmoon'
const rocketCache = {};
export function rocketTex(state) {
  if (rocketCache[state]) return rocketCache[state];
  setSeed(42);
  const t = canvasTex(512, 640, (g, w, h) => {
    g.fillStyle = '#fbf8ef'; g.fillRect(0, 0, w, h);
    const crayon = (path, color, width = 10, jitter = 3) => {
      g.strokeStyle = color; g.lineWidth = width; g.lineCap = 'round'; g.lineJoin = 'round';
      for (let pass = 0; pass < 3; pass++) { g.beginPath(); path.forEach(([x, y], i) => { const jx = x + (rnd() - 0.5) * jitter, jy = y + (rnd() - 0.5) * jitter; i ? g.lineTo(jx, jy) : g.moveTo(jx, jy); }); g.stroke(); }
    };
    const scribble = (cx, cy, rw, rh, color, n = 70) => { g.strokeStyle = color; g.lineWidth = 9; g.lineCap = 'round'; g.globalAlpha = 0.8; g.beginPath(); for (let i = 0; i < n; i++) { const yy = cy - rh + (i / n) * rh * 2; const half = rw * Math.sqrt(Math.max(0, 1 - Math.pow((yy - cy) / rh, 2))); g.moveTo(cx - half + rnd() * 8, yy); g.lineTo(cx + half - rnd() * 8, yy + (rnd() - 0.5) * 6); } g.stroke(); g.globalAlpha = 1; };
    // stars
    for (let i = 0; i < 9; i++) { const x = 40 + rnd() * 430, y = 30 + rnd() * 560; if (Math.abs(x - 250) < 120) continue; crayon([[x - 12, y], [x + 12, y]], '#f2c230', 6); crayon([[x, y - 12], [x, y + 12]], '#f2c230', 6); }
    if (state.includes('moon')) { g.fillStyle = '#f7d83a'; g.beginPath(); g.arc(410, 110, 62, 0, Math.PI * 2); g.fill(); g.fillStyle = '#fbf8ef'; g.beginPath(); g.arc(440, 92, 52, 0, Math.PI * 2); g.fill(); crayon([[372, 70], [355, 110], [370, 155], [410, 172]], '#e0b520', 7); }
    // flames
    scribble(250, 545, 55, 55, '#f39c33', 40); scribble(250, 535, 30, 35, '#f7d83a', 25);
    // body
    scribble(250, 330, 92, 205, '#d9342b', 110);
    crayon([[250, 110], [200, 190], [165, 300], [160, 470], [340, 470], [335, 300], [300, 190], [250, 110]], '#a82219', 9);
    // fins
    scribble(140, 460, 40, 45, '#a82219', 30); scribble(360, 460, 40, 45, '#a82219', 30);
    // three round windows
    for (const y of [230, 315, 400]) { g.fillStyle = '#7ec8f2'; g.beginPath(); g.arc(250 + (rnd() - 0.5) * 6, y, 30, 0, Math.PI * 2); g.fill(); crayon(Array.from({ length: 14 }, (_, i) => [250 + Math.cos(i / 13 * Math.PI * 2) * 32, y + Math.sin(i / 13 * Math.PI * 2) * 32]), '#2b5f8a', 7); }
    if (state.includes('folded')) {
      g.strokeStyle = 'rgba(90,80,60,0.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2 + 4, h); g.moveTo(0, h / 2); g.lineTo(w, h / 2 - 3); g.stroke();
      g.strokeStyle = 'rgba(90,80,60,0.25)'; g.beginPath(); g.moveTo(w / 4, 0); g.lineTo(w / 4 + 3, h); g.moveTo(0, h / 4); g.lineTo(w, h / 4 + 2); g.stroke();
      g.fillStyle = 'rgba(120,100,70,0.08)'; g.fillRect(0, 0, w / 2, h / 2); g.fillRect(w / 2, h / 2, w / 2, h / 2);
      for (let i = 0; i < 30; i++) { g.strokeStyle = 'rgba(120,100,70,0.15)'; g.lineWidth = 2; g.beginPath(); const x = rnd() * w, y = rnd() * h; g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 60, y + (rnd() - 0.5) * 60); g.stroke(); }
    }
  });
  rocketCache[state] = t; return t;
}
export function makeDrawing(tex, w = 0.32, h = 0.4) {
  const g = new THREE.Group();
  g.userData.m = mk(plane(w, h), M(0xffffff, { map: tex }), g);
  mk(box(0.02, 0.02, 0.01), M(0xe74c3c), g, [0, h / 2 - 0.02, 0.005]); // magnet / tape
  g.userData.setTex = (t) => { g.userData.m.material.map = t; g.userData.m.material.needsUpdate = true; };
  return g;
}
export function kidDrawingTex(i) {
  return canvasTex(256, 320, (g, w, h) => {
    setSeed(100 + i);
    g.fillStyle = '#fdfbf3'; g.fillRect(0, 0, w, h);
    const col = ['#2e86de', '#27ae60', '#e67e22', '#8e44ad', '#e74c3c', '#16a085'][i % 6];
    g.lineWidth = 8; g.lineCap = 'round'; g.strokeStyle = col; g.fillStyle = col;
    if (i % 4 === 0) { g.beginPath(); g.arc(128, 120, 50, 0, 7); g.fill(); g.strokeStyle = '#f1c40f'; for (let a = 0; a < 6.28; a += 0.6) { g.beginPath(); g.moveTo(128 + Math.cos(a) * 60, 120 + Math.sin(a) * 60); g.lineTo(128 + Math.cos(a) * 85, 120 + Math.sin(a) * 85); g.stroke(); } }
    if (i % 4 === 1) { g.fillRect(70, 150, 120, 100); g.fillStyle = '#c0392b'; g.beginPath(); g.moveTo(55, 155); g.lineTo(130, 80); g.lineTo(205, 155); g.fill(); g.fillStyle = '#f9e79f'; g.fillRect(110, 195, 35, 55); }
    if (i % 4 === 2) { g.beginPath(); g.ellipse(128, 190, 60, 45, 0, 0, 7); g.fill(); g.beginPath(); g.arc(128, 120, 38, 0, 7); g.fill(); g.beginPath(); g.moveTo(98, 95); g.lineTo(105, 65); g.lineTo(118, 88); g.moveTo(138, 88); g.lineTo(151, 65); g.lineTo(158, 95); g.fill(); }
    if (i % 4 === 3) { g.strokeStyle = '#27ae60'; g.beginPath(); g.moveTo(128, 280); g.lineTo(128, 150); g.stroke(); for (let a = 0; a < 6.28; a += 1.05) { g.fillStyle = col; g.beginPath(); g.arc(128 + Math.cos(a) * 30, 130 + Math.sin(a) * 30, 22, 0, 7); g.fill(); } g.fillStyle = '#f1c40f'; g.beginPath(); g.arc(128, 130, 18, 0, 7); g.fill(); }
  });
}
export const horseTex = canvasTex(320, 256, (g, w, h) => {
  g.fillStyle = '#fdfbf3'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#a0632f'; g.beginPath(); g.ellipse(150, 120, 85, 40, 0, 0, 7); g.fill();
  g.beginPath(); g.moveTo(215, 110); g.lineTo(255, 55); g.lineTo(285, 70); g.lineTo(240, 125); g.fill();
  g.strokeStyle = '#6b3e1a'; g.lineWidth = 10; g.lineCap = 'round';
  for (const x of [85, 120, 155, 190, 222]) { g.beginPath(); g.moveTo(x, 145); g.lineTo(x + (x === 155 ? 6 : 0), 225); g.stroke(); }
  g.beginPath(); g.moveTo(68, 105); g.lineTo(35, 150); g.stroke();
  g.fillStyle = '#222'; g.beginPath(); g.arc(262, 72, 5, 0, 7); g.fill();
});
export function makeFrame(tex, w, h) {
  const g = new THREE.Group();
  mk(box(w + 0.1, h + 0.1, 0.04), M(0x8b5a2b), g);
  mk(plane(w, h), M(0xffffff, { map: tex }), g, [0, 0, 0.021]);
  return g;
}
export function makePot(scale = 1) {
  const g = new THREE.Group(); g.scale.setScalar(scale);
  mk(cyl(0.17, 0.15, 0.2, 24), M(0x2e8b57), g, [0, 0.1, 0]);
  mk(cyl(0.155, 0.155, 0.01, 24), M(0x7bbf3a), g, [0, 0.18, 0]);
  for (const s of [1, -1]) mk(box(0.06, 0.02, 0.03), M(0x1d5e3a), g, [s * 0.19, 0.16, 0]);
  return g;
}
export function makeBowl(green = false) {
  const g = new THREE.Group();
  mk(new THREE.SphereGeometry(0.08, 18, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M(0xf4f1ea, { side: THREE.DoubleSide }), g, [0, 0.07, 0]);
  g.userData.soup = mk(cyl(0.072, 0.072, 0.005, 18), M(0x7bbf3a), g, [0, 0.055, 0]);
  g.userData.soup.visible = green;
  return g;
}
export function makeSpoon() { const g = new THREE.Group(); mk(cyl(0.005, 0.005, 0.14, 6), M(0xc8cdd2), g, [0, 0, 0.06], [Math.PI / 2, 0, 0]); mk(sph(0.018, 10, 6), M(0xc8cdd2), g, [0, 0, 0.135], [0, 0, 0], [1, 0.4, 1.3]); return g; }
export function makeGlass(juice = true) { const g = new THREE.Group(); mk(cyl(0.035, 0.03, 0.11, 14), GLASS, g, [0, 0.055, 0]); if (juice) mk(cyl(0.032, 0.028, 0.08, 14), M(0xf5a623), g, [0, 0.042, 0]); return g; }
export function makeJug() { const g = new THREE.Group(); mk(cyl(0.06, 0.07, 0.2, 16), GLASS, g, [0, 0.1, 0]); mk(cyl(0.058, 0.066, 0.14, 16), M(0xf5a623), g, [0, 0.07, 0]); mk(new THREE.TorusGeometry(0.04, 0.008, 6, 12, Math.PI), GLASS, g, [0.07, 0.11, 0], [0, 0, -Math.PI / 2]); return g; }
export function makeSandwich() { const g = new THREE.Group(); mk(box(0.12, 0.02, 0.1), M(0xf3d9a0), g, [0, 0, 0]); mk(box(0.115, 0.012, 0.095), M(0xfff4c2), g, [0, 0.015, 0]); mk(box(0.12, 0.02, 0.1), M(0xf3d9a0), g, [0, 0.03, 0]); return g; }
export function makeLunchbox() { const g = new THREE.Group(); mk(box(0.24, 0.07, 0.16), M(0x3b82c4), g, [0, 0.035, 0]); const lid = new THREE.Group(); lid.position.set(0, 0.07, -0.08); g.add(lid); mk(box(0.25, 0.02, 0.17), M(0x2f6aa3), lid, [0, 0.01, 0.085]); g.userData.lid = lid; return g; }
export function makeLoaf() { const g = new THREE.Group(); mk(cap(0.07, 0.3), M(0xc88a45), g, [0, 0, 0], [0, 0, Math.PI / 2]); for (const x of [-0.07, 0, 0.07]) mk(box(0.012, 0.01, 0.09), M(0xe9c48a), g, [x, 0.065, 0], [0, 0.4, 0]); return g; }
export function makeCroissant() { const g = new THREE.Group(); mk(new THREE.TorusGeometry(0.06, 0.03, 8, 14, Math.PI * 1.2), M(0xd99a45), g, [0, 0, 0], [Math.PI / 2, 0, 0]); return g; }
export function makePhone() { const g = new THREE.Group(); mk(box(0.06, 0.12, 0.01), M(0x222831), g); mk(plane(0.05, 0.1), B(0x6fb7ff), g, [0, 0, 0.006]); return g; }
export function makeCard() { const g = new THREE.Group(); mk(box(0.18, 0.12, 0.003), M(0xfffdf4), g); for (let i = 0; i < 4; i++) mk(box(0.12, 0.006, 0.001), M(0x9aa0a8), g, [0, 0.03 - i * 0.02, 0.002]); return g; }

// ---------- BUS: exterior + interior ----------
const moquette = canvasTex(128, 128, (g) => {
  setSeed(11); g.fillStyle = '#1f3a6b'; g.fillRect(0, 0, 128, 128);
  const cols = ['#e74c3c', '#f1c40f', '#1abc9c', '#ff7eb6', '#ffffff'];
  for (let i = 0; i < 46; i++) { g.strokeStyle = cols[i % 5]; g.lineWidth = 3; g.beginPath(); const x = rnd() * 128, y = rnd() * 128; g.moveTo(x, y); g.quadraticCurveTo(x + 8, y - 10, x + 14, y + (rnd() - 0.5) * 10); g.stroke(); }
}, [2, 2]);
const busFloorTex = canvasTex(256, 256, (g) => { setSeed(3); g.fillStyle = '#5d636b'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 1800; i++) { g.fillStyle = ['#4b5058', '#737a83', '#8a919a'][i % 3]; g.fillRect(rnd() * 256, rnd() * 256, 2, 2); } }, [2, 9]);
const adTex = (i) => canvasTex(512, 128, (g) => {
  const bg = ['#ffd166', '#06d6a0', '#ef476f', '#118ab2', '#f4a261'][i % 5];
  g.fillStyle = bg; g.fillRect(0, 0, 512, 128);
  g.fillStyle = 'rgba(255,255,255,0.85)';
  if (i % 3 === 0) { g.beginPath(); g.arc(80, 64, 40, 0, 7); g.fill(); g.fillRect(150, 40, 260, 18); g.fillRect(150, 72, 200, 14); }
  if (i % 3 === 1) { g.fillRect(40, 30, 70, 70); g.beginPath(); g.moveTo(200, 100); g.lineTo(250, 28); g.lineTo(300, 100); g.fill(); g.beginPath(); g.arc(400, 64, 34, 0, 7); g.fill(); }
  if (i % 3 === 2) { for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(60 + k * 80, 64, 22, 0, 7); g.fill(); } }
});
const signTex = canvasTex(256, 64, (g) => { g.fillStyle = '#111'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#ffa31a'; g.font = 'bold 50px sans-serif'; g.textAlign = 'center'; g.fillText('12', 128, 50); for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(30 + i * 14, 32, 4, 0, 7); g.fill(); g.beginPath(); g.arc(186 + i * 14, 32, 4, 0, 7); g.fill(); } });

export function buildBus() {
  const bus = new THREE.Group();
  const L = -0.7, R = 10.3, len = R - L, mid = (L + R) / 2;
  const red = M(0xd9443a), redD = M(0xb8342c), white = M(0xf6f4ee), black = M(0x1c1f24), chrome = M(0xc9cfd6);
  const inLow = M(0xc5cad1), inUp = M(0xe9ecef), cove = M(0xdfe3e8), sill = M(0x6b7280), yellow = M(0xf2c230);
  const doorA = 1.35, doorB = 2.45;
  // floor
  mk(box(2.5, 0.06, len), M(0xffffff, { map: busFloorTex }), bus, [0, -0.03, mid]);
  mk(box(0.9, 0.012, 0.06), yellow, bus, [0.85, 0.006, doorA - 0.03]);
  mk(box(0.9, 0.012, 0.06), yellow, bus, [0.85, 0.006, doorB + 0.03]);
  mk(box(0.06, 0.012, 1.1), yellow, bus, [0.42, 0.006, (doorA + doorB) / 2]);
  mk(box(0.4, 0.2, 1.1), M(0x4b5058), bus, [1.08, -0.14, (doorA + doorB) / 2]); // step well
  mk(box(0.4, 0.012, 1.1), yellow, bus, [1.08, -0.035, (doorA + doorB) / 2]);
  // underbody / skirt
  mk(box(2.62, 0.38, len + 0.1), M(0x2a2d33), bus, [0, -0.25, mid]);
  // side walls
  for (const s of [-1, 1]) {
    const segs = s > 0 ? [[L, doorA], [doorB, R]] : [[L, R]];
    for (const [a, b] of segs) {
      const l = b - a, c = (a + b) / 2;
      mk(box(0.04, 0.9, l), inLow, bus, [s * 1.24, 0.45, c]);                // inner lower panel
      mk(box(0.05, 1.05, l), red, bus, [s * 1.31, 0.4, c]);                  // outer lower panel
      mk(box(0.06, 0.05, l), redD, bus, [s * 1.335, 0.55, c]);               // body crease line
      mk(box(0.11, 0.05, l), sill, bus, [s * 1.27, 0.93, c]);                // window sill
      mk(box(0.012, 0.9, l), GLASS, bus, [s * 1.28, 1.42, c]);               // glass band
      mk(box(0.1, 0.045, l), black, bus, [s * 1.28, 0.97, c]);               // rubber frame bottom
      mk(box(0.1, 0.045, l), black, bus, [s * 1.28, 1.87, c]);               // rubber frame top
      mk(box(0.04, 0.025, l), black, bus, [s * 1.28, 1.58, c]);              // sliding window rail
      for (let z = a + 0.02; z < b; z += 1.45) mk(box(0.1, 0.92, 0.075), black, bus, [s * 1.28, 1.42, z]); // pillars
      mk(box(0.1, 0.92, 0.075), black, bus, [s * 1.28, 1.42, b - 0.03]);
    }
    if (s > 0) { mk(box(0.11, 0.05, 1.1), sill, bus, [1.27, 0.93, -10]); }
    mk(box(0.04, 0.18, len), inUp, bus, [s * 1.24, 1.98, mid]);              // inner upper wall
    mk(box(0.05, 0.3, len), red, bus, [s * 1.31, 2.03, mid]);                // outer upper band
    // cove panel with adverts and a light strip
    const cv = new THREE.Group(); cv.position.set(s * 0.98, 2.2, mid); cv.rotation.z = s * 0.52; bus.add(cv);
    mk(box(0.6, 0.025, len), cove, cv);
    for (let i = 0; i < 6; i++) mk(plane(1.4, 0.42), M(0xffffff, { map: adTex(i + (s > 0 ? 3 : 0)) }), cv, [0, -0.014, 1 + i * 1.6 - len / 2 + 0.8], [Math.PI / 2, 0, s * Math.PI / 2]);
    mk(box(0.06, 0.03, len - 0.4), B(0xfffbe8), bus, [s * 0.7, 2.31, mid]);
    // grab rail with hanging straps
    mk(cyl(0.018, 0.018, len - 1.6, 8), chrome, bus, [s * 0.55, 2.06, mid + 0.6], [Math.PI / 2, 0, 0]);
    for (let z = 1.4; z < 9.8; z += 0.55) {
      mk(box(0.025, 0.16, 0.008), M(0x2b2f36), bus, [s * 0.55, 1.97, z]);
      mk(new THREE.TorusGeometry(0.045, 0.009, 6, 16), M(0xf2c230), bus, [s * 0.55, 1.85, z], [0, Math.PI / 2, 0]);
    }
  }
  // ceiling and roof
  mk(box(1.45, 0.03, len), M(0xf3f3ef), bus, [0, 2.34, mid]);
  mk(box(2.62, 0.1, len + 0.05), white, bus, [0, 2.42, mid]);
  for (const s of [-1, 1]) mk(cyl(0.13, 0.13, len + 0.05, 12), white, bus, [s * 1.2, 2.33, mid], [Math.PI / 2, 0, 0]);
  mk(box(1.2, 0.18, 2.2), M(0xe3e3dd), bus, [0, 2.55, 6.5]); // roof unit
  // door frame top
  mk(box(0.1, 0.92, 0.075), black, bus, [1.28, 1.42, doorA]); mk(box(0.1, 0.92, 0.075), black, bus, [1.28, 1.42, doorB]);
  // folding glass doors
  const leaves = [];
  for (const [hz, dir] of [[doorA, 1], [doorB, -1]]) {
    const hinge = new THREE.Group(); hinge.position.set(1.29, 0, hz); bus.add(hinge);
    const leaf = new THREE.Group(); leaf.position.z = dir * 0.27; hinge.add(leaf);
    mk(box(0.04, 1.9, 0.04), black, leaf, [0, 0.95, -dir * 0.25]); mk(box(0.04, 1.9, 0.04), black, leaf, [0, 0.95, dir * 0.25]);
    mk(box(0.04, 0.05, 0.54), black, leaf, [0, 1.88, 0]); mk(box(0.04, 0.05, 0.54), black, leaf, [0, 0.03, 0]); mk(box(0.04, 0.04, 0.54), black, leaf, [0, 0.95, 0]);
    mk(box(0.01, 1.82, 0.5), GLASS, leaf, [0, 0.95, 0]);
    mk(cyl(0.012, 0.012, 0.8, 6), chrome, leaf, [-0.04, 1.0, dir * 0.15]);
    hinge.userData.dir = dir; leaves.push(hinge);
  }
  bus.userData.setDoor = (open) => { leaves.forEach((h) => { h.rotation.y = h.userData.dir * open * 1.45; }); };
  // front: dashboard, windshield, mirror, sign
  mk(box(2.62, 1.05, 0.08), red, bus, [0, 0.42, L - 0.03]); mk(box(2.5, 0.95, 0.06), M(0x2f343b), bus, [0, 0.47, L + 0.06]);
  const dash = mk(box(2.48, 0.1, 0.6), M(0x30353c), bus, [0, 1.0, L + 0.32], [0.22, 0, 0]);
  for (const x of [-0.98, -0.72]) { mk(cyl(0.07, 0.07, 0.02, 20), M(0x111111), bus, [x, 1.1, L + 0.42], [1.3, 0, 0]); mk(cyl(0.06, 0.06, 0.022, 20), B(0xdfe9f2), bus, [x, 1.1, L + 0.425], [1.3, 0, 0]); mk(box(0.005, 0.05, 0.004), B(0xd9342b), bus, [x, 1.11, L + 0.44], [1.3, 0, 0.6]); }
  mk(box(2.5, 1.2, 0.012), GLASS, bus, [0, 1.62, L - 0.02], [-0.06, 0, 0]);
  mk(box(2.62, 0.06, 0.1), black, bus, [0, 1.03, L - 0.02]); mk(box(2.62, 0.08, 0.1), black, bus, [0, 2.2, L - 0.05]);
  for (const x of [-1.29, 1.29]) mk(box(0.08, 1.25, 0.1), black, bus, [x, 1.62, L - 0.02]);
  mk(box(0.04, 1.2, 0.06), black, bus, [0.12, 1.62, L - 0.02]);
  for (const x of [-0.6, 0.6]) mk(box(0.6, 0.015, 0.015), black, bus, [x, 1.1, L - 0.05], [0, 0, 0.5]);   // wipers
  mk(box(2.6, 0.32, 0.25), M(0x2a2d33), bus, [0, 2.2, L + 0.1]);                                            // sign box
  mk(plane(1.4, 0.28), B(0xffffff, { map: signTex }), bus, [0, 2.2, L - 0.04], [0, Math.PI, 0]);             // destination sign outside
  mk(box(0.32, 0.08, 0.03), M(0x222222), bus, [-0.3, 2.0, L + 0.3]); mk(box(0.3, 0.065, 0.01), B(0x9fb7c9), bus, [-0.3, 2.0, L + 0.32]); // inner mirror
  // outside front: headlights, bumper, mirrors
  mk(box(2.66, 0.2, 0.18), black, bus, [0, -0.15, L - 0.08]);
  for (const s of [-1, 1]) {
    mk(sph(0.09, 14, 10), B(0xfffbe0), bus, [s * 0.95, 0.25, L - 0.06], [0, 0, 0], [1, 0.8, 0.4]);
    mk(sph(0.05, 10, 8), B(0xffb347), bus, [s * 1.15, 0.25, L - 0.06], [0, 0, 0], [1, 1, 0.4]);
    mk(cyl(0.015, 0.015, 0.35, 6), black, bus, [s * 1.45, 1.95, L + 0.1], [0, 0, s * 1.2]);
    mk(sph(0.1, 12, 8), black, bus, [s * 1.6, 1.75, L + 0.1], [0, 0, 0], [0.4, 1.3, 0.9]);
  }
  // back
  mk(box(2.5, 1.0, 0.06), inLow, bus, [0, 0.5, R]); mk(box(2.62, 1.05, 0.06), red, bus, [0, 0.4, R + 0.05]);
  mk(box(2.4, 0.85, 0.012), GLASS, bus, [0, 1.45, R + 0.02]); mk(box(2.62, 0.45, 0.06), red, bus, [0, 2.12, R + 0.05]);
  for (const s of [-1, 1]) mk(box(0.15, 0.25, 0.03), B(0xd9342b), bus, [s * 1.1, 0.6, R + 0.09]);
  // wheels
  for (const z of [0.55, 7.7]) for (const s of [-1, 1]) {
    mk(new THREE.CylinderGeometry(0.58, 0.58, 0.06, 24, 1, false, 0, Math.PI), black, bus, [s * 1.335, 0.07, z], [Math.PI / 2, 0, Math.PI / 2 * s + (s > 0 ? Math.PI : 0)]);
    mk(cyl(0.48, 0.48, 0.3, 24), M(0x18191c), bus, [s * 1.18, 0.07, z], [0, 0, Math.PI / 2]);
    mk(cyl(0.26, 0.26, 0.31, 18), M(0xbfc5cc), bus, [s * 1.18, 0.07, z], [0, 0, Math.PI / 2]);
  }
  // poles with red stop buttons
  for (const [x, z] of [[0.45, 2.95], [-0.45, 3.4], [0.45, 5.0], [-0.45, 6.2], [0.45, 7.3], [-0.45, 8.6], [0.36, 1.2]]) {
    mk(cyl(0.022, 0.022, 2.34, 10), yellow, bus, [x, 1.17, z]);
    mk(cyl(0.035, 0.035, 0.07, 12), M(0xd9342b), bus, [x, 1.3, z]);
    mk(cyl(0.02, 0.02, 0.02, 10), B(0xff6b5b), bus, [x + (x > 0 ? -0.03 : 0.03), 1.3, z], [0, 0, Math.PI / 2]);
  }
  // seats
  const seatPair = (x, z, backH = 0.62) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); bus.add(g);
    const mq = M(0xffffff, { map: moquette });
    mk(box(0.86, 0.12, 0.44), mq, g, [0, 0.47, 0]);
    mk(box(0.86, backH, 0.09), mq, g, [0, 0.5 + backH / 2, 0.22], [-0.1, 0, 0]);
    mk(cyl(0.05, 0.05, 0.86, 12), mq, g, [0, 0.5 + backH, 0.255], [0, 0, Math.PI / 2]);
    mk(box(0.86, backH * 0.95, 0.03), M(0x5d6670), g, [0, 0.5 + backH / 2, 0.275], [-0.1, 0, 0]);
    mk(box(0.06, 0.42, 0.06), M(0x9aa1a9), g, [-Math.sign(x) * 0.36, 0.21, 0]);
    mk(box(0.7, 0.05, 0.05), M(0x9aa1a9), g, [0, 0.4, 0]);
    const hx = -Math.sign(x) * 0.4;
    mk(new THREE.TorusGeometry(0.06, 0.012, 6, 14, Math.PI), chrome, g, [hx, 0.52 + backH, 0.27], [0, Math.PI / 2, 0]);
    return g;
  };
  for (let z = 3.75; z < 9.6; z += 0.85) { seatPair(0.8, z); seatPair(-0.8, z); }
  seatPair(0.78, 0.55, 0.32); // the old ladies' front seat (low back so their heads read)
  // rear bench
  mk(box(2.4, 0.12, 0.45), M(0xffffff, { map: moquette }), bus, [0, 0.55, R - 0.3]);
  mk(box(2.4, 0.65, 0.1), M(0xffffff, { map: moquette }), bus, [0, 0.9, R - 0.06]);
  mk(box(2.4, 0.5, 0.5), M(0x5d6670), bus, [0, 0.25, R - 0.3]);
  // driver's cab
  mk(box(0.86, 1.0, 0.05), M(0x3a4048), bus, [-0.83, 0.5, 1.05]);
  mk(box(0.86, 0.65, 0.012), GLASS, bus, [-0.83, 1.35, 1.05]);
  mk(box(0.86, 0.04, 0.06), black, bus, [-0.83, 1.68, 1.05]);
  mk(box(0.05, 1.0, 0.5), M(0x3a4048), bus, [-0.4, 0.5, 0.82]);
  const ds = new THREE.Group(); ds.position.set(-0.82, 0, 0.32); bus.add(ds);
  mk(box(0.5, 0.12, 0.45), M(0x30343a), ds, [0, 0.5, 0]); mk(box(0.5, 0.7, 0.1), M(0x30343a), ds, [0, 0.9, 0.24]); mk(cyl(0.05, 0.05, 0.5, 8), M(0x30343a), ds, [0, 0.22, 0]);
  mk(new THREE.TorusGeometry(0.2, 0.025, 8, 24), M(0x1f2328), bus, [-0.82, 1.0, -0.22], [-1.0, 0, 0]);
  mk(cyl(0.03, 0.03, 0.4, 8), M(0x1f2328), bus, [-0.82, 0.85, -0.35], [-1.0, 0, 0]);
  const tm = new THREE.Group(); tm.position.set(-0.36, 1.05, 0.95); bus.add(tm);
  mk(box(0.2, 0.26, 0.16), M(0x50565f), tm, [0, 0.13, 0]);
  bus.userData.screen = mk(box(0.12, 0.08, 0.01), new THREE.MeshBasicMaterial({ color: 0x1d4d2c }), tm, [0.02, 0.18, 0.081]);
  mk(box(0.1, 0.04, 0.01), M(0xf2c230), tm, [0.02, 0.07, 0.081]);
  bus.userData.machine = tm;
  // interior lights
  for (const z of [0.8, 3.5, 6.5]) { const p = new THREE.PointLight(0xfff6e6, 1.8, 6, 1.6); p.position.set(0, 2.1, z); bus.add(p); }
  bus.traverse((m) => { if (m.isMesh && m.material === GLASS) { m.castShadow = false; } });
  return bus;
}

// the street outside the bus (moves past it)
function windowTex(wall, win) {
  return canvasTex(128, 256, (g) => {
    g.fillStyle = wall; g.fillRect(0, 0, 128, 256);
    for (let y = 18; y < 240; y += 44) for (let x = 14; x < 120; x += 38) { g.fillStyle = '#ffffff'; g.fillRect(x - 3, y - 3, 30, 34); g.fillStyle = win; g.fillRect(x, y, 24, 28); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x, y, 10, 28); }
  });
}
export function buildStreet(withStop = true) {
  const world = new THREE.Group();
  setSeed(17);
  mk(box(400, 0.1, 400), M(0x5d6168), world, [0, -0.46, -60]);
  for (let z = -200; z < 60; z += 6) mk(box(0.18, 0.02, 2.5), B(0xf4f1e6), world, [-2.6, -0.4, z]);
  mk(box(5, 0.3, 400), M(0xc9c2b4), world, [4.4, -0.3, -60]);
  mk(box(5, 0.3, 400), M(0xc9c2b4), world, [-9.6, -0.3, -60]);
  mk(box(0.25, 0.32, 400), M(0x9a948a), world, [1.95, -0.29, -60]);
  mk(box(30, 0.2, 400), M(0x8cc46a), world, [22, -0.35, -60]);
  mk(box(30, 0.2, 400), M(0x8cc46a), world, [-27, -0.35, -60]);
  const walls = ['#f2c7a5', '#e9dcb8', '#b9d6c9', '#f0b9b0', '#c9c4e6', '#f5e2a8'], wins = ['#6c94b8', '#5d86a8', '#7aa0c2'];
  for (const side of [1, -1]) {
    let z = 40;
    while (z > -230) {
      const w = 6 + rnd() * 6, h = 6 + rnd() * 12, d = 7 + rnd() * 5;
      const x = side > 0 ? 8 + d / 2 + rnd() * 2 : -13 - d / 2 - rnd() * 2;
      const tex = windowTex(walls[Math.floor(rnd() * walls.length)], wins[Math.floor(rnd() * wins.length)]);
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(w / 4, h / 8);
      mk(box(d, h, w), M(0xffffff, { map: tex }), world, [x, h / 2 - 0.4, z - w / 2]);
      mk(box(d + 0.4, 0.4, w + 0.4), M(0x8a7f76), world, [x, h - 0.2, z - w / 2]);
      z -= w + 1 + rnd() * 3;
    }
    for (let tz = 30; tz > -230; tz -= 9 + rnd() * 5) {
      const tx = side > 0 ? 6.0 : -11;
      mk(cyl(0.12, 0.16, 2.2, 8), M(0x7a5634), world, [tx, 0.7, tz]);
      mk(sph(1.3, 14, 10), M(0x5fa64a), world, [tx, 2.6, tz]);
      mk(sph(0.9, 12, 8), M(0x6db654), world, [tx + 0.5, 3.1, tz + 0.3]);
    }
  }
  if (withStop) {
    const st = new THREE.Group(); st.position.set(4.6, -0.15, 2.2); world.add(st);
    mk(box(0.08, 2.3, 0.08), M(0x4b5563), st, [-0.6, 1.15, -1.2]); mk(box(0.08, 2.3, 0.08), M(0x4b5563), st, [-0.6, 1.15, 1.2]);
    mk(box(1.4, 0.08, 2.8), M(0x4b5563), st, [0, 2.3, 0]);
    mk(box(0.05, 1.6, 2.4), GLASS, st, [0.6, 1.2, 0]);
    mk(box(0.5, 0.08, 1.8), M(0x8b5e3c), st, [0.3, 0.5, 0]);
    mk(cyl(0.04, 0.04, 2.6, 8), M(0x4b5563), world, [2.5, 1.0, 0.2]);
    mk(cyl(0.3, 0.3, 0.05, 20), M(0x2f80ed), world, [2.5, 2.3, 0.2], [0, 0, Math.PI / 2]);
    mk(cyl(0.2, 0.2, 0.06, 20), B(0xffffff), world, [2.5, 2.3, 0.2], [0, 0, Math.PI / 2]);
  }
  return world;
}

// ---------- KITCHEN ----------
// floor x -2.6..2.6, z -2.3..2.3. Counter on the back wall, fridge on the left wall, front door on the right wall.
const tiles = canvasTex(128, 128, (g) => { g.fillStyle = '#f3efe6'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#d6cdbb'; g.fillRect(0, 0, 64, 64); g.fillRect(64, 64, 64, 64); }, [6, 5]);
export function buildKitchen() {
  const k = new THREE.Group();
  const wallM = M(0xf6e7b8);
  room(k, { w: 5.2, d: 4.6, h: 2.6, floorMap: tiles, wall: 0xf6e7b8, skip: ['back', 'right'] });
  holeWall(k, [0, 0, -2.3], [0, 0, 0], 5.2, 2.6, -0.9, 1.6, 1.2, 0.9, wallM);
  holeWall(k, [2.6, 0, 0], [0, -Math.PI / 2, 0], 4.6, 2.6, -0.9, 1.05, 0.95, 2.1, wallM);
  windowFrame(k, [-0.9, 1.6, -2.3], [0, 0, 0], 1.2, 0.9);
  // garden outside the window
  mk(box(30, 0.1, 20), M(0x8cc46a), k, [0, -0.05, -14]);
  for (let i = 0; i < 7; i++) { mk(cyl(0.12, 0.16, 2, 8), M(0x7a5634), k, [-6 + i * 2.2, 1, -6 - (i % 2) * 2]); mk(sph(1.1, 12, 8), M(0x5fa64a), k, [-6 + i * 2.2, 2.4, -6 - (i % 2) * 2]); }
  for (let x = -6; x < 6; x += 0.3) mk(box(0.08, 0.9, 0.04), M(0xffffff), k, [x, 0.45, -4]);
  // counter
  const cab = M(0x8fc1b5), top = M(0xeeeeee);
  mk(box(4.2, 0.88, 0.6), cab, k, [-0.4, 0.44, -2.0]);
  mk(box(4.25, 0.05, 0.64), top, k, [-0.4, 0.9, -1.99]);
  for (let x = -2.3; x < 1.7; x += 0.6) mk(box(0.012, 0.8, 0.01), M(0x76a89c), k, [x, 0.44, -1.695]);
  for (let x = -2.0; x < 1.7; x += 0.6) mk(box(0.1, 0.02, 0.02), M(0xc9cfd6), k, [x, 0.75, -1.68]);
  mk(box(0.6, 0.05, 0.4), M(0xb9c0c8), k, [-0.9, 0.9, -2.0]);
  mk(cyl(0.015, 0.015, 0.3, 8), M(0xc9cfd6), k, [-0.9, 1.05, -2.2]); mk(cyl(0.012, 0.012, 0.18, 8), M(0xc9cfd6), k, [-0.9, 1.19, -2.12], [Math.PI / 2, 0, 0]);
  mk(box(0.66, 0.02, 0.56), M(0x2b2b2b), k, [0.6, 0.93, -2.0]);
  for (const [x, z] of [[0.45, -1.88], [0.75, -1.88], [0.45, -2.12], [0.75, -2.12]]) mk(new THREE.TorusGeometry(0.07, 0.01, 6, 16), M(0x555555), k, [x, 0.945, z], [Math.PI / 2, 0, 0]);
  mk(box(0.66, 0.06, 0.04), M(0x444444), k, [0.6, 0.85, -1.69]);
  k.userData.pot = makePot(); k.userData.pot.position.set(0.6, 0.94, -1.95); k.add(k.userData.pot);
  // upper cabinets
  mk(box(1.3, 0.7, 0.35), cab, k, [-2.0, 1.85, -2.12]); mk(box(1.6, 0.7, 0.35), cab, k, [0.9, 1.85, -2.12]);
  // fridge with the drawing
  const fr = new THREE.Group(); fr.position.set(-2.22, 0, -1.2); k.add(fr);
  mk(box(0.72, 1.8, 0.75), M(0xf7f7f5), fr, [0, 0.9, 0]);
  mk(box(0.01, 0.01, 0.7), M(0xc9cfd6), fr, [0.365, 1.25, 0]);
  mk(box(0.03, 0.5, 0.03), M(0xc9cfd6), fr, [0.38, 1.0, -0.28]); mk(box(0.03, 0.3, 0.03), M(0xc9cfd6), fr, [0.38, 1.5, -0.28]);
  for (const [y, z, c] of [[1.55, 0.2, 0x3498db], [0.7, -0.05, 0xf1c40f], [0.55, 0.22, 0x2ecc71]]) mk(box(0.02, 0.04, 0.04), M(c), fr, [0.37, y, z]);
  k.userData.drawing = makeDrawing(rocketTex('plain'), 0.32, 0.4); k.userData.drawing.position.set(0.37, 1.12, 0.05); k.userData.drawing.rotation.y = Math.PI / 2; fr.add(k.userData.drawing);
  // pedal bin
  const bin = new THREE.Group(); bin.position.set(-2.3, 0, -0.25); k.add(bin);
  mk(cyl(0.17, 0.15, 0.48, 20), M(0x9aa1a9), bin, [0, 0.24, 0]);
  const blid = new THREE.Group(); blid.position.set(-0.17, 0.48, 0); bin.add(blid);
  mk(cyl(0.175, 0.175, 0.03, 20), M(0x7d848c), blid, [0.17, 0.015, 0]);
  k.userData.binLid = blid;
  k.userData.binDrawing = new THREE.Group(); bin.add(k.userData.binDrawing);
  mk(box(0.16, 0.2, 0.01), M(0xffffff, { map: rocketTex('folded') }), k.userData.binDrawing, [0.02, 0.53, 0], [-0.5, 0.3, 0]);
  // front door (right wall)
  const dh = new THREE.Group(); dh.position.set(2.58, 0, -0.9 + 0.47); k.add(dh);
  const door = new THREE.Group(); dh.add(door);
  mk(box(0.05, 2.08, 0.94), M(0x3f6fa8), door, [0, 1.04, -0.47]);
  mk(box(0.06, 0.5, 0.4), GLASS, door, [0, 1.55, -0.47]);
  mk(sph(0.03, 10, 8), M(0xe0b33a), door, [-0.05, 1.0, -0.85]);
  k.userData.door = dh;
  mk(box(0.12, 2.2, 0.1), M(0xffffff), k, [2.58, 1.1, -1.42]); mk(box(0.12, 2.2, 0.1), M(0xffffff), k, [2.58, 1.1, -0.38]); mk(box(0.12, 0.1, 1.15), M(0xffffff), k, [2.58, 2.15, -0.9]);
  mk(box(3, 0.1, 3), M(0xbfb6a6), k, [4.1, -0.05, -0.9]); // porch outside
  mk(box(0.1, 3, 6), M(0xe8d5a8), k, [5.5, 1.5, -0.9]);
  // table and chairs
  const wood = M(0xb07a4a), woodD = M(0x8a5a34);
  mk(box(1.5, 0.05, 0.85), wood, k, [0.2, 0.74, 0.5]);
  for (const [x, z] of [[-0.48, 0.15], [0.88, 0.15], [-0.48, 0.85], [0.88, 0.85]]) mk(box(0.05, 0.72, 0.05), woodD, k, [x, 0.36, z]);
  mk(box(1.4, 0.005, 0.3), M(0xe9e2f5), k, [0.2, 0.768, 0.5]);
  k.userData.chairs = {};
  for (const [name, x, z, yaw] of [['hero', 0.2, 1.2, Math.PI], ['kip', 0.2, -0.2, 0], ['mom', 1.25, 0.5, -Math.PI / 2], ['side', -0.85, 0.5, Math.PI / 2]]) {
    const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = yaw; k.add(c);
    mk(box(0.42, 0.04, 0.42), wood, c, [0, 0.45, 0]);
    mk(box(0.42, 0.5, 0.04), wood, c, [0, 0.72, -0.2]);
    for (const [a, b] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) mk(box(0.035, 0.45, 0.035), woodD, c, [a, 0.225, b]);
    k.userData.chairs[name] = c;
  }
  mk(box(0.36, 0.12, 0.36), M(0xe74c3c), k.userData.chairs.kip, [0, 0.53, 0]); // booster cushion
  // things on the table
  k.userData.jug = makeJug(); k.userData.jug.position.set(0.65, 0.765, 0.45); k.add(k.userData.jug);
  k.userData.glass = makeGlass(); k.userData.glass.position.set(0.35, 0.765, 0.8); k.add(k.userData.glass);
  k.userData.bowlHero = makeBowl(); k.userData.bowlHero.position.set(0.2, 0.765, 0.78); k.add(k.userData.bowlHero);
  k.userData.bowlKip = makeBowl(); k.userData.bowlKip.position.set(0.2, 0.765, 0.2); k.add(k.userData.bowlKip);
  k.userData.bowlMom = makeBowl(); k.userData.bowlMom.position.set(0.8, 0.765, 0.5); k.add(k.userData.bowlMom);
  // ceiling lamp
  mk(cyl(0.005, 0.005, 0.5, 4), M(0x333333), k, [0.2, 2.35, 0.5]);
  mk(new THREE.SphereGeometry(0.22, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), M(0xf39c12, { side: THREE.DoubleSide }), k, [0.2, 2.1, 0.5]);
  const lamp = new THREE.PointLight(0xffe2b0, 2.5, 8, 1.4); lamp.position.set(0.2, 2.0, 0.5); k.add(lamp); k.userData.lamp = lamp;
  // wall clock and picture
  mk(cyl(0.18, 0.18, 0.03, 24), M(0xffffff), k, [-2.58, 1.9, 0.8], [0, 0, Math.PI / 2]);
  mk(makeFrame(kidDrawingTex(1), 0.4, 0.3).children[0].geometry, M(0x8b5a2b), k, [-2.6, 1.5, 1.6], [0, Math.PI / 2, 0]);
  return k;
}

// ---------- BEDROOM (+ corridor with Kip's door) ----------
// floor x -2..2, z -2..2. Bed on the left wall (pillow at the back), desk at the back right, door on the right wall at z 1.1.
const woodFloor = canvasTex(256, 256, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = ['#d9b38c', '#cfa77f', '#e0bc95'][i % 3]; g.fillRect(0, i * 32, 256, 32); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(0, i * 32, 256, 2); g.fillRect((i * 97) % 256, i * 32, 2, 32); } }, [3, 3]);
export function buildBedroom() {
  const b = new THREE.Group();
  const wallM = M(0xcfe3f0);
  room(b, { w: 4, d: 4, h: 2.5, floorMap: woodFloor, wall: 0xcfe3f0, skip: ['back', 'right'] });
  holeWall(b, [0, 0, -2], [0, 0, 0], 4, 2.5, 0.3, 1.5, 1.0, 0.9, wallM);
  holeWall(b, [2, 0, 0], [0, -Math.PI / 2, 0], 4, 2.5, -1.1, 1.05, 0.9, 2.1, wallM);
  windowFrame(b, [0.3, 1.5, -2], [0, 0, 0], 1.0, 0.9);
  for (const s of [-1, 1]) mk(box(0.35, 1.3, 0.04), M(0xf7b2c8), b, [0.3 + s * 0.68, 1.45, -1.95]);
  mk(box(20, 0.1, 20), M(0x6fae55), b, [0, -0.3, -13]);
  for (let i = 0; i < 5; i++) { mk(cyl(0.12, 0.16, 2, 8), M(0x7a5634), b, [-4 + i * 2, 1, -6]); mk(sph(1.1, 12, 8), M(0x5fa64a), b, [-4 + i * 2, 2.4, -6]); }
  // bed
  const bed = new THREE.Group(); bed.position.set(-1.45, 0, -0.75); b.add(bed);
  mk(box(1.0, 0.3, 2.1), M(0x9b6b43), bed, [0, 0.35, 0]);
  for (const [x, z] of [[-0.45, -1.0], [0.45, -1.0], [-0.45, 1.0], [0.45, 1.0]]) mk(box(0.07, 0.2, 0.07), M(0x7a5232), bed, [x, 0.1, z]);
  mk(box(1.0, 0.8, 0.07), M(0x9b6b43), bed, [0, 0.6, -1.05]);
  mk(box(0.94, 0.14, 2.0), M(0xfafafa), bed, [0, 0.57, 0]);
  b.userData.duvet = mk(box(0.98, 0.09, 1.45), M(0xf48fb1), bed, [0, 0.66, 0.27]);
  b.userData.pillow = mk(cap(0.12, 0.7), M(0xffffff), bed, [0, 0.7, -0.78], [0, 0, Math.PI / 2], [1, 0.7, 1.3]);
  b.userData.bed = bed;
  // shoebox under the bed, sticking out a little
  b.userData.box = makeShoebox(); b.userData.box.position.set(-1.05, 0, 0.0); b.userData.box.rotation.y = Math.PI / 2; b.add(b.userData.box);
  // desk and lamp
  mk(box(1.1, 0.05, 0.55), M(0xffffff), b, [1.35, 0.72, -1.7]);
  for (const [x, z] of [[0.85, -1.9], [1.85, -1.9], [0.85, -1.48], [1.85, -1.48]]) mk(box(0.04, 0.72, 0.04), M(0xdddddd), b, [x, 0.36, z]);
  mk(cyl(0.08, 0.1, 0.03, 16), M(0xf2c230), b, [1.7, 0.76, -1.8]); mk(cyl(0.012, 0.012, 0.35, 8), M(0xf2c230), b, [1.7, 0.93, -1.8]);
  mk(new THREE.ConeGeometry(0.13, 0.16, 16, 1, true), M(0xf2c230, { side: THREE.DoubleSide }), b, [1.7, 1.12, -1.75], [0.4, 0, 0]);
  b.userData.deskLamp = new THREE.PointLight(0xffc977, 0, 5, 1.5); b.userData.deskLamp.position.set(1.65, 1.0, -1.55); b.add(b.userData.deskLamp);
  // floor lamp for the warm night scene
  mk(cyl(0.12, 0.14, 0.03, 16), M(0x6b4a32), b, [0.9, 0.015, 0.9]); mk(cyl(0.015, 0.015, 1.3, 8), M(0x6b4a32), b, [0.9, 0.65, 0.9]);
  mk(cyl(0.16, 0.24, 0.28, 18, 1, true), M(0xffe0a3, { side: THREE.DoubleSide }), b, [0.9, 1.4, 0.9]);
  b.userData.lamp = new THREE.PointLight(0xffc477, 0, 6, 1.3); b.userData.lamp.position.set(0.9, 1.3, 0.9); b.add(b.userData.lamp);
  b.userData.ceil = new THREE.PointLight(0xfff3e0, 1.6, 7, 1.4); b.userData.ceil.position.set(0, 2.3, 0); b.add(b.userData.ceil);
  // rug, shelf, posters, clock
  mk(cyl(0.9, 0.9, 0.01, 32), M(0x7fb3d5), b, [0.1, 0.005, 0.4]); mk(cyl(0.6, 0.6, 0.012, 32), M(0xf7dc6f), b, [0.1, 0.006, 0.4]);
  mk(box(0.9, 0.04, 0.25), M(0xffffff), b, [-1.4, 1.6, -1.88]);
  for (let i = 0; i < 4; i++) mk(box(0.12, 0.2, 0.15), M([0xe74c3c, 0x3498db, 0x2ecc71, 0xf1c40f][i]), b, [-1.7 + i * 0.2, 1.72, -1.88]);
  const clock = new THREE.Group(); clock.position.set(-1.98, 1.85, 0.6); clock.rotation.y = Math.PI / 2; b.add(clock);
  mk(cyl(0.16, 0.16, 0.03, 24), M(0xffffff), clock, [0, 0, 0], [Math.PI / 2, 0, 0]); mk(new THREE.TorusGeometry(0.16, 0.015, 6, 24), M(0xe74c3c), clock);
  b.userData.hourHand = new THREE.Group(); b.userData.minHand = new THREE.Group(); clock.add(b.userData.hourHand, b.userData.minHand);
  mk(box(0.014, 0.08, 0.005), M(0x222222), b.userData.hourHand, [0, 0.04, 0.02]); mk(box(0.01, 0.12, 0.005), M(0x222222), b.userData.minHand, [0, 0.06, 0.025]);
  b.userData.setClock = (h, m) => { b.userData.hourHand.rotation.z = -((h % 12) + m / 60) / 12 * Math.PI * 2; b.userData.minHand.rotation.z = -m / 60 * Math.PI * 2; };
  b.userData.setClock(7, 30);
  const poster = canvasTex(256, 320, (g) => { g.fillStyle = '#1a2a55'; g.fillRect(0, 0, 256, 320); g.fillStyle = '#ffffff'; for (let i = 0; i < 40; i++) g.fillRect((i * 53) % 256, (i * 91) % 320, 3, 3); g.fillStyle = '#f39c12'; g.beginPath(); g.arc(128, 160, 60, 0, 7); g.fill(); g.strokeStyle = '#f7dc6f'; g.lineWidth = 8; g.beginPath(); g.ellipse(128, 160, 100, 25, -0.3, 0, 7); g.stroke(); });
  mk(plane(0.5, 0.62), M(0xffffff, { map: poster }), b, [-1.98, 1.4, -0.3], [0, Math.PI / 2, 0]);
  // door to the corridor (right wall at z = 1.1)
  const dh = new THREE.Group(); dh.position.set(1.98, 0, 1.1 - 0.45); b.add(dh);
  const door = new THREE.Group(); dh.add(door);
  mk(box(0.04, 2.08, 0.9), M(0xffffff), door, [0, 1.04, 0.45]); mk(sph(0.03, 10, 8), M(0xc9cfd6), door, [-0.05, 1.0, 0.82]);
  b.userData.door = dh;
  // corridor and Kip's door opposite
  mk(box(1.6, 0.02, 4), M(0xc9a27a), b, [2.8, -0.01, 0.6]);
  mk(box(0.05, 2.5, 4), M(0xf0e2c0), b, [3.6, 1.25, 0.6]);
  const kd = new THREE.Group(); kd.position.set(3.57, 0, 1.1 + 0.45); b.add(kd);
  const kdoor = new THREE.Group(); kd.add(kdoor);
  mk(box(0.04, 2.08, 0.9), M(0xa8d5a2), kdoor, [0, 1.04, -0.45]); mk(sph(0.03, 10, 8), M(0xc9cfd6), kdoor, [-0.05, 1.0, -0.82]);
  mk(plane(0.3, 0.3), M(0xffffff, { map: rocketTex('plain') }), kdoor, [-0.03, 1.55, -0.45], [0, -Math.PI / 2, 0]);
  b.userData.kipDoor = kd;
  // notes on the floor (for the box scene and the warm scene)
  b.userData.floorNotes = new THREE.Group(); b.add(b.userData.floorNotes);
  setSeed(77);
  for (let i = 0; i < 60; i++) { const n = i % 4 === 0 ? makeOpenNote() : makeNote(); n.position.set(-0.2 + (rnd() - 0.5) * 1.4, 0.01, 0.4 + (rnd() - 0.5) * 1.2); n.rotation.set(-Math.PI / 2, 0, rnd() * 6); b.userData.floorNotes.add(n); }
  b.userData.setFloorNotes = (n) => { b.userData.floorNotes.children.forEach((c, i) => { c.visible = i < n; }); };
  b.userData.setFloorNotes(0);
  return b;
}

// ---------- CLASSROOM ----------
// floor x -4..4, z -3.5..3.5. Blackboard on the front wall (z -3.5), windows on the left wall, kids face -z.
export function buildClassroom() {
  const c = new THREE.Group();
  const wallM = M(0xf2e6d0);
  room(c, { w: 8, d: 7, h: 3, floorMap: woodFloor, wall: 0xf2e6d0, skip: ['left'] });
  const lw = new THREE.Group(); lw.position.set(-4, 0, 0); lw.rotation.y = Math.PI / 2; c.add(lw);
  // left wall with three windows: wall below and above + piers
  mk(plane(7, 0.9), wallM, lw, [0, 0.45, 0]); mk(plane(7, 0.6), wallM, lw, [0, 2.7, 0]);
  for (const z of [-3.1, -1.05, 1.05, 3.1]) mk(plane(0.8, 1.5), wallM, lw, [z, 1.65, 0]);
  for (const z of [-2.1, 0, 2.1]) windowFrame(lw, [z, 1.65, 0], [0, 0, 0], 1.3, 1.5);
  mk(box(30, 0.1, 30), M(0x8cc46a), c, [-18, -0.1, 0]);
  for (let i = 0; i < 6; i++) { mk(cyl(0.15, 0.2, 2.5, 8), M(0x7a5634), c, [-8 - (i % 2) * 3, 1.2, -6 + i * 2.5]); mk(sph(1.4, 12, 8), M(0x5fa64a), c, [-8 - (i % 2) * 3, 3, -6 + i * 2.5]); }
  // blackboard with chalk drawings (numbers and shapes only)
  const chalk = canvasTex(512, 200, (g) => { g.fillStyle = '#2f5d4a'; g.fillRect(0, 0, 512, 200); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.fillStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 4; g.font = '40px sans-serif'; g.fillText('2 + 3 = 5', 40, 70); g.fillText('7 - 4 = 3', 40, 140); g.beginPath(); g.arc(360, 90, 45, 0, 7); g.stroke(); g.strokeRect(300, 120, 60, 50); g.beginPath(); g.moveTo(420, 170); g.lineTo(460, 110); g.lineTo(490, 170); g.closePath(); g.stroke(); });
  mk(box(3.6, 1.3, 0.05), M(0x8b5a2b), c, [0, 1.65, -3.48]);
  mk(plane(3.4, 1.15), M(0xffffff, { map: chalk }), c, [0, 1.65, -3.45]);
  mk(box(3.4, 0.04, 0.08), M(0x8b5a2b), c, [0, 1.03, -3.42]);
  // bulletin board with drawings on the right wall
  mk(box(0.03, 1.0, 2.2), M(0xc8a06a), c, [3.98, 1.6, 0.8]);
  for (let i = 0; i < 6; i++) mk(plane(0.4, 0.32), M(0xffffff, { map: kidDrawingTex(i + 2) }), c, [3.96, 1.85 - Math.floor(i / 3) * 0.45, 0.1 + (i % 3) * 0.7], [0, -Math.PI / 2, 0]);
  // door on the right wall at the front
  mk(box(0.06, 2.1, 0.95), M(0x8b5a2b), c, [3.97, 1.05, -2.6]);
  mk(box(0.07, 0.5, 0.3), GLASS, c, [3.95, 1.55, -2.6]);
  // teacher desk
  const td = new THREE.Group(); td.position.set(-1.9, 0, -2.5); c.add(td);
  mk(box(1.4, 0.05, 0.7), M(0x8b5a2b), td, [0, 0.76, 0]); mk(box(1.38, 0.7, 0.04), M(0x7a4e26), td, [0, 0.38, 0.32]);
  mk(box(0.25, 0.12, 0.18), M(0x3498db), td, [0.4, 0.84, 0]); mk(sph(0.06, 10, 8), M(0xe74c3c), td, [-0.4, 0.84, 0]);
  // pupils' double desks: columns x, rows z
  c.userData.desks = [];
  for (const z of [-1.3, -0.15, 1.0, 2.15]) for (const x of [-2.5, -0.85, 0.85, 2.5]) {
    const d = new THREE.Group(); d.position.set(x, 0, z); c.add(d);
    mk(box(1.25, 0.04, 0.5), M(0xd8b88a), d, [0, 0.64, 0]);
    mk(box(1.2, 0.3, 0.03), M(0x9aa1a9), d, [0, 0.47, -0.22]);
    for (const a of [-0.58, 0.58]) mk(box(0.04, 0.62, 0.45), M(0x9aa1a9), d, [a, 0.31, 0]);
    for (const a of [-0.3, 0.3]) { const ch = new THREE.Group(); ch.position.set(a, 0, 0.45); d.add(ch); mk(box(0.38, 0.04, 0.36), M(0x3b82c4), ch, [0, 0.4, 0]); mk(box(0.38, 0.35, 0.03), M(0x3b82c4), ch, [0, 0.62, 0.17]); for (const [p, q] of [[-0.16, -0.15], [0.16, -0.15], [-0.16, 0.15], [0.16, 0.15]]) mk(box(0.025, 0.4, 0.025), M(0x777777), ch, [p, 0.2, q]); }
    // worksheet and pencil
    mk(plane(0.24, 0.3), M(0xffffff), d, [-0.3, 0.665, 0.05], [-Math.PI / 2, 0, 0.1]); mk(plane(0.24, 0.3), M(0xffffff), d, [0.3, 0.665, 0.05], [-Math.PI / 2, 0, -0.1]);
    c.userData.desks.push(d);
  }
  // ceiling lights
  for (const x of [-2, 2]) for (const z of [-1.5, 1.5]) { mk(box(1.2, 0.04, 0.25), B(0xfffbea), c, [x, 2.97, z]); }
  const p1 = new THREE.PointLight(0xfff6e6, 2, 9, 1.3); p1.position.set(0, 2.7, -0.5); c.add(p1);
  return c;
}
// seat positions in the classroom (seat top y = 0.42): [x, z]
export function classSeats() {
  const s = [];
  for (const z of [-1.3, -0.15, 1.0, 2.15]) for (const x of [-2.5, -0.85, 0.85, 2.5]) for (const a of [-0.3, 0.3]) s.push([x + a, z + 0.45]);
  return s;
}

// ---------- BAKERY ----------
// floor x -2.5..2.5, z -2..2. Counter along z = -0.5, baker behind it at z = -1.2, customer side at z > 0.
export function buildBakery() {
  const k = new THREE.Group();
  room(k, { w: 5, d: 4, h: 2.8, floorMap: woodFloor, wall: 0xf3d9b1, skip: ['front'] });
  mk(box(5, 2.8, 0.05), M(0xf3d9b1), k, [0, 1.4, 2.0]).visible = false;
  // shelves with loaves
  for (const y of [1.0, 1.45, 1.9]) {
    mk(box(4.2, 0.04, 0.4), M(0x8b5a2b), k, [0, y, -1.8]);
    for (let x = -1.9; x < 2; x += 0.38) { const l = makeLoaf(); l.position.set(x, y + 0.08, -1.75); l.scale.setScalar(0.9 + ((x * 7) % 1) * 0.1); k.add(l); }
  }
  // counter with glass display
  mk(box(3.8, 0.9, 0.6), M(0xc0763a), k, [0, 0.45, -0.5]);
  mk(box(3.85, 0.04, 0.65), M(0xf4e8d8), k, [0, 0.92, -0.5]);
  mk(box(3.6, 0.36, 0.5), GLASS, k, [0, 1.12, -0.5]);
  for (let x = -1.6; x < 1.7; x += 0.32) { const cr = makeCroissant(); cr.position.set(x, 0.98, -0.45); k.add(cr); }
  // till
  mk(box(0.3, 0.2, 0.25), M(0x4b5563), k, [1.5, 1.04, -0.55]);
  // hanging lamps
  for (const x of [-1.2, 1.2]) { mk(cyl(0.004, 0.004, 0.6, 4), M(0x333333), k, [x, 2.5, -0.5]); mk(new THREE.SphereGeometry(0.18, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), M(0x2d6a4f, { side: THREE.DoubleSide }), k, [x, 2.2, -0.5]); }
  const l = new THREE.PointLight(0xffd9a0, 2.2, 8, 1.3); l.position.set(0, 2.1, 0); k.add(l);
  k.userData.loaf = makeLoaf(); k.add(k.userData.loaf);
  k.userData.croissant = makeCroissant(); k.add(k.userData.croissant);
  return k;
}

// ---------- SCHOOL FRONT (gate, entrance with the framed rocket) ----------
// street at z > 2, gate in the fence at z = 0 (x -1.5..1.5), school building front wall at z = -7, front door at x = 0.
export function buildSchoolFront() {
  const s = new THREE.Group();
  mk(box(60, 0.1, 60), M(0xb9b2a6), s, [0, -0.05, 0]);
  mk(box(60, 0.1, 10), M(0x5d6168), s, [0, -0.04, 9]);
  mk(box(60, 0.1, 6), M(0x8cc46a), s, [0, -0.03, -3.5]).position.x = -18;
  const bricks = canvasTex(256, 256, (g) => { g.fillStyle = '#c96f4a'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#e0c9b0'; for (let y = 0; y < 256; y += 16) { g.fillRect(0, y, 256, 2); for (let x = (y / 16) % 2 ? 0 : 16; x < 256; x += 32) g.fillRect(x, y, 2, 16); } }, [8, 3]);
  mk(box(24, 8, 1), M(0xffffff, { map: bricks }), s, [0, 4, -7.5]);
  for (let x = -10; x <= 10; x += 2.5) for (const y of [2, 5.2]) { if (Math.abs(x) < 2 && y < 3) continue; windowFrame(s, [x, y, -6.98], [0, 0, 0], 1.4, 1.4); mk(plane(1.4, 1.4), M(0x8fb3cf), s, [x, y, -6.995]); }
  mk(box(2.6, 2.6, 0.2), M(0xf4f1ea), s, [0, 1.3, -6.95]);
  mk(box(1.1, 2.3, 0.05), M(0x2d6a9f), s, [-0.56, 1.15, -6.83]); mk(box(1.1, 2.3, 0.05), M(0x2d6a9f), s, [0.56, 1.15, -6.83]);
  mk(box(0.5, 0.9, 0.06), GLASS, s, [-0.56, 1.5, -6.8]); mk(box(0.5, 0.9, 0.06), GLASS, s, [0.56, 1.5, -6.8]);
  mk(box(3.2, 0.25, 1.2), M(0x9a948a), s, [0, 0.12, -6.4]);
  s.userData.frame = makeFrame(rocketTex('foldedmoon'), 0.5, 0.62); s.userData.frame.position.set(1.85, 1.55, -6.95); s.add(s.userData.frame);
  // fence and gate
  for (let x = -14; x <= 14; x += 0.18) { if (Math.abs(x) < 1.5) continue; mk(box(0.03, 1.4, 0.03), M(0x2f3a45), s, [x, 0.7, 0]); }
  for (const y of [0.25, 1.25]) for (const sgn of [-1, 1]) mk(box(12.5, 0.05, 0.05), M(0x2f3a45), s, [sgn * 7.75, y, 0]);
  for (const x of [-1.6, 1.6]) { mk(box(0.25, 2.4, 0.25), M(0x9a948a), s, [x, 1.2, 0]); mk(sph(0.16, 12, 8), M(0x9a948a), s, [x, 2.5, 0]); }
  mk(new THREE.TorusGeometry(1.6, 0.05, 6, 30, Math.PI), M(0x2f3a45), s, [0, 2.3, 0]);
  for (let i = 0; i < 8; i++) { const x = -12 + i * 3.4; if (Math.abs(x) < 3) continue; mk(cyl(0.15, 0.2, 2.6, 8), M(0x7a5634), s, [x, 1.3, -2.5]); mk(sph(1.3, 12, 8), M(0x5fa64a), s, [x, 3.1, -2.5]); }
  return s;
}

// ---------- SCHOOL HALL (+ corridor behind the back door) ----------
// floor x -7..7, z -9..9. Stage z -9..-5.5 (top 0.8), big screen above the stage, rows of chairs, back door at x 0, z 9 with a little window.
export function buildHall() {
  const h = new THREE.Group();
  room(h, { w: 14, d: 18, h: 6, floorMap: woodFloor, wall: 0xe8dcc6, ceil: 0xf2ede4, skip: ['back', 'left', 'right', 'front'] });
  const wallM = M(0xe8dcc6);
  for (const s of [-1, 1]) {
    const w = new THREE.Group(); w.position.set(s * 7, 0, 0); w.rotation.y = -s * Math.PI / 2; h.add(w);
    mk(plane(18, 1.2), wallM, w, [0, 0.6, 0]); mk(plane(18, 2.2), wallM, w, [0, 4.9, 0]);
    for (const z of [-8, -4, 0, 4, 8]) mk(plane(2, 2.6), wallM, w, [z, 2.5, 0]);
    for (const z of [-6, -2, 2, 6]) windowFrame(w, [z, 2.5, 0], [0, 0, 0], 2, 2.6);
  }
  mk(plane(14, 6), wallM, h, [0, 3, -9]);
  h.userData.outside = mk(box(60, 0.1, 60), M(0x8cc46a), h, [0, -0.3, 0]);
  // back wall with the door (little window) toward the corridor
  holeWall(h, [0, 0, 9], [0, Math.PI, 0], 14, 6, 0, 1.05, 1.0, 2.1, wallM);
  const bd = new THREE.Group(); bd.position.set(0.5, 0, 9); h.add(bd);
  const leaf = new THREE.Group(); bd.add(leaf);
  holeWall(leaf, [-0.5, 0, 0], [0, Math.PI, 0], 1.0, 2.08, 0, 1.45, 0.42, 0.42, M(0x8b5a2b));
  holeWall(leaf, [-0.5, 0, 0.04], [0, 0, 0], 1.0, 2.08, 0, 1.45, 0.42, 0.42, M(0x8b5a2b));
  mk(box(0.42, 0.42, 0.01), GLASS, leaf, [-0.5, 1.45, 0.02]);
  h.userData.backDoor = bd;
  // corridor behind: lockers on the far wall
  mk(box(14, 0.02, 3), M(0xbfb6a6), h, [0, -0.005, 10.5]);
  mk(plane(14, 3), M(0xd5e3e8), h, [0, 1.5, 12], [0, Math.PI, 0]);
  mk(plane(14, 0.1), M(0xf2ede4), h, [0, 3, 10.5], [Math.PI / 2, 0, 0]);
  for (let x = -6; x <= 6; x += 0.45) { mk(box(0.42, 1.8, 0.35), M([0x3b82c4, 0x2e9e8f][Math.floor((x + 6) / 0.45) % 2]), h, [x, 0.9, 11.8]); mk(box(0.1, 0.02, 0.01), M(0xdddddd), h, [x, 1.5, 11.62]); }
  const cl = new THREE.PointLight(0xffffff, 1.5, 6, 1.3); cl.position.set(0, 2.6, 10.5); h.add(cl);
  // stage
  mk(box(14, 0.8, 3.5), M(0x7a4e26), h, [0, 0.4, -7.25]);
  mk(box(14, 0.82, 0.04), M(0x5e3a1c), h, [0, 0.4, -5.5]);
  for (let i = 0; i < 4; i++) mk(box(2.2, 0.2, 0.45), M(0x6b4423), h, [0, 0.1 + i * 0.2, -5.25 + 0.45 * (3 - i) - 1.35]).position.x = 5.5;
  const curtain = M(0xa31d2a);
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) mk(cyl(0.18, 0.18, 4.4, 10), curtain, h, [s * (6.7 - i * 0.3), 3.0, -5.7], [0, 0, 0]);
  for (let i = 0; i < 40; i++) mk(cyl(0.18, 0.18, 1.1, 10), curtain, h, [-6.9 + i * 0.35, 5.4, -5.65]);
  // big screen
  h.userData.screen = mk(plane(4.2, 2.6), B(0xffffff), h, [0, 3.2, -8.95]);
  mk(box(4.4, 2.8, 0.03), M(0x222222), h, [0, 3.2, -8.98]);
  h.userData.setScreen = (tex) => { h.userData.screen.material.map = tex; h.userData.screen.material.color.setHex(tex ? 0xffffff : 0xdedede); h.userData.screen.material.needsUpdate = true; };
  // lectern and microphone
  mk(box(0.6, 1.05, 0.45), M(0x5e3a1c), h, [-1.6, 1.32, -6.4]);
  const mic = new THREE.Group(); mic.position.set(0, 0.8, -6.0); h.add(mic);
  mk(cyl(0.12, 0.14, 0.03, 16), M(0x222222), mic, [0, 0.015, 0]); mk(cyl(0.012, 0.012, 1.25, 8), M(0x222222), mic, [0, 0.62, 0]);
  mk(cyl(0.025, 0.02, 0.1, 10), M(0x333333), mic, [0, 1.27, 0.04], [0.8, 0, 0]);
  // art wall (right wall, between windows)
  h.userData.art = new THREE.Group(); h.add(h.userData.art);
  for (let i = 0; i < 6; i++) { const f = makeFrame(kidDrawingTex(i + 10), 0.6, 0.48); f.position.set(6.95, 1.6 + (i % 2) * 0.7, -1 + Math.floor(i / 2) * 0.9 - 4); f.rotation.y = -Math.PI / 2; h.userData.art.add(f); }
  // chairs: 10 rows x 14
  h.userData.rows = [];
  const chairM = M(0x3a4a6b);
  for (let r = 0; r < 10; r++) {
    const z = -3.5 + r * 1.05;
    for (let i = 0; i < 14; i++) {
      const x = -5.6 + i * 0.8 + (i >= 7 ? 0.4 : 0);
      const g = new THREE.Group(); g.position.set(x, 0, z); h.add(g);
      mk(box(0.44, 0.05, 0.42), chairM, g, [0, 0.45, 0]); mk(box(0.44, 0.45, 0.04), chairM, g, [0, 0.7, 0.2]);
      for (const [p, q] of [[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]]) mk(cyl(0.012, 0.012, 0.45, 5), M(0x888888), g, [p, 0.225, q]);
      h.userData.rows.push({ r, i, x, z });
    }
  }
  // far crowd (shown on show night)
  h.userData.crowd = new THREE.Group(); h.add(h.userData.crowd);
  let n = 0;
  for (const c of h.userData.rows) {
    if (c.r === 9 && (c.i === 10 || c.i === 11)) continue; // Kip and Mom
    if (c.r <= 1 && c.i >= 4 && c.i <= 9) continue;          // proper puppets in the front rows
    const p = makeCrowd(n++, c.r < 2 && n % 4 === 0); p.position.set(c.x, 0.47, c.z - 0.02); p.rotation.y = Math.PI; h.userData.crowd.add(p);
  }
  // lights
  h.userData.lights = [];
  for (const x of [-4, 0, 4]) for (const z of [-3, 3]) { const p = new THREE.PointLight(0xfff6e6, 1.6, 14, 1.2); p.position.set(x, 5.4, z); h.add(p); h.userData.lights.push(p); mk(box(1.4, 0.05, 0.4), B(0xfffbea), h, [x, 5.97, z]); }
  const spot = new THREE.SpotLight(0xfff2d0, 0, 22, 0.35, 0.5, 1); spot.position.set(0, 5.5, 2); spot.target.position.set(0, 0.8, -6.3); h.add(spot, spot.target); h.userData.spot = spot;
  h.userData.setShow = (on) => {
    h.userData.crowd.visible = on;
    h.userData.lights.forEach((p) => { p.intensity = on ? 0.7 : 1.6; });
    spot.intensity = on ? 22 : 0;
  };
  h.userData.setShow(false);
  return h;
}
export function hallSeat(row, i) { const x = -5.6 + i * 0.8 + (i >= 7 ? 0.4 : 0); return [x, -3.5 + row * 1.05]; }

// ---------- BIRTHDAY TABLE (flashback) ----------
// table along x at z 0; Grandpa at the head (x = -1.3), you stand at x = 1.0, z = 0.8.
export function buildBirthday() {
  const b = new THREE.Group();
  room(b, { w: 5, d: 4.4, h: 2.6, floorMap: woodFloor, wallMap: canvasTex(128, 128, (g) => { g.fillStyle = '#efd9b4'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#e4c99c'; for (let x = 0; x < 128; x += 32) g.fillRect(x, 0, 10, 128); }, [6, 3]) });
  mk(box(2.6, 0.05, 1.1), M(0xa0683c), b, [0, 0.75, 0]);
  mk(box(2.7, 0.01, 1.2), M(0xfaf3e3), b, [0, 0.78, 0]);
  for (const [x, z] of [[-1.2, -0.45], [1.2, -0.45], [-1.2, 0.45], [1.2, 0.45]]) mk(box(0.06, 0.74, 0.06), M(0x7a4e26), b, [x, 0.37, z]);
  // cake with candles
  mk(cyl(0.22, 0.22, 0.16, 24), M(0xf7d9e3), b, [-0.5, 0.86, 0]); mk(cyl(0.225, 0.225, 0.03, 24), M(0xffffff), b, [-0.5, 0.95, 0]);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; mk(cyl(0.008, 0.008, 0.07, 6), M(0x7fb3d5), b, [-0.5 + Math.cos(a) * 0.12, 1.0, Math.sin(a) * 0.12]); mk(sph(0.012, 6, 4), B(0xffc34d), b, [-0.5 + Math.cos(a) * 0.12, 1.045, Math.sin(a) * 0.12]); }
  for (const [x, z] of [[-1.0, 0.3], [0.2, -0.35], [0.6, 0.35], [-0.1, 0.35]]) { const g = makeGlass(true); g.position.set(x, 0.78, z); b.add(g); }
  // balloons
  for (const [x, y, z, c] of [[-2.2, 1.9, -2.0, 0xe74c3c], [-1.9, 2.1, -2.05, 0xf1c40f], [2.1, 2.0, -2.0, 0x3498db]]) { mk(sph(0.2, 14, 10), M(c), b, [x, y, z], [0, 0, 0], [1, 1.2, 1]); mk(cyl(0.003, 0.003, 1.0, 4), M(0xffffff), b, [x, y - 0.7, z]); }
  // chairs
  for (const [x, z, yaw] of [[-1.55, 0, Math.PI / 2], [-0.4, -0.85, 0], [0.4, -0.85, 0], [-0.4, 0.85, Math.PI]]) {
    const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = yaw; b.add(c);
    mk(box(0.44, 0.04, 0.44), M(0x8b5a2b), c, [0, 0.46, 0]); mk(box(0.44, 0.5, 0.04), M(0x8b5a2b), c, [0, 0.72, -0.21]);
  }
  const l = new THREE.PointLight(0xffe0b0, 2.2, 8, 1.3); l.position.set(0, 2.2, 0); b.add(l);
  b.userData.heroGlass = makeGlass(true); b.add(b.userData.heroGlass);
  return b;
}
