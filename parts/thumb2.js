// Comic-style thumbnail layers (render.mjs layer NAME): each character alone on magenta, or the background.
import { C, PL, props, use, prop, hold, cam, handToLips, pocketFat, headPos, V, face, lookAt, reachWorld } from '../world.js';
import { classroom, pl } from './common.js';
import { scene, renderer, camera } from '../lib.js';
function info(P) {
  P.root.updateMatrixWorld(true); camera.updateMatrixWorld(true);
  const pr = (o) => { const v = o.getWorldPosition(V(0, 0, 0)).project(camera); return [(v.x + 1) / 2, (1 - v.y) / 2]; };
  const hc = headPos(P), top = hc.clone().add(V(0, P.hr, 0)).project(camera), c = hc.clone().project(camera);
  return { mouth: pr(P.mouth), head: [(c.x + 1) / 2, (1 - c.y) / 2], r: Math.abs(top.y - c.y) / 2 };
}
function red(P, k) { P.skinM.color.copy(P.skinBase).lerp(new (P.skinBase.constructor)(0xf06a6a), 0.8 * k); }
function isolate(on) {
  pl.sky.visible = !on; pl.clouds.visible = !on; scene.fog.near = on ? 1e4 : 70; scene.fog.far = on ? 2e4 : 260;
  renderer.setClearColor(on ? 0xff00ff : 0x000000, 1);
}
function camFace(P, { d = 0.9, yaw = 0, rise = 0, fov = 30, look = 0 } = {}) {
  P.root.updateMatrixWorld(true); const h = headPos(P);
  const ry = P.root.rotation.y + yaw;
  cam([h.x + Math.sin(ry) * d, h.y + rise, h.z + Math.cos(ry) * d], [h.x, h.y - look, h.z], fov, 0, 0);
}
export default function layer(name) {
  const c = { t: 1, d: 2, k: 0.5, dur: 1, T: 3.3, over: [], key: 'thumb' };
  if (name === 'bg') {
    isolate(false); classroom(c);
    cam([0, 1.5, 3.5], [0, 1.3, -3], 50, 0, 0); return;
  }
  isolate(true);
  if (name === 'hero') {
    const h = use(C.hero, 0, 0, 0, 0); pocketFat(h, 1); red(h, 0.6);
    handToLips(h, 1, 'R', 0.0);
    face(h, { smile: 0, wide: 1, brow: 0.9, sad: 0.6 });
    h.head.rotation.x = 0.08;
    camFace(h, { d: 1.75, rise: 0.02, fov: 34, look: 0.12 });
    window.LAYER = info(h);
  } else if (name === 'dani') {
    const P = use(C.dani, 0, 0, 0, 0);
    face(P, { smile: 1, talk: 1, wide: 0.2, brow: 1, blink: 0.45, sad: -0.4 });
    P.head.rotation.set(-0.18, 0.15, 0.22);
    P.torso.rotation.z = 0.12;
    const h = headPos(P);
    reachWorld(P, 'R', V(h.x + 0.06, h.y - 0.42, h.z + 0.2), V(1, -0.3, 0.5));
    reachWorld(P, 'L', V(h.x - 0.32, h.y + 0.05, h.z + 0.35), V(-1, -0.5, 0));
    camFace(P, { d: 1.7, yaw: 0.35, rise: 0.05, fov: 34, look: 0.12 });
    window.LAYER = info(P); P.mouth.visible = false;
  } else if (name === 'lund') {
    const P = use(C.lund, 0, 0, 0, 0);
    face(P, { smile: 0, talk: 1, wide: 0.6, brow: -1, frown: 0, sad: 0.7 }); 
    P.head.rotation.set(0.05, -0.12, -0.1);
    const h = headPos(P);
    const n = hold(props.openNote, P, 'R', 1.3, 0, 0); n.scale.setScalar(2.2);
    reachWorld(P, 'R', V(h.x + 0.22, h.y - 0.08, h.z + 0.3), V(1, -0.6, 0));
    P.root.updateMatrixWorld(true); window.NOTEP = n;
    camFace(P, { d: 1.9, yaw: -0.35, rise: 0.02, fov: 34, look: 0.1 });
    window.LAYER = info(P); P.mouth.visible = false;
    const nv = n.getWorldPosition(V(0, 0, 0)).project(camera); window.LAYER.note = [(nv.x + 1) / 2, (1 - nv.y) / 2];
  }
}
