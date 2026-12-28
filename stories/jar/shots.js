// Short: What if you could save a laugh in a jar?
import { C, PL, show, use, useSeat, prop, hold, cam, camOn, talk, lookAt, headPos, PRE, V, ss, lerp, pulse, face, reach, reachWorld, blinkAt } from '../../world.js';
import { bedroom, handsOnTable, laugh, lieOnBack, blink, pl } from '../../parts/common.js';
import { SP } from '../props.js';

function dinner(c) {
  show('birthday'); pl.setSun(5, 10, 6, 0, 0, 0);
  const gp = useSeat(C.grandpa, -1.55, 0.48, 0, Math.PI / 2); handsOnTable(gp);
  const mom = useSeat(C.mom, -0.4, 0.48, -0.85, 0); handsOnTable(mom); C.mom.apron.visible = false;
  const kip = useSeat(C.kip, 0.4, 0.62, -0.85, 0); handsOnTable(kip);
  const h = useSeat(C.hero, 0.4, 0.48, 0.85, Math.PI); handsOnTable(h);
  PL.birthday.userData.heroGlass.visible = false;
  return { gp, mom, kip, h };
}
const mouth = (P) => headPos(P).add(V(0, -0.06, 0.12).applyAxisAngle(V(0, 1, 0), P.root.rotation.y));
// jar placed in the world, both hands on its sides (P faces fwd)
function jarAt(P, p, scale = 1.3, both = true) {
  const j = SP.jar; prop(j, p.x, p.y, p.z); j.scale.setScalar(scale);
  P.root.updateMatrixWorld(true); const r = V(0.085 * scale, 0, 0).applyAxisAngle(V(0, 1, 0), P.root.rotation.y);
  const mid = p.clone().add(V(0, 0.08 * scale, 0));
  reachWorld(P, 'L', mid.clone().add(r), V(1, -0.5, 0)); if (both) reachWorld(P, 'R', mid.clone().sub(r), V(-1, -0.5, 0));
  return j;
}
const fwd = (P, d) => V(0, 0, d).applyAxisAngle(V(0, 1, 0), P.root.rotation.y);
function heroJar(s, k = 1, lidOff = true, both = true) { // hero holds the jar out towards Kip
  const p = V(0.4, 0.78, 0.85).add(V(0, 0, -0.32 - 0.12 * k)); p.y += 0.06 * k;
  const j = jarAt(s.h, p, 1.3, both); j.userData.lid.visible = !lidOff; j.userData.lid.position.y = 0.19; return j;
}
function sickRoom(c) {
  const b = bedroom(c, { light: 'evening', box: 0 }); b.userData.lamp.intensity = 2.4;
  const kip = use(C.kipPJ, 0, 0, 0); lieOnBack(kip, -1.45, 0.74, -0.55, 0);
  reach(kip, 'L', V(0.08, 0.1, 0.1), V(1, 0, 1)); reach(kip, 'R', V(-0.08, 0.1, 0.1), V(-1, 0, 1));
  b.userData.duvet.scale.set(1, 1, 1);
  return { b, kip };
}
const pale = (P, k) => { P.skinM.color.copy(P.skinBase).lerp(new (P.skinBase.constructor)(0xc9d6b0), 0.45 * k); };
function bedSide(c) { const s = sickRoom(c); const h = useSeat(C.hero, -1.3, 0.62, 0.05, Math.PI + 0.35); return { ...s, h }; }
const SIDECAM = (c) => cam([-0.55, 1.35, -1.75], [-1.3, 0.72, -0.45], 50, 0.12, c.k);

