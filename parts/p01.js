// Part 1: the bus.
import { C, PL, props, show, use, useSeat, prop, hold, cam, camOn, talk, tapLips, handToLips, noteDrop, pocketFat, scarf, lookAt, lookAtCam, headPos, PRE,
  V, clamp, lerp, ss, pulse, face, reach, reachWorld, restArms, walkPath, blinkAt, camera } from '../world.js';

export const FARE = [0.05, 1.38];
export const MACHINE = V(-0.3, 1.2, 1.04);
export const toMachine = Math.atan2(-0.6 - FARE[0], 0.55 - FARE[1]);

// the bus interior with driver and the two ladies in place
export function busScene(c, { drive = 0, ladiesTurn = 0, driverToHero = 1, chew = true, door = 0, ladies = true, look = null } = {}) {
  show('bus', 'street');
  const b = PL.bus;
  PL.street.position.z = drive;
  b.userData.setDoor(door);
  if (drive > 0) b.rotation.z = Math.sin(c.T * 1.7) * 0.003;
  const d = useSeat(C.driver, -0.82, 0.56, 0.3, lerp(Math.PI, 1.55, driverToHero));
  if (driverToHero < 0.5) { reachWorld(d, 'L', V(-0.65, 1.02, -0.24), V(1, -1, 0)); reachWorld(d, 'R', V(-0.99, 1.02, -0.24), V(-1, -1, 0)); }
  else { reach(d, 'L', V(0.2, 0.12, 0.3), V(1, -0.5, 0)); reach(d, 'R', V(-0.2, 0.12, 0.3), V(-1, -0.5, 0)); }
  const chewA = chew ? 0.45 + 0.4 * Math.abs(Math.sin(c.T * 7.5)) : 0;
  face(d, { smile: 0, talk: chewA * 0.5, blink: blinkAt(c.t, [0.9]) });
  d.head.position.y = d.hr * 0.95 + (chew ? Math.sin(c.T * 15) * 0.004 : 0);
  if (ladies) for (const [L, x, dy] of [[C.lady1, 0.58, 0], [C.lady2, 1.0, 0.03]]) {
    useSeat(L, x, 0.55 + dy, 0.66, Math.PI);
    reach(L, 'L', V(0.06, 0.1, 0.24), V(1, -0.3, 0)); reach(L, 'R', V(-0.06, 0.1, 0.24), V(-1, -0.3, 0));
    const hh = look ? V(look[0], 1.1, look[1]) : V(FARE[0], 1.1, FARE[1]);
    const want = Math.atan2(hh.x - x, hh.z - 0.66) - Math.PI; const w = Math.atan2(Math.sin(want), Math.cos(want));
    L.torso.rotation.y = w * 0.4 * ladiesTurn; L.neck.rotation.y = w * 0.6 * ladiesTurn;
    face(L, { smile: 0.4, wide: ladiesTurn * 0.6, brow: ladiesTurn * 0.7, blink: blinkAt(c.t, [1.3 + (L === C.lady2 ? 0.2 : 0)]) });
  }
  return d;
}
export function heroAtFare(c, yawCheat = 0) {
  const h = use(C.hero, FARE[0], 0, FARE[1], toMachine + yawCheat);
  scarf(h, c.T); return h;
}
const driveFrom = (s) => { if (s <= 0) return 0; return s < 3 ? s * s : 9 + (s - 3) * 6; };

