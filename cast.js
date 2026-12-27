// All the people in video 2.
import { THREE, M, Mu, B, mk, box, sph, cyl, cap, person, finish, canvasTex, rnd, setSeed, V } from './lib.js';

const hairBlob = (P, color, list) => { const m = M(color); for (const [x, y, z, r, sx = 1, sy = 1, sz = 1] of list) mk(sph(P.hr * r, 14, 10), m, P.head, [x * P.hr, y * P.hr, z * P.hr], [0, 0, 0], [sx, sy, sz]); };
const cap0 = (P, color, top = 0.15) => mk(new THREE.SphereGeometry(P.hr * 1.04, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), M(color), P.head, [0, P.hr * top, -P.hr * 0.06]);

// ---- you (hero): pink beanie, pink coat, flying scarf
export function makeHero() {
  const P = person({ skin: 0xf6cda8, nose: 0xf0b48e, coat: 0xff7eb6, cuff: 0xe85d98, button: 0xffe1ef, legColor: 0x3f4a6b, shoe: 0x5a3520, loafer: true,
    thigh: 0.25, shin: 0.23, legR: 0.055, hipW: 0.075, torsoH: 0.42, torsoR: 0.17, headR: 0.215, armR: 0.045, upper: 0.2, fore: 0.18, brow: 0x6b4a32, eyeY: 0.02, browY: 0.22 });
  const h = P.head, hr = P.hr;
  const pink = M(0xff5fa2), pinkD = M(0xe2448a);
  P.beanie = new THREE.Group(); h.add(P.beanie);
  mk(new THREE.SphereGeometry(hr * 1.07, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), pink, P.beanie, [0, hr * 0.3, -hr * 0.04]);
  mk(new THREE.TorusGeometry(hr * 1.0, hr * 0.12, 10, 32), pinkD, P.beanie, [0, hr * 0.4, -hr * 0.06], [Math.PI / 2 - 0.12, 0, 0]);
  mk(sph(hr * 0.24, 14, 10), M(0xffb3d4), P.beanie, [0, hr * 1.34, -hr * 0.06]);
  for (const s of [1, -1]) mk(sph(hr * 0.22, 12, 8), M(0x6b4a32), h, [s * hr * 0.78, -hr * 0.02, -hr * 0.25], [0, 0, 0], [0.7, 1, 1]);
  const pk = new THREE.Group(); pk.position.set(-0.085, 0.1, 0.17); pk.rotation.y = -0.3; P.torso.add(pk);
  P.pocket = mk(box(0.11, 0.1, 0.03), M(0xf0629f), pk);
  mk(box(0.12, 0.022, 0.035), M(0xe2448a), pk, [0, 0.05, 0.004]);
  P.pocketG = pk;
  const sc = M(0xc2185b), sc2 = M(0xf8bbd0);
  P.scarfRing = mk(new THREE.TorusGeometry(0.115, 0.045, 10, 24), sc, P.torso, [0, 0.38, 0.0], [Math.PI / 2, 0, 0]);
  const tail = new THREE.Group(); tail.position.set(0.06, 0.37, -0.1); P.torso.add(tail);
  mk(box(0.075, 0.2, 0.025), sc, tail, [0, -0.1, 0]);
  const t2 = new THREE.Group(); t2.position.y = -0.2; tail.add(t2);
  mk(box(0.075, 0.16, 0.025), sc, t2, [0, -0.08, 0]);
  mk(box(0.078, 0.03, 0.027), sc2, t2, [0, -0.14, 0]);
  P.tail = tail; P.tail2 = t2;
  P.reset = () => { P.pocket.scale.set(1, 1, 1); P.tail.rotation.set(-0.2, 0, 0); P.tail2.rotation.set(-0.05, 0, 0); };
  return finish(P);
}

