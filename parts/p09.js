// Part 9: the show.
import { C, PL, KIDS, ADULTS, props, show, use, useSeat, prop, hold, cam, camOn, camBetween, talk, handToLips, pocketFat, lookAt, headPos, PRE,
  V, ss, lerp, pulse, face, reach, reachWorld, blinkAt } from '../world.js';
import { hall, laugh, blink, handsOnTable, pl } from './common.js';
import { hallSeat } from '../places.js';

const FRONT = [[0, 4], [0, 5], [0, 6], [0, 7], [0, 8], [0, 9], [1, 4], [1, 5], [1, 6], [1, 7], [1, 8], [1, 9]];
function audienceSeat(P, r, i) { const [x, z] = hallSeat(r, i); const p = useSeat(P, x, 0.47, z - 0.02, Math.PI); handsOnTable(p); reach(p, 'L', V(0.1, 0.05, 0.25), V(1, -0.5, 0)); reach(p, 'R', V(-0.1, 0.05, 0.25), V(-1, -0.5, 0)); return p; }
let foldTex = null;
function night(c, { screen = false, giggle = 0, kipDown = 0, kipUp = 0, card = true } = {}) {
  if (!foldTex) foldTex = pl.rocketTex('foldedmoon');
  const h = hall(c, { show: true, screen: screen ? foldTex : null });
  const hero = use(C.hero, 0, 0.8, -5.75, 0); hero.root.position.y = 0.8; pocketFat(hero, 0.95);
  if (card) { hold(props.card, hero, 'L', -1.2, 0, 0); props.card.scale.setScalar(1.3); reach(hero, 'L', V(0.12, 0.22, 0.25), V(1, -0.6, 0)); }
  const kids = FRONT.map(([r, i], n) => {
    const P = n < 8 ? KIDS[n + 4] : ADULTS[n - 8];
    const p = audienceSeat(P, r, i); lookAt(p, headPos(hero), 0.7);
    face(p, { smile: 0.3, blink: blinkAt(c.t, [0.4 + n * 0.37]) });
    return p;
  });
  if (giggle > 0) {
    laugh(kids[2], c, giggle); kids[2].torso.rotation.z = Math.sin(c.T * 12) * 0.04 * giggle;
    if (giggle > 1) { laugh(kids[4], c, 0.8); laugh(kids[7], c, 0.7); laugh(kids[1], c, 0.6); }
  }
  h.userData.lights.forEach((p) => { p.intensity = p.position.z > 0 ? 1.3 : 0.7; });
  for (const ch of h.userData.crowd.children) ch.visible = !(Math.abs(ch.position.x - 3.4) < 1.3 && Math.abs(ch.position.z - 4.9) < 0.3);
  const mom = audienceSeat(C.mom, 9, 10); lookAt(mom, headPos(hero), 0.8); face(mom, { smile: 0.4 });
  const kip = audienceSeat(C.kip, 9, 11);
  const down = kipDown * (1 - kipUp);
  kip.root.position.y -= 0.14 * down; kip.root.position.z -= 0.15 * down; kip.torso.rotation.x = -0.35 * down;
  face(kip, { smile: kipUp * 0.8, sad: (1 - kipUp) * 0.6, wide: kipUp * 0.5 });
  return { h, hero, kids, mom, kip };
}
const WIDE = (c) => cam([0, 2.4, 6.5], [0, 1.6, -6], 46, 0.25, c.k);
const BACK = (c, s) => cam([2.7, 1.45, 3.7], [3.2, 0.85, 5.95], 42, 0.12, c.k);
function red(P, k) { P.skinM.color.copy(P.skinBase).lerp(new (P.skinBase.constructor)(0xf06a6a), 0.8 * k); }

