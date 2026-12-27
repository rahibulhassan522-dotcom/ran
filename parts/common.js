// Scene setups shared by the parts.
import { THREE } from '../lib.js';
import { C, PL, KIDS, ADULTS, SEATS, props, pl, show, use, useSeat, prop, hold, cam, camOn, talk, tapLips, handToLips, noteDrop, pocketFat, scarf, lookAt, headPos, PRE,
  V, clamp, lerp, ss, pulse, face, reach, reachWorld, restArms, walkPath, blinkAt, camera, sit } from '../world.js';
import { makeCrowd } from '../cast.js';

export const FLASHBACK = { c: 0xc49a6c, a: 0.38 };
export const blink = (c, list = [0.9, 2.6]) => blinkAt(c.t, list);

// crouch: knees bent, body lower
export function crouch(P, k) {
  for (const L of P.legs) { L.hip.rotation.set(-1.3 * k, 0, 0); L.knee.rotation.set(2.1 * k, 0, 0); }
  P.root.position.y -= (P.o.thigh + P.o.shin) * 0.45 * k;
  P.torso.rotation.x = 0.35 * k;
}
export function lieFaceDown(P, x, y, z, headYaw = Math.PI) { P.root.rotation.order = 'YXZ'; P.root.rotation.set(Math.PI / 2, headYaw, 0); P.root.position.set(x, y, z); }
export function lieOnBack(P, x, y, z, headYaw = 0) { P.root.rotation.order = 'YXZ'; P.root.rotation.set(-Math.PI / 2, headYaw, 0); P.root.position.set(x, y, z); }
export function lieOnSide(P, x, y, z, headYaw = 0) { P.root.rotation.order = 'YXZ'; P.root.rotation.set(0, headYaw, Math.PI / 2); P.root.position.set(x, y, z); }
export function laugh(P, c, amt = 1, extra = {}) {
  face(P, { smile: 1, talk: (0.5 + 0.5 * Math.abs(Math.sin(c.T * 14))) * amt, ...extra });
  P.torso.rotation.x = -0.08 * amt + Math.sin(c.T * 14) * 0.03 * amt;
}
export function point(P, side, target) { reachWorld(P, side, target, V(side === 'R' ? -1 : 1, -0.4, -0.3)); }

// ---------- kitchen ----------
export function kitchen(c, { light = 'day', drawing = 'plain', pot = false, juice = true, soup = false, doorOpen = 0 } = {}) {
  const k = show('kitchen');
  pl.setLight(light); pl.setSun(-3, 9, -14, 0, 0, 0);
  k.userData.lamp.intensity = light === 'day' ? 1.2 : 2.6;
  k.userData.drawing.visible = !!drawing;
  if (drawing) k.userData.drawing.userData.setTex(pl.rocketTex(drawing));
  k.userData.drawing.position.y = 1.0;
  k.userData.pot.visible = pot;
  k.userData.jug.visible = juice; k.userData.glass.visible = juice;
  for (const b of ['bowlHero', 'bowlKip', 'bowlMom']) { k.userData[b].visible = soup; k.userData[b].userData.soup.visible = soup; k.userData[b].scale.setScalar(1); }
  k.userData.door.rotation.y = -doorOpen * 1.5;
  k.userData.binLid.rotation.z = 0;
  k.userData.binDrawing.visible = false;
  return k;
}
// seats at the kitchen table: hero faces -z, kip faces +z, mom faces -x
export const KSEAT = { hero: [0.2, 0.47, 1.2, Math.PI], kip: [0.2, 0.6, -0.2, 0], mom: [1.25, 0.47, 0.5, -Math.PI / 2], side: [-0.85, 0.47, 0.5, Math.PI / 2] };
export function sitAt(P, where) { const [x, y, z, yaw] = KSEAT[where]; const p = useSeat(P, x, y, z, yaw); handsOnTable(p); return p; }
export function handsOnTable(P) {
  reach(P, 'L', V(0.12, P.o.torsoH * 0.35, 0.3), V(1, -0.5, 0)); reach(P, 'R', V(-0.12, P.o.torsoH * 0.35, 0.3), V(-1, -0.5, 0));
}

