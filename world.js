// Builds every person and place once, and gives the shots a small toolbox.
import { THREE, scene, camera, V, clamp, lerp, ss, pulse, resetPerson, reach, reachWorld, handWorld, face, talking, restArms, walkPath, place, seat, sit, sitCross, yawTo, wrapA, blinkAt, FOVK } from './lib.js';
import * as cast from './cast.js';
import * as pl from './places.js';

export const C = {
  hero: cast.makeHero(), kip: cast.makeKip(false), kipPJ: cast.makeKip(true), mom: cast.makeMom(), dani: cast.makeDani(), lund: cast.makeLund(),
  benno: cast.makeBenno(), driver: cast.makeDriver(), lady1: cast.makeLady(1.0), lady2: cast.makeLady(0.9), baker: cast.makeBaker(),
  cleaner: cast.makeCleaner(), grandpa: cast.makeGrandpa(),
};
export const KIDS = Array.from({ length: 16 }, (_, i) => cast.makeKid(i));
export const ADULTS = Array.from({ length: 12 }, (_, i) => cast.makeAdult(i));
export const PL = {
  bus: pl.buildBus(), street: pl.buildStreet(true), kitchen: pl.buildKitchen(), bedroom: pl.buildBedroom(), classroom: pl.buildClassroom(),
  bakery: pl.buildBakery(), school: pl.buildSchoolFront(), hall: pl.buildHall(), birthday: pl.buildBirthday(),
};
export const SEATS = pl.classSeats();
export const props = {
  note: pl.makeNote(), openNote: pl.makeOpenNote(), notes: Array.from({ length: 6 }, () => pl.makeNote()),
  sandwich: pl.makeSandwich(), lunchbox: pl.makeLunchbox(), phone: pl.makePhone(), card: pl.makeCard(), bag: null,
  drawing: pl.makeDrawing(pl.rocketTex('plain'), 0.32, 0.4), kidDrawings: Array.from({ length: 6 }, (_, i) => pl.makeDrawing(pl.kidDrawingTex(i + 20), 0.26, 0.32)),
  horse: pl.makeDrawing(pl.horseTex, 0.36, 0.29), box2: pl.makeShoebox(), pot2: pl.makePot(), spoon: pl.makeSpoon(), spoon2: pl.makeSpoon(), bin2: null,
};
{ // school bag
  const g = new THREE.Group();
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.32, 0.12), new THREE.MeshToonMaterial({ color: 0x2e86de })); m.position.y = 0.16; g.add(m);
  const f = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.03), new THREE.MeshToonMaterial({ color: 0xf1c40f })); f.position.set(0, 0.12, 0.07); g.add(f);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  props.bag = g;
}
export { pl };
for (const p of Object.values(PL)) { p.visible = false; scene.add(p); }
PL.street.userData.isWorld = true;

const allPeople = [...Object.values(C), ...KIDS, ...ADULTS];
const allProps = Object.values(props).flatMap((p) => Array.isArray(p) ? p : [p]).filter(Boolean);
// extra props (stories): hidden and detached at the start of every frame like the built-in ones
export function registerProp(p) { allProps.push(p); p.visible = false; return p; }
let current = null;

// ---- per-frame reset ----
export function beginFrame() {
  for (const p of Object.values(PL)) p.visible = false;
  for (const P of allPeople) { P.root.visible = false; if (P.root.parent) P.root.parent.remove(P.root); }
  for (const p of allProps) { p.visible = false; if (p.parent) p.parent.remove(p); }
  PL.bus.position.set(0, 0, 0); PL.street.position.set(0, 0, 0); PL.bus.rotation.set(0, 0, 0);
  PL.bus.userData.setDoor(0);
  PL.bus.userData.screen.material.color.setHex(0x1d4d2c);
  pl.setLight('day'); pl.setSun(14, 22, -8, 0, 0, 3);
  scene.fog.near = 70; scene.fog.far = 260;
  pl.clouds.rotation.y = 0;
  current = null;
}
export function show(...names) { for (const n of names) PL[n].visible = true; current = PL[names[0]]; if (window.EV) window.EV.place = names[0]; return current; }
// put a person into the current place, reset to a neutral pose
export function use(P, x = 0, y = 0, z = 0, yaw = 0) {
  (current || scene).add(P.root); resetPerson(P); place(P, x, y, z, yaw); return P;
}
export function useSeat(P, x, seatY, z, yaw = 0) { (current || scene).add(P.root); resetPerson(P); seat(P, x, seatY, z, yaw); return P; }
export function prop(p, x, y, z, rx = 0, ry = 0, rz = 0, parent) { (parent || current || scene).add(p); p.visible = true; p.position.set(x, y, z); p.rotation.set(rx, ry, rz); p.scale.setScalar(1); return p; }
export function hold(p, P, side = 'R', rx = 0, ry = 0, rz = 0) { P.arms[side].grip.add(p); p.visible = true; p.position.set(0, 0, 0); p.rotation.set(rx, ry, rz); p.scale.setScalar(1); return p; }

