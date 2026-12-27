// Part 12: Kip rides the bus with you now.
import { C, PL, props, use, prop, cam, camOn, camBetween, talk, handToLips, pocketFat, scarf, lookAt, headPos, PRE,
  V, ss, lerp, face, reach, reachWorld, blinkAt } from '../world.js';
import { busScene, FARE, laugh, blink } from './common.js';

const KIP = [0.3, 1.05];
function ride(c, { drive = 40, ladiesTurn = 0, driverToHero = 0, kipLean = 0 } = {}) {
  const d = busScene(c, { drive: drive + c.t * 6, ladiesTurn, driverToHero, chew: false, look: FARE });
  const h = use(C.hero, FARE[0] + 0.1, 0, FARE[1] + 0.15, -2.4); scarf(h, c.T, 0.2); pocketFat(h, 0.1);
  const kip = use(C.kip, KIP[0], 0, KIP[1], -2.2 + 0.0 * kipLean);
  kip.torso.rotation.x = 0.2 * kipLean;
  return { d, h, kip };
}

export default {
  '12.0': { pad: 0.4, f(c) {
    const s = ride(c); face(s.kip, { smile: 1 }); face(s.h, { smile: 0.8 }); lookAt(s.kip, headPos(s.h), 0.5);
    cam([0.9, 1.5, 2.9], [0.0, 1.0, 1.0], 46, 0.2, c.k);
  } },
  '12.1': { pad: 0.4, f(c) {
    const lean = ss(PRE, PRE + 0.5, c.t);
    const s = ride(c, { kipLean: lean, driverToHero: 0.3 * lean });
    const dh = headPos(s.d);
    const m = headPos(s.kip).add(V(-0.06, -0.05, -0.08));
    reachWorld(s.kip, 'R', m.clone().add(V(0.04, 0, 0.0)), V(-1, 0.2, 0)); reachWorld(s.kip, 'L', m.clone().add(V(-0.04, 0.02, -0.05)), V(1, 0.2, 0));
    lookAt(s.kip, dh, lean); face(s.kip, { smile: 0.7, talk: c.t > PRE + 0.5 ? 0.25 * Math.abs(Math.sin(c.T * 10)) : 0 });
    face(s.h, { smile: 0.2, brow: 0.4 });
    cam([-0.2, 1.35, -0.3], [0.1, 0.95, 1.0], 46, 0.12, c.k);
  } },
  '12.2': { pad: 0.5, f(c) {
    const s = ride(c, { driverToHero: ss(PRE, PRE + 0.6, c.t) });
    lookAt(s.d, headPos(s.h), 0.8); face(s.d, { smile: 0, brow: 0.5, blink: blink(c, [0.9]) });
    face(s.kip, { smile: 1 });
    cam([-0.25, 1.4, 0.95], headPos(s.d).toArray(), 40, 0.1, c.k);
  } },
  '12.3': { pad: 0.6, f(c) {
    const s = ride(c, { driverToHero: 1 });
    lookAt(s.d, headPos(s.h), 0.8); talk(c, s.d, { smile: 1 });
    cam([-0.25, 1.4, 0.95], headPos(s.d).toArray(), 40, 0.1, c.k);
  } },
  '12.4': { pad: 0.5, f(c) {
    const s = ride(c, { ladiesTurn: ss(PRE, PRE + 0.8, c.t) });
    face(s.kip, { smile: 1 });
    cam([-0.05, 1.42, 1.0], [0.8, 1.0, 0.66], 48, 0.12, c.k);
  } },
  '12.5': { pad: 0.5, f(c) {
    const s = ride(c, { ladiesTurn: 1 });
    handToLips(s.h, ss(PRE, PRE + 1.0, c.t), 'R', 0.04);
    face(s.h, { smile: 0.8 });
    camOn(s.h, { d: 1.3, yaw: 0.45, fov: 40, k: c.k });
  } },
  '12.6': { pad: 3.0, f(c) {
    const s = ride(c, { ladiesTurn: 1 });
    handToLips(s.h, 1, 'R', 0.04);
    face(s.h, { smile: 1, blink: blink(c, [1.3]) }); face(s.kip, { smile: 1 });
    camOn(s.h, { d: 1.2 + 0.4 * ss(1.0, c.d, c.t), yaw: 0.45, rise: 0.1, fov: 40, k: c.k });
  } },
};
