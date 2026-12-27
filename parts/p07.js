// Part 7: everyone loves the new you. The show is coming.
import { C, PL, KIDS, ADULTS, SEATS, props, show, use, useSeat, prop, hold, cam, camOn, camBetween, talk, tapLips, handToLips, noteDrop, pocketFat, scarf, lookAt, headPos, PRE,
  V, ss, lerp, pulse, face, reach, reachWorld, blinkAt, walkPath, handWorld } from '../world.js';
import { kitchen, sitAt, handsOnTable, classroom, bedroom, hall, laugh, blink, crouch, pl } from './common.js';

const MIC = [0, 0.8, -6.0];
function stage(c, { show: on = false } = {}) {
  const h = hall(c, { show: on });
  const hero = use(C.hero, 0, 0.8, -5.75, 0); pocketFat(hero, 0.9); hero.root.position.y = 0.8;
  return { h, hero };
}
function clap(P, c, k = 1) {
  const g = 0.04 + 0.06 * Math.abs(Math.sin(c.T * 9)) * k;
  reach(P, 'L', V(g, P.o.torsoH * 0.6, 0.3), V(1, -0.4, 0)); reach(P, 'R', V(-g, P.o.torsoH * 0.6, 0.3), V(-1, -0.4, 0));
}
function corridor(c) {
  const h = hall(c, {});
  const hero = use(C.hero, -1.6, 0, 10.6, Math.PI / 2 + 0.3); pocketFat(hero, 0.9);
  const b = use(C.benno, -0.8, 0, 11.25, Math.PI); return { h, hero, b };
}
function kipDoor(c, { light = 'evening' } = {}) {
  const b = bedroom(c, { light, box: 3, door: 1 });
  if (light !== 'day') { b.userData.ceil.intensity = 1.2; }
  const h = use(C.hero, 0.1, 0, 0.55, Math.PI / 2 - 0.2); pocketFat(h, 0.9);
  const kip = use(C.kip, 1.85, 0, 1.15, -Math.PI / 2); lookAt(kip, headPos(h), 1); lookAt(h, headPos(kip), 1);
  return { b, h, kip };
}

