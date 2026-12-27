// Part 6 (second half): the new kid, and the nice words go too.
import { C, PL, KIDS, SEATS, props, show, use, useSeat, prop, hold, cam, camOn, camBetween, talk, tapLips, handToLips, noteDrop, pocketFat, scarf, lookAt, lookAtCam, headPos, PRE,
  V, ss, lerp, pulse, face, reach, reachWorld, blinkAt, walkPath, handWorld } from '../world.js';
import { kitchen, sitAt, handsOnTable, classroom, bedroom, laugh, blink, crouch, pl } from './common.js';
import { kipByFridge, heroInKitchen, KIP_FRIDGE, HERO_K, DRAW } from './p05.js';

const BENNO = [0.4, -2.75], LUND = [-0.6, -2.85];
// Thursday: Benno at the front next to Ms. Lund
function newKid(c, { look = null, laugh: lg = 0, heroUp = 0 } = {}) {
  const s = classroom(c, { lundAt: LUND, lundYaw: 0.5, look, laugh: lg });
  C.dani.setHair(true); pocketFat(s.hero, 0.75);
  const b = use(C.benno, BENNO[0], 0, BENNO[1], 0);
  if (heroUp > 0) {
    // rise behind the desk: legs straighten while the body comes up
    const k = heroUp;
    for (const L of s.hero.legs) { L.hip.rotation.x = -Math.PI / 2 * (1 - k); L.knee.rotation.x = Math.PI / 2 * (1 - k); }
    s.hero.root.position.y = lerp(s.hero.root.position.y, 0, k);
    s.hero.root.position.z = SEATS[12][1] + 0.05 * k;
    reach(s.hero, 'L', V(0.2, -0.02, 0.05), V(1, -0.6, -0.3));
  }
  return { ...s, b };
}
function ears(b, k) { b.earM.color.copy(b.skinBase).lerp(new (b.skinBase.constructor)(0xe8433a), k); }