// ---- the bus driver: big and round, dark moustache, grey-green uniform and cap, always chewing
export function makeDriver() {
  const P = person({ skin: 0xdca47c, nose: 0xcf8f66, coat: 0x6e8a6c, sleeve: 0x6e8a6c, cuff: 0x5a7358, legColor: 0x3d4a3c, shoe: 0x222222,
    thigh: 0.26, shin: 0.25, legR: 0.075, hipW: 0.12, torsoH: 0.62, torsoR: 0.3, round: true, headR: 0.2, armR: 0.065, upper: 0.24, fore: 0.22, brow: 0x2a1d16 });
  const h = P.head, hr = P.hr;
  const cg = M(0x55705a), cd = M(0x2f3a30);
  mk(cyl(hr * 1.0, hr * 1.02, hr * 0.42, 28), cg, h, [0, hr * 0.62, -hr * 0.05], [-0.08, 0, 0]);
  mk(cyl(hr * 1.07, hr * 1.07, hr * 0.06, 28), cg, h, [0, hr * 0.85, -hr * 0.08], [-0.08, 0, 0]);
  mk(new THREE.CylinderGeometry(hr * 0.75, hr * 0.75, 0.02, 24, 1, false, -Math.PI / 2, Math.PI), cd, h, [0, hr * 0.44, hr * 0.62], [0.18, 0, 0]);
  mk(box(hr * 0.3, hr * 0.12, 0.01), M(0xe8c547), h, [0, hr * 0.64, hr * 0.98]);
  for (const s of [1, -1]) mk(sph(hr * 0.2, 14, 10), M(0x2a1d16), h, [s * hr * 0.17, -hr * 0.2, hr * 0.93], [0, 0, s * 0.35], [1.3, 0.55, 0.6]);
  return finish(P);
}

// ---- two old ladies: matching lilac coats and white curls, one tall, one short
export function makeLady(scale) {
  const P = person({ skin: 0xf4d2b8, nose: 0xe9b89a, coat: 0xb79bd9, cuff: 0x9d7fc4, button: 0xf5f0ff, legColor: 0x8f84a3, shoe: 0x4a3b55,
    thigh: 0.24, shin: 0.22, legR: 0.055, hipW: 0.075, torsoH: 0.44, torsoR: 0.18, headR: 0.19, armR: 0.045, upper: 0.2, fore: 0.18, brow: 0xd8d8d8 });
  const h = P.head, hr = P.hr, wm = M(0xffffff), wg = M(0xeeeef3);
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2, up = i % 2 ? 0.75 : 0.55, r = hr * (i % 2 ? 0.75 : 0.95);
    const yy = hr * up, zz = Math.sin(a) * r * 0.95 - hr * 0.05;
    if (zz > hr * 0.55 && yy < hr * 0.7) continue;
    mk(sph(hr * 0.28, 12, 8), i % 3 ? wm : wg, h, [Math.cos(a) * r, yy, zz]);
  }
  mk(sph(hr * 0.5, 14, 10), wm, h, [0, hr * 0.95, -hr * 0.1]);
  for (const s of [1, -1]) mk(new THREE.TorusGeometry(hr * 0.17, hr * 0.022, 6, 18), B(0x6b5a7a), h, [s * hr * 0.34, hr * 0.1, hr * 0.97]);
  mk(box(hr * 0.22, hr * 0.02, 0.01), B(0x6b5a7a), h, [0, hr * 0.12, hr * 1.0]);
  P.root.scale.setScalar(scale);
  return finish(P);
}

