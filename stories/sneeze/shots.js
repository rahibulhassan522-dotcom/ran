// Short: What if every sneeze swapped you with the nearest person?
import { C, PL, props, show, use, useSeat, prop, hold, cam, camOn, camBetween, talk, lookAt, headPos, PRE, V, ss, lerp, pulse, face, reach, reachWorld, blinkAt, SEATS } from '../../world.js';
import { classroom, bedroom, handsOnTable, laugh, blink, pl } from '../../parts/common.js';
import { busScene, heroAtFare, FARE } from '../../parts/p01.js';
import { SP, flash } from '../props.js';
import { floorSit } from '../../parts/p08.js';

const T0 = PRE + 0.4; // the sneeze (and the swap) inside an "Achoo!" line
// build-up (head back, eyes shut) then the snap forward
function sneeze(P, t, t0 = T0) {
  const up = ss(t0 - 0.55, t0 - 0.05, t) * (1 - ss(t0 - 0.05, t0 + 0.02, t)); const snap = pulse(t, t0 + 0.05, 0.08);
  P.neck.rotation.x += -0.35 * up + 0.4 * snap; P.torso.rotation.x += -0.12 * up + 0.2 * snap;
  face(P, { smile: 0, blink: up > 0.2 || snap > 0.3 ? 1 : 0, talk: up * 0.5 + snap, brow: up * 0.8 });
}
// bus: before / after the swap
function busBefore(c) { const d = busScene(c, { drive: 6 + c.T * 3, chew: false }); const h = heroAtFare(c); hold(props.bag, h, 'R', 0, 0, 0); props.bag.scale.setScalar(0.8); return { d, h }; }
function busAfter(c) {
  const d0 = busScene(c, { drive: 6 + c.T * 3, chew: false, driverToHero: 0 });
  // the hero takes the driver's seat, the driver stands at the fare machine with the bag
  const h = useSeat(C.hero, -0.82, 0.62, 0.3, Math.PI); reachWorld(h, 'L', V(-0.65, 1.02, -0.24), V(1, -1, 0)); reachWorld(h, 'R', V(-0.99, 1.02, -0.24), V(-1, -1, 0));
  const d = use(C.driver, FARE[0], 0, FARE[1], -2.6); hold(props.bag, d, 'R', 0, 0, 0); props.bag.scale.setScalar(0.8);
  return { d, h };
}
function classBefore(c) { const s = classroom(c, { lundAt: [-0.2, -2.9], lundYaw: 0 }); C.dani.setHair(false); return s; }
function classAfter(c) {
  const s = classroom(c, { showLund: false }); C.dani.setHair(false);
  const h = use(C.hero, 0.35, 0, -2.3, 0.25); const l = useSeat(C.lund, SEATS[12][0], 0.42, SEATS[12][1], Math.PI); handsOnTable(l);
  return { ...s, hero: h, lund: l };
}
function bakeryScene(c, swapped) {
  show('bakery'); pl.setLight('day'); pl.setSun(4, 10, 8, 0, 0, 0);
  const A = swapped ? C.hero : C.baker, B = swapped ? C.baker : C.hero;
  const back = use(A, 0.1, 0, -1.2, 0); if (swapped) back.root.position.y += 0.22;
  const front = use(B, 0.3, 0, 0.45, Math.PI);
  return { bk: swapped ? front : back, h: swapped ? back : front };
}
function bedtime(c, swapped) {
  const b = bedroom(c, { light: 'night', box: 0 }); b.userData.lamp.intensity = 2.8;
  const sitter = swapped ? C.kipPJ : C.hero, stander = swapped ? C.hero : C.kipPJ;
  const s = floorSit(sitter, 0.25, 0.25, 0.2);
  prop(SP.paper, 0.32, 0.012, 0.62, 0, 0.2, 0); reachWorld(s, 'L', V(0.42, 0.06, 0.58), V(1, -0.5, 0)); reachWorld(s, 'R', V(0.22, 0.06, 0.6), V(-1, -0.5, 0));
  const st = use(stander, 0.85, 0, 0.35, -0.5);
  hold(SP.teddy, st, 'R', 0, 0, 0); SP.teddy.scale.setScalar(1.1);
  reach(st, 'R', V(-0.05, stander === C.hero ? 0.32 : 0.2, 0.18), V(-1, -0.5, 0));
  return { sit: s, st };
}
const BEDCAM = (c) => cam([0.6, 1.25, 2.1], [0.5, 0.45, 0.3], 46, 0.12, c.k);