export default {
  '1.0': { pad: 0.4, f(c) { // hook: a glowing jar
    const b = bedroom(c, { light: 'night', box: 0 }); b.userData.lamp.intensity = 2.0;
    const h = use(C.hero, 0.2, 0, 0.5, 0.2);
    const j = jarAt(h, V(0.2, 0.68, 0.5).add(fwd(h, 0.3)), 1.5); j.userData.lid.visible = true; j.userData.lid.position.y = 0.19;
    j.userData.setGlow(1, c.T); face(h, { smile: 0.9, wide: 0.4, blink: blink(c, [1.6]) });
    camOn(h, { d: 1.5, yaw: 0.25, fov: 40, down: 0.22, k: c.k });
  } },
  '1.1': { pad: 0.3, f(c) {
    const s = dinner(c); talk(c, s.gp, { smile: 1 });
    face(s.mom, { smile: 0.6 }); face(s.kip, { smile: 0.7 }); face(s.h, { smile: 0.6 });
    lookAt(s.mom, headPos(s.gp)); lookAt(s.kip, headPos(s.gp)); lookAt(s.h, headPos(s.gp));
    cam([1.9, 1.7, 1.6], [-0.6, 0.95, 0], 44, 0.2, c.k);
  } },
  '1.2': { pad: 0.3, f(c) {
    const s = dinner(c); face(s.gp, { smile: 1 });
    face(s.mom, { smile: 0, frown: 0.6, sad: 0.4 }); face(s.h, { smile: 0, frown: 0.7, sad: 0.5 });
    s.h.neck.rotation.x = -0.25 * ss(0.2, 0.6, c.t); s.mom.neck.rotation.x = -0.2 * ss(0.2, 0.6, c.t);
    face(s.kip, { smile: 0.3, wide: 0.3 });
    cam([1.15, 1.35, -0.05], [0.25, 0.98, 0.75], 46, 0.15, c.k);
  } },
  '1.3': { pad: 0.5, f(c) {
    const s = dinner(c); face(s.gp, { smile: 1 });
    laugh(s.kip, c, 1); s.kip.torso.rotation.x = -0.15 + Math.sin(c.T * 14) * 0.06;
    const sn = pulse(c.t, PRE + 1.5, 0.12); s.kip.head.scale.set(1 + sn * 0.08, 1 - sn * 0.08, 1);
    camOn(s.kip, { d: 1.2, yaw: 0.2, fov: 40, k: c.k });
  } },
  '1.4': { pad: 0.3, f(c) {
    const s = dinner(c); laugh(s.kip, c, 0.9);
    heroJar(s, ss(0.1, 0.7, c.t)); face(s.h, { smile: 0.8 }); lookAt(s.h, headPos(s.kip));
    cam([1.2, 1.35, -1.45], [0.4, 0.95, 0.7], 44, 0.12, c.k);
  } },
  '1.5': { pad: 0.6, f(c) {
    const s = dinner(c); laugh(s.kip, c, 1 - 0.6 * ss(1.2, 1.6, c.t));
    const j = heroJar(s, 1); s.h.root.updateMatrixWorld(true);
    const k = ss(PRE + 0.1, PRE + 1.1, c.t), from = mouth(s.kip), to = j.getWorldPosition(V(0, 0, 0)).add(V(0, 0.12, 0));
    const p = from.clone().lerp(to, k); p.y += Math.sin(k * Math.PI) * 0.25;
    if (k > 0 && k < 1) { prop(SP.laugh, p.x, p.y, p.z); SP.laugh.scale.setScalar(1 + 0.15 * Math.sin(c.T * 20)); }
    j.userData.setGlow(k >= 1 ? 1 : 0, c.T); face(s.h, { smile: 1, wide: 0.4 });
    cam([2.6, 1.5, 0.0], [0.4, 1.0, 0.0], 50, 0.1, c.k);
  } },
  '1.6': { pad: 0.5, f(c) {
    const s = dinner(c); face(s.kip, { smile: 0.8 });
    const j = heroJar(s, 1, false, true); j.userData.setGlow(1, c.T);
    const k = ss(PRE + 0.1, PRE + 0.7, c.t); j.userData.lid.position.y = lerp(0.32, 0.19, k);
    j.userData.lid.rotation.y = c.t > PRE + 0.7 ? -ss(PRE + 0.7, PRE + 1.2, c.t) * 3 : 0;
    j.updateMatrixWorld(true); reachWorld(s.h, 'L', j.userData.lid.getWorldPosition(V(0, 0, 0)).add(V(0.0, 0.05, 0)), V(1, -0.5, 0));
    face(s.h, { smile: 0.6, brow: 0.3 });
    const jp = j.getWorldPosition(V(0, 0, 0));
    cam(jp.clone().add(V(0.55, 0.15, 0.25)).toArray(), jp.clone().add(V(0, 0.12, 0)).toArray(), 40, 0.1, c.k);
  } },
  '1.7': { pad: 0.4, f(c) {
    const s = sickRoom(c); pale(s.kip, 1); face(s.kip, { smile: 0, sad: 0.8, frown: 0.4, blink: blink(c, [1.2]) });
    cam([-0.6, 1.5, 0.3], [-1.45, 0.65, -1.2], 42, 0.2, c.k);
  } },
  '1.8': { pad: 0.4, f(c) {
    const s = sickRoom(c); pale(s.kip, 1); face(s.kip, { smile: 0, sad: 1, frown: 0.6, blink: blink(c, [0.9]) });
    const hp = headPos(s.kip); cam(hp.clone().add(V(0.35, 0.75, 0.55)).toArray(), hp.toArray(), 36, 0.1, c.k);
  } },
  '1.9': { pad: 0.4, f(c) {
    const s = bedSide(c); pale(s.kip, 1); face(s.kip, { smile: 0, sad: 0.8 });
    const j = jarAt(s.h, s.h.root.position.clone().add(V(0, 0.42, 0)).add(fwd(s.h, 0.28)), 1.3, false); j.userData.setGlow(1, c.T);
    const k = ss(PRE + 1.4, PRE + 2.0, c.t); j.userData.lid.visible = true; j.userData.lid.position.y = 0.19 + k * 0.14;
    j.updateMatrixWorld(true); reachWorld(s.h, 'R', j.userData.lid.getWorldPosition(V(0, 0, 0)).add(V(0, 0.05, 0)), V(-1, -0.5, 0));
    face(s.h, { smile: 0.5 }); lookAt(s.h, headPos(s.kip), 0.7);
    SIDECAM(c);
  } },
  '1.10': { pad: 0.9, f(c) {
    const s = bedSide(c); pale(s.kip, 1 - ss(PRE + 1.2, PRE + 2.0, c.t));
    const j = jarAt(s.h, s.h.root.position.clone().add(V(0, 0.42, 0)).add(fwd(s.h, 0.28)), 1.3); j.userData.lid.visible = false; j.userData.setGlow(1 - ss(PRE, PRE + 0.4, c.t), c.T);
    s.h.root.updateMatrixWorld(true); const jp = j.getWorldPosition(V(0, 0, 0)), kp = headPos(s.kip);
    const k = ss(PRE, PRE + 1.6, c.t); const a = k * Math.PI * 3;
    const p = jp.clone().add(V(0, 0.2, 0)).lerp(kp, k); p.add(V(Math.cos(a) * 0.25 * (1 - k), 0.15 * Math.sin(k * Math.PI), Math.sin(a) * 0.25 * (1 - k)));
    if (k > 0 && k < 1) prop(SP.laugh, p.x, p.y, p.z);
    face(s.kip, { smile: 0, wide: ss(PRE + 0.4, PRE + 1.0, c.t) * 0.8, sad: 0.4 * (1 - k) });
    face(s.h, { smile: 0.8 });
    SIDECAM(c);
  } },
  '1.11': { pad: 0.6, f(c) {
    const s = bedSide(c);
    if (c.t < PRE + 0.8) face(s.kip, { smile: 0, wide: 0.6, blink: blinkAt(c.t, [PRE + 0.3]) });
    else { laugh(s.kip, c, 1); }
    face(s.h, { smile: 1 });
    const hp = headPos(s.kip); cam(hp.clone().add(V(0.35, 0.75, 0.55)).toArray(), hp.toArray(), 36, 0.1, c.k);
  } },
  '1.12': { pad: 1.4, f(c) {
    const s = sickRoom(c); laugh(s.kip, c, 0.8);
    const h = use(C.hero, -0.55, 0, 0.1, -2.6); laugh(h, c, 0.6);
    const j = SP.jar; prop(j, 0.05, 0, 0.35, 0, 0.4, 0); j.scale.setScalar(3.2); j.userData.lid.visible = true; j.userData.lid.position.y = 0.19; j.userData.setGlow(0, 0);
    h.root.updateMatrixWorld(true);
    reachWorld(h, 'L', V(-0.17, 0.55, 0.3), V(1, -0.4, 0));
    cam([1.1, 1.3, 1.9], [-0.8, 0.6, -0.4], 44, 0.25, c.k);
  } },
};
