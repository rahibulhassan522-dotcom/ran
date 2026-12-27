// Part 4: everyday uses (kitchen, classroom, bakery, bedroom).
import { C, PL, props, show, use, useSeat, prop, hold, cam, camOn, camBetween, talk, tapLips, noteDrop, pocketFat, scarf, lookAt, lookAtCam, headPos, PRE, V, ss, lerp, pulse, face, reach, reachWorld, blinkAt } from '../world.js';
import { kitchen, sitAt, handsOnTable, classroom, bedroom, crouch, laugh, blink, pl } from './common.js';

// breakfast: you and Kip at the table, Mom standing with the jug
function breakfast(c, { pour = 0 } = {}) {
  const k = kitchen(c, { light: 'day', drawing: 'plain' });
  const h = sitAt(C.hero, 'hero'); pocketFat(h, 0.15);
  const kip = sitAt(C.kip, 'kip'); kip.neck.rotation.x = 0.3; face(kip, { smile: 0.6, blink: blink(c, [1.2]) });
  reach(kip, 'R', V(-0.05, 0.12, 0.25 + Math.sin(c.T * 6) * 0.03), V(-1, -0.6, 0));
  const mom = use(C.mom, 0.85, 0, 1.15, -2.2);
  hold(k.userData.jug, mom, 'R', 0, 0, 0); k.userData.jug.position.set(0, -0.05, 0.02);
  reach(mom, 'R', V(-0.2, 0.15, 0.3).lerp(V(-0.12, 0.25, 0.42), pour), V(-1, -0.6, 0));
  k.userData.jug.rotation.set(Math.PI + pour * 0.9, 0, 0);
  lookAt(mom, headPos(h), 0.8); lookAt(h, headPos(mom), 0.6);
  face(mom, { smile: 0.8, blink: blink(c, [1.6]) });
  return { k, h, kip, mom };
}
function bakery(c) {
  const b = show('bakery');
  pl.setLight('day'); pl.setSun(4, 10, 8, 0, 0, 0);
  return b;
}

