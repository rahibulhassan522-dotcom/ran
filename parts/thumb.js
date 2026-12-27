// Thumbnail scene (render.mjs thumb): no words, works for every language.
import { C, props, use, prop, cam, handToLips, pocketFat, V, face, lookAt } from '../world.js';
import { bedroom, pl } from './common.js';
function red(P, k) { P.skinM.color.copy(P.skinBase).lerp(new (P.skinBase.constructor)(0xf06a6a), 0.8 * k); }
let extra = null;
export default function thumb(v = 1) {
  const c = { t: 1, d: 2, k: 0.5, dur: 1, T: 3.3, over: [], key: 'thumb' };
  const b = bedroom(c, { light: 'night', box: 3, boxOut: 0.45, lidOpen: true, floorNotes: 2 });
  b.userData.lamp.intensity = 3.4;
  b.updateMatrixWorld(true);
  const bp = b.userData.box.getWorldPosition(V(0, 0, 0));
  const h = use(C.hero, bp.x + 0.45, 0, bp.z - 0.55, Math.PI / 2 + 0.35);
  pocketFat(h, 1); red(h, 0.25);
  handToLips(h, 1, 'R', 0.02);
  face(h, { smile: 0, wide: 1, brow: 0.8 });
  // a burst of notes out of the open box
  if (!extra) extra = Array.from({ length: 10 }, () => pl.makeNote());
  const N = [...props.notes, props.note, ...extra];
  N.forEach((n, i) => {
    const a = i * 2.39996, r = 0.12 + 0.3 * ((i * 37) % 17) / 17, y = 0.32 + 0.9 * ((i * 53) % 19) / 19;
    prop(n, bp.x + Math.cos(a) * r * 0.8, y, bp.z + Math.sin(a) * r, a, a * 0.7, a * 1.3); n.scale.setScalar(1.5);
  });
  const CP = v === 1 ? [bp.x + 2.3, 0.9, bp.z - 0.5] : [bp.x + 2.0, 1.25, bp.z - 0.2];
  cam(CP, [bp.x + 0.22, 0.86, bp.z - 0.22], 32, 0, 0);
  lookAt(h, V(...CP), 0.95);
}