// ---------- classroom ----------
let classCrowd = null;
export function classroom(c, { look = null, laugh: lg = 0, benno = false, showLund = true, lundAt = [-1.0, -2.6], lundYaw = 0, empty = false, heroStand = 0 } = {}) {
  const r = show('classroom');
  pl.setSun(-14, 18, 4, 0, 0, 0);
  if (!classCrowd) { classCrowd = new THREE.Group(); r.add(classCrowd); for (let i = 0; i < 12; i++) classCrowd.add(makeCrowd(i + 40, true)); }
  classCrowd.visible = !empty;
  // seat map: 12 hero, 13 Dani, 14 Benno (from Thursday)
  const used = new Set([12, 13, 14]);
  let ki = 0, ci = 0;
  if (!empty) for (let s = 0; s < 32; s++) {
    if (used.has(s) || s === 31 || s === 27) continue;
    const [x, z] = SEATS[s];
    const near = (s >= 4 && s <= 23) && ki < KIDS.length;
    if (near) {
      const P = useSeat(KIDS[ki++], x, 0.42, z, Math.PI);
      reach(P, 'L', V(0.1, 0.18, 0.28), V(1, -0.5, 0)); reach(P, 'R', V(-0.1, 0.18, 0.28), V(-1, -0.5, 0));
      if (look) lookAt(P, look, 0.9);
      if (lg) { face(P, { smile: 1, talk: (0.5 + 0.5 * Math.abs(Math.sin(c.T * 13 + s))) * lg, blink: 0 }); P.torso.rotation.x = -0.06 * lg + Math.sin(c.T * 13 + s) * 0.03 * lg; }
      else face(P, { smile: 0.4, blink: blinkAt(c.t, [0.5 + (s % 5) * 0.4]) });
    } else if (ci < classCrowd.children.length) {
      const g = classCrowd.children[ci++]; g.visible = true; g.position.set(x, 0.42, z);
      if (look) { const want = Math.atan2(look.x - x, look.z - z); const d = Math.atan2(Math.sin(want - Math.PI), Math.cos(want - Math.PI)); g.rotation.y = Math.PI + d * 0.8; } else g.rotation.y = Math.PI;
      if (lg) g.position.y += Math.abs(Math.sin(c.T * 12 + ci)) * 0.015 * lg;
    }
  }
  for (; ci < classCrowd.children.length; ci++) classCrowd.children[ci].visible = false;
  const hero = useSeat(C.hero, SEATS[12][0], 0.42, SEATS[12][1], Math.PI);
  handsOnTable(hero); hero.root.position.y += 0;
  const dani = useSeat(C.dani, SEATS[13][0], 0.42, SEATS[13][1], Math.PI); handsOnTable(dani);
  if (benno) { const b = useSeat(C.benno, SEATS[14][0], 0.42, SEATS[14][1], Math.PI); handsOnTable(b); }
  let lund = null;
  if (showLund) { lund = use(C.lund, lundAt[0], 0, lundAt[1], lundYaw); }
  return { r, hero, dani, lund };
}

// ---------- bedroom ----------
export function bedroom(c, { light = 'day', box = 1, boxOut = 0, lidOpen = false, floorNotes = 0, door = 0, kipDoor = 0, clock = [7, 30] } = {}) {
  const b = show('bedroom');
  pl.setLight(light); pl.setSun(2, 9, -14, 0, 0, 0);
  const night = light === 'night';
  b.userData.ceil.intensity = night ? 0 : 1.6;
  b.userData.lamp.intensity = night ? 3.2 : 0;
  b.userData.deskLamp.intensity = 0;
  b.userData.box.visible = box > 0;
  b.userData.box.userData.set(box, lidOpen);
  b.userData.box.position.set(-1.05 + boxOut, 0, 0.0);
  b.userData.setFloorNotes(floorNotes);
  b.userData.door.rotation.y = door * 1.4;
  b.userData.kipDoor.rotation.y = -kipDoor * 1.4;
  b.userData.setClock(...clock);
  return b;
}

// ---------- bus (shared) ----------
export { busScene, heroAtFare, FARE, MACHINE, toMachine } from './p01.js';
export const POLE = [0.22, 2.95];
export function heroAtPole(c) {
  const h = use(C.hero, POLE[0], 0, POLE[1], 0);
  reachWorld(h, 'L', V(0.43, 1.22, 2.95), V(1, -0.5, -0.5)); scarf(h, c.T, 0.2);
  return h;
}

// ---------- hall ----------
export function hall(c, { show: on = false, screen = null, art = true, door = 0 } = {}) {
  const h = show('hall');
  pl.setLight(on ? 'night' : 'day'); pl.setSun(-14, 20, 6, 0, 0, 0);
  h.userData.setShow(on);
  h.userData.setScreen(screen);
  h.userData.backDoor.rotation.y = door * 1.3;
  return h;
}
export { pl };
