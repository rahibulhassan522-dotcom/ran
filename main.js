// Timeline: one shot per spoken line. Shot length = line audio + pads.
import { draw } from './lib.js';
import { beginFrame, PRE } from './world.js';
const q = new URLSearchParams(location.search);
const LANG = q.get('lang');
const STORY = q.get('story');
const lines = await (await fetch(STORY ? `./stories/${STORY}/lines${LANG ? '_' + LANG : ''}.json` : LANG ? `./lines_${LANG}.json` : './lines.json')).json();
const shots = {};
if (STORY) Object.assign(shots, (await import(`./stories/${STORY}/shots.js`)).default);
else for (const m of ['p01', 'p02', 'p03', 'p04', 'p05', 'p06a', 'p06b', 'p07', 'p08', 'p09', 'p10', 'p11', 'p12']) {
  try { Object.assign(shots, (await import(`./parts/${m}.js`)).default); } catch (e) { if (!String(e).includes('Failed to fetch')) console.log('part', m, e.message, e.stack); }
}
// build timeline
let T = 0; const TL = [];
lines.forEach((L, idx) => {
  const key = `${L.part}.${L.j}`;
  const S = shots[key] || {};
  const lastOfPart = !lines[idx + 1] || lines[idx + 1].part !== L.part;
  const pad = (S.pad ?? 0.35) + (lastOfPart ? 0.45 : 0);
  const d = PRE + L.dur + pad;
  TL.push({ key, L, S, a: T, d });
  T += d;
});
window.TL = TL.map((s) => ({ key: s.key, a: s.a, d: s.d, part: s.L.part, file: s.L.file, text: s.L.text }));
window.TOTAL = T;
window.partRange = (p) => { const s = TL.filter((x) => x.L.part === p); return [s[0].a, s[s.length - 1].a + s[s.length - 1].d]; };
function renderAt(t) {
  let s = TL.find((x) => t >= x.a && t < x.a + x.d) || TL[TL.length - 1];
  beginFrame();
  const c = { t: t - s.a, d: s.d, k: (t - s.a) / s.d, dur: s.L.dur, T: t, over: [], key: s.key };
  if (s.S.f) { try { s.S.f(c); } catch (e) { console.log('shot', s.key, e.message, e.stack); } }
  if (!window.NODRAW) draw(c.over);
}
window.renderAt = renderAt;
if (q.get('thumb')) { const th = (await import('./parts/thumb.js')).default; window.renderThumb = (v) => { beginFrame(); th(v); draw([]); }; const ly = (await import('./parts/thumb2.js')).default; window.renderLayer = (n) => { beginFrame(); ly(n); draw([]); }; }
// sound events: which place each shot shows, and when notes drop into the pocket
window.scanEvents = () => {
  window.NODRAW = true; const out = [];
  for (const s of TL) {
    window.EV = { place: null, drops: new Set() };
    for (let t = s.a; t < s.a + s.d; t += 1 / 24) renderAt(t);
    out.push({ key: s.key, a: s.a, d: s.d, place: window.EV.place, drops: [...window.EV.drops] });
  }
  window.EV = null; window.NODRAW = false; return out;
};
renderAt(parseFloat(q.get('t') || '0'));
window.ready = true;
