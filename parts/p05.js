// Part 5: Kip.
import { C, PL, props, show, use, useSeat, prop, hold, cam, camOn, camBetween, talk, tapLips, noteDrop, pocketFat, scarf, lookAt, lookAtCam, headPos, PRE, V, ss, lerp, pulse, face, reach, reachWorld, blinkAt, walkPath } from '../world.js';
import { kitchen, sitAt, handsOnTable, blink, pl } from './common.js';

export const KIP_FRIDGE = [-1.5, -0.6];
export const HERO_K = [-0.55, -0.7];
export const DRAW = V(-1.84, 1.0, -1.15);
// Kip by the fridge, holding his pencil
export function kipByFridge(c, { look = null, pencilUp = 0 } = {}) {
  const kip = use(C.kip, KIP_FRIDGE[0], 0, KIP_FRIDGE[1], 1.2);
  reach(kip, 'R', V(-0.12, 0.02, 0.12).lerp(V(-0.06, 0.18, 0.18), pencilUp), V(-1, -0.6, 0));
  if (look) lookAt(kip, look, 1, 1.2);
  return kip;
}
export function heroInKitchen(c, yaw = -1.75) {
  const h = use(C.hero, HERO_K[0], 0, HERO_K[1], yaw); scarf(h, c.T); pocketFat(h, 0.3);
  hold(props.bag, h, 'L', 0, 0, 0); props.bag.position.set(0, -0.32, 0);
  return h;
}

