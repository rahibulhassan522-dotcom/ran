// Part 11: Monday. The soup, the frame, the line at your desk.
import { C, PL, KIDS, SEATS, props, show, use, useSeat, prop, hold, cam, camOn, camBetween, talk, pocketFat, lookAt, headPos, PRE,
  V, ss, lerp, pulse, face, reach, reachWorld, blinkAt } from '../world.js';
import { kitchen, sitAt, handsOnTable, classroom, laugh, blink, pl } from './common.js';

function morning(c, { pot = true } = {}) {
  const k = kitchen(c, { light: 'day', drawing: false, pot, juice: false });
  const h = sitAt(C.hero, 'hero'); pocketFat(h, 0.1);
  const kip = sitAt(C.kip, 'kip');
  return { k, h, kip };
}
function momAtStove(c, s, turn = 1) {
  const mom = use(C.mom, 0.6, 0, -1.3, lerp(Math.PI, 0.2, turn));
  C.mom.ladle.visible = true;
  return mom;
}
// the line of kids in the aisle beside your desk
const LINE = [[0.05, -0.3], [0.0, -0.8], [0.05, -1.3], [0.0, -1.8], [0.05, -2.3]];
function line(c, { benno = 0, dani = false, drawings = true } = {}) {
  const s = classroom(c, { showLund: false });
  C.dani.setHair(true); pocketFat(s.hero, 0.1);
  s.hero.torso.rotation.y = -0.6; lookAt(s.hero, V(0.05, 1.1, -0.3), 0.7);
  if (!dani) C.dani.root.visible = false;
  const kids = [KIDS[1], KIDS[2], KIDS[6], KIDS[9], KIDS[11]];
  const out = [];
  kids.forEach((K, i) => {
    let [x, z] = LINE[i + (benno ? 1 : 0)] || [0.05, -2.8];
    const p = use(K, x, 0, z, 0.25); out.push(p);
    face(p, { smile: 0.6, blink: blinkAt(c.t, [0.5 + i * 0.6]) });
    if (drawings) { hold(props.kidDrawings[i], p, 'R', 0, 0, 0); props.kidDrawings[i].rotation.set(0, 0, 0); reach(p, 'R', V(-0.05, p.o.torsoH * 0.75, 0.3), V(-1, -0.3, 0)); }
  });
  let b = null, d = null;
  if (benno) {
    b = use(C.benno, LINE[0][0], 0, LINE[0][1], 0.35);
    b.root.updateMatrixWorld(true);
    const hp = b.torso.localToWorld(V(0, b.o.torsoH * 0.95, 0.3));
    prop(props.horse, hp.x, hp.y, hp.z, 0, b.root.rotation.y, 0); props.horse.scale.setScalar(1.3);
    reachWorld(b, 'L', hp.clone().add(V(0.2, -0.1, 0)), V(1, -0.4, 0)); reachWorld(b, 'R', hp.clone().add(V(-0.2, -0.1, 0)), V(-1, -0.4, 0));
    lookAt(b, headPos(s.hero), 0.7);
  }
  if (dani) {
    d = use(C.dani, LINE[0][0], 0, LINE[0][1], 0.35);
    lookAt(d, headPos(s.hero), 0.8);
  }
  return { ...s, kids: out, b, d };
}
const LCAM = (c) => cam([1.5, 1.45, 0.9], [0.1, 1.0, -0.6], 46, 0.15, c.k);

