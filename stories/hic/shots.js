// Short: What if every hiccup rewound time by three seconds?
import { C, PL, show, use, useSeat, prop, hold, cam, camOn, talk, lookAt, headPos, PRE, V, ss, lerp, pulse, face, reach, reachWorld, blinkAt, walkPath } from '../../world.js';
import { kitchen, sitAt, handsOnTable, classroom, laugh, blink, pl } from '../../parts/common.js';
import { SP, rewindTint } from '../props.js';

// hiccup jolt: shoulders jump, eyes wide
function hic(P, t, t0) { const j = pulse(t, t0, 0.07); P.torso.position.y += j * 0.035; P.head.position.y += j * 0.02; return j; }
// breakfast with a glass that can tip (tip 0..1) and a puddle
function breakfast(c, { tip = 0, puddle = 0 } = {}) {
  const k = kitchen(c, { light: 'day', drawing: 'plain' });
  const h = sitAt(C.hero, 'hero');
  const kip = sitAt(C.kip, 'kip'); face(kip, { smile: 0.5, blink: blink(c, [1.4]) });
  k.userData.jug.visible = false;
  const g = k.userData.glass; g.position.set(0.35, 0.765, 0.8); g.rotation.set(0, 0, 0);
  g.rotation.x = -tip * 1.45; g.position.z = 0.8 - tip * 0.05; g.position.y = 0.765 + tip * 0.03;
  if (puddle > 0) { prop(SP.puddle, 0.35, 0.766, 0.55); SP.puddle.scale.set(puddle, 1, puddle); }
  return { k, h, kip, g };
}
const GL = V(0.35, 0.85, 0.8);
const tipAt = (t) => ss(PRE + 0.9, PRE + 1.15, t);
export default {
  '1.0': { pad: 0.4, f(c) { // hook: in class, a hiccup and a blue rewind tint
    const s = classroom(c, { lundAt: [-0.2, -2.9], lundYaw: 0 }); C.dani.setHair(false);
    const j = hic(s.hero, (c.t % 1.1), 0.55); face(s.hero, { smile: 0, wide: 0.4 + j * 0.6, brow: j });
    rewindTint(c, j);
    cam([0.62, 1.2, -0.55], headPos(s.hero).add(V(0, -0.08, 0)).toArray(), 44, 0.08, c.k);
  } },
  '1.1': { pad: 0.5, f(c) {
    const tip = tipAt(c.t); const s = breakfast(c, { tip, puddle: ss(PRE + 1.1, PRE + 1.4, c.t) });
    reachWorld(s.h, 'R', V(0.2, 0.86, 0.95).lerp(V(0.38, 0.86, 0.86), ss(PRE + 0.4, PRE + 0.95, c.t)), V(-1, -0.5, 0));
    face(s.h, { smile: 0.5 * (1 - tip), wide: tip * 0.9, brow: tip });
    face(s.kip, { smile: 0, wide: tip * 0.8 });
    cam([0.75, 1.3, 0.05], [0.3, 0.85, 0.95], 46, 0.1, c.k);
  } },
  '1.2': { pad: 0.4, f(c) {
    const s = breakfast(c, { tip: 1, puddle: 1 });
    const j = hic(s.h, c.t, PRE + 0.15); face(s.h, { smile: 0, wide: 0.5 + j * 0.5, brow: j });
    camOn(s.h, { d: 1.2, yaw: 0.5, fov: 40, k: c.k });
  } },
  '1.3': { pad: 0.5, f(c) { // rewind: everything runs backwards, blue tint
    const r = ss(PRE, PRE + 1.4, c.t); // 0 = spilled, 1 = upright again
    const s = breakfast(c, { tip: 1 - r, puddle: 1 - ss(PRE, PRE + 0.5, c.t) });
    reachWorld(s.h, 'R', V(0.38, 0.86, 0.86).lerp(V(0.2, 0.86, 0.95), r), V(-1, -0.5, 0));
    rewindTint(c, 1 - ss(PRE + 1.4, PRE + 1.8, c.t));
    face(s.h, { smile: ss(PRE + 1.4, PRE + 1.8, c.t), wide: 0.5 }); face(s.kip, { smile: 0.5, wide: 0.4 });
    cam([0.75, 1.3, 0.05], [0.3, 0.85, 0.95], 46, 0.1, c.k);
  } },
  '1.4': { pad: 0.3, f(c) {
    const s = classroom(c, { lundAt: [-0.2, -2.9], lundYaw: 0 }); C.dani.setHair(false);
    talk(c, s.lund, { smile: 0.6 }); lookAt(s.lund, headPos(s.hero), 1);
    face(s.hero, { smile: 0.5 });
    cam([1.6, 1.6, 1.8], [0.2, 1.1, -1.5], 46, 0.15, c.k);
  } },
  '1.5': { pad: 0.4, f(c) {
    const s = classroom(c, { lundAt: [-0.2, -2.9], lundYaw: 0 }); C.dani.setHair(false);
    talk(c, s.hero, { smile: 0.8 }); reach(s.hero, 'R', V(-0.15, 0.55, 0.1), V(-1, 0, 0));
    lookAt(s.lund, headPos(s.hero), 1); face(s.lund, { smile: 0, frown: ss(PRE + 0.6, PRE + 0.9, c.t), brow: -0.4 });
    cam([0.62, 1.2, -0.55], headPos(s.hero).add(V(0, -0.08, 0)).toArray(), 44, 0.08, c.k);
  } },
  '1.6': { pad: 0.4, f(c) {
    const s = classroom(c, { lundAt: [-0.2, -2.9], lundYaw: 0 }); C.dani.setHair(false);
    const j = hic(s.hero, c.t, PRE + 0.12); face(s.hero, { smile: 0, wide: 0.4 + j * 0.6, brow: j });
    rewindTint(c, ss(PRE + 0.15, PRE + 0.3, c.t)); face(s.lund, { smile: 0, frown: 0.6 });
    cam([0.62, 1.2, -0.55], headPos(s.hero).add(V(0, -0.08, 0)).toArray(), 44, 0.08, c.k);
  } },
  '1.7': { pad: 0.5, f(c) {
    const s = classroom(c, { lundAt: [-0.2, -2.9], lundYaw: 0 }); C.dani.setHair(false);
    rewindTint(c, 1 - ss(0, 0.3, c.t));
    if (c.t < PRE + 0.9) { talk(c, s.hero, { smile: 1 }); reach(s.hero, 'R', V(-0.15, 0.55, 0.1), V(-1, 0, 0)); } else face(s.hero, { smile: 1 });
    lookAt(s.lund, headPos(s.hero), 1); face(s.lund, { smile: ss(PRE + 0.8, PRE + 1.1, c.t) });
    cam([1.6, 1.6, 1.8], [0.2, 1.1, -1.5], 46, 0.15, c.k);
  } },
  '1.8': { pad: 0.3, f(c) {
    const s = classroom(c, { lundAt: [-0.2, -2.9], lundYaw: 0 }); C.dani.setHair(false);
    const j = hic(s.hero, c.t % 0.8, 0.4); face(s.hero, { smile: 0, wide: 0.6, brow: 0.3 + j * 0.5 });
    lookAt(s.dani, headPos(s.hero), 0.8); face(s.dani, { smile: 0, wide: 0.5 });
    camOn(s.hero, { d: 1.3, yaw: 0.4, fov: 40, k: c.k });
  } },
  '1.9': { pad: 0.4, f(c) { // three hiccups, three flickers of blue
    const s = classroom(c, { lundAt: [-0.2, -2.9], lundYaw: 0 }); C.dani.setHair(false);
    let j = 0; for (const t0 of [PRE + 0.1, PRE + 0.75, PRE + 1.4]) { j = Math.max(j, hic(s.hero, c.t, t0)); rewindTint(c, pulse(c.t, t0 + 0.1, 0.12)); }
    face(s.hero, { smile: 0, wide: 0.6 + j * 0.4, brow: 0.3 + j * 0.6, sad: 0.3 });
    camOn(s.hero, { d: 1.1, yaw: 0.2, fov: 40, k: c.k });
  } },
  '1.10': { pad: 0.5, f(c) { // up, down, up, down: the same sit, over and over
    const s = classroom(c, { lundAt: [-0.2, -2.9], lundYaw: 0 }); C.dani.setHair(false);
    const ph = (c.t * 1.6) % 1; const up = ph < 0.5 ? ss(0, 0.5, ph) : 1 - ss(0.5, 1, ph);
    s.hero.root.position.y += up * 0.28; s.hero.torso.rotation.x = 0.25 * up;
    for (const L of s.hero.legs) { L.hip.rotation.x = -Math.PI / 2 * (1 - up * 0.7); L.knee.rotation.x = Math.PI / 2 * (1 - up * 0.7); }
    rewindTint(c, ph < 0.5 ? 0.8 : 0);
    face(s.hero, { smile: 0, sad: 0.6, frown: 0.4 }); laugh(s.dani, c, 0.6);
    camOn(s.hero, { d: 2.0, yaw: 0.35, fov: 44, down: 0.25, k: c.k });
  } },
  '1.11': { pad: 0.3, f(c) {
    const s = breakfast(c);
    const kip = use(C.kip, 0, 0, 0); walkPath(kip, [[0, 1.2, 2.3], [PRE + 1.8, 0.45, 1.6]], c.t);
    face(kip, { smile: 1, brow: 0.8 }); reach(kip, 'L', V(0.12, 0.35, 0.1), V(1, 0, 0)); reach(kip, 'R', V(-0.12, 0.35, 0.1), V(-1, 0, 0));
    C.kip.root.visible = true;
    const j = hic(s.h, c.t % 1.0, 0.5); face(s.h, { smile: 0, sad: 0.5, wide: j * 0.6 });
    cam([1.8, 1.3, 2.4], [0.3, 0.8, 1.2], 44, 0.1, c.k);
  } },
  '1.12': { pad: 0.4, f(c) {
    const s = breakfast(c);
    const kip = use(C.kip, 0.45, 0, 1.6, Math.PI + 0.3);
    reach(kip, 'L', V(0.18, 0.55, 0.15), V(1, 0, 0)); reach(kip, 'R', V(-0.18, 0.55, 0.15), V(-1, 0, 0));
    talk(c, kip, { smile: 0.6, brow: 1, wide: 0.3 }, 6);
    const jump = ss(PRE + 0.15, PRE + 0.3, c.t) * (1 - ss(PRE + 0.6, PRE + 0.9, c.t));
    s.h.root.position.y += jump * 0.2; face(s.h, { smile: 0, wide: jump, brow: jump });
    cam([1.5, 1.25, 0.5], [0.3, 0.85, 1.3], 44, 0.1, c.k);
  } },
  '1.13': { pad: 0.5, f(c) {
    const s = breakfast(c); face(s.h, { smile: 0.2, wide: 0.6, brow: 0.5, blink: blinkAt(c.t, [PRE + 0.7]) });
    s.h.neck.rotation.x = -0.05; laugh(s.kip, c, 0.4);
    camOn(s.h, { d: 1.15, yaw: 0.5, fov: 40, k: c.k });
  } },
  '1.14': { pad: 1.3, f(c) { // the juice goes flying, and stays down
    const tip = ss(PRE + 0.1, PRE + 0.35, c.t);
    const s = breakfast(c, { tip, puddle: ss(PRE + 0.3, PRE + 0.6, c.t) * 1.4 });
    reachWorld(s.h, 'R', V(0.2, 0.86, 0.95).lerp(V(0.4, 0.86, 0.86), ss(PRE, PRE + 0.15, c.t)), V(-1, -0.5, 0));
    const done = ss(PRE + 1.6, PRE + 2.1, c.t);
    face(s.h, { smile: 0, wide: 0.6 * (1 - done), sad: done * 0.4 }); laugh(s.kip, c, ss(PRE + 0.8, PRE + 1.2, c.t));
    cam([0.75, 1.3, 0.05], [0.3, 0.85, 0.95], 46, 0.1, c.k);
  } },
};
