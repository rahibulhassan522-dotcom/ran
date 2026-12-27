// Part 8: Kip finds the shoebox.
import { C, PL, props, show, use, useSeat, prop, hold, cam, camOn, camBetween, talk, pocketFat, scarf, lookAt, headPos, PRE,
  V, ss, lerp, pulse, face, reach, reachWorld, blinkAt, walkPath, handWorld, sitCross } from '../world.js';
import { kitchen, sitAt, handsOnTable, bedroom, blink, crouch, pl } from './common.js';
import { DRAW } from './p05.js';

export const KIPF = [0.05, 0.15, 0.35];        // Kip on the floor beside the box
export function floorSit(P, x, z, yaw) {
  const p = use(P, x, 0, z, yaw); sitCross(p);
  p.root.position.y = -p.hipY + 0.07; return p;
}
// a note held open in front of a seated or standing puppet
export function noteIn(P, open = true, scale = 1.3, shake = 0, c = null) {
  P.root.updateMatrixWorld(true);
  const p = P.torso.localToWorld(V(0, P.o.torsoH * 0.55, 0.27));
  const n = open ? props.openNote : props.note;
  prop(n, ...P.root.parent.worldToLocal(p.clone()).toArray(), -0.35, P.root.rotation.y, shake);
  n.scale.setScalar(scale);
  reachWorld(P, 'R', p.clone().add(P.torso.localToWorld(V(-0.07, 0, 0)).sub(P.torso.localToWorld(V(0, 0, 0)))), V(-1, -0.6, 0));
  reachWorld(P, 'L', p.clone().add(P.torso.localToWorld(V(0.07, 0, 0)).sub(P.torso.localToWorld(V(0, 0, 0)))), V(1, -0.6, 0));
  return { n, p };
}
function room(c, { boxOut = 0.6, light = 'evening' } = {}) {
  const b = bedroom(c, { light, box: 3, boxOut, lidOpen: true, door: 1 });
  b.userData.ceil.intensity = 1.1;
  b.updateMatrixWorld(true);
  return { b, bp: b.userData.box.getWorldPosition(V(0, 0, 0)) };
}
// three loose notes on the floor in front of Kip (n = how many still out)
function looseNotes(n) {
  const spots = [[-0.18, 0.5, 0.4], [0.1, 0.55, -0.3], [0.32, 0.38, 1.1]];
  for (let i = 0; i < 3; i++) { const nt = props.notes[i]; if (i < n) { prop(nt, spots[i][0], 0.012, spots[i][1], -Math.PI / 2, 0, spots[i][2]); nt.scale.setScalar(1.3); } }
}
function kipSits(c, { notes = 3, hold: hd = true } = {}) {
  const r = room(c);
  const kip = floorSit(C.kip, KIPF[0], KIPF[1], KIPF[2]);
  looseNotes(notes);
  return { ...r, kip };
}