export default {
  '7.0': { pad: 0.3, f(c) {
    const s = classroom(c, { lundAt: [-0.3, -2.0], lundYaw: 0.4, look: headPos(C.hero) });
    C.dani.setHair(true); pocketFat(s.hero, 0.85); face(s.hero, { smile: 0.8 });
    cam([1.9, 1.6, 1.6], [0.5, 1.0, 0.0], 46, 0.2, c.k);
  } },
  '7.1': { pad: 0.3, f(c) {
    const cut = PRE + 1.0;
    if (c.t < cut) {
      const s = classroom(c, { lundAt: [0.3, -0.3], lundYaw: Math.PI });
      C.dani.setHair(true); pocketFat(s.hero, 0.85);
      face(s.lund, { smile: 1 }); lookAt(s.lund, headPos(s.hero), 1); face(s.hero, { smile: 0.8 });
      reachWorld(s.lund, 'R', headPos(s.hero).add(V(0.05, 0.25, 0)), V(-1, -0.4, 0));
      cam([1.8, 1.6, 1.5], [0.5, 1.1, 0.0], 44, 0.1, c.k);
    } else {
      kitchen(c, { light: 'evening', drawing: 'moon', juice: true });
      const h = sitAt(C.hero, 'hero'); pocketFat(h, 0.85); face(h, { smile: 0.9 });
      const m = sitAt(C.mom, 'mom'); face(m, { smile: 0.9 });
      const a1 = sitAt(ADULTS[0], 'side'); laugh(a1, c, 0.6); lookAt(a1, headPos(h), 0.8);
      const a2 = sitAt(ADULTS[1], 'kip'); face(a2, { smile: 1 }); lookAt(a2, headPos(h), 0.8);
      cam([-1.6, 1.7, 2.4], [0.25, 0.9, 0.5], 46, 0.15, (c.t - cut) / (c.d - cut));
    }
  } },
  '7.2': { pad: 0.4, f(c) {
    const r = show('birthday'); pl.setLight('day'); pl.setSun(4, 9, 6, 0, 0, 0);
    const g = use(C.grandpa, -0.6, 0, 0.9, 0.4);
    hold(props.phone, g, 'R', 0, 0, 0); props.phone.scale.setScalar(1.2);
    reachWorld(g, 'R', headPos(g).add(V(-0.12, -0.03, 0.03)), V(-1, -0.2, 0));
    talk(c, g, { smile: 1 });
    camOn(g, { d: 1.3, yaw: 0.35, fov: 40, k: c.k });
  } },
  '7.3': { pad: 0.4, f(c) {
    const s = corridor(c);
    talk(c, s.b, { smile: 0.4 }); lookAt(s.b, headPos(s.hero), 1); face(s.hero, { smile: 0.8 });
    camBetween(s.hero, s.b, { d: 2.0, yaw: -0.3, fov: 42, k: c.k });
  } },
  '7.4': { pad: 0.5, f(c) {
    const s = corridor(c);
    s.b.root.position.set(-0.6, 0, 11.4);
    const n = Math.floor((c.t - PRE) / 0.25);
    face(s.b, { smile: 0.2 + Math.min(0.8, c.t / c.dur), talk: (n % 2 === 0 ? 0.6 : 0.1) * (c.t > PRE ? 1 : 0), blink: blink(c, [1.0, 3.2]) });
    reach(s.b, 'R', V(-0.12, 0.45 + 0.04 * Math.sin(c.T * 12), 0.3), V(-1, -0.3, 0));
    face(s.hero, { smile: 0.6 + 0.3 * ss(2.5, 4.5, c.t) }); lookAt(s.hero, headPos(s.b), 0.8);
    cam([0.9, 1.4, 9.6], [-0.9, 1.0, 11.1], 46, 0.2, c.k);
  } },
  '7.5': { pad: 0.3, f(c) {
    const s = classroom(c, { lundAt: [0.3, -0.3], lundYaw: Math.PI, look: headPos(C.hero) });
    C.dani.setHair(true); pocketFat(s.hero, 0.9);
    face(s.lund, { smile: 1 }); lookAt(s.lund, headPos(s.hero), 1);
    point(s.lund, c);
    face(s.hero, { smile: 0.5, wide: 0.7 });
    cam([1.8, 1.6, 1.4], [0.4, 1.1, 0.0], 44, 0.15, c.k);
  } },
  '7.6': { pad: 0.5, f(c) {
    const s = classroom(c, { lundAt: [0.3, -0.3], lundYaw: Math.PI });
    C.dani.setHair(true);
    talk(c, s.lund, { smile: 1, brow: 0.5 }); lookAt(s.lund, headPos(s.hero), 1);
    reachWorld(s.lund, 'L', headPos(s.lund).add(V(0.3, 0.25, -0.1)), V(1, 0.3, 0));
    camOn(s.lund, { d: 1.6, yaw: 0.4, fov: 40, k: c.k });
  } },
  '7.7': { pad: 0.3, f(c) {
    const s = stage(c);
    face(s.hero, { smile: 0.4, talk: c.t > PRE ? 0.4 * Math.abs(Math.sin(c.T * 8)) : 0 });
    cam([3.5, 2.6, 4.5], [0, 1.2, -5.8], 46, 0.3, c.k);
  } },
  '7.8': { pad: 0.5, f(c) {
    const s = stage(c);
    tapLips(s.hero, c.t, PRE + 0.15, 2, 0.3); noteDrop(s.hero, c.t, PRE + 0.75);
    face(s.hero, { smile: 0, wide: 0.4 });
    camOn(s.hero, { d: 1.8, yaw: 0.35, fov: 40, k: c.k });
  } },
  '7.9': { pad: 0.5, f(c) {
    const s = stage(c);
    const g = 0.38, t0 = PRE + 0.05;
    for (let i = 0; i < 5; i++) tapLips(s.hero, c.t, t0 + i * g, 1);
    pocketFat(s.hero, 0.9 + 0.1 * ss(PRE, c.dur, c.t));
    face(s.hero, { smile: 0, wide: 0.5 });
    camOn(s.hero, { d: 2.4, yaw: -0.4, fov: 40, k: c.k });
  } },
  '7.10': { pad: 0.5, f(c) {
    const s = stage(c);
    face(s.hero, { smile: 0.9, talk: c.t > PRE && c.t < c.dur - 0.3 ? 0.5 * Math.abs(Math.sin(c.T * 9)) : 0 });
    reachWorld(s.hero, 'R', headPos(s.hero).add(V(-0.3, -0.25, 0.3)), V(-1, -0.4, 0));
    camOn(s.hero, { d: 3.2, yaw: 0.15, rise: -0.2, fov: 40, k: c.k });
  } },
  '7.11': { pad: 0.4, f(c) {
    const s = stage(c); face(s.hero, { smile: 1 });
    const cl = use(C.cleaner, -3.2, 0, 6.8, Math.PI - 0.4);
    C.cleaner.mop.position.set(0.22, 0, 0.18); C.cleaner.mop.rotation.z = -0.15;
    clap(cl, c); face(cl, { smile: 1, blink: blink(c, [1.0]) });
    cam([-2.3, 1.45, 4.9], headPos(cl).add(V(0, -0.25, 0)).toArray(), 46, 0.12, c.k);
  } },
  '7.12': { pad: 0.7, f(c) {
    const h = hall(c, { door: 0 });
    const kip = use(C.kip, 0.0, 0, 9.35, Math.PI);
    kip.root.position.y += 1.42 - headPos(kip).y;
    face(kip, { smile: 0, sad: 0.5, blink: blink(c, [1.4, 3.0]) });
    lookAt(kip, V(0, 1.6, -5.8), 1);
    reachWorld(kip, 'R', V(0.12, 1.3, 9.25), V(-1, -0.3, 0));
    cam([0.3, 1.45, 7.3], [0, 1.42, 9.05], 32, 0.25, c.k);
  } },
  '7.13': { pad: 0.3, f(c) {
    show('bakery'); pl.setLight('day'); pl.setSun(4, 10, 8, 0, 0, 0);
    const bk = use(C.baker, 0.1, 0, -1.2, 0); face(bk, { smile: 1 });
    const h = use(C.hero, 0.3, 0, 0.45, Math.PI); pocketFat(h, 0.9); face(h, { smile: 1 });
    const k = ss(0.2, 1.0, c.t);
    const p = V(0.1, 1.08, -0.8).lerp(V(0.28, 1.0, 0.15), k);
    prop(PL.bakery.userData.croissant, p.x, p.y, p.z, 0, 0.4, 0); PL.bakery.userData.croissant.scale.setScalar(1.3);
    reachWorld(bk, 'R', p.clone().add(V(-0.06, 0, -0.04)), V(-1, -0.5, 0));
    if (k > 0.6) reachWorld(h, 'R', p.clone().add(V(-0.06, 0, 0.04)), V(-1, -0.5, 0));
    camBetween(h, bk, { d: 1.9, yaw: -0.25, fov: 42, k: c.k });
  } },
  '7.14': { pad: 0.5, f(c) {
    show('bakery'); pl.setLight('day'); pl.setSun(4, 10, 8, 0, 0, 0);
    const bk = use(C.baker, 0.1, 0, -1.2, 0); talk(c, bk, { smile: 1 });
    const h = use(C.hero, 0.3, 0, 0.45, Math.PI); pocketFat(h, 0.9); face(h, { smile: 1 });
    camOn(bk, { d: 1.6, yaw: 0.3, fov: 40, k: c.k });
  } },
  '7.15': { pad: 0.3, f(c) {
    const b = bedroom(c, { light: 'night', box: 3, boxOut: 0.5 });
    b.userData.lamp.intensity = 2.4;
    b.updateMatrixWorld(true);
    const bp = b.userData.box.getWorldPosition(V(0, 0, 0));
    cam(bp.clone().add(V(0.7, 0.55, 0.9)).toArray(), bp.clone().add(V(0, 0.08, 0)).toArray(), 40, 0.15, c.k);
  } },
  '7.16': { pad: 0.5, f(c) {
    const b = bedroom(c, { light: 'night', box: 3, boxOut: 0.5 });
    b.userData.lamp.intensity = 2.4;
    const h = use(C.hero, -0.2, 0, 0.55, -2.3); crouch(h, 1); pocketFat(h, 0.2);
    b.updateMatrixWorld(true);
    const bp = b.userData.box.getWorldPosition(V(0, 0, 0));
    const press = pulse((c.t - PRE) % 0.7, 0.2, 0.15);
    b.userData.box.userData.lid && (b.userData.box.userData.lid.position.y += 0.0);
    reachWorld(h, 'R', bp.clone().add(V(0.05, 0.2 - 0.03 * press, 0.05)), V(-1, -0.5, 0));
    reachWorld(h, 'L', bp.clone().add(V(-0.08, 0.2 - 0.03 * press, 0.05)), V(1, -0.5, 0));
    face(h, { smile: 0, frown: 0.4, brow: 0.4 });
    cam(bp.clone().add(V(1.2, 0.75, -0.25)).toArray(), bp.clone().add(V(0.15, 0.25, 0.25)).toArray(), 44, 0.1, c.k);
  } },
  '7.17': { pad: 0.3, f(c) {
    const s = kipDoor(c); face(s.kip, { smile: 0.3, blink: blink(c, [0.8]) }); face(s.h, { smile: 0.3 });
    cam([-1.0, 1.4, -0.4], [1.6, 0.9, 1.1], 44, 0.2, c.k);
  } },
  '7.18': { pad: 0.4, f(c) {
    const s = kipDoor(c); talk(c, s.kip, { smile: 0.9, brow: 0.5 });
    camOn(s.kip, { d: 1.3, yaw: -0.4, rise: 0.15, fov: 40, k: c.k });
  } },
  '7.19': { pad: 0.9, f(c) {
    const s = kipDoor(c); face(s.kip, { smile: 0.5, wide: 0.3, blink: blink(c, [0.7]) });
    camOn(s.kip, { d: 1.2, yaw: -0.4, rise: 0.15, fov: 40, k: c.k });
  } },
  '7.20': { pad: 0.4, f(c) {
    const s = kipDoor(c); talk(c, s.kip, { smile: 0.4, brow: 0.6 });
    camOn(s.kip, { d: 1.15, yaw: -0.4, rise: 0.15, fov: 40, k: c.k });
  } },
  '7.21': { pad: 0.9, f(c) {
    const s = kipDoor(c); face(s.kip, { smile: ss(PRE + 0.5, PRE + 1.0, c.t) > 0 ? 0.4 * (1 - ss(PRE + 0.5, PRE + 1.0, c.t)) : 0.4, sad: ss(PRE + 0.5, PRE + 1.0, c.t) * 0.6 });
    talk(c, s.h, { smile: 0.1 });
    camBetween(s.h, s.kip, { d: 2.0, yaw: 0.3, rise: 0.2, fov: 42, k: c.k });
  } },
};

function point(P, c) { reachWorld(P, 'R', headPos(C.hero).add(V(0.15, 0.35, -0.4)), V(-1, -0.3, 0)); }
