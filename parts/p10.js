// Part 10: that night, the shoebox.
import { C, PL, props, show, use, prop, hold, cam, camOn, camBetween, talk, pocketFat, lookAt, headPos, PRE,
  V, ss, lerp, pulse, face, reach, reachWorld, blinkAt, walkPath, sitCross } from '../world.js';
import { bedroom, blink, laugh, lieOnSide, lieOnBack, pl } from './common.js';
import { floorSit, noteIn } from './p08.js';
import { mk, cyl, M } from '../lib.js';

let wb = null;
function basket() {
  if (!wb) { wb = mk(cyl(0.13, 0.11, 0.3, 16, 1, true), M(0x5d8aa8, { side: 2 }), PL.bedroom, [0.95, 0.15, 0.15]); mk(cyl(0.11, 0.11, 0.01, 16), M(0x4a6f88), wb, [0, -0.145, 0]); }
  wb.visible = true; return wb;
}
const BOX = [0.1, 0, 0.2];
function night(c, { door = 0, floor = false, box = true } = {}) {
  const b = bedroom(c, { light: 'night', box: 0, door });
  b.userData.lamp.intensity = 3.0;
  basket();
  if (box && floor) { prop(props.box2, ...BOX, 0, 0.3, 0); props.box2.userData.set(3, true); }
  return b;
}
function together(c, opts = {}) {
  const b = night(c, { floor: true, ...opts });
  const h = floorSit(C.hero, -0.35, 0.45, Math.PI / 2 - 0.85); pocketFat(h, 0.2);
  const kip = floorSit(C.kipPJ, 0.55, 0.45, -Math.PI / 2 + 0.85);
  return { b, h, kip };
}
const KC = (P, c, d = 0.85) => { const hp = headPos(P); cam(hp.clone().add(V(-0.2, 0.0, d)).toArray(), hp.clone().add(V(0, -0.12, 0)).toArray(), 40, 0.08, c.k); };
const HC = (P, c, d = 0.85) => { const hp = headPos(P); cam(hp.clone().add(V(0.75, 0.0, d * 0.5)).toArray(), hp.clone().add(V(0, -0.12, 0)).toArray(), 40, 0.08, c.k); };
const TWO = (c) => cam([0.1, 1.25, 2.3], [0.1, 0.35, 0.45], 44, 0.15, c.k);
function piles(nMean, nNice) {
  for (let i = 0; i < 6; i++) props.notes[i].visible = false;
  for (let i = 0; i < Math.min(3, nMean); i++) { prop(props.notes[i], 0.25 + i * 0.01, 0.012 + i * 0.006, 0.05, -Math.PI / 2, 0, i); props.notes[i].scale.setScalar(1.3); }
  for (let i = 0; i < Math.min(3, nNice); i++) { prop(props.notes[3 + i], 0.62 + i * 0.01, 0.012 + i * 0.006, 0.95, -Math.PI / 2, 0, i * 1.3); props.notes[3 + i].scale.setScalar(1.3); }
}