export default {
  '5.0': { pad: 0.3, f(c) {
    kitchen(c, { light: 'day', drawing: 'plain' });
    const kip = kipByFridge(c, { pencilUp: 0.3 }); face(kip, { smile: 0.9, blink: blink(c, [0.6]) }); lookAtCam(kip, 0.8);
    camOn(kip, { d: 1.3, yaw: 0.2, rise: 0.15, fov: 40, k: c.k });
  } },
  '5.1': { pad: 0.3, f(c) {
    kitchen(c, { light: 'day', drawing: 'plain', juice: false });
    const kip = sitAt(C.kip, 'kip'); kip.neck.rotation.x = 0.4;
    reach(kip, 'R', V(-0.04 + Math.sin(c.T * 5) * 0.05, 0.1, 0.27 + Math.cos(c.T * 7) * 0.03), V(-1, -0.6, 0));
    prop(props.kidDrawings[0], 0.2, 0.772, 0.15, -Math.PI / 2, 0, 0);
    face(kip, { smile: 0.8, blink: blink(c, [1.7]) });
    for (const [i, x, z] of [[1, -0.2, 0.4], [2, 0.6, 0.3], [3, 0.4, 0.75]]) prop(props.kidDrawings[i], x, 0.771, z, -Math.PI / 2, 0, i);
    cam([1.0, 1.4, -0.9], [0.2, 0.8, 0.0], 42, 0.2, c.k);
  } },
  '5.2': { pad: 0.3, f(c) {
    kitchen(c, { light: 'day', drawing: 'plain' });
    const kip = kipByFridge(c, { look: DRAW }); face(kip, { smile: 1 });
    cam([-0.6, 1.2, -0.1], [-1.75, 0.9, -1.05], 42, 0.2, c.k);
  } },
  '5.3': { pad: 0.4, f(c) {
    kitchen(c, { light: 'day', drawing: 'plain' });
    const kip = kipByFridge(c, { look: DRAW }); face(kip, { smile: 1 });
    // point at the rocket
    reachWorld(kip, 'L', DRAW.clone().add(V(0.12, -0.12, 0.1)), V(1, -0.5, 0));
    cam([-1.05, 1.02, -0.95], [-1.84, 0.98, -1.15], 40, 0.1, c.k);
  } },
  '5.4': { pad: 0.3, f(c) {
    kitchen(c, { light: 'day', drawing: 'plain' });
    const kip = kipByFridge(c, { pencilUp: 0.3 }); face(kip, { smile: 0.8, blink: blink(c, [1.1]) });
    const h = use(C.hero, 0, 0, 0); scarf(h, c.T); pocketFat(h, 0.3);
    walkPath(h, [[0, 1.2, 0.2], [1.6, HERO_K[0], HERO_K[1]]], c.t);
    hold(props.bag, h, 'L', 0, 0, 0); props.bag.position.set(0, -0.32, 0);
    lookAt(kip, headPos(h), ss(0.3, 0.9, c.t)); face(h, { smile: 0.5 });
    cam([1.6, 1.55, 1.8], [-0.7, 0.8, -0.5], 46, 0.2, c.k);
  } },
  '5.5': { pad: 0.3, f(c) {
    kitchen(c, { light: 'day', drawing: 'plain' });
    const h = heroInKitchen(c);
    const kip = kipByFridge(c, { look: headPos(h), pencilUp: 0.4 });
    talk(c, kip, { smile: 1, wide: 0.3 });
    cam([-0.55, 1.05, -1.15], headPos(kip).add(V(0, -0.05, 0)).toArray(), 42, 0.06, c.k);
  } },
  '5.6': { pad: 0.4, f(c) {
    kitchen(c, { light: 'day', drawing: 'plain' });
    const h = heroInKitchen(c);
    const kip = kipByFridge(c, { look: headPos(h) }); face(kip, { smile: 1 });
    lookAt(h, DRAW, 0.6); talk(c, h, { smile: 0.6 });
    camOn(h, { d: 1.5, yaw: -0.4, fov: 40, k: c.k });
  } },
  '5.7': { pad: 0.6, f(c) {
    kitchen(c, { light: 'day', drawing: 'plain' });
    const h = heroInKitchen(c);
    const kip = kipByFridge(c, { look: headPos(h) });
    face(kip, { smile: 0, frown: 0.7 + Math.sin(c.T * 40) * 0.15 * ss(0.4, 0.7, c.t), sad: 1, wide: 0.3 });
    kip.head.rotation.z = Math.sin(c.T * 30) * 0.01;
    camOn(kip, { d: 0.9, yaw: 0.5, rise: 0.15, fov: 40, down: 0.05, k: c.k });
  } },
  '5.8': { pad: 0.7, f(c) {
    kitchen(c, { light: 'day', drawing: 'plain' });
    const h = heroInKitchen(c);
    kipByFridge(c, { look: headPos(h) }); face(C.kip, { smile: 0, frown: 0.7, sad: 1 });
    tapLips(h, c.t, PRE + 0.12, 2, 0.3); noteDrop(h, c.t, PRE + 0.7);
    face(h, { smile: 0, wide: 0.5 });
    camOn(h, { d: 1.5, yaw: -0.4, fov: 40, k: c.k });
  } },
  '5.9': { pad: 0.3, f(c) {
    kitchen(c, { light: 'day', drawing: 'plain' });
    const h = heroInKitchen(c);
    const kip = kipByFridge(c, { look: headPos(h), pencilUp: 0.4 });
    talk(c, kip, { smile: 1, wide: 0.2 });
    camBetween(kip, h, { d: 2.0, yaw: 0.2, rise: 0.2, fov: 42, k: c.k });
  } },
  '5.10': { pad: 0.4, f(c) {
    kitchen(c, { light: 'day', drawing: 'plain' });
    const h = heroInKitchen(c, lerp(-1.75, 1.2, ss(0.7, 1.2, c.t)));
    const kip = kipByFridge(c, { look: headPos(h) }); face(kip, { smile: 0.4 });
    talk(c, h, { smile: 0.3 });
    camOn(h, { d: 1.6, yaw: -0.5, fov: 40, k: c.k });
  } },
  '5.11': { pad: 0.4, f(c) {
    const k = kitchen(c, { light: 'day', drawing: 'plain', doorOpen: ss(0.6, 1.0, c.t) * (1 - ss(1.6, 1.9, c.t)) });
    const kip = kipByFridge(c, {}); face(kip, { smile: 0, sad: 0.8 });
    const h = use(C.hero, 0, 0, 0); pocketFat(h, 0.3);
    const w = walkPath(h, [[0, HERO_K[0], HERO_K[1]], [1.3, 2.2, -0.9], [1.8, 3.2, -0.9]], c.t); scarf(h, c.T, w.moving);
    hold(props.bag, h, 'L', 0, 0, 0); props.bag.position.set(0, -0.32, 0);
    h.root.visible = c.t < 1.75;
    lookAt(kip, headPos(h), 1);
    cam([-1.2, 1.4, 1.9], [0.6, 0.9, -0.8], 48, 0.15, c.k);
  } },
  '5.12': { pad: 0.9, f(c) {
    kitchen(c, { light: 'day', drawing: 'plain' });
    const kip = kipByFridge(c, { pencilUp: 0.2 });
    face(kip, { smile: 0, sad: 1, frown: 0.4, blink: blink(c, [1.4]) });
    kip.neck.rotation.y = 0.5; kip.neck.rotation.x = 0.15;
    cam([0.9, 1.5, 1.5], [-1.4, 0.7, -0.7], 44, 0.35, c.k);
  } },
};
