# ran — "What If You Could TAKE BACK Anything You Say?"

Video 2, made with Three.js puppets rendered frame by frame in headless Chromium,
Piper narration (`audio/lines/`) and ffmpeg.

- `docs/` — the planning docs (topic, cast, checklist, script, sitting plan)
- `lib.js`, `cast.js`, `places.js`, `world.js` — renderer, puppets, sets and scene helpers
- `parts/pNN.js` — one shot per spoken line, parts 1–12
- `main.js`, `index.html` — timeline and `renderAt(t)`
- `render.mjs` — `node render.mjs stills KEY:frac …`, `node render.mjs part N 24`, `node render.mjs info`
- `tools/mix.py` — narration + bus rumble mix from `timeline.json`; `tools/sheet.py` — contact sheets

Rendering needs `npm install` and `python3 -m http.server 8123` in this folder.