export default {
  '11.0': { pad: 0.4, f(c) {
    const s = morning(c);
    cam([1.4, 1.5, -0.4], [0.6, 1.0, -1.9], 42, 0.25, c.k);
  } },
  '11.1': { pad: 0.4, f(c) {
    const s = morning(c);
    const turn = ss(PRE, PRE + 0.7, c.t);
    const mom = momAtStove(c, s, turn);
    reach(mom, 'R', V(-0.1, 0.55, 0.3), V(-1, -0.3, 0));
    lookAt(mom, headPos(s.h), turn); face(mom, { smile: 0.7, brow: 0.5 });
    face(s.h, { smile: 0.3 }); face(s.kip, { smile: 0.2 });
    cam([-1.0, 1.5, 1.9], [0.45, 1.0, -0.6], 46, 0.15, c.k);
  } },
  '11.2': { pad: 0.5, f(c) {
    const s = morning(c);
    const mom = momAtStove(c, s, 1); reach(mom, 'R', V(-0.1, 0.55, 0.3), V(-1, -0.3, 0)); lookAt(mom, headPos(s.h), 1); face(mom, { smile: 0.6 });
    lookAt(s.h, headPos(mom), 0.8); talk(c, s.h, { smile: 0.6 });
    camOn(s.h, { d: 1.3, yaw: 0.35, fov: 40, k: c.k });
  } },
  '11.3': { pad: 0.5, f(c) {
    const s = morning(c);
    const cut = PRE + c.dur * 0.45;
    let mom;
    if (c.t < cut) {
      mom = momAtStove(c, s, 1); reach(mom, 'R', V(-0.1, 0.55, 0.3), V(-1, -0.3, 0)); lookAt(mom, headPos(s.h), 1);
      face(mom, { smile: 0, wide: 1, brow: 1 }); if (c.t > cut - 0.5) laugh(mom, c, ss(cut - 0.5, cut, c.t));
    } else {
      C.mom.ladle.visible = false;
      mom = sitAt(C.mom, 'mom'); laugh(mom, c, 1);
      reach(mom, 'R', V(-0.05, 0.3, 0.18), V(-1, -0.5, 0));
    }
    face(s.kip, { smile: 0.8 }); face(s.h, { smile: 0.8 });
    cam([-1.4, 1.6, 2.3], [0.6, 0.9, -0.3], 48, 0.12, c.k);
  } },
  '11.4': { pad: 0.6, f(c) {
    const s = morning(c, { pot: false });
    const mom = use(C.mom, -0.2, 0, -1.4, Math.PI);
    mom.root.updateMatrixWorld(true);
    const tilt = ss(PRE + 0.2, PRE + 1.2, c.t);
    const pp = V(-0.2, 1.08, -1.85);
    prop(props.pot2, pp.x, pp.y, pp.z, 0, 0, -tilt * 1.6); props.pot2.scale.setScalar(1.1);
    reachWorld(mom, 'L', pp.clone().add(V(0.2, 0.05, 0.05)), V(1, -0.5, 0)); reachWorld(mom, 'R', pp.clone().add(V(-0.2, 0.05, 0.05)), V(-1, -0.5, 0));
    face(mom, { smile: 1 });
    const cheer = ss(PRE + 1.6, PRE + 2.0, c.t);
    hold(props.spoon, s.kip, 'R', 0, 0, 0);
    reach(s.kip, 'R', V(-0.12, 0.3, 0.3).lerp(V(-0.15, 0.75 + 0.05 * Math.sin(c.T * 12), 0.1), cheer), V(-1, 0.3, 0));
    if (cheer > 0) laugh(s.kip, c, cheer); face(s.h, { smile: 1 });
    cam([1.6, 1.6, 1.6], [-0.1, 1.0, -0.8], 48, 0.15, c.k);
  } },
  '11.5': { pad: 0.4, f(c) {
    show('school'); pl.setLight('day'); pl.setSun(10, 18, 12, 0, 0, 0);
    const h = use(C.hero, 0.5, 0, -4.8, Math.PI + 0.4); const kip = use(C.kip, 1.0, 0, -4.9, Math.PI - 0.3);
    lookAt(kip, V(1.85, 1.55, -6.95), 1); lookAt(h, V(1.85, 1.55, -6.95), 0.8); face(kip, { smile: 1 }); face(h, { smile: 0.8 });
    cam([-0.6, 1.55, -2.6], [1.3, 1.25, -6.6], 44, 0.25, c.k);
  } },
  '11.6': { pad: 0.5, f(c) {
    show('school'); pl.setLight('day'); pl.setSun(10, 18, 12, 0, 0, 0);
    const l = use(C.lund, 2.55, 0, -6.55, -0.5); face(l, { smile: 1, blink: blink(c, [0.8]) });
    reachWorld(l, 'R', V(2.1, 1.45, -6.9), V(-1, -0.2, 0));
    cam([1.45, 1.5, -5.0], [2.05, 1.45, -6.9], 42, 0.12, c.k);
  } },
  '11.7': { pad: 0.4, f(c) { line(c, { drawings: false }); cam([1.9, 1.7, 1.6], [0.1, 0.9, -1.0], 48, 0.2, c.k); } },
  '11.8': { pad: 0.3, f(c) { line(c); LCAM(c); } },
  '11.9': { pad: 0.4, f(c) {
    const s = line(c); talk(c, s.kids[0], { smile: 0.9, brow: 0.5 }); lookAt(s.kids[0], headPos(s.hero), 1);
    cam([1.0, 1.3, 0.05], headPos(s.kids[0]).add(V(0, -0.1, 0)).toArray(), 42, 0.1, c.k);
  } },
  '11.10': { pad: 0.4, f(c) {
    const s = line(c, { benno: 1 }); face(s.b, { smile: 0.8, blink: blink(c, [1.1]) });
    cam([1.35, 1.3, -0.4], [0.05, 1.0, -0.35], 44, 0.12, c.k);
  } },
  '11.11': { pad: 0.4, f(c) {
    const s = line(c, { benno: 1 }); face(s.b, { smile: 0.6 });
    talk(c, s.hero, { smile: 1 }); lookAt(s.hero, headPos(s.b), 0.8);
    cam([0.4, 1.28, -0.4], headPos(s.hero).add(V(0, -0.1, 0)).toArray(), 42, 0.1, c.k);
  } },
  '11.12': { pad: 0.7, f(c) {
    const s = line(c, { benno: 1 }); face(s.b, { smile: 1, blink: blink(c, [0.6]) }); face(s.hero, { smile: 1 });
    cam([1.45, 1.35, -0.65], [0.3, 1.0, 0.0], 46, 0.12, c.k);
  } },
  '11.13': { pad: 0.4, f(c) {
    const s = line(c, { dani: true });
    reachWorld(s.d, 'R', headPos(s.d).add(V(-0.08, 0.15, 0.05)), V(-1, 0.2, 0));
    face(s.d, { smile: 0.8, brow: 0.5 });
    cam([1.35, 1.3, -0.4], [0.05, 1.05, -0.35], 44, 0.12, c.k);
  } },
  '11.14': { pad: 0.5, f(c) {
    const s = line(c, { dani: true });
    reachWorld(s.d, 'R', headPos(s.d).add(V(-0.08, 0.15, 0.05)), V(-1, 0.2, 0));
    talk(c, s.d, { smile: 0.9, brow: 0.6 });
    cam([1.0, 1.3, 0.05], headPos(s.d).add(V(0, -0.1, 0)).toArray(), 42, 0.1, c.k);
  } },
  '11.15': { pad: 0.5, f(c) {
    const s = line(c, { dani: true }); face(s.d, { smile: 0.8, brow: 0.6 });
    face(s.hero, { smile: 0, talk: 0.5 * ss(PRE, PRE + 0.4, c.t), wide: 0.3 });
    cam([0.4, 1.26, -0.38], headPos(s.hero).add(V(0, -0.08, 0)).toArray(), 40, 0.1, c.k);
  } },
  '11.16': { pad: 0.6, f(c) {
    const s = line(c, { dani: true }); face(s.d, { smile: 0.8, brow: 0.6 });
    face(s.hero, { smile: 0.2, talk: 0.5 * (1 - ss(PRE, PRE + 0.4, c.t)), blink: blink(c, [0.7]) });
    cam([0.4, 1.26, -0.38], headPos(s.hero).add(V(0, -0.08, 0)).toArray(), 40, 0.1, c.k);
  } },
  '11.17': { pad: 1.0, f(c) {
    const s = line(c, { dani: true });
    talk(c, s.hero, { smile: 1, brow: 0.5 });
    if (c.t > PRE + 0.8) laugh(s.d, c, ss(PRE + 0.8, PRE + 1.2, c.t)); else face(s.d, { smile: 0.5, wide: 0.5 });
    s.kids.forEach((k, i) => { if (c.t > PRE + 0.9 + i * 0.1) laugh(k, c, 0.6); });
    cam([1.6, 1.45, 0.9], [0.35, 1.0, -0.3], 46, 0.15, c.k);
  } },
};
