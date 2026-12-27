// Part 2: before (flashback, pale brownish colours).
import { C, PL, props, show, use, useSeat, prop, hold, cam, camOn, talk, PRE, V, ss, lerp, pulse, face, reach, reachWorld, blinkAt, lookAt } from '../world.js';
import { FLASHBACK, bedroom, lieFaceDown, lieOnBack, laugh, handsOnTable, pl } from './common.js';

function party(c, { raise = 0, gpFace = 'happy' } = {}) {
  const b = show('birthday');
  pl.setSun(5, 10, 6, 0, 0, 0);
  c.over.push(FLASHBACK);
  const gp = useSeat(C.grandpa, -1.55, 0.48, 0, Math.PI / 2); handsOnTable(gp);
  const mom = useSeat(C.mom, -0.4, 0.48, -0.85, 0); handsOnTable(mom); C.mom.apron.visible = false;
  const kip = useSeat(C.kip, 0.4, 0.62, -0.85, 0); handsOnTable(kip);
  const h = use(C.hero, 1.05, 0, 0.75, -2.3);
  // glass in the right hand, raised
  hold(PL.birthday.userData.heroGlass, h, 'R', Math.PI, 0, 0); PL.birthday.userData.heroGlass.scale.setScalar(1.4); PL.birthday.userData.heroGlass.position.set(0, -0.03, 0.02);
  reach(h, 'R', V(-0.2, -0.05, 0.22).lerp(V(-0.3, 0.62, 0.22), raise), V(-1, -0.6, 0.3));
  lookAt(gp, headPos2(h)); lookAt(mom, headPos2(h), 0.8); lookAt(kip, headPos2(h), 0.8);
  lookAt(h, headPos2(gp), 0.8);
  if (gpFace === 'happy') face(gp, { smile: 1, blink: blinkAt(c.t, [1.1]) });
  return { b, gp, mom, kip, h };
}
const headPos2 = (P) => { P.root.updateMatrixWorld(true); return P.head.getWorldPosition(V(0, 0, 0)); };

export default {
  '2.0': { pad: 0.4, f(c) {
    const s = party(c, {});
    face(s.h, { smile: 0.6 }); face(s.mom, { smile: 0.8 }); face(s.kip, { smile: 0.9 });
    cam([2.4, 1.9, 2.6], [-0.3, 0.9, 0], 44, 0.3, c.k);
  } },
  '2.1': { pad: 0.3, f(c) {
    const s = party(c, { raise: ss(0.3, 1.0, c.t) });
    face(s.h, { smile: 1 }); face(s.mom, { smile: 0.8 }); face(s.kip, { smile: 0.9 });
    cam([1.9, 1.35, -1.2], [0.6, 1.0, 0.4], 42, 0.15, c.k);
  } },
  '2.2': { pad: 0.6, f(c) {
    const s = party(c, { raise: 1 });
    talk(c, s.h, { smile: 1 }); face(s.mom, { smile: 0.8 }); face(s.kip, { smile: 0.9 });
    camOn(s.h, { d: 1.7, yaw: 0.45, fov: 38, k: c.k });
  } },
  '2.3': { pad: 1.0, f(c) {
    const s = party(c, { raise: 1 - ss(0.6, 1.2, c.t) * 0.4, gpFace: 'sad' });
    face(s.gp, { smile: 0, frown: ss(0.1, 0.4, c.t), sad: 0.6, wide: 0.3 });
    face(s.mom, { smile: 0, wide: 0.8, brow: 0.8 }); face(s.kip, { smile: 0, wide: 0.6 });
    face(s.h, { smile: 0, wide: 0.6, brow: 0.6 });
    camOn(s.gp, { d: 1.5, yaw: -0.55, fov: 36, k: c.k });
  } },
  '2.4': { pad: 0.5, f(c) {
    bedroom(c, { light: 'night', clock: [10, 0] });
    c.over.push(FLASHBACK);
    PL.bedroom.userData.lamp.intensity = 1.2;
    const h = use(C.hero, 0, 0, 0);
    lieFaceDown(h, -1.45, 0.8, -0.2, Math.PI);
    reach(h, 'L', V(0.25, 0.4, 0.05), V(1, 0, -1)); reach(h, 'R', V(-0.25, 0.4, 0.05), V(-1, 0, -1));
    // kicking feet a little
    h.legs[0].knee.rotation.x = 0.6 + Math.sin(c.T * 5) * 0.4; h.legs[1].knee.rotation.x = 0.6 - Math.sin(c.T * 5) * 0.4;
    cam([0.4, 1.75, 0.9], [-1.4, 0.75, -0.8], 44, 0.2, c.k);
  } },
  '2.5': { pad: 0.9, f(c) {
    bedroom(c, { light: 'night', clock: [1, 55 + c.t * 2] });
    c.over.push(FLASHBACK);
    PL.bedroom.userData.lamp.intensity = 0.6;
    const h = use(C.hero, 0, 0, 0);
    lieOnBack(h, -1.45, 0.8, -0.15, 0);
    reach(h, 'L', V(0.2, 0.1, 0.05), V(1, 0, 0)); reach(h, 'R', V(-0.2, 0.1, 0.05), V(-1, 0, 0));
    face(h, { smile: 0, wide: 0.5, brow: 0.4, blink: blinkAt(c.t, [1.6]) });
    cam([-0.9, 1.9, -0.6], [-1.6, 0.9, -1.15], 40, 0.1, c.k);
  } },
};