export default {
  '6.40': { pad: 0.3, f(c) {
    const s = newKid(c, {}); face(s.b, { smile: 0.2, blink: blink(c, [1.2]) }); face(s.lund, { smile: 0.8 });
    cam([1.2, 1.7, 2.9], [0, 0.95, -2.4], 46, 0.3, c.k);
  } },
  '6.41': { pad: 0.3, f(c) {
    const s = newKid(c, {}); face(s.b, { smile: 0.3, blink: blink(c, [0.6]) }); s.b.neck.rotation.x = 0.15;
    reach(s.b, 'L', V(0.06, 0.1, 0.16), V(1, -0.5, 0)); reach(s.b, 'R', V(-0.06, 0.1, 0.16), V(-1, -0.5, 0));
    camOn(s.b, { d: 1.2, yaw: 0.15, fov: 40, k: c.k });
  } },
  '6.42': { pad: 0.3, f(c) {
    const s = newKid(c, {}); talk(c, s.lund, { smile: 0.9 });
    lookAt(s.lund, headPos(s.b), 1);
    reachWorld(s.lund, 'R', headPos(s.b).add(V(-0.25, -0.35, 0.15)), V(-1, -0.5, 0));
    camBetween(s.lund, s.b, { d: 2.4, yaw: 0.25, fov: 42, k: c.k });
  } },
  '6.43': { pad: 0.3, f(c) {
    const s = newKid(c, {}); lookAt(s.b, headPos(s.lund), ss(0.2, 0.6, c.t), 1.4); face(s.b, { smile: 0.2, wide: 0.3 });
    face(s.lund, { smile: 0.9 }); lookAt(s.lund, headPos(s.b), 1);
    camBetween(s.lund, s.b, { d: 2.0, yaw: 0.3, fov: 42, k: c.k });
  } },
  '6.44': { pad: 0.4, f(c) {
    const s = newKid(c, {}); lookAt(s.b, headPos(s.lund), 1, 1.4); talk(c, s.b, { smile: 0.6 });
    face(s.lund, { smile: 0.9 }); lookAt(s.lund, headPos(s.b), 1);
    camOn(s.b, { d: 1.3, yaw: -0.3, fov: 40, k: c.k });
  } },
  '6.45': { pad: 0.4, f(c) {
    const s = newKid(c, { laugh: 1 }); face(s.b, { smile: 0, wide: 0.6 }); laugh(s.dani, c, 1);
    face(s.lund, { smile: 0.3, wide: 0.4 });
    cam([-0.3, 1.75, -2.4], [0.4, 0.8, 0.6], 52, 0.15, c.k);
  } },
  '6.46': { pad: 0.5, f(c) {
    const s = newKid(c, { laugh: 0.7 }); ears(s.b, ss(0.2, 0.9, c.t));
    face(s.b, { smile: 0, frown: 0.4, sad: 0.8 }); s.b.neck.rotation.x = 0.25;
    camOn(s.b, { d: 1.1, yaw: 0.25, fov: 40, k: c.k });
  } },
  '6.47': { pad: 0.3, f(c) {
    const s = newKid(c, { laugh: 0.5, heroUp: ss(0.1, 0.55, c.t) }); ears(s.b, 1);
    face(s.hero, { smile: 0.3, brow: 0.4 });
    cam([1.9, 1.5, 1.6], [0.5, 1.0, 0.3], 44, 0.12, c.k);
  } },
  '6.48': { pad: 0.5, f(c) {
    const s = newKid(c, { heroUp: 1 }); ears(s.b, 1);
    s.hero.root.rotation.y = Math.PI - 0.3;
    talk(c, s.hero, { smile: 1, wide: 0.3 }, 9);
    reachWorld(s.hero, 'R', headPos(s.hero).lerp(headPos(s.lund), 0.35).add(V(0, -0.1, 0)), V(-1, -0.4, 0));
    camOn(s.hero, { d: 1.6, yaw: -0.7, rise: 0.15, fov: 40, k: c.k });
  } },
  '6.49': { pad: 0.3, f(c) {
    const s = newKid(c, { heroUp: 1 }); ears(s.b, 1);
    lookAt(s.lund, headPos(s.hero), 1); face(s.lund, { smile: 0, wide: 1, brow: 1 });
    face(s.b, { smile: 0, wide: 0.8 }); lookAt(s.b, headPos(s.hero), 1, 1.4);
    camOn(s.lund, { d: 1.8, yaw: 0.5, fov: 40, k: c.k });
  } },
  '6.50': { pad: 0.4, f(c) {
    const s = newKid(c, { heroUp: 1, laugh: 1, look: headPos(C.hero) }); ears(s.b, 0.6);
    laugh(s.dani, c, 1); face(s.hero, { smile: 0.4, wide: 0.4 });
    cam([-0.6, 1.8, -2.4], [0.4, 0.9, 0.7], 52, 0.15, c.k);
  } },
  '6.51': { pad: 0.3, f(c) {
    const s = newKid(c, { heroUp: 1, laugh: 0.8, look: headPos(C.hero) });
    handToLips(s.hero, ss(0.2, 1.1, c.t), 'R', 0.05);
    face(s.hero, { smile: 0, wide: 0.6, brow: 0.5 });
    cam([0.5, 1.35, -0.6], headPos(s.hero).add(V(0, -0.1, 0)).toArray(), 42, 0.08, c.k);
  } },
  '6.52': { pad: 0.4, f(c) {
    const s = newKid(c, { heroUp: 1, laugh: 0.6, look: headPos(C.hero) });
    const k = ss(0.1, 0.8, c.t);
    if (k < 1) handToLips(s.hero, 1 - k * 1.3 > 0 ? 1 - k : 0, 'R', 0.05);
    if (k > 0.4) reach(s.hero, 'R', V(-0.24, -0.02, 0.03).lerp(s.hero.pocketG.position.clone().add(V(0, 0.01, 0.05)), (k - 0.4) / 0.6), V(-1, 0, -0.4));
    face(s.hero, { smile: 0.7 });
    cam([0.5, 1.35, -0.6], headPos(s.hero).add(V(0, -0.1, 0)).toArray(), 42, 0.08, c.k);
  } },
  '6.53': { pad: 0.4, f(c) {
    const s = newKid(c, { heroUp: 1 }); ears(s.b, 1 - ss(0.4, 1.5, c.t));
    lookAt(s.b, headPos(s.hero), 1, 1.4); face(s.b, { smile: ss(PRE + 1.1, PRE + 1.6, c.t) * 0.7, blink: blink(c, [0.6]) });
    camOn(s.b, { d: 1.1, yaw: 0.6, fov: 40, k: c.k });
  } },
  '6.54': { pad: 0.6, f(c) {
    const s = classroom(c, { showLund: false });
    C.dani.setHair(true); pocketFat(s.hero, 0.8);
    prop(props.lunchbox, SEATS[12][0], 0.66, SEATS[12][1] - 0.5, 0, 0.2, 0);
    const cut = 1.0;
    if (c.t < cut) { const b = use(C.benno, 0, 0, 0); walkPath(b, [[0, -0.1, 0.9], [cut, 0.05, 0.4]], c.t); face(b, { smile: 0.6 }); }
    else { const b = useSeat(C.benno, SEATS[12][0] - 0.38, 0.42, SEATS[12][1], Math.PI); handsOnTable(b); face(b, { smile: 0.9 }); lookAt(b, headPos(s.hero), 0.8); lookAt(s.hero, headPos(b), 0.8); }
    face(s.hero, { smile: 0.9 });
    cam([0.25, 1.3, -0.85], [0.35, 0.95, 0.3], 46, 0.1, c.k);
  } },
  // ---- the nice words go too
  '6.55': { pad: 0.3, f(c) {
    kitchen(c, { light: 'day', drawing: 'plain' });
    const h = heroInKitchen(c); pocketFat(h, 0.8);
    const kip = kipByFridge(c, { look: headPos(h), pencilUp: 0.4 }); face(kip, { smile: 0.9 });
    face(h, { smile: 0.2 });
    camBetween(kip, h, { d: 2.2, yaw: 0.2, rise: 0.3, fov: 44, k: c.k });
  } },
  '6.56': { pad: 0.3, f(c) {
    kitchen(c, { light: 'day', drawing: 'plain' });
    const h = heroInKitchen(c); pocketFat(h, 0.8); kipByFridge(c, { look: headPos(h) });
    talk(c, h, { smile: 0, frown: 0.4, brow: -0.3 });
    camOn(h, { d: 1.5, yaw: -0.4, fov: 40, k: c.k });
  } },
  '6.57': { pad: 0.7, f(c) {
    kitchen(c, { light: 'day', drawing: 'plain' });
    const h = heroInKitchen(c); pocketFat(h, 0.8); kipByFridge(c, { look: headPos(h) }); face(C.kip, { smile: 0, sad: 1, frown: 0.5 });
    tapLips(h, c.t, PRE + 0.12, 2, 0.3); noteDrop(h, c.t, PRE + 0.7); face(h, { smile: 0, wide: 0.4 });
    camOn(h, { d: 1.5, yaw: -0.4, fov: 40, k: c.k });
  } },
  '6.58': { pad: 0.3, f(c) {
    kitchen(c, { light: 'day', drawing: 'plain' });
    const h = heroInKitchen(c); pocketFat(h, 0.85); kipByFridge(c, { look: headPos(h) }); face(C.kip, { smile: 0.4 });
    talk(c, h, { smile: 0.3, brow: -0.2 });
    camOn(h, { d: 1.5, yaw: -0.4, fov: 40, k: c.k });
  } },
  '6.59': { pad: 0.7, f(c) {
    kitchen(c, { light: 'day', drawing: 'plain' });
    const h = heroInKitchen(c); pocketFat(h, 0.85); kipByFridge(c, { look: headPos(h) }); face(C.kip, { smile: 0, sad: 1, frown: 0.6 });
    tapLips(h, c.t, PRE + 0.12, 2, 0.3); noteDrop(h, c.t, PRE + 0.7); face(h, { smile: 0, wide: 0.4 });
    camOn(h, { d: 1.5, yaw: -0.4, fov: 40, k: c.k });
  } },
  '6.60': { pad: 0.5, f(c) {
    kitchen(c, { light: 'day', drawing: 'plain' });
    const kip = kipByFridge(c, { pencilUp: 0.2 }); face(kip, { smile: 0, sad: 1, frown: 0.3, blink: blink(c, [1.6]) });
    kip.neck.rotation.x = 0.2;
    camOn(kip, { d: 1.3, yaw: -0.5, rise: 0.2, fov: 40, k: c.k });
  } },
  '6.61': { pad: 0.3, f(c) {
    kitchen(c, { light: 'evening', drawing: 'moon' });
    const h = heroInKitchen(c); pocketFat(h, 0.9); props.bag.visible = false;
    face(h, { smile: 0.2, sad: 0.4 }); lookAt(h, DRAW, 0.8);
    camOn(h, { d: 1.6, yaw: 0.6, fov: 40, k: c.k });
  } },
  '6.62': { pad: 0.4, f(c) {
    kitchen(c, { light: 'evening', drawing: 'moon' });
    const kip = kipByFridge(c, { look: DRAW }); face(kip, { smile: 1 });
    reachWorld(kip, 'L', DRAW.clone().add(V(0.1, 0.1, 0.1)), V(1, -0.5, 0));
    cam([-1.05, 1.02, -0.95], [-1.84, 0.98, -1.15], 40, 0.1, c.k);
  } },
  '6.63': { pad: 0.4, f(c) {
    kitchen(c, { light: 'evening', drawing: 'moon' });
    const h = use(C.hero, -1.3, 0, -1.25, -1.57); pocketFat(h, 0.9);
    h.torso.rotation.x = 0.15 * ss(0.2, 0.8, c.t); lookAt(h, DRAW, 1); face(h, { smile: 0.3, wide: 0.3 });
    const kip = use(C.kip, -1.45, 0, -0.55, -2.5); lookAt(kip, headPos(h), 1); face(kip, { smile: 0.6 });
    cam([-0.75, 1.3, -0.6], [-1.6, 1.0, -1.2], 42, 0.1, c.k);
  } },
  '6.64': { pad: 0.4, f(c) {
    kitchen(c, { light: 'evening', drawing: 'moon' });
    const h = use(C.hero, -1.15, 0, -1.1, 2.6); pocketFat(h, 0.9);
    const kip = use(C.kip, -1.45, 0, -0.55, -0.5); lookAt(kip, headPos(h), 1); face(kip, { smile: 0.6, wide: 0.4 });
    lookAt(h, headPos(kip), 1); talk(c, h, { smile: 0.8 });
    cam([-0.45, 1.3, 0.3], headPos(h).add(V(0, -0.1, 0)).toArray(), 42, 0.08, c.k);
  } },
  '6.65': { pad: 0.4, f(c) {
    const k = kitchen(c, { light: 'evening', drawing: 'moon', doorOpen: ss(PRE + 0.9, PRE + 1.4, c.t) });
    const h = use(C.hero, -1.15, 0, -1.1, lerp(-2.3, 1.4, ss(PRE + 0.4, PRE + 0.9, c.t))); pocketFat(h, 0.9);
    const kip = use(C.kip, -1.45, 0, -0.55, 0.9); face(kip, { smile: 0.6 });
    const d = use(C.dani, 3.2, 0, -0.95, -Math.PI / 2); C.dani.setHair(true); face(d, { smile: 1 });
    cam([-1.3, 1.55, 1.7], [1.5, 1.0, -0.9], 46, 0.15, c.k);
  } },
  '6.66': { pad: 0.4, f(c) {
    kitchen(c, { light: 'evening', drawing: 'moon', doorOpen: 1 });
    const d = use(C.dani, 2.95, 0, -0.95, -Math.PI / 2); C.dani.setHair(true);
    talk(c, d, { smile: 1, brow: 0.5 }); reach(d, 'L', V(0.1, 0.35, 0.2), V(1, -0.5, 0)); reach(d, 'R', V(-0.1, 0.35, 0.2), V(-1, -0.5, 0));
    camOn(d, { d: 1.5, yaw: 0.25, fov: 40, k: c.k });
  } },
  '6.67': { pad: 0.4, f(c) {
    kitchen(c, { light: 'evening', drawing: 'moon', doorOpen: 1 });
    const h = use(C.hero, -1.15, 0, -1.1, 1.4); pocketFat(h, 0.9);
    const red = ss(0.1, 0.8, c.t); h.skinM.color.lerp(new (h.skinBase.constructor)(0xf06a6a), red * 0.75);
    face(h, { smile: 0, frown: 0.3, wide: 0.5, brow: 0.4 });
    camOn(h, { d: 1.3, yaw: 0.1, fov: 40, k: c.k });
  } },
  '6.68': { pad: 0.7, f(c) {
    kitchen(c, { light: 'evening', drawing: 'moon', doorOpen: 1 });
    const h = use(C.hero, -1.15, 0, -1.1, 1.4); pocketFat(h, 0.9);
    h.skinM.color.lerp(new (h.skinBase.constructor)(0xf06a6a), 0.75 * (1 - ss(0.8, 1.3, c.t)));
    tapLips(h, c.t, PRE + 0.12, 2, 0.3); noteDrop(h, c.t, PRE + 0.7); face(h, { smile: 0, wide: 0.4 });
    camOn(h, { d: 1.3, yaw: 0.1, fov: 40, k: c.k });
  } },
  '6.69': { pad: 0.4, f(c) {
    kitchen(c, { light: 'evening', drawing: 'moon' });
    const kip = use(C.kip, -1.45, 0, -0.55, 0.9); face(kip, { smile: 0.2, blink: blink(c, [0.5]) });
    lookAt(kip, V(-1.15, 1.1, -1.1), 1);
    camOn(kip, { d: 1.2, yaw: 0.3, rise: 0.15, fov: 40, k: c.k });
  } },
  '6.70': { pad: 0.5, f(c) {
    kitchen(c, { light: 'evening', drawing: 'moon' });
    const h = use(C.hero, -1.15, 0, -1.1, -2.3); pocketFat(h, 0.95);
    const kip = use(C.kip, -1.45, 0, -0.55, 0.9); lookAt(kip, headPos(h), 1); face(kip, { smile: 0, sad: 1, frown: 0.5 });
    talk(c, h, { smile: 0.2 }); lookAt(h, headPos(kip), 0.7);
    camBetween(kip, h, { d: 2.0, yaw: 0.3, rise: 0.2, fov: 42, k: c.k });
  } },
  // ---- bedtime
  '6.71': { pad: 0.4, f(c) {
    bedroom(c, { light: 'night', box: 1 });
    PL.bedroom.userData.ceil.intensity = 1.0;
    prop(props.bag, 0.9, 0, 1.0, 0, 0.5, 0);
    const kip = use(C.kipPJ, 0, 0, 0);
    const trip = ss(PRE + 1.0, PRE + 1.5, c.t);
    walkPath(kip, [[0, 2.2, 1.3], [PRE + 1.1, 1.05, 1.05]], c.t);
    kip.root.rotation.order = 'YXZ'; kip.root.rotation.x = trip * 1.35; kip.root.position.y += trip * 0.05;
    if (trip > 0) { reach(kip, 'L', V(0.12, 0.3, 0.25), V(1, 0, -1)); reach(kip, 'R', V(-0.12, 0.3, 0.25), V(-1, 0, -1)); }
    face(kip, { smile: 0, wide: trip });
    const h = use(C.hero, -0.6, 0, -0.2, 1.0); pocketFat(h, 0.95); face(h, { smile: 0, wide: trip });
    cam([0.0, 1.15, 2.3], [1.0, 0.45, 1.0], 44, 0.15, c.k);
  } },
  '6.72': { pad: 0.4, f(c) {
    bedroom(c, { light: 'night', box: 1 }); PL.bedroom.userData.ceil.intensity = 1.0;
    const h = use(C.hero, 0.3, 0, 0.6, 1.3); pocketFat(h, 0.95);
    const kip = use(C.kipPJ, 1.05, 0, 0.95, -2.0); face(kip, { smile: 0, sad: 1, frown: 0.6 });
    lookAt(h, headPos(kip), 1); talk(c, h, { smile: 0, sad: 0.6 });
    camOn(h, { d: 1.4, yaw: 0.5, fov: 40, k: c.k });
  } },
  '6.73': { pad: 0.5, f(c) {
    bedroom(c, { light: 'night', box: 1 }); PL.bedroom.userData.ceil.intensity = 1.0;
    const h = use(C.hero, 0.3, 0, 0.6, 1.3); pocketFat(h, 0.95);
    use(C.kipPJ, 1.05, 0, 0.95, -2.0);
    const t0 = PRE + 1.05;
    tapLips(h, c.t, t0, 2, 0.3); noteDrop(h, c.t, t0 + 0.6); face(h, { smile: 0, sad: 0.5, frown: 0.3 });
    camOn(h, { d: 1.4, yaw: 0.5, fov: 40, k: c.k });
  } },
  '6.74': { pad: 0.4, f(c) {
    bedroom(c, { light: 'night', box: 1 }); PL.bedroom.userData.ceil.intensity = 1.0;
    const h = use(C.hero, 0.3, 0, 0.6, 1.3); pocketFat(h, 1);
    const kip = use(C.kipPJ, 1.05, 0, 0.95, -2.0); face(kip, { smile: 0, sad: 0.8 });
    lookAt(h, headPos(kip), 1); talk(c, h, { smile: 0.6 }, 7);
    camBetween(h, kip, { d: 1.8, yaw: 0.3, rise: 0.2, fov: 42, k: c.k });
  } },
  '6.75': { pad: 0.5, f(c) {
    bedroom(c, { light: 'night', box: 1 }); PL.bedroom.userData.ceil.intensity = 1.0;
    const h = use(C.hero, 0.3, 0, 0.6, 1.3); pocketFat(h, 1);
    use(C.kipPJ, 1.05, 0, 0.95, -2.0);
    const t0 = PRE + 0.9;
    tapLips(h, c.t, t0, 2, 0.3); noteDrop(h, c.t, t0 + 0.6); face(h, { smile: 0, sad: 0.5 });
    camOn(h, { d: 1.4, yaw: 0.5, fov: 40, k: c.k });
  } },
  '6.76': { pad: 0.7, f(c) {
    const b = bedroom(c, { light: 'night', box: 2, boxOut: 0.55, lidOpen: true });
    PL.bedroom.userData.lamp.intensity = 2.0;
    const h = use(C.hero, -0.1, 0, 0.1, -Math.PI / 2); crouch(h, 1); pocketFat(h, 0.2);
    b.updateMatrixWorld(true);
    const bp = b.userData.box.getWorldPosition(V(0, 0, 0));
    reachWorld(h, 'R', bp.clone().add(V(0.05, 0.2, 0.0)), V(-1, -0.5, 0));
    face(h, { smile: 0, sad: 0.5 });
    cam([-0.2, 1.0, 1.1], [-0.55, 0.15, 0.0], 44, 0.15, c.k);
  } },
};