export default {
  '8.0': { pad: 0.3, f(c) {
    const r = room(c);
    const h = use(C.hero, 0, 0, 0); pocketFat(h, 0.95);
    walkPath(h, [[0, 2.8, 2.4], [1.6, 2.65, 1.2]], c.t);
    if (c.t > 1.6) { h.root.rotation.y = -Math.PI / 2; face(h, { smile: 0, wide: ss(1.6, 2.0, c.t) }); }
    cam([3.3, 1.45, 3.1], [1.6, 1.0, 0.5], 46, 0.2, c.k);
  } },
  '8.1': { pad: 0.3, f(c) {
    const s = kipSits(c); noteIn(s.kip, true, 1.25);
    s.kip.neck.rotation.x = 0.3; face(s.kip, { smile: 0, wide: 0.3 });
    cam([0.9, 1.15, 1.7], [-0.05, 0.4, 0.15], 44, 0.15, c.k);
  } },
  '8.2': { pad: 0.3, f(c) {
    const s = kipSits(c); noteIn(s.kip, true, 1.25); s.kip.neck.rotation.x = 0.3;
    cam(s.bp.clone().add(V(0.75, 0.75, 0.7)).toArray(), s.bp.clone().add(V(0.15, 0.1, 0.1)).toArray(), 42, 0.15, c.k);
  } },
  '8.3': { pad: 0.3, f(c) {
    const s = kipSits(c); noteIn(s.kip, true, 1.25); s.kip.neck.rotation.x = 0.3;
    cam([0.35, 0.95, 1.25], [0.0, 0.25, 0.3], 44, 0.15, c.k);
  } },
  '8.4': { pad: 0.3, f(c) {
    const s = kipSits(c); const { p } = noteIn(s.kip, true, 1.25, Math.sin(c.T * 40) * 0.04 * (c.t > PRE + 0.5 ? 1 : 0));
    s.kip.neck.rotation.x = 0.3; face(s.kip, { smile: 0, wide: 0.6 });
    cam(p.clone().add(V(0.25, 0.18, 0.6)).toArray(), p.clone().add(V(0, 0.05, 0)).toArray(), 42, 0.1, c.k);
  } },
  ...Object.fromEntries([5, 6, 7].map((j) => [`8.${j}`, { pad: 0.5, f(c) {
    const s = kipSits(c); const { p } = noteIn(s.kip, true, 1.25, Math.sin(c.T * 40) * 0.05);
    s.kip.neck.rotation.x = 0.3 - 0.06 * (j - 5);
    face(s.kip, { smile: 0, sad: 0.4 + 0.3 * (j - 5), frown: 0.2 * (j - 5), wide: 0.3 });
    if (j === 6) cam(p.clone().add(V(0.12, 0.1, 0.42)).toArray(), p.clone().add(V(0, 0.02, 0)).toArray(), 40, 0.08, c.k);
    else camOn(s.kip, { d: 1.0, yaw: 0.25 * (j - 6), rise: 0.1, fov: 40, k: c.k });
  } }])),
  '8.8': { pad: 0.6, f(c) {
    const s = kipSits(c); face(s.kip, { smile: 0, sad: 1, frown: 0.5, blink: blink(c, [0.6]) }); s.kip.neck.rotation.x = 0.15;
    reach(s.kip, 'L', V(0.12, 0.1, 0.2), V(1, -0.5, 0)); reach(s.kip, 'R', V(-0.12, 0.1, 0.2), V(-1, -0.5, 0));
    camOn(s.kip, { d: 0.9, yaw: 0.1, rise: 0.05, fov: 40, k: c.k });
  } },
  '8.9': { pad: 0.5, f(c) {
    const step = (c.t - PRE) / Math.max(1, c.dur - 0.2) * 3;
    const left = c.t < PRE ? 3 : Math.max(0, 3 - Math.floor(step + 0.4));
    const s = kipSits(c, { notes: left });
    const ph = step - Math.floor(step);
    const target = left > 0 ? props.notes[left - 1].position.clone() : s.bp.clone().add(V(0.05, 0.2, 0));
    const to = s.bp.clone().add(V(0.05, 0.22, 0));
    const hp = ph < 0.5 ? target.clone().lerp(to, 0).add(V(0, 0.06, 0)).lerp(to, ss(0.2, 0.5, ph)) : to.clone().lerp(target.clone().add(V(0, 0.06, 0)), ss(0.6, 1, ph));
    reachWorld(s.kip, 'R', hp, V(-1, -0.4, 0));
    if (ph > 0.15 && ph < 0.5 && left > 0) { prop(props.note, hp.x, hp.y - 0.02, hp.z, -0.4, 0, 0); props.note.scale.setScalar(1.3); props.notes[left - 1].visible = false; }
    s.kip.neck.rotation.x = 0.35; face(s.kip, { smile: 0, sad: 1 });
    cam([0.9, 1.25, 1.2], [-0.2, 0.15, 0.2], 44, 0.1, c.k);
  } },
  '8.10': { pad: 0.5, f(c) {
    const r = room(c, { boxOut: 0.6 });
    const b = r.b; b.userData.box.userData.set(3, false);
    const h = use(C.hero, 1.55, 0, 0.35, -Math.PI / 2 - 0.3); pocketFat(h, 0.95); face(h, { smile: 0, sad: 0.7 });
    const up = ss(PRE, PRE + 0.7, c.t);
    const tEnd = c.dur - 0.4;
    if (c.t < PRE + 0.7) { const kip = floorSit(C.kip, KIPF[0], KIPF[1], KIPF[2]); kip.root.position.y = lerp(-kip.hipY + 0.07, 0, up); }
    else if (c.t < tEnd) {
      const kip = use(C.kip, 0, 0, 0);
      walkPath(kip, [[PRE + 0.7, KIPF[0], KIPF[1]], [PRE + 1.6, 1.4, 1.0], [tEnd, 3.3, 1.55]], c.t);
      face(kip, { smile: 0, sad: 1 });
    }
    b.userData.kipDoor.rotation.y = -1.4 * (1 - ss(tEnd - 0.1, tEnd + 0.3, c.t));
    lookAt(h, c.t < tEnd ? headPos(C.kip) : V(3.5, 1, 1.5), 0.9);
    cam([-0.6, 1.4, -0.6], [2.2, 0.9, 1.2], 50, 0.1, c.k);
  } },
  '8.11': { pad: 0.6, f(c) {
    const r = room(c); r.b.userData.kipDoor.rotation.y = 0;
    const h = use(C.hero, 3.1, 0, 1.6, Math.PI / 2); pocketFat(h, 0.95);
    const kn = pulse(c.t, PRE + 0.2, 0.07) + pulse(c.t, PRE + 0.55, 0.07);
    reachWorld(h, 'R', V(3.5 - 0.06 * kn, 1.2, 1.65), V(-1, 0.2, 0));
    face(h, { smile: 0, sad: 0.6 });
    cam([2.3, 1.4, 2.6], [3.35, 1.1, 1.5], 46, 0.12, c.k);
  } },
  '8.12': { pad: 0.4, f(c) {
    const k = kitchen(c, { light: 'night', drawing: false, juice: true });
    const h = sitAt(C.hero, 'hero'); pocketFat(h, 0.95);
    const m = sitAt(C.mom, 'mom'); face(m, { smile: 0, sad: 0.4 }); face(h, { smile: 0, sad: 0.8 });
    cam([0.2, 1.3, -1.5], [0.2, 0.7, 0.2], 46, 0.15, c.k);
  } },
  '8.13': { pad: 0.4, f(c) {
    kitchen(c, { light: 'night', drawing: false, juice: true });
    const h = sitAt(C.hero, 'hero'); pocketFat(h, 0.95);
    const m = sitAt(C.mom, 'mom'); lookAt(m, headPos(h), 1);
    face(m, { smile: 0, sad: 0.5, brow: 0.6, talk: c.t > PRE + 0.8 ? 0.5 * Math.abs(Math.sin(c.T * 11)) : 0 });
    camOn(m, { d: 1.3, yaw: 0.3, fov: 40, k: c.k });
  } },
  '8.14': { pad: 0.8, f(c) {
    kitchen(c, { light: 'night', drawing: false, juice: true });
    const h = sitAt(C.hero, 'hero'); pocketFat(h, 0.95);
    sitAt(C.mom, 'mom');
    face(h, { smile: 0, sad: 0.7, talk: 0.45 * ss(PRE + 0.3, PRE + 0.8, c.t), blink: blink(c, [1.8]) });
    camOn(h, { d: 1.15, yaw: 0.2, fov: 40, k: c.k });
  } },
  '8.15': { pad: 0.4, f(c) {
    kitchen(c, { light: 'night', drawing: false });
    cam([-1.05, 1.1, -0.9], [-1.84, 1.0, -1.15], 42, 0.15, c.k);
  } },
  '8.16': { pad: 0.4, f(c) {
    const k = kitchen(c, { light: 'night', drawing: false });
    const open = ss(PRE + 0.2, PRE + 0.6, c.t);
    k.userData.binLid.rotation.z = open * 1.3; k.userData.binDrawing.visible = true;
    const h = use(C.hero, -1.85, 0, 0.35, -2.5); pocketFat(h, 0.95);
    h.torso.rotation.x = 0.35 * open; lookAt(h, V(-2.3, 0.4, -0.25), 1); face(h, { smile: 0, sad: 0.8, wide: 0.4 });
    cam([-1.25, 1.3, -0.75], [-2.15, 0.55, 0.0], 48, 0.15, c.k);
  } },
  '8.17': { pad: 0.5, f(c) {
    const k = kitchen(c, { light: 'night', drawing: false });
    k.userData.binLid.rotation.z = 1.3;
    const h = use(C.hero, -1.85, 0, 0.35, -2.5); pocketFat(h, 0.95); h.torso.rotation.x = 0.35 * (1 - ss(PRE + 0.2, PRE + 0.6, c.t));
    const up = ss(PRE, PRE + 0.5, c.t);
    const p = V(-2.3, 0.45, -0.25).lerp(V(-2.05, 0.95, 0.0), up);
    reachWorld(h, 'R', p.clone().add(V(0.02, 0.02, 0.04)), V(-1, -0.5, 0));
    prop(props.drawing, p.x, p.y, p.z, -1.0 * (1 - up), 1.2, 0.3); props.drawing.userData.setTex(pl.rocketTex('folded')); props.drawing.scale.setScalar(0.6);
    face(h, { smile: 0, sad: 0.8 });
    cam([-1.25, 1.3, -0.75], [-2.05, 0.75, 0.05], 48, 0.1, c.k);
  } },
  '8.18': { pad: 0.9, f(c) {
    kitchen(c, { light: 'night', drawing: false });
    const h = use(C.hero, 0.2, 0, 1.3, Math.PI); pocketFat(h, 0.95);
    prop(props.drawing, 0.2, 0.79, 0.85, -Math.PI / 2, 0, 0); props.drawing.userData.setTex(pl.rocketTex('folded'));
    const sw = Math.sin((c.t - PRE) * 4.5);
    reachWorld(h, 'R', V(0.2 + sw * 0.08, 0.82, 0.85 + Math.cos((c.t - PRE) * 4.5) * 0.04), V(-1, -0.8, 0));
    h.torso.rotation.x = 0.25; h.neck.rotation.x = 0.45; face(h, { smile: 0, sad: 0.9 });
    cam([0.2, 1.35, 0.2], [0.2, 0.78, 0.9], 44, 0.1, c.k);
  } },
};