// ---- Kip, 7: small, messy brown tuft, mustard jumper, green trousers, big round eyes, always a pencil, red crayon on fingers
export function makeKip(pj = false) {
  const stripes = pj ? canvasTex(64, 64, (g) => { g.fillStyle = '#9fc3ee'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#ffffff'; for (let y = 0; y < 64; y += 16) g.fillRect(0, y, 64, 6); }, [3, 3]) : null;
  const P = person({ skin: 0xf3c9a4, nose: 0xeab08a, coat: pj ? 0xffffff : 0xe0a526, coatMap: stripes, cuff: pj ? 0x7fa8db : 0xc98f16, buttons: pj, button: 0xffffff,
    legColor: pj ? 0xffffff : 0x4f8a3c, legMap: stripes, shoe: pj ? 0x7fa8db : 0x8a3b2a,
    thigh: 0.16, shin: 0.15, legR: 0.042, hipW: 0.055, torsoH: 0.3, torsoR: 0.13, headR: 0.2, armR: 0.034, upper: 0.14, fore: 0.13, brow: 0x5a3a22, bigEyes: true, eyeY: 0.08 });
  const h = P.head, hr = P.hr, hair = 0x6b4226;
  cap0(P, hair, 0.18);
  hairBlob(P, hair, [[0, 1.05, 0.1, 0.32], [0.25, 1.0, 0.3, 0.25], [-0.3, 0.98, 0.25, 0.25], [0.1, 1.2, -0.1, 0.25], [-0.05, 0.9, 0.55, 0.22]]);
  for (const [x, z, r] of [[0.1, 0.25, 0.4], [-0.15, 0.1, -0.5], [0.0, -0.1, 0.1]]) {
    const c = mk(new THREE.ConeGeometry(hr * 0.12, hr * 0.5, 8), M(hair), h, [x * hr, hr * 1.25, z * hr], [r * 0.5, 0, r]);
  }
  // pencil in the right hand, red crayon on the fingers
  P.pencil = new THREE.Group(); P.arms.R.grip.add(P.pencil);
  mk(cyl(0.008, 0.008, 0.14, 6), M(0xf2c230), P.pencil, [0, 0, 0], [Math.PI / 2 - 0.3, 0, 0]);
  mk(new THREE.ConeGeometry(0.008, 0.025, 6), M(0xe9c9a0), P.pencil, [0, 0.022, 0.078], [Math.PI / 2 - 0.3, 0, 0]);
  mk(sph(0.014, 8, 6), M(0xd9342b), P.arms.L.el, [0, -P.o.fore - 0.04, 0.02]);
  mk(sph(0.012, 8, 6), M(0xd9342b), P.arms.R.el, [0.01, -P.o.fore - 0.045, 0.02]);
  if (pj) { P.pjPocket = mk(box(0.08, 0.07, 0.02), M(0x7fa8db), P.torso, [0.06, 0.18, 0.125]); P.pencil.visible = false; }
  P.reset = () => { P.pencil.visible = !pj; };
  return finish(P);
}

// ---- Mom: dark curly hair in a high bun, teal cardigan over a cream top, apron at home
export function makeMom() {
  const P = person({ skin: 0xe8b996, nose: 0xdba380, coat: 0x2a9d8f, cuff: 0x23857a, buttons: false, legColor: 0x3c3f58, shoe: 0x3a2a2a,
    thigh: 0.38, shin: 0.36, legR: 0.06, hipW: 0.08, torsoH: 0.58, torsoR: 0.19, headR: 0.2, armR: 0.048, upper: 0.27, fore: 0.24, brow: 0x2a1a14 });
  const hr = P.hr, hair = 0x2b1a12;
  mk(box(0.16, 0.36, 0.04), M(0xf3ead6), P.torso, [0, 0.33, 0.165]);
  P.apron = mk(box(0.3, 0.42, 0.02), M(0xf4e3c3), P.torso, [0, 0.12, 0.2]);
  mk(box(0.32, 0.03, 0.03), M(0xd99a5b), P.torso, [0, 0.33, 0.2]);
  cap0(P, hair, 0.12);
  hairBlob(P, hair, [[0, 1.35, -0.1, 0.42], [0.2, 1.5, -0.1, 0.22], [-0.22, 1.48, -0.05, 0.22], [0, 1.65, -0.1, 0.24],
    [0.75, 0.3, -0.2, 0.22], [-0.75, 0.3, -0.2, 0.22], [0.5, 0.75, 0.25, 0.2], [-0.5, 0.75, 0.25, 0.2], [0, 0.85, 0.45, 0.2]]);
  P.ladle = new THREE.Group(); P.arms.R.grip.add(P.ladle); P.ladle.visible = false;
  mk(cyl(0.008, 0.008, 0.3, 6), M(0xb9bec4), P.ladle, [0, 0.0, 0.12], [Math.PI / 2, 0, 0]);
  mk(new THREE.SphereGeometry(0.045, 12, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M(0xb9bec4), P.ladle, [0, -0.02, 0.27]);
  P.reset = () => { P.ladle.visible = false; P.apron.visible = true; };
  return finish(P);
}

// ---- Dani (best friend): lilac jacket; old haircut, then the new one: very short on one side, long on the other
export function makeDani() {
  const P = person({ skin: 0xc98e66, nose: 0xb97b55, coat: 0x9b7be0, cuff: 0x7f5fc9, button: 0xeee6ff, legColor: 0x30344a, shoe: 0xf2f2f2,
    thigh: 0.25, shin: 0.23, legR: 0.055, hipW: 0.075, torsoH: 0.42, torsoR: 0.17, headR: 0.21, armR: 0.045, upper: 0.2, fore: 0.18, brow: 0x1e130d });
  const hair = 0x23150e;
  P.oldHair = new THREE.Group(); P.newHair = new THREE.Group(); P.head.add(P.oldHair, P.newHair);
  const hr = P.hr, hm = M(hair);
  // old: a round bob
  mk(new THREE.SphereGeometry(hr * 1.1, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.36), hm, P.oldHair, [0, hr * 0.05, -hr * 0.05]);
  mk(new THREE.SphereGeometry(hr * 1.1, 28, 16, Math.PI * 0.8, Math.PI * 1.4, Math.PI * 0.3, Math.PI * 0.4), hm, P.oldHair, [0, hr * 0.05, -hr * 0.05]);
  mk(box(hr * 1.3, hr * 0.2, hr * 0.25), hm, P.oldHair, [0, hr * 0.74, hr * 0.72], [0.5, 0, 0]);
  // new: short side (right) and long side (left)
  mk(new THREE.SphereGeometry(hr * 1.04, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.45), hm, P.newHair, [0, hr * 0.15, -hr * 0.05]);
  mk(cap(hr * 0.32, hr * 1.7), hm, P.newHair, [hr * 0.78, -hr * 0.25, -hr * 0.05], [0, 0, -0.12]);
  mk(cap(hr * 0.3, hr * 1.3), hm, P.newHair, [hr * 0.45, hr * 0.55, hr * 0.62], [0.7, 0, -1.0]);
  P.setHair = (isNew) => { P.oldHair.visible = !isNew; P.newHair.visible = isNew; };
  P.setHair(false);
  return finish(P);
}

// ---- Ms. Lund (teacher): very big wild ginger-grey hair, green dress, glasses on a chain
export function makeLund() {
  const P = person({ skin: 0xf1cfb4, nose: 0xe4b597, coat: 0x3f8f52, cuff: 0x337a45, dress: true, buttons: false, legColor: 0xe8c8b0, shoe: 0x5a3a22,
    thigh: 0.38, shin: 0.36, legR: 0.05, hipW: 0.07, torsoH: 0.7, torsoR: 0.18, headR: 0.2, armR: 0.045, upper: 0.27, fore: 0.24, brow: 0xa0623a });
  const hr = P.hr, g = M(0xc9733e), gr = M(0xb8aea4), g2 = M(0xd88a4f);
  setSeed(31);
  P.hair = new THREE.Group(); P.head.add(P.hair);
  for (let i = 0; i < 46; i++) {
    const a = rnd() * Math.PI * 2, e = rnd() * 1.3 - 0.25, r = hr * (1.15 + rnd() * 0.75);
    const x = Math.cos(a) * Math.cos(e) * r, y = Math.sin(e) * r + hr * 0.35, z = Math.sin(a) * Math.cos(e) * r * 0.9 - hr * 0.2;
    if (z > hr * 0.45 && y < hr * 0.75 && Math.abs(x) < hr * 0.95) continue;
    mk(sph(hr * (0.35 + rnd() * 0.25), 10, 8), i % 4 === 0 ? gr : (i % 3 ? g : g2), P.hair, [x, y, z]);
  }
  for (const s of [1, -1]) mk(new THREE.TorusGeometry(hr * 0.17, hr * 0.022, 6, 18), B(0x3a2a20), P.head, [s * hr * 0.34, hr * 0.1, hr * 0.97]);
  mk(box(hr * 0.22, hr * 0.02, 0.01), B(0x3a2a20), P.head, [0, hr * 0.12, hr * 1.0]);
  for (const s of [1, -1]) mk(new THREE.TorusGeometry(hr * 0.6, 0.004, 4, 20, Math.PI), M(0xe0b33a), P.head, [s * hr * 0.6, -hr * 0.45, hr * 0.5], [0.4, s * 0.9, Math.PI]);
  return finish(P);
}

// ---- Benno (new kid): small, navy and yellow striped jumper, big ears that turn red
export function makeBenno() {
  const stripes = canvasTex(64, 64, (g) => { g.fillStyle = '#23345e'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#f2c94c'; for (let y = 0; y < 64; y += 21) g.fillRect(0, y, 64, 8); }, [2, 2]);
  const P = person({ skin: 0xf6d6bc, nose: 0xedbd9e, coat: 0xffffff, coatMap: stripes, cuff: 0x23345e, buttons: false, legColor: 0x6b5a48, shoe: 0x2b2b2b,
    thigh: 0.22, shin: 0.2, legR: 0.05, hipW: 0.07, torsoH: 0.38, torsoR: 0.15, headR: 0.2, armR: 0.04, upper: 0.18, fore: 0.16, brow: 0xd9a35b, bigEars: true });
  cap0(P, 0xe8b45a, 0.22);
  hairBlob(P, 0xe8b45a, [[0, 0.75, 0.55, 0.3, 1.6, 0.6, 0.8]]);
  return finish(P);
}

// ---- baker: round face, flour on the apron, tall white hat
export function makeBaker() {
  const P = person({ skin: 0xeab48e, nose: 0xe09a74, coat: 0xf5f5f0, sleeve: 0xf5f5f0, cuff: 0xe5e5de, legColor: 0x5b5b66, shoe: 0x333333,
    thigh: 0.38, shin: 0.36, legR: 0.07, hipW: 0.1, torsoH: 0.62, torsoR: 0.28, round: true, headR: 0.22, armR: 0.06, upper: 0.26, fore: 0.24, brow: 0x5a3a22 });
  const hr = P.hr;
  for (const [x, y] of [[0.08, 0.3], [-0.1, 0.2], [0.02, 0.12]]) mk(sph(0.03, 8, 6), M(0xffffff), P.torso, [x, y, 0.26], [0, 0, 0], [1.4, 1, 0.3]);
  mk(cyl(hr * 0.85, hr * 0.8, hr * 1.4, 24), M(0xffffff), P.head, [0, hr * 1.25, -hr * 0.05]);
  mk(sph(hr * 1.05, 20, 12), M(0xffffff), P.head, [0, hr * 2.05, -hr * 0.05], [0, 0, 0], [1, 0.6, 1]);
  mk(cyl(hr * 0.95, hr * 0.95, hr * 0.2, 24), M(0xf0f0ea), P.head, [0, hr * 0.6, -hr * 0.05]);
  for (const s of [1, -1]) mk(sph(hr * 0.13, 10, 8), M(0xf29f8a), P.head, [s * hr * 0.55, -hr * 0.18, hr * 0.8]);
  return finish(P);
}

// ---- cleaner: grey overalls, flat cap, his mop
export function makeCleaner() {
  const P = person({ skin: 0xc6936e, nose: 0xb88260, coat: 0x8c9196, cuff: 0x7a7f84, buttons: false, legColor: 0x8c9196, shoe: 0x2b2b2b,
    thigh: 0.38, shin: 0.36, legR: 0.06, hipW: 0.08, torsoH: 0.58, torsoR: 0.2, headR: 0.2, armR: 0.05, upper: 0.27, fore: 0.24, brow: 0x2b2b2b });
  const hr = P.hr;
  mk(cyl(hr * 1.02, hr * 1.05, hr * 0.3, 24), M(0x4b5058), P.head, [0, hr * 0.62, -hr * 0.05], [-0.15, 0, 0]);
  mk(box(hr * 1.4, hr * 0.06, hr * 0.6), M(0x4b5058), P.head, [0, hr * 0.5, hr * 0.85], [0.2, 0, 0]);
  P.mop = new THREE.Group(); P.root.add(P.mop);
  mk(cyl(0.015, 0.015, 1.3, 8), M(0x9b6b3d), P.mop, [0, 0.65, 0]);
  for (let i = 0; i < 9; i++) mk(cyl(0.012, 0.02, 0.18, 6), M(0xe9e4d8), P.mop, [Math.cos(i) * 0.05, 0.06, Math.sin(i) * 0.05], [Math.sin(i) * 0.3, 0, Math.cos(i) * 0.3]);
  return finish(P);
}

// ---- Grandpa (flashback only): white side tufts under a brown flat cap, cardigan, not bald on top
export function makeGrandpa() {
  const P = person({ skin: 0xefc8a8, nose: 0xe2ad8c, coat: 0x9c7b56, cuff: 0x86673f, button: 0x5a3a22, legColor: 0x4a4a52, shoe: 0x3a2a22,
    thigh: 0.36, shin: 0.34, legR: 0.06, hipW: 0.08, torsoH: 0.55, torsoR: 0.2, headR: 0.2, armR: 0.048, upper: 0.26, fore: 0.23, brow: 0xf0f0f0 });
  const hr = P.hr;
  hairBlob(P, 0xf4f4f4, [[0.85, 0.05, -0.15, 0.3], [-0.85, 0.05, -0.15, 0.3], [0.7, -0.15, -0.35, 0.25], [-0.7, -0.15, -0.35, 0.25]]);
  mk(cyl(hr * 1.02, hr * 1.06, hr * 0.3, 24), M(0x7a5634), P.head, [0, hr * 0.62, -hr * 0.05], [-0.15, 0, 0]);
  mk(box(hr * 1.4, hr * 0.06, hr * 0.6), M(0x6b4a2c), P.head, [0, hr * 0.5, hr * 0.85], [0.2, 0, 0]);
  mk(box(hr * 0.3, 0.012, 0.01), M(0x2a2a2a), P.head, [0, -hr * 0.18, hr * 0.97]);
  return finish(P);
}

// ---- background kids and grown-ups (proper puppets, varied)
const coats = [0x4f9be0, 0xe85d5d, 0x5cb85c, 0xf0a030, 0x8a6fd6, 0x2bb3a3, 0xd96fb0, 0x7a8a99, 0xc0392b, 0x16a085];
const hairs = [0x2b1a12, 0x6b4226, 0xd9a35b, 0x1a1a1a, 0x8b4513, 0xb5651d];
const skins = [0xf6d6bc, 0xe8b996, 0xc98e66, 0x9c6b4a, 0xf3c9a4, 0x7a4e33];
export function makeKid(i) {
  const P = person({ skin: skins[i % 6], coat: coats[i % 10], cuff: coats[(i + 3) % 10], buttons: i % 2 === 0, legColor: [0x30344a, 0x4a4a52, 0x5b4636][i % 3], shoe: 0x2b2b2b,
    thigh: 0.24, shin: 0.22, legR: 0.052, hipW: 0.072, torsoH: 0.4, torsoR: 0.16, headR: 0.2 + (i % 3) * 0.008, armR: 0.042, upper: 0.19, fore: 0.17, brow: hairs[i % 6] });
  const style = i % 4;
  if (style === 0) cap0(P, hairs[i % 6], 0.2);
  if (style === 1) { cap0(P, hairs[i % 6], 0.1); hairBlob(P, hairs[i % 6], [[0, 0.3, -0.95, 0.3], [0, -0.1, -1.05, 0.25]]); }
  if (style === 2) hairBlob(P, hairs[i % 6], [[0, 0.75, 0, 0.55], [0.55, 0.55, -0.1, 0.4], [-0.55, 0.55, -0.1, 0.4], [0, 0.45, -0.55, 0.5]]);
  if (style === 3) { cap0(P, hairs[i % 6], 0.15); hairBlob(P, hairs[i % 6], [[0.9, -0.1, -0.2, 0.25], [-0.9, -0.1, -0.2, 0.25]]); }
  return finish(P);
}
export function makeAdult(i) {
  const P = person({ skin: skins[(i + 2) % 6], coat: coats[(i * 3) % 10], cuff: coats[(i + 5) % 10], buttons: false, legColor: 0x3c3f58, shoe: 0x2b2b2b,
    thigh: 0.37, shin: 0.35, legR: 0.06, hipW: 0.08, torsoH: 0.56, torsoR: 0.19, headR: 0.2, armR: 0.048, upper: 0.26, fore: 0.23, brow: hairs[(i + 1) % 6] });
  if (i % 3 === 0) cap0(P, hairs[(i + 1) % 6], 0.2);
  else if (i % 3 === 1) hairBlob(P, hairs[(i + 1) % 6], [[0, 0.6, -0.1, 0.62], [0, 0.0, -0.75, 0.5], [0.7, 0.1, -0.3, 0.35], [-0.7, 0.1, -0.3, 0.35]]);
  else cap0(P, hairs[(i + 1) % 6], 0.3);
  return finish(P);
}
// cheap far-crowd figure: seated torso + head + hair (few meshes)
export function makeCrowd(i, kid = false) {
  const g = new THREE.Group();
  const s = kid ? 0.75 : 1;
  mk(cyl(0.15 * s, 0.19 * s, 0.5 * s, 10), M(coats[(i * 7) % 10]), g, [0, 0.25 * s, 0]);
  mk(sph(0.19 * s, 12, 10), M(skins[(i * 5) % 6]), g, [0, 0.66 * s, 0]);
  mk(new THREE.SphereGeometry(0.2 * s, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), M(hairs[(i * 3) % 6]), g, [0, 0.69 * s, -0.02]);
  return g;
}
