// Short: What if every time you said sorry, a flower grew on your head?
import { C, PL, props, show, use, useSeat, prop, hold, cam, camOn, camBetween, talk, lookAt, headPos, PRE, V, ss, lerp, pulse, face, reach, reachWorld, blinkAt, walkPath } from '../../world.js';
import { kitchen, classroom, bedroom, laugh, blink, pl } from '../../parts/common.js';
import { SP, headFlowers, popK } from '../props.js';

const bow = (P, k) => { P.torso.rotation.x += 0.35 * k; P.neck.rotation.x += 0.2 * k; };
function school(c) {
  const s = classroom(c, { empty: true, showLund: false }); C.dani.setHair(false);
  return s;
}
function bees(c, P) {
  const hp = headPos(P);
  SP.bees.forEach((b, i) => {
    const a = c.T * (1.6 + i * 0.25) + i * 1.3, r = 0.32 + 0.06 * Math.sin(c.T * 3 + i);
    prop(b, hp.x + Math.cos(a) * r, hp.y + 0.25 + Math.sin(c.T * 4 + i) * 0.08, hp.z + Math.sin(a) * r, 0, -a, 0);
    b.userData.w.forEach((w, k) => { w.rotation.x = Math.sin(c.T * 60 + k) * 0.6; });
  });
}
export default {
  '1.0': { pad: 0.4, f(c) { // hook: a flower pops on the hero's hat
    const b = bedroom(c, { light: 'day', box: 0 });
    const h = use(C.hero, 0.3, 0, 0.5, 0.25); face(h, { smile: 0.4, wide: 0.6, brow: 0.6 });
    headFlowers(h, 1, popK(c.t, PRE + 0.9), SP.flowers, c.T); h.neck.rotation.x = -0.15 * ss(PRE + 0.9, PRE + 1.3, c.t);
    reach(h, 'R', V(-0.12, 0.5 + 0.2 * ss(PRE + 1.3, PRE + 1.9, c.t), 0.2), V(-1, -0.4, 0));
    camOn(h, { d: 1.25, yaw: 0.3, fov: 40, k: c.k });
  } },
  '1.1': { pad: 0.3, f(c) {
    const s = school(c);
    const h = use(C.hero, 0, 0, 0); walkPath(h, [[0, 0.0, 2.2], [PRE + 1.0, 0.0, 1.1]], c.t);
    const b = use(C.benno, 0, 0, 0); walkPath(b, [[0, 0.0, -0.5], [PRE + 1.0, 0.0, 0.75]], c.t);
    const hit = ss(PRE + 0.95, PRE + 1.1, c.t); b.root.position.z -= hit * 0.12; h.root.position.z += hit * 0.08;
    face(h, { smile: 0.3 * (1 - hit), wide: hit }); face(b, { smile: 0.3 * (1 - hit), wide: hit });
    cam([1.6, 1.3, 1.6], [0, 0.9, 0.9], 46, 0.1, c.k);
  } },
  '1.2': { pad: 0.4, f(c) {
    const s = school(c); const h = use(C.hero, 0, 0, 1.3, Math.PI); const b = use(C.benno, 0, 0, 0.55, 0);
    talk(c, h, { smile: 0, sad: 0.6, brow: 0.5 }); bow(h, ss(PRE, PRE + 0.3, c.t)); face(b, { smile: 0.4 });
    cam([1.35, 1.2, 0.95], [0, 0.95, 0.9], 44, 0.1, c.k);
  } },
  '1.3': { pad: 0.5, f(c) {
    const s = school(c); const h = use(C.hero, 0, 0, 1.18, Math.PI); const b = use(C.benno, 0, 0, 0.63, 0);
    headFlowers(h, 1, popK(c.t, PRE + 0.05), SP.flowers, c.T);
    face(h, { smile: 0, wide: 0.7, brow: 0.7 }); face(b, { smile: 0.2, wide: 0.6 }); lookAt(b, headPos(h).add(V(0, 0.25, 0)), 1);
    h.neck.rotation.x = -0.2 * ss(PRE + 0.4, PRE + 0.8, c.t);
    camOn(h, { d: 1.0, yaw: 0.4, fov: 40, rise: 0.12, k: c.k });
  } },
  '1.4': { pad: 0.4, f(c) {
    const k = kitchen(c, { light: 'day', drawing: 'plain' });
    const mom = use(C.mom, 0.9, 0, 1.6, -Math.PI / 2 - 0.2); hold(k.userData.jug, mom, 'R'); k.userData.jug.position.set(0, -0.05, 0.02);
    const h = use(C.hero, 0, 0, 0); walkPath(h, [[0, 0.0, 1.7], [PRE + 0.8, 0.62, 1.65]], c.t);
    headFlowers(h, 1, 1, SP.flowers, c.T);
    const ow = ss(PRE + 0.8, PRE + 0.95, c.t); mom.legs[1].hip.rotation.x = -0.5 * ow * (1 - ss(PRE + 1.6, PRE + 2.0, c.t));
    face(mom, { smile: 0.6 * (1 - ow), wide: ow, brow: ow, talk: ow * 0.5 });
    if (c.t > PRE + 1.3) { talk(c, h, { smile: 0, sad: 0.6 }); bow(h, 1); } else face(h, { smile: 0.4 });
    cam([-0.9, 1.2, 2.9], [0.7, 0.75, 1.6], 46, 0.1, c.k);
  } },
  '1.5': { pad: 0.5, f(c) {
    kitchen(c, { light: 'day', drawing: 'plain' });
    const mom = use(C.mom, 0.9, 0, 1.6, -Math.PI / 2 - 0.2); face(mom, { smile: 0.8 });
    const h = use(C.hero, 0.45, 0, 1.65, Math.PI / 2); headFlowers(h, 2, popK(c.t, PRE + 0.05), SP.flowers, c.T);
    face(h, { smile: 0, wide: 0.7, brow: 0.6 }); lookAt(mom, headPos(h).add(V(0, 0.25, 0)), 1);
    camBetween(h, mom, { d: 1.7, yaw: -0.6, fov: 44, rise: 0.1, k: c.k });
  } },
  '1.6': { pad: 0.3, f(c) {
    kitchen(c, { light: 'day', drawing: 'plain' });
    const h = use(C.hero, 0, 0, 0); walkPath(h, [[0, 0.0, 0.7], [2.4, 0.0, 2.3]], c.t);
    const n = 2 + Math.floor(ss(PRE, c.d - 0.2, c.t) * 2.99); headFlowers(h, n, popK(c.t % 0.9, 0.1), SP.flowers, c.T);
    face(h, { smile: 0.2, sad: 0.4 });
    cam([0.0, 1.3, 3.6], [0, 0.95, 1.6], 46, 0.1, c.k);
  } },
  '1.7': { pad: 0.5, f(c) { // sorry, door / chair / fridge: one bow and one pop each
    const k = kitchen(c, { light: 'day', drawing: 'plain' });
    const beats = [PRE + 0.15, PRE + 1.2, PRE + 2.25];
    const i = c.t < beats[1] - 0.2 ? 0 : c.t < beats[2] - 0.2 ? 1 : 2;
    const yaws = [0.95, -0.85, -1.35];
    const h = use(C.hero, 0.0, 0, 1.75, yaws[i]);
    bow(h, pulse(c.t, beats[i] + 0.25, 0.2));
    const n = 4 + beats.filter((b) => c.t > b + 0.35).length; headFlowers(h, n, popK(c.t, beats[Math.min(i, 2)] + 0.35), SP.flowers, c.T);
    talk(c, h, { smile: 0, sad: 0.5 });
    cam([0.0, 1.35, 3.55], [0.0, 0.95, 1.75], 44, 0.1, c.k);
  } },
  '1.8': { pad: 0.5, f(c) {
    const b = bedroom(c, { light: 'evening', box: 0 });
    const h = use(C.hero, 0.3, 0, 0.5, 0.3); headFlowers(h, 12, 1, SP.flowers, c.T);
    face(h, { smile: 0.2, sad: 0.3, blink: blink(c, [1.3]) });
    camOn(h, { d: 1.15, yaw: 0.25, fov: 40, rise: 0.15, k: c.k });
  } },
  '1.9': { pad: 0.5, f(c) {
    show('school'); pl.setLight('day'); pl.setSun(10, 18, 12, 0, 0, 0);
    const h = use(C.hero, 0, 0, 0); walkPath(h, [[0, 0.5, -4.6], [4, 0.5, -1.5]], c.t);
    headFlowers(h, 12, 1, SP.flowers, c.T); bees(c, h); face(h, { smile: 0, sad: 0.5, frown: 0.3 });
    const hp = headPos(h); cam(hp.clone().add(V(0.9, 0.2, 1.8)).toArray(), hp.clone().add(V(0, -0.15, 0)).toArray(), 44, 0, 0);
  } },
  '1.10': { pad: 0.4, f(c) {
    const b = bedroom(c, { light: 'evening', box: 0 });
    const kip = use(C.kip, 0, 0, 0); kip.root.position.set(0.3, 0, 0.3); kip.root.rotation.y = 0.2;
    const kp = use(C.kip, 0.3, 0, 0.3, 0.2);
    for (const L of kp.legs) { L.hip.rotation.x = -1.3; L.knee.rotation.x = 2.1; } kp.root.position.y = -0.18; kp.torso.rotation.x = 0.5;
    prop(SP.scribble, 0.35, 0.012, 0.62, 0, 0.2, 0);
    reachWorld(kp, 'R', V(0.33 + Math.sin(c.T * 18) * 0.05, 0.05, 0.6 + Math.cos(c.T * 14) * 0.04), V(-1, -0.5, 0));
    face(kp, { smile: 1, brow: 0.3 });
    cam([0.9, 1.0, 1.5], [0.35, 0.25, 0.45], 46, 0.1, c.k);
  } },
  '1.11': { pad: 0.4, f(c) {
    bedroom(c, { light: 'evening', box: 0 });
    const kp = use(C.kip, 0.3, 0, 0.3, 0.35); hold(SP.scribble, kp, 'R', -1.2, 0, 0); SP.scribble.scale.setScalar(0.9);
    reach(kp, 'R', V(-0.08, 0.2, 0.15), V(-1, -0.5, 0));
    const h = use(C.hero, 0.6, 0, 1.25, Math.PI - 0.3); headFlowers(h, 12, 1, SP.flowers, c.T);
    lookAt(kp, headPos(h), 1); lookAt(h, headPos(kp), 1);
    if (c.t > PRE + 0.9) talk(c, kp, { smile: 0, sad: 0.7 }); else face(kp, { smile: 0, sad: 0.5 });
    face(h, { smile: 0, wide: 0.4 });
    const hp = headPos(kp); cam(hp.clone().add(V(0.25, 0.1, 0.9)).toArray(), hp.clone().add(V(0, -0.05, 0)).toArray(), 42, 0.1, c.k);
  } },
  '1.12': { pad: 0.5, f(c) {
    bedroom(c, { light: 'evening', box: 0 });
    const kp = use(C.kip, 0.3, 0, 0.3, 0.35);
    const k = popK(c.t, PRE + 0.05); headFlowers(kp, 1, k, [SP.kipFlower], c.T);
    face(kp, { smile: 0, wide: 0.6 + 0.3 * k, brow: 0.6 });
    kp.neck.rotation.x = -0.25 * ss(PRE + 0.6, PRE + 1.0, c.t);
    const hp = headPos(kp); cam(hp.clone().add(V(0.25, 0.25, 0.95)).toArray(), hp.clone().add(V(0, 0.05, 0)).toArray(), 42, 0.1, c.k);
  } },
  '1.13': { pad: 1.4, f(c) {
    bedroom(c, { light: 'evening', box: 0 });
    const kp = use(C.kip, 0.3, 0, 0.3, 0.6); headFlowers(kp, 1, 1, [SP.kipFlower], c.T);
    face(kp, { smile: 1, blink: blink(c, [1.6]) }); kp.torso.rotation.x = -0.12; kp.neck.rotation.x = -0.1;
    reach(kp, 'L', V(0.12, 0.35, 0.05), V(1, 0, 0)); reach(kp, 'R', V(-0.12, 0.35, 0.05), V(-1, 0, 0));
    const h = use(C.hero, -0.4, 0, 0.75, 0.7); headFlowers(h, 12, 1, SP.flowers, c.T); face(h, { smile: 0.9 }); lookAt(h, headPos(kp), 0.8);
    cam([0.1, 1.2, 2.5], [0.0, 0.7, 0.5], 46, 0.15, c.k);
  } },
};
