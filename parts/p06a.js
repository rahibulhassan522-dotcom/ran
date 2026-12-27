// Part 6 (first half): Dani's haircut, Mom's soup, the driver's lunch, the note under the desk.
import { C, PL, KIDS, SEATS, props, show, use, useSeat, prop, hold, cam, camOn, camBetween, talk, tapLips, handToLips, noteDrop, pocketFat, scarf, lookAt, lookAtCam, headPos, PRE,
  V, ss, lerp, pulse, face, reach, reachWorld, blinkAt, walkPath, handWorld } from '../world.js';
import { kitchen, sitAt, handsOnTable, classroom, laugh, blink, busScene, heroAtFare, FARE, MACHINE, pl } from './common.js';

// ---- school gate
function gate(c) {
  show('school'); pl.setLight('day'); pl.setSun(10, 18, 12, 0, 0, 0);
  const kids = [[KIDS[0], -3, -1.5, 3.1], [KIDS[3], 2.8, -2.6, 0.4], [KIDS[5], -2.2, 2.6, 1.7], [KIDS[7], 3.6, 1.6, -2.2]];
  for (const [P, x, z, yaw] of kids) {
    const p = use(P, 0, 0, 0);
    walkPath(p, [[0, x, z], [6, x + Math.sin(yaw) * 3, z + Math.cos(yaw) * 3]], c.t);
  }
  const d = use(C.dani, 0.45, 0, 1.6, -1.9); C.dani.setHair(true);
  const h = use(C.hero, -0.45, 0, 1.75, 1.35); pocketFat(h, 0.45); scarf(h, c.T);
  lookAt(d, headPos(h), 0.8); lookAt(h, headPos(d), 0.8);
  return { d, h };
}
// ---- lunch at the desks
function lunch(c) {
  const s = classroom(c, { showLund: false });
  C.dani.setHair(true); pocketFat(s.hero, 0.5);
  for (const [P, x] of [[s.hero, SEATS[12][0]], [s.dani, SEATS[13][0]]]) { const lb = P === s.hero ? props.lunchbox : props.sandwich; }
  prop(props.lunchbox, SEATS[12][0], 0.66, SEATS[12][1] - 0.5, 0, 0.2, 0);
  s.dani.torso.rotation.y = 0.35; s.hero.torso.rotation.y = -0.25;
  lookAt(s.dani, headPos(s.hero), 0.8); lookAt(s.hero, headPos(s.dani), 0.7);
  return s;
}
// ---- dinner with the green soup
function soupNight(c, { pots = 1, level = 0.5 } = {}) {
  const k = kitchen(c, { light: 'night', drawing: 'plain', juice: false, soup: true });
  const h = sitAt(C.hero, 'hero'); pocketFat(h, 0.55);
  const kip = sitAt(C.kip, 'kip'); face(kip, { smile: 0.3, blink: blink(c, [1.3]) });
  const mom = sitAt(C.mom, 'mom'); face(mom, { smile: 0.9, blink: blink(c, [2.1]) });
  prop(props.pot2, 0.25, 0.765, 0.5, 0, 0, 0); props.pot2.scale.setScalar(pots > 1 ? 1.7 : 1);
  k.userData.bowlHero.userData.soup.position.y = 0.03 + 0.035 * level;
  hold(props.spoon, h, 'R', -0.5, 0, 0);
  return { k, h, kip, mom };
}
function eat(h, k) { reach(h, 'R', V(-0.08, 0.2, 0.32).lerp(V(-0.04, 0.46, 0.22), k), V(-1, -0.7, 0)); }
// ---- bus
const stopped = 140;