export default {
  '1.0': { pad: 2.2, f(c) {
    // outside: the bus pulls in, the doors open, you step on
    show('bus', 'street');
    const arrive = 1 - ss(0, 2.0, c.t);
    PL.bus.position.z = -22 * arrive * arrive;
    PL.bus.userData.setDoor(ss(2.0, 2.35, c.t));
    const d = useSeat(C.driver, -0.82, 0.56, 0.3, Math.PI);
    PL.bus.updateMatrixWorld(true);
    const bz = PL.bus.position.z;
    reachWorld(d, 'L', V(-0.65, 1.02, -0.24 + bz), V(1, -1, 0)); reachWorld(d, 'R', V(-0.99, 1.02, -0.24 + bz), V(-1, -1, 0));
    for (const [L, x] of [[C.lady1, 0.58], [C.lady2, 1.0]]) useSeat(L, x, 0.55, 0.66, Math.PI);
    const h = use(C.hero, 0, 0, 0); PL.street.add(h.root);
    const w = walkPath(h, [[0, 2.7, 1.9], [2.35, 2.7, 1.9], [2.9, 1.75, 1.9], [3.35, 1.0, 1.9], [3.8, 0.5, 1.75]], c.t, 0);
    h.root.position.y = lerp(-0.15, 0, ss(2.95, 3.3, c.t));
    if (c.t < 2.35) h.root.rotation.y = -Math.PI / 2 - 0.3;
    scarf(h, c.T, w.moving);
    face(h, { smile: 0.8, blink: blinkAt(c.t, [1.0]) });
    cam([5.2, 1.45, -6.2], [1.0, 0.9, 1.4], 42, 0.4, c.k);
  } },
  '1.1': { pad: 0.5, f(c) {
    busScene(c, {});
    const h = heroAtFare(c);
    const pay = ss(0.25, 0.6, c.t) * (1 - ss(1.3, 1.7, c.t));
    if (pay > 0) { h.root.updateMatrixWorld(true); const rest = h.arms.R.hand.getWorldPosition(V(0, 0, 0)); reachWorld(h, 'R', rest.lerp(MACHINE, pay), V(-0.6, -1, -0.2)); }
    PL.bus.userData.screen.material.color.setHex(c.t > 0.65 && c.t < 1.3 ? 0x46e07a : 0x1d4d2c);
    face(h, { smile: 1, blink: blinkAt(c.t, [1.4]) });
    cam([0.8, 1.6, 2.75], [-0.45, 1.0, 0.75], 46, 0.15, c.k);
  } },
  '1.2': { pad: 0.6, f(c) {
    busScene(c, {});
    const h = heroAtFare(c);
    talk(c, h, { smile: 1 });
    cam([-0.3, 1.36, 0.3], [0.05, 1.13, 1.38], 40, 0.1, c.k);
  } },
  '1.3': { pad: 0.6, f(c) {
    const stop = c.t > PRE + 0.75;
    const d = busScene(c, { chew: !stop });
    face(d, { smile: 0, talk: stop ? 0 : 0.3 + 0.3 * Math.abs(Math.sin(c.T * 7.5)), wide: stop ? 0.5 : 0, brow: stop ? 0.6 : 0, blink: 0 });
    lookAt(d, V(FARE[0], 1.1, FARE[1]));
    heroAtFare(c);
    cam([0.12, 1.5, 0.82], [-0.8, 1.2, 0.3], 46, 0.1, c.k);
  } },
  '1.4': { pad: 0.9, f(c) {
    const turn = ss(0.4, 1.9, c.t);
    const d = busScene(c, { chew: false, ladiesTurn: turn });
    lookAt(d, V(FARE[0], 1.1, FARE[1]));
    const h = heroAtFare(c); face(h, { smile: 0.2, wide: 0.5, brow: 0.4 });
    cam([0.4, 1.6, 2.1], [0.8, 1.0, 0.66], 40, 0.2, c.k);
  } },
  '1.5': { pad: 0.5, f(c) {
    const d = busScene(c, { chew: false, ladiesTurn: 1 });
    lookAt(d, V(FARE[0], 1.1, FARE[1]));
    const h = heroAtFare(c, -0.28);
    tapLips(h, c.t, PRE + 0.55, 1); tapLips(h, c.t, PRE + 1.45, 1);
    if (c.t > PRE + 0.75 && c.t < PRE + 1.2) handToLips(h, 1);
    face(h, { smile: 0, wide: 0.6, brow: 0.6, blink: blinkAt(c.t, [0.15]) });
    cam([-0.12, 1.32, 0.2], [0.05, 1.16, 1.38], 42, 0.1, c.k);
  } },
  '1.6': { pad: 0.5, f(c) {
    const back = 1 - ss(0.0, 0.9, c.t);
    const d = busScene(c, { chew: c.t > PRE + 1.9, ladiesTurn: back });
    const bl = c.t > PRE + 0.4 && c.t < PRE + 0.8 ? Math.max(0, 1 - Math.abs(((c.t - PRE - 0.4) % 0.2) - 0.1) / 0.1) : 0;
    face(d, { smile: 0, blink: bl, talk: c.t > PRE + 1.35 && c.t < PRE + 1.8 ? 0.6 + 0.4 * Math.sin(c.t * 30) : 0 });
    lookAt(d, V(FARE[0], 1.1, FARE[1]));
    const h = heroAtFare(c); face(h, { smile: ss(0.8, 1.4, c.t) });
    cam([0.85, 1.65, 2.95], [-0.35, 1.05, 0.75], 42, 0.15, c.k);
  } },
  '1.7': { pad: 0.6, f(c) {
    PL.bus.userData.setDoor(0);
    const d = busScene(c, { drive: driveFrom(c.t - 0.3), driverToHero: 1 - ss(0, 0.5, c.t) });
    const h = use(C.hero, 0, 0, 0);
    const w = walkPath(h, [[0, FARE[0], FARE[1]], [0.3, FARE[0], FARE[1]], [1.0, 0.08, 1.9], [2.2, 0.22, 2.95]], c.t);
    if (c.t > 2.2) h.root.rotation.y = 0;
    if (c.t > 2.1) reachWorld(h, 'L', V(0.43, 1.22, 2.95), V(1, -0.5, -0.5));
    scarf(h, c.T, w.moving); face(h, { smile: 0.9, blink: blinkAt(c.t, [1.6]) });
    cam([0.05, 1.62, 6.8], [0.1, 0.95, 1.8], 48, 0.4, c.k);
  } },
  '1.8': { pad: 0.6, f(c) {
    busScene(c, { drive: 20 + c.t * 6 });
    const h = use(C.hero, 0.22, 0, 2.95, 0);
    reachWorld(h, 'L', V(0.43, 1.22, 2.95), V(1, -0.5, -0.5)); scarf(h, c.T, 0.2);
    const t0 = PRE + 0.9; noteDrop(h, c.t, t0);
    const fat = ss(t0 + 0.7, t0 + 0.9, c.t);
    pocketFat(h, fat * 0.2 + pulse(c.t, t0 + 0.85, 0.06) * 0.2);
    face(h, { smile: 0.5, wide: pulse(c.t, t0 + 0.9, 0.5) * 0.7 });
    h.root.updateMatrixWorld(true);
    const pk = h.pocketG.getWorldPosition(V(0, 0, 0));
    cam(pk.clone().add(V(-0.12, 0.16, 0.6)).toArray(), pk.clone().add(V(0, 0.05, 0)).toArray(), 34, 0.08, c.k);
  } },
  '1.9': { pad: 1.6, f(c) {
    busScene(c, { drive: 40 + c.t * 6 });
    const h = use(C.hero, 0.22, 0, 2.95, 0);
    reachWorld(h, 'L', V(0.43, 1.22, 2.95), V(1, -0.5, -0.5)); scarf(h, c.T, 0.2);
    pocketFat(h, 0.2);
    const pin = ss(0.1, 0.5, c.t);
    if (pin > 0) reach(h, 'R', V(-0.24, -0.02, 0.03).lerp(h.pocketG.position.clone().add(V(0, 0.01, 0.05)), pin), V(-1, 0, -0.4));
    face(h, { smile: 0.8, blink: blinkAt(c.t, [1.5]) });
    h.neck.rotation.x = -0.05;
    cam([0.22, 1.32, 5.3], [0.22, 1.16, 2.95], 40, 0.7, c.k);
  } },
};
