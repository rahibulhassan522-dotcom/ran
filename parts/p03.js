// Part 3: the rule (back on the bus).
import { C, PL, props, use, prop, hold, cam, camOn, talk, tapLips, handToLips, noteDrop, pocketFat, scarf, lookAt, lookAtCam, headPos, PRE, V, ss, lerp, pulse, face, reach, reachWorld, blinkAt } from '../world.js';
import { busScene, heroAtPole, POLE } from './common.js';

const drive = (c) => 80 + c.T * 6;
function base(c, o = {}) {
  busScene(c, { drive: drive(c), driverToHero: 0, look: POLE, ...o });
  const h = heroAtPole(c); pocketFat(h, 0.2);
  return h;
}
// right hand holding something in front of the chest (k = how far up)
function noteFront(h, k = 1, open = 0, scale = 1) {
  h.root.updateMatrixWorld(true);
  const p = h.torso.localToWorld(V(0, 0.27, 0.3));
  const n = open > 0.5 ? props.openNote : props.note;
  prop(n, ...h.root.parent.worldToLocal(p.clone()).toArray(), -0.35, h.root.rotation.y, 0);
  n.scale.setScalar((open > 0.5 ? 1.25 : 1.6 * (1 + open)) * scale);
  if (k < 1) n.visible = false;
  reach(h, 'R', V(-0.22, -0.02, 0.04).lerp(V(-0.08, 0.25, 0.3), k), V(-1, -0.6, 0));
  if (open > 0.5) reach(h, 'L', V(0.08, 0.25, 0.3), V(1, -0.6, 0));
  return n;
}
function handUp(h, k = 1, y = 0.25) { reach(h, 'R', V(-0.22, -0.02, 0.04).lerp(V(-0.05, y, 0.3), k), V(-1, -0.6, 0)); }

export default {
  '3.0': { pad: 0.3, f(c) {
    const h = base(c); face(h, { smile: 0.8, blink: blinkAt(c.t, [0.8]) }); lookAtCam(h, 0.8);
    cam([0.22, 1.35, 5.0], [0.22, 1.12, 2.95], 42, 0.3, c.k);
  } },
  '3.1': { pad: 0.4, f(c) {
    const h = base(c);
    tapLips(h, c.t, PRE + 0.35, 2, 0.3);
    face(h, { smile: 0.3, blink: 0 });
    camOn(h, { d: 1.0, yaw: 0.3, down: 0.12, fov: 40, k: c.k });
  } },
  '3.2': { pad: 0.3, f(c) {
    const h = base(c); face(h, { smile: 0.7 });
    cam([0.6, 1.7, 4.6], [-0.1, 1.0, 1.0], 46, 0.3, c.k);
  } },
  '3.3': { pad: 0.4, f(c) {
    const h = base(c);
    // one finger up: hand raised beside the face
    reach(h, 'R', V(-0.22, -0.02, 0.04).lerp(V(-0.22, 0.42, 0.18), ss(0.1, 0.4, c.t)), V(-1, -0.6, 0.2));
    face(h, { smile: 0.4, brow: 0.3 }); lookAtCam(h, 0.7);
    camOn(h, { d: 1.7, yaw: 0.1, fov: 38, k: c.k });
  } },
  '3.4': { pad: 0.3, f(c) {
    const h = base(c);
    face(h, { smile: 0, wide: 0.3, brow: 0.3 });
    h.neck.rotation.x = 0.45 * ss(0.2, 0.6, c.t);
    camOn(h, { d: 1.0, yaw: 0.3, down: 0.15, fov: 40, k: c.k });
  } },
  '3.5': { pad: 0.4, f(c) {
    const h = base(c);
    const k = ss(0.15, 0.6, c.t);
    reach(h, 'R', V(-0.24, -0.02, 0.03).lerp(h.pocketG.position.clone().add(V(0, 0.01, 0.05)), k), V(-1, 0, -0.4));
    h.root.updateMatrixWorld(true);
    const pk = h.pocketG.getWorldPosition(V(0, 0, 0));
    cam(pk.clone().add(V(-0.15, 0.2, 0.62)).toArray(), pk.clone().add(V(0, 0.06, 0)).toArray(), 36, 0.06, c.k);
  } },
  '3.6': { pad: 0.4, f(c) {
    const h = base(c);
    noteFront(h, ss(0.0, 0.4, c.t) > 0.9 ? 1 : ss(0.0, 0.4, c.t), 0);
    face(h, { smile: 0.2, wide: 0.4 }); h.neck.rotation.x = 0.25;
    camOn(h, { d: 1.0, yaw: 0.3, fov: 40, down: 0.22, k: c.k });
  } },
  '3.7': { pad: 0.4, f(c) {
    const h = base(c);
    noteFront(h, 1, ss(0.1, 0.45, c.t));
    face(h, { smile: 0.2, wide: 0.4 }); h.neck.rotation.x = 0.25;
    camOn(h, { d: 1.0, yaw: 0.3, fov: 40, down: 0.22, k: c.k });
  } },
  '3.8': { pad: 0.6, f(c) {
    const h = base(c);
    noteFront(h, 1, 1);
    const shock = ss(PRE + 0.1, PRE + 0.4, c.t);
    face(h, { smile: 0, wide: shock, brow: shock, talk: 0 });
    h.neck.rotation.x = 0.25 - 0.15 * shock;
    // the note "speaks": it trembles a little while the voice plays
    props.openNote.rotation.z += Math.sin(c.T * 40) * 0.04 * (c.t > PRE && c.t < PRE + 1.4 ? 1 : 0);
    camOn(h, { d: 0.95, yaw: -0.2, fov: 40, down: 0.2, k: c.k });
  } },
  '3.9': { pad: 0.5, f(c) {
    const turn = ss(0.2, 1.3, c.t);
    busScene(c, { drive: drive(c), driverToHero: 0, look: POLE, ladiesTurn: turn });
    const h = heroAtPole(c); pocketFat(h, 0.2);
    noteFront(h, 1, 1);
    face(h, { smile: 0, wide: 1, brow: 1 });
    cam([0.15, 1.55, 2.3], [0.8, 1.0, 0.66], 44, 0.15, c.k);
  } },
  '3.10': { pad: 0.6, f(c) {
    busScene(c, { drive: drive(c), driverToHero: 0, look: POLE, ladiesTurn: 1 - ss(0.9, 1.6, c.t) });
    const h = heroAtPole(c);
    const fold = ss(0.1, 0.35, c.t), stuff = ss(0.45, 0.8, c.t);
    if (stuff < 0.5) {
      if (fold < 0.5) noteFront(h, 1, 1, 1 - fold);
      else { handUp(h, 1 - stuff * 1.5); hold(props.note, h, 'R', 0.3, 0, 0); props.note.scale.setScalar(1.4); }
    } else reach(h, 'R', V(-0.24, -0.02, 0.03).lerp(h.pocketG.position.clone().add(V(0, 0.01, 0.05)), (stuff - 0.5) * 2), V(-1, 0, -0.4));
    pocketFat(h, 0.2);
    face(h, { smile: ss(1.0, 1.4, c.t) * 0.6, wide: 0.6 - ss(1.0, 1.4, c.t) * 0.6 });
    camOn(h, { d: 1.0, yaw: 0.3, down: 0.15, fov: 40, k: c.k });
  } },
};
