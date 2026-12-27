// node render.mjs stills t1 t2 ...        -> previews/
// node render.mjs part N [fps]            -> frames/pN/ (frames of one part)
// node render.mjs info                    -> timeline
// LANG_DUB=es before any of these uses lines_es.json (frames_es/, timeline_es.json)
import { createRequire } from 'module';
import fs from 'fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const [mode, ...rest] = process.argv.slice(2);
// LANG_DUB=es node render.mjs ... renders the dubbed timeline into frames_es/, timeline_es.json
const LANG = process.env.LANG_DUB || '';
const SUF = LANG ? `_${LANG}` : '';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
page.on('console', (m) => { const t = m.text(); if (!t.includes('GL Driver')) console.log('page:', t); });
page.on('pageerror', (e) => console.log('ERR:', e.message));
await page.goto(`http://localhost:8123/index.html?t=0${LANG ? '&lang=' + LANG : ''}${mode === 'thumb' || mode === 'layer' ? '&thumb=1&pr=2' : ''}`);
await page.waitForFunction(() => window.ready === true, null, { timeout: 300000 });
const grab = async (t) => {
  const url = await page.evaluate((t) => { window.renderAt(t); return document.querySelector('canvas').toDataURL('image/png'); }, t);
  return Buffer.from(url.split(',')[1], 'base64');
};
if (mode === 'info') {
  const tl = await page.evaluate(() => window.TL);
  fs.writeFileSync(`timeline${SUF}.json`, JSON.stringify(tl));
  console.log('total', await page.evaluate(() => window.TOTAL));
} else if (mode === 'events') {
  fs.writeFileSync(`events${SUF}.json`, JSON.stringify(await page.evaluate(() => window.scanEvents())));
  console.log('events written');
} else if (mode === 'thumb') {
  fs.mkdirSync('previews', { recursive: true });
  for (const v of rest.length ? rest : ['1']) {
    const url = await page.evaluate((v) => { window.renderThumb(+v); return document.querySelector('canvas').toDataURL('image/png'); }, v);
    fs.writeFileSync(`previews/thumb${v}.png`, Buffer.from(url.split(',')[1], 'base64'));
  }
} else if (mode === 'layer') {
  fs.mkdirSync('previews', { recursive: true });
  for (const v of rest) {
    const [url, inf] = await page.evaluate((v) => { window.LAYER = null; window.renderLayer(v); return [document.querySelector('canvas').toDataURL('image/png'), window.LAYER]; }, v);
    if (inf) fs.writeFileSync(`previews/layer_${v}.json`, JSON.stringify(inf));
    fs.writeFileSync(`previews/layer_${v}.png`, Buffer.from(url.split(',')[1], 'base64'));
  }
} else if (mode === 'stills') {
  fs.mkdirSync('previews', { recursive: true });
  const tl = await page.evaluate(() => window.TL);
  for (const a of rest) {
    let t = +a;
    if (a.includes(':')) { const [key, frac] = a.split(':'); const s = tl.find((x) => x.key === key); t = s.a + s.d * +frac; }
    fs.writeFileSync(`previews/${a.replace(':', '_')}.png`, await grab(t));
  }
} else if (mode === 'part') {
  const p = +rest[0], fps = +rest[1] || 24;
  const [a, b] = await page.evaluate((p) => window.partRange(p), p);
  const dir = `frames${SUF}/p${String(p).padStart(2, '0')}`; fs.mkdirSync(dir, { recursive: true });
  const n = Math.round((b - a) * fps); const t0 = Date.now();
  for (let i = 0; i < n; i++) {
    const f = `${dir}/f${String(i).padStart(5, '0')}.png`;
    if (fs.existsSync(f)) continue;
    fs.writeFileSync(f, await grab(a + i / fps));
    if (i % 120 === 0) console.log(`p${p}`, i, '/', n, ((Date.now() - t0) / 1000).toFixed(0) + 's');
  }
  fs.writeFileSync(`${dir}/range.json`, JSON.stringify({ a, b, fps, n }));
}
await browser.close();