// ---- camera ----
export function cam(pos, look, fov = 40, push = 0.1, k = 0) {
  const p = V(...pos), l = V(...look);
  p.addScaledVector(l.clone().sub(p).normalize(), push * k);
  camera.position.copy(p); camera.fov = FOVK === 1 ? fov : 2 * Math.atan(FOVK * Math.tan(fov * Math.PI / 360)) * 180 / Math.PI; camera.updateProjectionMatrix(); camera.lookAt(l);
}
export function headPos(P) { P.root.updateMatrixWorld(true); return P.head.getWorldPosition(V(0, 0, 0)); }
// camera in front of a person: yaw offset (radians) from where they face, distance d, small rise
export function camOn(P, { d = 1.6, yaw = 0.35, rise = 0.08, fov = 38, push = 0.08, k = 0, down = 0.06, side = 0 } = {}) {
  const h = headPos(P);
  const f = P.root.rotation.y + yaw;
  const pos = h.clone().add(V(Math.sin(f) * d, rise, Math.cos(f) * d));
  pos.add(V(Math.cos(f) * side, 0, -Math.sin(f) * side));
  cam(pos.toArray(), h.clone().add(V(0, -down, 0)).toArray(), fov, push, k);
}
export function camBetween(A, Bp, { d = 2.6, yaw = 0, rise = 0.25, fov = 40, k = 0, push = 0.1, lift = 0 } = {}) {
  const a = headPos(A), b = headPos(Bp), mid = a.clone().add(b).multiplyScalar(0.5);
  const dir = b.clone().sub(a); const perp = V(-dir.z, 0, dir.x).normalize();
  const rot = perp.clone().applyAxisAngle(V(0, 1, 0), yaw);
  const pos = mid.clone().addScaledVector(rot, d).add(V(0, rise, 0));
  cam(pos.toArray(), mid.clone().add(V(0, -0.1 + lift, 0)).toArray(), fov, push, k);
}

// ---- actions ----
export const PRE = 0.12;
// talk during the spoken line
export function talk(c, P, extra = {}, rate = 11) { face(P, { ...extra, talk: talking(c.t, PRE + 0.03, PRE + c.dur - 0.12, rate) }); }
// lip tap: two fingers to the lips, taps at t0 and t0+gap (n taps), then hand out first and down
export function tapLips(P, t, t0, n = 2, gap = 0.32, side = 'R') {
  const up = ss(t0 - 0.28, t0 - 0.05, t), last = t0 + (n - 1) * gap;
  const outk = ss(last + 0.12, last + 0.32, t), down = ss(last + 0.3, last + 0.6, t);
  if (up <= 0 || down >= 1) return 0;
  let tap = 0; for (let i = 0; i < n; i++) tap += pulse(t, t0 + i * gap, 0.06);
  const hr = P.hr, mouthL = V(0, P.o.torsoH - 0.04 + hr * 0.95 - hr * 0.3 - 0.035, hr * 0.95);
  const s = side === 'R' ? -1 : 1;
  const target = mouthL.clone().add(V(s * 0.02, 0, 0.09 + 0.06 * (1 - clamp(tap)) + 0.14 * outk));
  const rest = V(s * 0.2, 0.0, 0.05);
  reach(P, side, rest.clone().lerp(target, up * (1 - down)), V(s, -0.6, 0));
  return up * (1 - down);
}
// hand rises to the lips and stays (k 0..1)
export function handToLips(P, k, side = 'R', stopShort = 0) {
  const hr = P.hr, mouthL = V(0, P.o.torsoH - 0.04 + hr * 0.95 - hr * 0.3 - 0.035, hr * 0.95);
  const s = side === 'R' ? -1 : 1;
  reach(P, side, V(s * 0.2, 0.0, 0.05).lerp(mouthL.clone().add(V(s * 0.02, -stopShort, 0.1 + stopShort * 0.8)), k), V(s, -0.6, 0));
}
// a note pops above the hero's pocket and drops in
export function noteDrop(P, t, t0) {
  const n = props.note;
  if (window.EV) window.EV.drops.add(t0);
  if (t < t0 || t > t0 + 0.75) return;
  P.root.updateMatrixWorld(true);
  const pk = P.pocketG.getWorldPosition(V(0, 0, 0));
  const nd = ss(t0 + 0.15, t0 + 0.7, t);
  (P.root.parent || scene).add(n); n.visible = true;
  const local = P.root.parent.worldToLocal(pk.clone().add(V(0, 0.2 * (1 - nd * nd) + 0.02, 0)));
  n.position.copy(local);
  n.rotation.set(0.2, P.root.rotation.y + Math.sin(t * 9) * 0.3 * (1 - nd), Math.sin(t * 7) * 0.4 * (1 - nd));
  n.scale.setScalar(ss(t0, t0 + 0.15, t) * (1 - ss(t0 + 0.6, t0 + 0.72, t) * 0.6) * 1.3);
}
export function pocketFat(P, level) { P.pocket.scale.set(1 + level * 0.1, 1 + level * 0.08, 1 + level * 2.2); }
export function scarf(P, t, moving = 0) {
  const lag = clamp(moving) * 0.9;
  P.tail.rotation.x = -0.15 - lag * 0.5 + Math.sin(t * 6) * 0.06 * (0.3 + lag);
  P.tail2.rotation.x = -lag * 0.4 + Math.sin(t * 6 - 1) * 0.1 * (0.3 + lag);
}
export function lookAt(P, target, amount = 1, max = 1.1) {
  P.root.updateMatrixWorld(true);
  const h = headPos(P);
  const want = wrapA(yawTo(h, target) - P.root.rotation.y - P.torso.rotation.y);
  P.neck.rotation.y = clamp(want, -max, max) * amount;
  const dy = target.y - h.y, dist = Math.hypot(target.x - h.x, target.z - h.z);
  P.neck.rotation.x = clamp(-Math.atan2(dy, dist) * 0.6, -0.4, 0.4) * amount;
}
export function lookAtCam(P, amount = 1) { lookAt(P, camera.position, amount); }
export { V, clamp, lerp, ss, pulse, face, reach, reachWorld, handWorld, talking, restArms, walkPath, sit, sitCross, yawTo, wrapA, blinkAt, camera };