export default {
  '4.0': { pad: 0.3, f(c) {
    const s = breakfast(c); talk(c, s.mom, { smile: 0.8 }); face(s.h, { smile: 0.7 });
    cam([-1.5, 1.55, 2.1], [0.4, 0.9, 0.6], 44, 0.25, c.k);
  } },
  '4.1': { pad: 0.3, f(c) {
    const s = breakfast(c); talk(c, s.h, { smile: 0.2 });
    camOn(s.h, { d: 1.5, yaw: 0.6, fov: 38, k: c.k });
  } },
  '4.2': { pad: 0.7, f(c) {
    const s = breakfast(c);
    const shock = 1; face(s.mom, { smile: 0, wide: 0.8, brow: 0.7 });
    tapLips(s.h, c.t, PRE + 0.12, 2, 0.32); noteDrop(s.h, c.t, PRE + 0.75);
    face(s.h, { smile: 0, wide: 0.5 });
    camOn(s.h, { d: 1.5, yaw: 0.6, fov: 38, k: c.k });
  } },
  '4.3': { pad: 0.3, f(c) {
    const s = breakfast(c); talk(c, s.h, { smile: 0.9 }); pocketFat(s.h, 0.25);
    camOn(s.h, { d: 1.5, yaw: 0.6, fov: 38, k: c.k });
  } },
  '4.4': { pad: 0.5, f(c) {
    const s = breakfast(c, { pour: ss(0.3, 0.8, c.t) * (1 - ss(1.7, 2.1, c.t)) });
    face(s.mom, { smile: 1 }); face(s.h, { smile: 1 }); pocketFat(s.h, 0.25);
    reach(s.h, 'R', V(-0.1, 0.25, 0.3), V(-1, -0.5, 0));
    cam([0.95, 1.45, 0.05], [0.3, 0.88, 1.0], 44, 0.1, c.k);
  } },
  // classroom
  '4.5': { pad: 0.3, f(c) {
    const s = classroom(c, { lundAt: [-0.2, -3.1], lundYaw: Math.PI });
    C.dani.setHair(false);
    s.hero.torso.rotation.z = -0.25 * ss(0.3, 0.9, c.t); s.hero.torso.rotation.y = -0.2 * ss(0.3, 0.9, c.t);
    lookAt(s.hero, headPos(s.dani), 1); face(s.hero, { smile: 0.8 });
    cam([1.2, 1.5, 2.6], [0.75, 0.9, 0.3], 42, 0.2, c.k);
  } },
  '4.6': { pad: 0.4, f(c) {
    const s = classroom(c, { lundAt: [-0.2, -3.1], lundYaw: Math.PI });
    C.dani.setHair(false);
    s.hero.torso.rotation.z = -0.25; s.hero.torso.rotation.y = -0.2;
    lookAt(s.hero, headPos(s.dani), 1); talk(c, s.hero, { smile: 0.9 }, 13);
    reach(s.hero, 'L', V(0.15, 0.4, 0.2), V(1, -0.6, 0));
    lookAt(s.dani, headPos(s.hero), 0.5);
    cam([0.95, 1.22, -0.75], [0.85, 0.98, 0.3], 44, 0.1, c.k);
  } },
  '4.7': { pad: 0.4, f(c) {
    const s = classroom(c, { lundAt: [-0.2, -2.9], lundYaw: 0 });
    C.dani.setHair(false);
    laugh(s.dani, c, 1 - ss(1.4, 1.8, c.t)); s.dani.torso.rotation.x = -0.15;
    lookAt(s.lund, headPos(s.hero), ss(0.9, 1.3, c.t)); face(s.lund, { smile: 0, brow: 0.5, wide: 0.3 });
    face(s.hero, { smile: 0.2, wide: 0.6 });
    cam([1.6, 1.6, 1.8], [0.2, 1.1, -1.5], 46, 0.15, c.k);
  } },
  '4.8': { pad: 0.6, f(c) {
    const s = classroom(c, { lundAt: [-0.2, -2.9], lundYaw: 0 });
    C.dani.setHair(false);
    lookAt(s.lund, headPos(s.hero), 1); face(s.lund, { smile: 0, brow: 0.5 });
    tapLips(s.hero, c.t, PRE + 0.12, 2, 0.3); noteDrop(s.hero, c.t, PRE + 0.7);
    face(s.hero, { smile: 0, wide: 0.6 }); face(s.dani, { smile: 1 });
    cam([0.62, 1.2, -0.55], headPos(s.hero).add(V(0, -0.08, 0)).toArray(), 42, 0.08, c.k);
  } },
  '4.9': { pad: 0.4, f(c) {
    const s = classroom(c, { lundAt: [-0.2, -3.1], lundYaw: Math.PI });
    C.dani.setHair(false);
    face(s.dani, { smile: 0.3, blink: blinkAt(c.t, [PRE + 0.4]) });
    s.dani.neck.rotation.x = 0.45 * ss(PRE + 0.8, PRE + 1.3, c.t);
    face(s.hero, { smile: 0.8 });
    cam([1.08, 1.2, -0.55], headPos(s.dani).add(V(0, -0.08, 0)).toArray(), 42, 0.08, c.k);
  } },
  // bakery
  '4.10': { pad: 0.3, f(c) {
    bakery(c);
    const bk = use(C.baker, 0.1, 0, -1.2, 0); face(bk, { smile: 0.8, blink: blink(c, [1.4]) });
    const h = use(C.hero, 0.3, 0, 0.45, Math.PI); face(h, { smile: 0.6 });
    lookAt(h, headPos(bk), 0.7); pocketFat(h, 0.3);
    cam([1.9, 1.6, 1.8], [0, 1.25, -0.6], 46, 0.25, c.k);
  } },
  '4.11': { pad: 0.4, f(c) {
    bakery(c);
    const bk = use(C.baker, 0.1, 0, -1.2, 0); face(bk, { smile: 0.8 });
    const h = use(C.hero, 0.3, 0, 0.45, Math.PI); pocketFat(h, 0.3);
    lookAt(h, headPos(bk).add(V(0, 0.3, 0)), 0.8); talk(c, h, { smile: 1 });
    camOn(h, { d: 1.5, yaw: 0.5, fov: 40, k: c.k });
  } },
  '4.12': { pad: 0.7, f(c) {
    bakery(c);
    const bk = use(C.baker, 0.1, 0, -1.2, 0); face(bk, { smile: 0, frown: 0.6, brow: -0.3 });
    const h = use(C.hero, 0.3, 0, 0.45, Math.PI); pocketFat(h, 0.3);
    tapLips(h, c.t, PRE + 0.12, 2, 0.3); noteDrop(h, c.t, PRE + 0.7); face(h, { smile: 0, wide: 0.5 });
    camBetween(h, bk, { d: 2.0, yaw: 0.2, fov: 42, k: c.k });
  } },
  '4.13': { pad: 0.3, f(c) {
    bakery(c);
    const bk = use(C.baker, 0.1, 0, -1.2, 0); face(bk, { smile: 0.8 });
    const h = use(C.hero, 0.3, 0, 0.45, Math.PI); pocketFat(h, 0.35);
    lookAt(h, headPos(bk), 0.8); talk(c, h, { smile: 1 });
    camOn(h, { d: 1.5, yaw: 0.5, fov: 40, k: c.k });
  } },
  '4.14': { pad: 0.5, f(c) {
    bakery(c);
    const bk = use(C.baker, 0.1, 0, -1.2, 0); face(bk, { smile: 1 });
    const h = use(C.hero, 0.3, 0, 0.45, Math.PI); pocketFat(h, 0.35); face(h, { smile: 1 });
    const k = ss(0.1, 0.8, c.t);
    const from = V(0.1, 1.05, -0.8), to = V(0.28, 1.0, 0.12);
    const p = from.clone().lerp(to, k);
    prop(PL.bakery.userData.loaf, p.x, p.y, p.z, 0, 0.4, 0);
    reachWorld(bk, 'R', p.clone().add(V(-0.12, 0, -0.03)), V(-1, -0.5, 0)); reachWorld(bk, 'L', p.clone().add(V(0.12, 0, -0.03)), V(1, -0.5, 0));
    if (k > 0.6) { reachWorld(h, 'R', p.clone().add(V(-0.1, -0.02, 0.05)), V(-1, -0.5, 0)); reachWorld(h, 'L', p.clone().add(V(0.1, -0.02, 0.05)), V(1, -0.5, 0)); }
    camBetween(h, bk, { d: 1.9, yaw: -0.25, fov: 42, k: c.k });
  } },
  // bedroom: the notes go into the shoebox
  '4.15': { pad: 0.3, f(c) {
    bedroom(c, { light: 'evening', box: 0 });
    const h = use(C.hero, -0.3, 0, 0.6, 0.3); pocketFat(h, 0.6);
    // pulls a handful of notes out of the pocket
    const k = ss(0.4, 1.1, c.t);
    reach(h, 'R', V(-0.24, -0.02, 0.03).lerp(V(-0.05, 0.22, 0.3), k), V(-1, -0.6, 0));
    props.notes.forEach((n, i) => { if (k > 0.5) { hold(n, h, 'R', i * 0.6, i, 0); n.position.set((i - 3) * 0.02, 0.02 + (i % 2) * 0.015, 0.02); n.scale.setScalar(1.2); } });
    face(h, { smile: 0.3, wide: 0.3 }); h.neck.rotation.x = 0.3;
    camOn(h, { d: 1.5, yaw: 0.3, fov: 40, down: 0.15, k: c.k });
  } },
  '4.16': { pad: 0.6, f(c) {
    const push = ss(1.4, 2.4, c.t);
    const b = bedroom(c, { light: 'evening', box: 1, boxOut: 0.65 * (1 - push) });
    const h = use(C.hero, -0.15, 0, 0.1, -Math.PI / 2);
    crouch(h, ss(0.2, 0.7, c.t));
    h.root.updateMatrixWorld(true); PL.bedroom.updateMatrixWorld(true);
    const bp = b.userData.box.getWorldPosition(V(0, 0, 0));
    reachWorld(h, 'R', bp.clone().add(V(0.22, 0.12, -0.08)), V(-1, -0.5, 0)); reachWorld(h, 'L', bp.clone().add(V(0.22, 0.12, 0.08)), V(1, -0.5, 0));
    face(h, { smile: 0.5 }); pocketFat(h, 0.05);
    cam([0.9, 1.0, 1.8], [-0.8, 0.3, 0.0], 44, 0.2, c.k);
  } },
};