export default {
  '9.0': { pad: 0.4, f(c) { night(c); WIDE(c); } },
  '9.1': { pad: 0.3, f(c) {
    const s = night(c); lookAt(s.kip, V(3, 1, 9), 0.6);
    BACK(c, s);
  } },
  '9.2': { pad: 0.5, f(c) {
    const s = night(c); s.kip.neck.rotation.x = 0.4; face(s.kip, { smile: 0, sad: 1, blink: blink(c, [0.6]) });
    camOn(s.kip, { d: 1.2, yaw: 0.2, rise: 0.4, down: 0.3, fov: 40, k: c.k });
  } },
  '9.3': { pad: 0.5, f(c) {
    const s = night(c); talk(c, s.hero, { smile: 0.8 });
    reachWorld(s.hero, 'R', headPos(s.hero).add(V(-0.3, -0.25, 0.3)), V(-1, -0.4, 0));
    camOn(s.hero, { d: 2.4, yaw: 0.25, rise: -0.25, fov: 40, k: c.k });
  } },
  '9.4': { pad: 0.4, f(c) {
    const on = c.t > PRE + 0.6;
    const s = night(c, { screen: on }); face(s.hero, { smile: 0.5 }); lookAt(s.hero, V(0, 3.2, -9), 0.6);
    cam([0, 1.8, 2.5], [0, 2.7, -8.5], 46, 0.2, c.k);
  } },
  '9.5': { pad: 0.5, f(c) {
    night(c, { screen: true });
    cam([0, 2.9, -2.6], [0, 3.15, -9], 46, 0.3, c.k);
  } },
  '9.6': { pad: 0.3, f(c) {
    const s = night(c, { screen: true, giggle: ss(PRE + 0.4, PRE + 0.8, c.t) });
    lookAt(s.kids[2], V(0, 3, -9), 0.6);
    camOn(s.kids[2], { d: 1.3, yaw: 0.4, rise: 0.05, fov: 40, k: c.k });
  } },
  '9.7': { pad: 0.3, f(c) {
    const s = night(c, { screen: true, giggle: 2 });
    cam([1.6, 1.7, -4.6], [-0.2, 0.9, -2.7], 50, 0.15, c.k);
  } },
  '9.8': { pad: 0.5, f(c) {
    const s = night(c, { screen: true, giggle: 1.5, kipDown: ss(PRE + 0.1, PRE + 1.2, c.t) });
    camOn(s.kip, { d: 1.3, yaw: 0.3, rise: 0.45, down: 0.35, fov: 40, k: c.k });
  } },
  '9.9': { pad: 0.4, f(c) {
    const s = night(c, { screen: true, kipDown: 1 });
    reach(s.hero, 'L', V(0.05, 0.3, 0.32), V(1, -0.6, 0)); props.card.rotation.set(-0.4, 0, 0); s.hero.neck.rotation.x = 0.35;
    face(s.hero, { smile: 0, sad: 0.3 });
    s.hero.root.updateMatrixWorld(true);
    const cp = props.card.getWorldPosition(V(0, 0, 0));
    cam(cp.clone().add(V(0.05, 0.3, 0.5)).toArray(), cp.toArray(), 40, 0.1, c.k);
  } },
  '9.10': { pad: 0.5, f(c) {
    const s = night(c, { screen: true, kipDown: 1, card: c.t < PRE + 0.3 });
    if (c.t >= PRE + 0.3) prop(props.card, 0.35, 0.82, -5.75, -Math.PI / 2, 0.3, 0);
    reach(s.hero, 'L', V(0.12, 0.22, 0.25).lerp(V(0.2, 0.0, 0.05), ss(PRE + 0.3, PRE + 0.8, c.t)), V(1, -0.6, 0));
    face(s.hero, { smile: 0, frown: 0.2, brow: 0.3 });
    camOn(s.hero, { d: 2.2, yaw: 0.45, rise: -0.15, fov: 40, k: c.k });
  } },
  '9.11': { pad: 0.4, f(c) {
    const s = night(c, { screen: true, kipDown: 1, card: false });
    talk(c, s.hero, { smile: 0.3, brow: 0.3 });
    reachWorld(s.hero, 'R', V(0.6, 2.0, -6.5), V(-1, -0.2, 0));
    camOn(s.hero, { d: 1.7, yaw: 0.2, rise: -0.1, fov: 40, k: c.k });
  } },
  '9.12': { pad: 0.5, f(c) {
    const s = night(c, { screen: true, kipDown: 1, card: false });
    talk(c, s.hero, { smile: 0.5 });
    camOn(s.hero, { d: 1.4, yaw: -0.2, rise: -0.1, fov: 40, k: c.k });
  } },
  '9.13': { pad: 0.6, f(c) {
    const s = night(c, { screen: true, kipDown: 1, card: false });
    talk(c, s.hero, { smile: 0.9 });
    camOn(s.hero, { d: 1.2, yaw: 0.1, rise: -0.1, fov: 40, k: c.k });
  } },
  '9.14': { pad: 0.6, f(c) {
    const s = night(c, { screen: true, kipDown: 1, card: false });
    s.kids.forEach((k) => face(k, { smile: 0, wide: 0.6 }));
    WIDE(c);
  } },
  '9.15': { pad: 0.4, f(c) {
    const s = night(c, { screen: true, kipDown: 1, card: false });
    red(s.hero, ss(PRE, PRE + 1.0, c.t)); face(s.hero, { smile: 0, wide: 0.5, brow: 0.4 });
    camOn(s.hero, { d: 1.1, yaw: 0.05, rise: -0.05, fov: 40, k: c.k });
  } },
  '9.16': { pad: 0.4, f(c) {
    const s = night(c, { screen: true, kipDown: 1, card: false });
    red(s.hero, 1); handToLips(s.hero, ss(PRE, PRE + 1.0, c.t), 'R', 0.05);
    face(s.hero, { smile: 0, wide: 0.5, brow: 0.4 });
    camOn(s.hero, { d: 1.2, yaw: 0.05, rise: -0.05, fov: 40, k: c.k });
  } },
  '9.17': { pad: 0.6, f(c) {
    const s = night(c, { screen: true, kipDown: 1, card: false });
    red(s.hero, 1); handToLips(s.hero, 1, 'R', 0.05 + 0.01 * Math.sin(c.T * 20));
    face(s.hero, { smile: 0, wide: 0.5, brow: 0.5, blink: blink(c, [1.4]) });
    camOn(s.hero, { d: 1.0 - 0.15 * c.k, yaw: 0.05, rise: -0.05, fov: 40, k: c.k });
  } },
  '9.18': { pad: 0.5, f(c) {
    const s = night(c, { screen: true, kipDown: 1, card: false });
    red(s.hero, 1 - 0.5 * ss(PRE, PRE + 1.0, c.t)); handToLips(s.hero, 1 - ss(PRE, PRE + 0.8, c.t), 'R', 0.05);
    face(s.hero, { smile: 0.2, brow: 0.2 });
    camOn(s.hero, { d: 1.3, yaw: 0.05, rise: -0.05, fov: 40, k: c.k });
  } },
  '9.19': { pad: 0.6, f(c) {
    const s = night(c, { screen: true, kipDown: 1, card: false });
    red(s.hero, 0.5); face(s.hero, { smile: 0.3, blink: blink(c, [0.6]) });
    camOn(s.hero, { d: 1.6, yaw: 0.3, rise: -0.05, fov: 40, k: c.k });
  } },
  '9.20': { pad: 0.7, f(c) {
    const s = night(c, { screen: true, kipDown: 1, card: false });
    red(s.hero, 0.4 * (1 - c.k)); face(s.hero, { smile: 0.7 });
    camOn(s.hero, { d: 2.4, yaw: 0.2, rise: -0.15, fov: 40, k: c.k });
  } },
  '9.21': { pad: 1.0, f(c) {
    const s = night(c, { screen: true, kipDown: 1, kipUp: ss(PRE + 0.1, PRE + 1.0, c.t), card: false });
    lookAt(s.kip, headPos(s.hero), ss(PRE + 0.3, PRE + 1.0, c.t));
    camOn(s.kip, { d: 1.3, yaw: 0.25, rise: 0.4, down: 0.3, fov: 40, k: c.k });
  } },
};