export default {
  '1.0': { pad: 0.4, f(c) { // hook: a sneeze and a flash in the classroom
    const t0 = 1.6; const after = c.t > t0;
    const s = after ? classAfter(c) : classBefore(c);
    if (!after) sneeze(s.hero, c.t, t0); else { face(s.hero, { smile: 0, wide: 0.8, brow: 0.8 }); face(s.lund, { smile: 0, wide: 0.8, brow: 0.8 }); }
    flash(c, t0);
    cam([1.05, 1.4, -1.0], [0.55, 1.05, 0.3], 50, 0.1, c.k);
  } },
  '1.1': { pad: 0.3, f(c) {
    const s = busBefore(c); const tick = Math.sin(c.T * 9) * 0.04;
    face(s.h, { smile: 0, brow: 0.5, wide: 0.2, blink: blink(c, [1.0]) }); s.h.neck.rotation.x = -0.1 + tick;
    reach(s.h, 'L', V(0.05, 0.62, 0.18), V(1, -0.5, 0));
    camOn(s.h, { d: 1.1, yaw: 0.6, fov: 40, k: c.k });
  } },
  '1.2': { pad: 0.5, f(c) {
    const after = c.t > T0; const s = after ? busAfter(c) : busBefore(c);
    if (!after) sneeze(s.h, c.t); else { face(s.h, { smile: 0, wide: 0.9, brow: 0.9 }); face(s.d, { smile: 0, wide: 0.9, brow: 0.9 }); }
    flash(c, T0);
    cam([-0.25, 1.55, -0.75], [-0.5, 1.05, 1.0], 52, 0.1, c.k);
  } },
  '1.3': { pad: 0.4, f(c) {
    const s = busAfter(c);
    face(s.h, { smile: 0.4 + 0.4 * ss(PRE + 1.0, PRE + 1.6, c.t), wide: 0.6 }); face(s.d, { smile: 0, wide: 0.7, brow: 0.8, talk: 0.3 });
    lookAt(s.d, headPos(s.h), 0.7);
    cam([-0.25, 1.55, -0.75], [-0.5, 1.05, 1.0], 52, 0.1, c.k);
  } },
  '1.4': { pad: 0.5, f(c) {
    const after = c.t > T0; const s = after ? busBefore(c) : busAfter(c);
    if (!after) sneeze(s.h, c.t); else { face(s.h, { smile: 0.6, wide: 0.4 }); face(s.d, { smile: 0, frown: 0.5 }); }
    flash(c, T0);
    cam([-0.25, 1.55, -0.75], [-0.5, 1.05, 1.0], 52, 0.1, c.k);
  } },
  '1.5': { pad: 0.3, f(c) {
    const s = classBefore(c);
    talk(c, s.lund, { smile: 0.5 }); reachWorld(s.lund, 'R', V(-0.5, 1.6, -3.35), V(-1, -0.3, 0));
    face(s.hero, { smile: 0, brow: 0.5 }); s.hero.neck.rotation.x = -0.1 + Math.sin(c.T * 9) * 0.04;
    cam([0.62, 1.2, -0.55], headPos(s.hero).add(V(0, -0.08, 0)).toArray(), 44, 0.08, c.k);
  } },
  '1.6': { pad: 0.5, f(c) {
    const after = c.t > T0; const s = after ? classAfter(c) : classBefore(c);
    if (!after) sneeze(s.hero, c.t); else { face(s.hero, { smile: 0, wide: 0.9, brow: 0.9 }); face(s.lund, { smile: 0, wide: 0.9, brow: 0.9 }); }
    flash(c, T0);
    cam([1.05, 1.4, -1.0], [0.55, 1.05, 0.3], 50, 0.1, c.k);
  } },
  '1.7': { pad: 0.4, f(c) {
    const s = classAfter(c);
    face(s.lund, { smile: 0, wide: 0.6, brow: 0.6, blink: blink(c, [1.6]) }); face(s.hero, { smile: 0.3, wide: 0.6 });
    laugh(s.dani, c, 0.7); lookAt(s.dani, headPos(s.lund), 0.8);
    camOn(s.lund, { d: 1.6, yaw: 0.5, fov: 44, k: c.k });
  } },
  '1.8': { pad: 0.5, f(c) {
    const s = classAfter(c);
    reach(s.lund, 'R', V(-0.12, 0.25, 0.25).lerp(V(-0.12, 0.95, 0.05), ss(PRE + 0.2, PRE + 0.7, c.t)), V(-1, 0, 0));
    face(s.lund, { smile: 0.8 }); face(s.hero, { smile: 0, wide: 0.6, brow: 0.6 }); lookAt(s.hero, headPos(s.lund), 1);
    cam([-0.5, 1.6, -2.4], [0.6, 1.0, 0.4], 46, 0.1, c.k);
  } },
  '1.9': { pad: 0.3, f(c) {
    const s = bakeryScene(c, false); face(s.bk, { smile: 0.8 });
    face(s.h, { smile: 0, brow: 0.5 }); s.h.neck.rotation.x = -0.1 + Math.sin(c.T * 9) * 0.04;
    c.over.push({ c: 0xffffff, a: 0.08 });
    camBetween(s.h, s.bk, { d: 2.2, yaw: 0.2, fov: 46, k: c.k });
  } },
  '1.10': { pad: 0.5, f(c) {
    const after = c.t > T0; const s = bakeryScene(c, after);
    if (!after) sneeze(s.h, c.t); else { face(s.h, { smile: 0, wide: 0.9, brow: 0.9 }); face(s.bk, { smile: 0, wide: 0.9, brow: 0.9 }); }
    flash(c, T0);
    camBetween(s.h, s.bk, { d: 2.2, yaw: 0.2, fov: 46, k: c.k });
  } },
  '1.11': { pad: 0.5, f(c) {
    const s = bakeryScene(c, true);
    const k = ss(PRE + 1.6, PRE + 2.4, c.t), from = V(0.1, 1.05, -0.8), to = V(0.28, 1.0, 0.12);
    const p = from.clone().lerp(to, k); prop(PL.bakery.userData.loaf, p.x, p.y, p.z, 0, 0.4, 0);
    reachWorld(s.h, 'R', p.clone().add(V(-0.12, 0, -0.03)), V(-1, -0.5, 0)); reachWorld(s.h, 'L', p.clone().add(V(0.12, 0, -0.03)), V(1, -0.5, 0));
    face(s.h, { smile: 1 }); face(s.bk, { smile: 0.3, wide: 0.5, brow: 0.6 });
    camBetween(s.h, s.bk, { d: 2.2, yaw: -0.25, fov: 46, k: c.k });
  } },
  '1.12': { pad: 0.4, f(c) {
    const after = c.t > PRE + 1.7; const s = bedtime(c, after);
    if (!after) { sneeze(s.sit, c.t, PRE + 1.7); face(s.st, { smile: 0.6 }); } else { face(s.sit, { smile: 0, wide: 0.8 }); face(s.st, { smile: 0, wide: 0.8 }); }
    flash(c, PRE + 1.7);
    BEDCAM(c);
  } },
  '1.13': { pad: 1.4, f(c) {
    const s = bedtime(c, true);
    face(s.sit, { smile: 0, frown: 0.5, sad: 0.4 }); s.sit.neck.rotation.x = 0.35;
    face(s.st, { smile: ss(PRE + 1.8, PRE + 2.4, c.t), blink: blink(c, [1.2]) });
    BEDCAM(c);
  } },
};