export default {
  '6.0': { pad: 0.3, f(c) {
    const s = gate(c); face(s.d, { smile: 1, blink: blink(c, [1.0]) }); face(s.h, { smile: 0.2, wide: 0.6 });
    reachWorld(s.d, 'L', headPos(s.d).add(V(0.12, 0.08, 0.05)), V(1, 0, -0.3));
    cam([-1.4, 1.35, 4.2], [0.1, 1.0, 1.6], 42, 0.3, c.k);
  } },
  '6.1': { pad: 0.3, f(c) {
    const s = gate(c); face(s.d, { smile: 1 }); talk(c, s.h, { smile: 0.6 });
    cam(headPos(s.h).add(V(0.95, -0.05, 0.75)).toArray(), headPos(s.h).add(V(0, -0.08, 0)).toArray(), 40, 0.08, c.k);
  } },
  '6.2': { pad: 0.7, f(c) {
    const s = gate(c); face(s.d, { smile: 0, frown: 0.6, sad: 0.6 });
    tapLips(s.h, c.t, PRE + 0.12, 2, 0.3); noteDrop(s.h, c.t, PRE + 0.7); face(s.h, { smile: 0, wide: 0.5 });
    camBetween(s.h, s.d, { d: 2.0, yaw: 0.25, fov: 42, k: c.k });
  } },
  '6.3': { pad: 0.3, f(c) {
    const s = gate(c); face(s.d, { smile: 0.5 }); talk(c, s.h, { smile: 1 });
    cam(headPos(s.h).add(V(0.95, -0.05, 0.75)).toArray(), headPos(s.h).add(V(0, -0.08, 0)).toArray(), 40, 0.08, c.k);
  } },
  '6.4': { pad: 0.4, f(c) {
    const s = gate(c); face(s.d, { smile: 1, blink: blink(c, [1.6]) }); face(s.h, { smile: 0.8 });
    reachWorld(s.d, 'L', headPos(s.d).add(V(0.13, 0.06 + Math.sin(c.T * 4) * 0.02, -0.02)), V(1, 0, -0.3));
    s.d.torso.rotation.z = Math.sin(c.T * 3) * 0.05;
    cam([-0.65, 1.3, 0.7], headPos(s.d).add(V(0, -0.08, 0)).toArray(), 42, 0.08, c.k);
  } },
  '6.5': { pad: 0.3, f(c) {
    const s = lunch(c);
    const p = handWorld(s.hero, 'R'); s.hero.root.updateMatrixWorld(true);
    const pk = s.hero.pocketG.getWorldPosition(V(0, 0, 0));
    reachWorld(s.dani, 'R', pk.clone().add(V(0.1, 0.08, 0.05)).lerp(pk.clone().add(V(0.15, 0.15, 0.1)), 0), V(-1, -0.6, 0));
    face(s.dani, { smile: 0.6, brow: 0.4 }); face(s.hero, { smile: 0.5 });
    cam([0.85, 1.25, -0.8], [0.85, 0.8, 0.3], 44, 0.1, c.k);
  } },
  '6.6': { pad: 0.3, f(c) {
    const s = lunch(c);
    const pk = s.hero.pocketG.getWorldPosition(V(0, 0, 0));
    reachWorld(s.dani, 'R', pk.clone().add(V(0.12, 0.1, 0.05)), V(-1, -0.6, 0));
    talk(c, s.dani, { smile: 0.6, brow: 0.5 });
    cam([1.08, 1.2, -0.55], headPos(s.dani).add(V(0, -0.08, 0)).toArray(), 42, 0.08, c.k);
  } },
  '6.7': { pad: 0.5, f(c) {
    const s = lunch(c); face(s.dani, { smile: 0.3, brow: 0.5 }); talk(c, s.hero, { smile: 0.9 }, 9);
    cam([0.62, 1.2, -0.55], headPos(s.hero).add(V(0, -0.08, 0)).toArray(), 42, 0.08, c.k);
  } },
  '6.8': { pad: 0.3, f(c) {
    const s = lunch(c);
    s.hero.root.updateMatrixWorld(true);
    const pk = s.hero.pocketG.getWorldPosition(V(0, 0, 0));
    const pull = ss(0.15, 0.7, c.t);
    const hp = pk.clone().add(V(0.02, 0.05, 0.04)).lerp(headPos(s.dani).add(V(-0.12, -0.1, -0.18)), pull);
    reachWorld(s.dani, 'R', hp, V(-1, -0.6, 0));
    prop(props.note, ...hp.clone().add(V(0, 0.03, -0.03)).toArray(), 0, Math.PI, 0.3); props.note.scale.setScalar(1.8);
    face(s.dani, { smile: 1 }); face(s.hero, { smile: 0, wide: pull });
    cam([0.95, 1.25, -0.72], [0.85, 0.98, 0.3], 44, 0.08, c.k);
  } },
  '6.9': { pad: 0.5, f(c) {
    const s = lunch(c);
    const grab = ss(PRE + 0.2, PRE + 0.45, c.t), back = ss(PRE + 0.6, PRE + 1.1, c.t);
    const dp = headPos(s.dani).add(V(0.05, -0.25, -0.25));
    const hp = dp.clone().lerp(s.hero.pocketG.getWorldPosition(V(0, 0, 0)), back);
    reachWorld(s.dani, 'R', dp, V(-1, -0.6, 0));
    if (grab > 0) reachWorld(s.hero, 'L', s.hero.pocketG.getWorldPosition(V(0, 0.2, 0.25)).lerp(hp, grab), V(1, -0.6, 0));
    prop(props.note, ...(grab > 0.9 ? hp : dp).clone().add(V(0, 0.01, 0.02)).toArray(), 0.2, 0, 0); props.note.scale.setScalar(1.6);
    face(s.dani, { smile: 0, wide: 0.6 }); face(s.hero, { smile: 0.2, wide: 0.5, brow: 0.5 });
    cam([0.85, 1.25, -0.8], [0.85, 0.85, 0.3], 44, 0.1, c.k);
  } },
  // ---- Mom's soup
  '6.10': { pad: 0.3, f(c) {
    const k = kitchen(c, { light: 'night', drawing: 'plain', pot: true, juice: false });
    const mom = use(C.mom, 0.6, 0, -1.3, Math.PI);
    hold(C.mom.ladle, mom, 'R', 0, 0, 0); C.mom.ladle.visible = true;
    reachWorld(mom, 'R', V(0.6 + Math.sin(c.T * 4) * 0.06, 1.12, -1.95 + Math.cos(c.T * 4) * 0.06), V(-1, -0.5, 0));
    face(mom, { smile: 1, blink: blink(c, [1.2]) }); mom.neck.rotation.x = 0.3;
    cam([1.9, 1.6, 0.4], [0.6, 1.1, -1.7], 44, 0.25, c.k);
  } },
  '6.11': { pad: 0.4, f(c) {
    const s = soupNight(c);
    eat(s.h, ss(0.2, 0.6, c.t) * (1 - ss(1.6, 2.0, c.t)));
    face(s.h, { smile: 0, talk: c.t > 0.7 && c.t < 2.0 ? 0.2 + 0.3 * Math.abs(Math.sin(c.T * 9)) : 0, wide: 0.4 });
    s.h.head.position.y = s.h.hr * 0.95 + (c.t > 0.7 ? Math.sin(c.T * 18) * 0.004 : 0);
    camOn(s.h, { d: 1.2, yaw: 0.45, fov: 40, down: 0.15, k: c.k });
  } },
  '6.12': { pad: 0.4, f(c) {
    const s = soupNight(c); talk(c, s.h, { smile: 0, frown: 0.5, sad: 0.5 });
    camOn(s.h, { d: 1.4, yaw: 0.5, fov: 40, k: c.k });
  } },
  '6.13': { pad: 0.5, f(c) {
    const s = soupNight(c);
    hold(props.spoon2, s.mom, 'R', -0.5, 0, 0);
    eat(s.mom, 0.55); face(s.mom, { smile: 0, wide: 0.8, brow: 0.6, sad: 0.3 });
    camOn(s.mom, { d: 1.3, yaw: 0.4, fov: 40, k: c.k });
  } },
  '6.14': { pad: 0.7, f(c) {
    const s = soupNight(c);
    hold(props.spoon2, s.mom, 'R', -0.5, 0, 0); eat(s.mom, 0.55); face(s.mom, { smile: 0, wide: 0.8, sad: 0.4 });
    s.h.arms.R.grip.remove(props.spoon);
    tapLips(s.h, c.t, PRE + 0.12, 2, 0.3); noteDrop(s.h, c.t, PRE + 0.7); face(s.h, { smile: 0, wide: 0.5 });
    camOn(s.h, { d: 1.4, yaw: 0.5, fov: 40, k: c.k });
  } },
  '6.15': { pad: 0.4, f(c) {
    const s = soupNight(c); talk(c, s.h, { smile: 1 }, 8); s.h.root.rotation.z = 0;
    camOn(s.h, { d: 1.4, yaw: 0.5, fov: 40, k: c.k });
  } },
  '6.16': { pad: 0.4, f(c) {
    const s = soupNight(c, { level: ss(0.6, 1.6, c.t) * 0.7 + 0.3 });
    const mom = use(C.mom, 0.85, 0, 1.05, -2.4);
    hold(C.mom.ladle, mom, 'R', 0, 0, 0); C.mom.ladle.visible = true;
    reachWorld(mom, 'R', V(0.3, 0.95 + Math.sin(c.T * 5) * 0.03, 0.78), V(-1, -0.5, 0));
    face(mom, { smile: 1 }); face(s.h, { smile: 0.8, wide: 0.4 });
    camBetween(s.h, mom, { d: 1.9, yaw: -0.3, fov: 42, k: c.k });
  } },
  '6.17': { pad: 0.3, f(c) {
    const s = soupNight(c, { level: 1 }); face(s.h, { smile: 0.9, wide: 0.3 });
    const mom = use(C.mom, 1.2, 0, -0.5, -2.6); face(mom, { smile: 1 });
    cam([-1.6, 1.6, 2.0], [0.3, 0.9, 0.4], 44, 0.25, c.k);
  } },
  '6.18': { pad: 0.4, f(c) {
    const s = soupNight(c, { pots: 2, level: 1 }); face(s.h, { smile: 0.9, wide: 0.6 });
    const mom = use(C.mom, 1.2, 0, -0.5, -2.6); face(mom, { smile: 1 });
    cam([-1.6, 1.6, 2.0], [0.3, 0.9, 0.4], 44, 0.25, c.k);
  } },
  '6.19': { pad: 0.5, f(c) {
    const s = soupNight(c, { pots: 2, level: 0.8 });
    eat(s.h, 0.5 + 0.5 * Math.sin(c.T * 3.5));
    face(s.h, { smile: 1, wide: 0.7, brow: 0.3 });
    s.h.head.position.y = s.h.hr * 0.95 + Math.sin(c.T * 18) * 0.003;
    camOn(s.h, { d: 1.35, yaw: 0.4, fov: 40, k: c.k });
  } },
  // ---- the driver's lunch
  '6.20': { pad: 0.3, f(c) {
    const d = busScene(c, { drive: stopped, driverToHero: 0, chew: true });
    reach(d, 'R', V(-0.1, 0.42, 0.28), V(-1, -0.6, 0));
    hold(props.sandwich, d, 'R', -1.2, 0, 0); props.sandwich.scale.setScalar(1.6);
    face(d, { smile: 0.6, talk: 0.4 + 0.4 * Math.abs(Math.sin(c.T * 7)) });
    cam([-0.45, 1.42, -0.42], [-0.82, 1.22, 0.32], 46, 0.06, c.k);
  } },
  '6.21': { pad: 0.3, f(c) {
    const d = busScene(c, { drive: stopped + 300, driverToHero: 0, chew: false });
    prop(props.lunchbox, -0.55, 1.07, -0.25, 0.22, 0.3, 0); props.lunchbox.userData.lid.rotation.x = -1.6;
    reach(d, 'L', V(0.2, 0.25, 0.35), V(1, -0.5, 0));
    cam([-0.25, 1.4, 0.2], [-0.55, 1.05, -0.25], 44, 0.06, c.k);
  } },
  '6.22': { pad: 0.5, f(c) {
    const d = busScene(c, { drive: stopped + 300, driverToHero: 0, chew: false });
    prop(props.lunchbox, -0.55, 1.07, -0.25, 0.22, 0.3, 0); props.lunchbox.userData.lid.rotation.x = -1.6;
    lookAt(d, V(-0.55, 1.07, -0.25), 1); face(d, { smile: 0, frown: 0.6, sad: 1 });
    cam([-0.45, 1.42, -0.42], [-0.82, 1.18, 0.32], 46, 0.08, c.k);
  } },
  '6.23': { pad: 0.4, f(c) {
    const d = busScene(c, { drive: stopped + 300, driverToHero: 0, chew: false });
    face(d, { smile: 0, frown: 0.5, sad: 1 });
    const h = heroAtFare(c); face(h, { smile: 0, sad: 0.6 }); pocketFat(h, 0.6);
    lookAt(h, headPos(d), 0.8);
    cam([-0.3, 1.36, 0.3], [0.05, 1.13, 1.38], 40, 0.1, c.k);
  } },
  '6.24': { pad: 0.5, f(c) {
    const d = busScene(c, { drive: stopped + 300, driverToHero: 0, chew: false });
    face(d, { smile: 0, frown: 0.4, sad: 0.8 });
    const cut = PRE + c.dur * 0.55;
    if (c.t < cut) {
      const h = heroAtFare(c); pocketFat(h, 0.6); face(h, { smile: 0.4 });
      const k = ss(0.2, 1.0, c.t);
      const sp = V(-0.15, 1.15, 0.55).lerp(V(-0.3, 1.07, 0.85), k);
      reachWorld(h, 'R', sp.clone().add(V(0.05, 0, 0.06)), V(-1, -0.6, 0));
      prop(props.sandwich, ...sp.toArray(), 0, 0.3, 0); props.sandwich.scale.setScalar(1.4);
      cam([0.8, 1.6, 2.75], [-0.45, 1.0, 0.75], 46, 0.1, c.k);
    } else {
      prop(props.sandwich, -0.3, 1.07, 0.85, 0, 0.3, 0); props.sandwich.scale.setScalar(1.4);
      const h = useSeat(C.hero, 0.6, 0.53, 3.75, Math.PI); handsOnTable(h); reach(h, 'L', V(0.1, 0.1, 0.25), V(1, -0.5, 0)); reach(h, 'R', V(-0.1, 0.1, 0.25), V(-1, -0.5, 0));
      pocketFat(h, 0.6); face(h, { smile: 0.6 }); lookAt(h, V(-0.6, 1.3, 0.4), 0.6);
      cam([-0.3, 1.6, 5.6], [0.2, 0.9, 2.6], 46, 0.1, (c.t - cut) / (c.d - cut));
    }
  } },
  '6.25': { pad: 0.6, f(c) {
    const d = busScene(c, { drive: stopped + 600, driverToHero: 0, chew: false });
    const bites = Math.min(4, Math.floor((c.t - PRE) / 0.55) + 1);
    const bk = pulse((c.t - PRE) % 0.55, 0.15, 0.08);
    reach(d, 'R', V(-0.1, 0.42 - bk * 0.0, 0.28 + bk * 0.04), V(-1, -0.6, 0));
    hold(props.sandwich, d, 'R', -1.2, 0, 0); props.sandwich.scale.set(1.6 * Math.max(0.05, 1 - bites * 0.25), 1.6, 1.6);
    if (c.t < PRE) props.sandwich.scale.setScalar(1.6);
    props.sandwich.visible = bites < 4 || c.t < PRE + 1.9;
    face(d, { smile: 1, talk: 0.5 + 0.4 * Math.abs(Math.sin(c.T * 9)) });
    cam([-0.45, 1.42, -0.42], [-0.82, 1.22, 0.32], 46, 0.06, c.k);
  } },
  // ---- the note under the desk
  '6.26': { pad: 0.3, f(c) {
    const s = classroom(c, { lundAt: [-0.3, -2.8], lundYaw: 0 });
    C.dani.setHair(true); pocketFat(s.hero, 0.7);
    const bend = ss(0.3, 0.9, c.t);
    s.hero.torso.rotation.z = 0.7 * bend; s.hero.torso.rotation.x = 0.25 * bend;
    reachWorld(s.hero, 'R', V(SEATS[12][0] + 0.25, 0.1, SEATS[12][1] - 0.1), V(-1, -0.4, 0));
    prop(props.spoon, SEATS[12][0] + 0.25, 0.01, SEATS[12][1] - 0.1); props.spoon.visible = false;
    cam([-0.4, 1.3, 1.6], [0.6, 0.6, 0.2], 44, 0.15, c.k);
  } },
  '6.27': { pad: 0.3, f(c) {
    const s = classroom(c, { lundAt: [-0.3, -2.8], lundYaw: 0 });
    C.dani.setHair(true); pocketFat(s.hero, 0.7);
    s.hero.torso.rotation.z = 0.7; s.hero.torso.rotation.x = 0.25;
    const k = ss(0.2, 1.6, c.t);
    const p = V(SEATS[12][0] - 0.1, 0.012, SEATS[12][1] - 0.2).lerp(V(SEATS[12][0] - 0.7, 0.012, SEATS[12][1] - 1.5), Math.sqrt(k));
    prop(props.note, p.x, p.y, p.z, -Math.PI / 2, 0, k * 3); props.note.scale.setScalar(2.4);
    cam([0.05, 0.42, 0.65], [-0.1, 0.0, -1.0], 46, 0.1, c.k);
  } },
  '6.28': { pad: 0.3, f(c) {
    const s = classroom(c, { lundAt: [-0.4, -1.75], lundYaw: 0 });
    const nx = SEATS[12][0] - 0.7, nz = SEATS[12][1] - 1.5;
    prop(props.note, nx, 0.012, nz, -Math.PI / 2, 0, 3); props.note.scale.setScalar(1.6);
    const lund = use(C.lund, 0, 0, 0);
    walkPath(lund, [[0, nx - 1.0, nz - 0.4], [1.3, nx - 0.05, nz - 0.08]], c.t);
    if (c.t > 1.3) lund.root.rotation.y = 1.4;
    cam([nx + 0.5, 0.35, nz + 0.6], [nx - 0.1, 0.1, nz], 44, 0.1, c.k);
  } },
  '6.29': { pad: 0.3, f(c) {
    const s = classroom(c, { lundAt: [-0.4, -1.75], lundYaw: 0 });
    const nx = SEATS[12][0] - 0.7, nz = SEATS[12][1] - 1.5;
    const lund = use(C.lund, nx - 0.3, 0, nz - 0.05, 1.4);
    const bend = ss(0.1, 0.5, c.t) * (1 - ss(0.7, 1.1, c.t));
    lund.torso.rotation.x = 1.0 * bend;
    const np = V(nx, 0.012, nz).lerp(handWorld(lund, 'R'), ss(0.45, 0.55, c.t));
    reachWorld(lund, 'R', V(nx, 0.06, nz).lerp(headPos(lund).add(V(0.2, -0.45, 0.1)), ss(0.55, 1.1, c.t)), V(-1, -0.5, 0));
    prop(props.note, ...(c.t > 0.5 ? handWorld(lund, 'R') : np).toArray(), c.t > 0.5 ? 0.2 : -Math.PI / 2, 0, 3); props.note.scale.setScalar(1.6);
    face(lund, { smile: 0, brow: 0.3 });
    cam([0.5, 1.3, -2.6], [-0.3, 0.85, -1.3], 52, 0.1, c.k);
  } },
  '6.30': { pad: 0.3, f(c) {
    const s = classroom(c, { lundAt: [-0.3, -2.0], lundYaw: 0.3 });
    const lund = s.lund;
    lund.root.updateMatrixWorld(true);
    const p = lund.torso.localToWorld(V(0, 0.55, 0.32));
    prop(c.t > 0.4 ? props.openNote : props.note, ...p.toArray(), -0.3, lund.root.rotation.y, 0); (c.t > 0.4 ? props.openNote : props.note).scale.setScalar(1.4);
    reachWorld(lund, 'R', p.clone().add(V(-0.08, 0, 0)), V(-1, -0.5, 0)); reachWorld(lund, 'L', p.clone().add(V(0.08, 0, 0)), V(1, -0.5, 0));
    lund.neck.rotation.x = 0.3; face(lund, { smile: 0.2 });
    camOn(lund, { d: 1.4, yaw: 0.2, fov: 40, down: 0.2, k: c.k });
  } },
  '6.31': { pad: 0.3, f(c) {
    const s = classroom(c, { lundAt: [-0.3, -2.0], lundYaw: 0.3, look: V(-0.3, 1.5, -2.0) });
    const lund = s.lund; lund.root.updateMatrixWorld(true);
    const p = lund.torso.localToWorld(V(0, 0.55, 0.32));
    prop(props.openNote, ...p.toArray(), -0.3, lund.root.rotation.y, Math.sin(c.T * 40) * 0.05); props.openNote.scale.setScalar(1.4);
    reachWorld(lund, 'R', p.clone().add(V(-0.08, 0, 0)), V(-1, -0.5, 0)); reachWorld(lund, 'L', p.clone().add(V(0.08, 0, 0)), V(1, -0.5, 0));
    lund.neck.rotation.x = 0.3; face(lund, { smile: 0, wide: 0.6 }); face(s.hero, { smile: 0, wide: 1, brow: 0.8 }); face(s.dani, { smile: 0, wide: 0.8 });
    cam([2.6, 1.9, 3.2], [-0.4, 0.9, -1.0], 48, 0.2, c.k);
  } },
  '6.32': { pad: 0.5, f(c) {
    const s = classroom(c, { lundAt: [-0.3, -2.0], lundYaw: 0.3 });
    const lund = s.lund; lund.root.updateMatrixWorld(true);
    const p = lund.torso.localToWorld(V(0, 0.55, 0.32));
    prop(props.openNote, ...p.toArray(), -0.3, lund.root.rotation.y, Math.sin(c.T * 40) * 0.05); props.openNote.scale.setScalar(1.4);
    reachWorld(lund, 'R', p.clone().add(V(-0.08, 0, 0)), V(-1, -0.5, 0)); reachWorld(lund, 'L', p.clone().add(V(0.08, 0, 0)), V(1, -0.5, 0));
    const sh = ss(PRE + 0.3, PRE + 1.0, c.t);
    lund.neck.rotation.x = 0.3 - 0.25 * sh; face(lund, { smile: 0, wide: sh, brow: sh, frown: sh * 0.5 });
    camOn(lund, { d: 1.5, yaw: 0.3, fov: 40, k: c.k });
  } },
  '6.33': { pad: 0.4, f(c) {
    const look = ss(0.1, 0.8, c.t);
    const s = classroom(c, { lundAt: [-0.3, -2.0], lundYaw: 0.6, look: look > 0.3 ? headPos(C.hero) : null });
    lookAt(s.lund, headPos(s.hero), 1); face(s.lund, { smile: 0, frown: 0.5, brow: -0.2 });
    lookAt(s.dani, headPos(s.hero), look); face(s.hero, { smile: 0, wide: 1, brow: 1 });
    cam([-2.1, 1.75, -3.0], [0.5, 0.8, 0.5], 50, 0.15, c.k);
  } },
  '6.34': { pad: 0.5, f(c) {
    const s = classroom(c, { lundAt: [-0.3, -2.0], lundYaw: 0.6, look: headPos(C.hero) });
    const g = 0.75;
    tapLips(s.hero, c.t, PRE + 0.4, 1); tapLips(s.hero, c.t, PRE + 1.4, 1); tapLips(s.hero, c.t, PRE + 1.4 + g, 1);
    if ((c.t > PRE + 0.6 && c.t < PRE + 1.2) || (c.t > PRE + 1.55 && c.t < PRE + 2.0)) handToLips(s.hero, 1);
    face(s.hero, { smile: 0, wide: 1, brow: 1 });
    camOn(s.hero, { d: 1.3, yaw: 0.05, fov: 40, k: c.k });
  } },
  '6.35': { pad: 0.6, f(c) {
    const s = classroom(c, { lundAt: [-0.3, -2.0], lundYaw: 0.6, look: headPos(C.hero) });
    face(s.hero, { smile: 0, wide: 1, brow: 1, blink: blinkAt(c.t, [0.5]) });
    camOn(s.hero, { d: 1.1, yaw: 0.05, fov: 40, k: c.k });
  } },
  '6.36': { pad: 0.3, f(c) {
    const s = classroom(c, { lundAt: [-0.3, -2.0], lundYaw: 0.6, look: headPos(C.hero) });
    face(s.hero, { smile: 0, frown: 0.6, sad: 1 }); s.hero.neck.rotation.x = 0.2;
    camOn(s.hero, { d: 1.4, yaw: -0.3, fov: 40, k: c.k });
  } },
  '6.37': { pad: 0.3, f(c) {
    const s = classroom(c, { lundAt: [-0.3, -2.0], lundYaw: 0.6, look: headPos(C.hero) });
    face(s.hero, { smile: 0, frown: 0.7, sad: 1 }); s.hero.neck.rotation.x = 0.25;
    cam([1.8, 1.5, 1.9], [0.5, 0.95, 0.2], 42, 0.12, c.k);
  } },
  '6.38': { pad: 0.4, f(c) {
    const s = classroom(c, { lundAt: [-0.3, -2.0], lundYaw: 0.6 });
    reachWorld(s.lund, 'R', headPos(s.lund).add(V(-0.12 + Math.sin(c.T * 4) * 0.08, 0.3, -0.05)), V(-1, 0.3, -0.3));
    reachWorld(s.lund, 'L', headPos(s.lund).add(V(0.15, 0.25, -0.05)), V(1, 0.3, -0.3));
    face(s.lund, { smile: 0, frown: 0.4, brow: -0.2 });
    camOn(s.lund, { d: 1.9, yaw: 0.3, fov: 40, k: c.k });
  } },
  '6.39': { pad: 0.6, f(c) {
    classroom(c, { empty: true, showLund: false });
    pl.setLight('evening'); pl.setSun(-14, 6, 4, 0, 0, 0);
    // the classroom helper sits everyone down: put the hero at the board instead
    C.dani.root.visible = false;
    const h = use(C.hero, 0.3, 0, -3.05, Math.PI); pocketFat(h, 0.7);
    reachWorld(h, 'R', V(0.3 + Math.sin(c.T * 5) * 0.25, 1.25 + Math.cos(c.T * 5) * 0.1, -3.42), V(-1, -0.3, 0.3));
    face(h, { smile: 0, sad: 0.6, frown: 0.3 });
    cam([1.6, 1.5, -0.6], [0.2, 1.1, -3.2], 46, 0.2, c.k);
  } },
};