export default {
  '10.0': { pad: 0.4, f(c) {
    const b = night(c, { door: 0 });
    const kip = use(C.kipPJ, 2.5, 0, 1.15, -Math.PI / 2);
    hold(props.box2, kip, 'L', 0, 0, 0); props.box2.userData.set(3, true); props.box2.visible = false;
    const kn = pulse(c.t, PRE + 0.3, 0.07) + pulse(c.t, PRE + 0.65, 0.07);
    reachWorld(kip, 'R', V(2.05 + 0.05 * (1 - kn), 0.95, 1.2), V(-1, 0.2, 0));
    face(kip, { smile: 0, sad: 0.3, blink: blink(c, [1.2]) });
    cam([3.2, 1.2, 2.6], [2.2, 0.85, 1.1], 46, 0.15, c.k);
  } },
  '10.1': { pad: 0.3, f(c) {
    night(c, { door: 1 });
    const kip = use(C.kipPJ, 1.65, 0, 1.15, -Math.PI / 2);
    kip.root.updateMatrixWorld(true);
    const p = kip.torso.localToWorld(V(0, kip.o.torsoH * 0.4, 0.28));
    prop(props.box2, p.x, p.y - 0.08, p.z, 0, Math.PI / 2, 0); props.box2.userData.set(3, true); props.box2.scale.setScalar(0.85);
    reachWorld(kip, 'L', p.clone().add(V(0, 0, 0.17)), V(1, -0.5, 0)); reachWorld(kip, 'R', p.clone().add(V(0, 0, -0.17)), V(-1, -0.5, 0));
    face(kip, { smile: 0, sad: 0.3, blink: blink(c, [0.9]) });
    const h = use(C.hero, -0.1, 0, 0.6, Math.PI / 2 - 0.15); pocketFat(h, 0.2); lookAt(h, headPos(kip), 1); face(h, { smile: 0, wide: 0.5 });
    cam([-0.9, 1.35, 1.9], [1.3, 0.75, 1.0], 44, 0.15, c.k);
  } },
  '10.2': { pad: 0.5, f(c) {
    night(c, { door: 1 });
    const kip = use(C.kipPJ, 1.65, 0, 1.15, -Math.PI / 2);
    kip.root.updateMatrixWorld(true);
    const p = kip.torso.localToWorld(V(0, kip.o.torsoH * 0.4, 0.28));
    prop(props.box2, p.x, p.y - 0.08, p.z, 0, Math.PI / 2, 0); props.box2.userData.set(3, true); props.box2.scale.setScalar(0.85);
    reachWorld(kip, 'L', p.clone().add(V(0, 0, 0.17)), V(1, -0.5, 0)); reachWorld(kip, 'R', p.clone().add(V(0, 0, -0.17)), V(-1, -0.5, 0));
    talk(c, kip, { smile: 0, brow: 0.6 });
    camOn(kip, { d: 1.2, yaw: 0.25, rise: 0.12, fov: 40, k: c.k });
  } },
  '10.3': { pad: 0.4, f(c) { const s = together(c); lookAt(s.h, headPos(s.kip), 0.8); lookAt(s.kip, headPos(s.h), 0.5); face(s.h, { smile: 0.4 }); TWO(c); } },
  '10.4': { pad: 0.3, f(c) {
    const s = together(c); noteIn(s.kip, ss(PRE, PRE + 0.4, c.t) > 0.5, 1.25); s.kip.neck.rotation.x = 0.3;
    lookAt(s.h, headPos(s.kip), 0.7);
    TWO(c);
  } },
  ...Object.fromEntries([[5, 0.9], [7, 1.0], [9, 0.6]].map(([j, sm]) => [`10.${j}`, { pad: 0.5, f(c) {
    const s = together(c); const { p } = noteIn(s.kip, true, 1.25, Math.sin(c.T * 40) * 0.04);
    s.kip.neck.rotation.x = 0.3; face(s.kip, { smile: sm * ss(PRE + 0.4, PRE + 1.0, c.t), wide: 0.4, blink: blink(c, [1.2]) });
    lookAt(s.h, headPos(s.kip), 0.7); face(s.h, { smile: 0.4 });
    if (j === 7) cam(p.clone().add(V(-0.2, 0.15, 0.45)).toArray(), p.clone().toArray(), 40, 0.08, c.k);
    else KC(s.kip, c, j === 5 ? 0.95 : 0.8);
  } }])),
  ...Object.fromEntries([6, 8, 13].map((j) => [`10.${j}`, { pad: 0.3, f(c) {
    const s = together(c);
    const k = ss(PRE, PRE + 0.4, c.t);
    if (k < 0.5) { reachWorld(s.kip, 'R', V(...BOX).add(V(0.02, 0.2, 0)), V(-1, -0.5, 0)); }
    else noteIn(s.kip, true, 1.25);
    s.kip.neck.rotation.x = 0.3; face(s.kip, { smile: 0.3 });
    lookAt(s.h, headPos(s.kip), 0.7); face(s.h, { smile: 0.3 });
    if (j === 13) camBetween(s.h, s.kip, { d: 1.6, yaw: 0, rise: 0.25, fov: 42, k: c.k }); else TWO(c);
  } }])),
  '10.10': { pad: 0.4, f(c) {
    const s = together(c); const n = Math.floor(ss(PRE, c.dur, c.t) * 6);
    piles(Math.ceil(n / 2), Math.floor(n / 2));
    reachWorld(s.kip, 'R', n % 2 ? V(0.25, 0.08, 0.05) : V(0.62, 0.08, 0.95), V(-1, -0.5, 0));
    s.kip.neck.rotation.x = 0.4; face(s.kip, { smile: 0.4 });
    cam([0.2, 1.4, 1.9], [0.35, 0.1, 0.5], 44, 0.15, c.k);
  } },
  '10.11': { pad: 0.4, f(c) {
    const s = together(c); piles(3, 3);
    const k = ss(PRE + 0.1, PRE + 0.9, c.t);
    if (k > 0) {
      props.notes[0].visible = props.notes[1].visible = props.notes[2].visible = false;
      const p = V(0.25, 0.1, 0.05).lerp(V(0.95, 0.45, 0.15), k); p.y += Math.sin(k * Math.PI) * 0.15;
      if (k < 1) { prop(props.note, p.x, p.y, p.z, 0, 0, k * 6); props.note.scale.setScalar(1.6); }
      reachWorld(s.kip, 'R', V(0.25, 0.1, 0.05).lerp(V(0.8, 0.45, 0.2), Math.min(1, k * 1.3)), V(-1, -0.3, 0));
    }
    face(s.kip, { smile: 0.6 });
    cam([0.0, 1.3, 1.8], [0.6, 0.3, 0.3], 46, 0.15, c.k);
  } },
  '10.12': { pad: 0.4, f(c) {
    const s = together(c); piles(0, 3);
    const k = ss(PRE + 0.2, PRE + 1.2, c.t);
    s.kip.root.updateMatrixWorld(true);
    const pk = C.kipPJ.pjPocket.getWorldPosition(V(0, 0, 0));
    if (k > 0) { props.notes[3].visible = props.notes[4].visible = props.notes[5].visible = false;
      const p = V(0.62, 0.08, 0.95).lerp(pk.clone().add(V(0, 0.06, 0.02)), k);
      prop(props.note, p.x, p.y, p.z, 0.2, 0, 0); props.note.scale.setScalar(1.4 * (1 - ss(0.85, 1, k)));
      reachWorld(s.kip, 'R', p.clone().add(V(0.02, 0.02, 0.03)), V(-1, -0.5, 0)); }
    C.kipPJ.pjPocket.scale.set(1, 1, 1 + k * 1.5);
    face(s.kip, { smile: 1 });
    KC(s.kip, c, 1.0);
  } },
  '10.14': { pad: 0.5, f(c) {
    const s = together(c); C.kipPJ.pjPocket.scale.set(1, 1, 2.5);
    const { p } = noteIn(s.kip, true, 1.25, Math.sin(c.T * 40) * 0.04);
    s.kip.neck.rotation.x = 0.3; face(s.kip, { smile: 0.3, wide: 0.4 });
    cam(p.clone().add(V(-0.2, 0.15, 0.45)).toArray(), p.clone().toArray(), 40, 0.08, c.k);
  } },
  '10.15': { pad: 0.4, f(c) {
    const s = together(c); C.kipPJ.pjPocket.scale.set(1, 1, 2.5); noteIn(s.kip, true, 1.25);
    lookAt(s.kip, headPos(s.h), 1); talk(c, s.kip, { smile: 0.5, brow: 0.6 });
    KC(s.kip, c, 0.9);
  } },
  '10.16': { pad: 0.5, f(c) {
    const s = together(c); C.kipPJ.pjPocket.scale.set(1, 1, 2.5); noteIn(s.kip, true, 1.25);
    lookAt(s.kip, headPos(s.h), 1); face(s.kip, { smile: 0.3, wide: 0.6 });
    lookAt(s.h, headPos(s.kip), 1); talk(c, s.h, { smile: 0.7 });
    HC(s.h, c, 0.9);
  } },
  '10.17': { pad: 0.7, f(c) {
    const s = together(c); C.kipPJ.pjPocket.scale.set(1, 1, 2.5);
    laugh(s.kip, c, 1); s.kip.torso.rotation.x = -0.15 + Math.sin(c.T * 14) * 0.06;
    const sn = pulse(c.t, PRE + 1.2, 0.12); s.kip.head.scale.set(1 + sn * 0.06, 1 - sn * 0.06, 1);
    reach(s.kip, 'L', V(0.12, 0.15, 0.2), V(1, -0.5, 0)); reach(s.kip, 'R', V(-0.12, 0.15, 0.2), V(-1, -0.5, 0));
    laugh(s.h, c, 0.6);
    TWO(c);
  } },
  '10.18': { pad: 1.6, f(c) {
    const b = night(c, { floor: true }); b.userData.lamp.intensity = 2.2; b.userData.setFloorNotes(6);
    const h = floorSit(C.hero, -0.35, 0.45, Math.PI / 2 - 0.85); pocketFat(h, 0.2); face(h, { smile: 0.6 });
    const kip = use(C.kipPJ, 0, 0, 0); lieOnBack(kip, 0.55, 0.13, 0.75, 0);
    reach(kip, 'L', V(0.06, kip.o.torsoH * 0.6, 0.14), V(1, 0, 1)); reach(kip, 'R', V(-0.06, kip.o.torsoH * 0.6, 0.14), V(-1, 0, 1));
    C.kipPJ.pjPocket.scale.set(1, 1, 2.5);
    face(kip, { smile: 0.4, blink: 1 });
    hold(props.notes[0], kip, 'R', 0, 0, 0); props.notes[0].scale.setScalar(1.3);
    lookAt(h, headPos(kip), 0.8);
    cam([0.15, 1.6, 1.9], [0.4, 0.15, 0.55], 44, 0.25, c.k);
  } },
};
