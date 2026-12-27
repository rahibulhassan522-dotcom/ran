# Spanish narration: docs/lines_es.tsv -> audio/lines_es/*.wav + lines_es.json (same keys as lines.json)
import json, subprocess, wave, os, sys
VOICE = sys.argv[1]
es = dict(l.rstrip('\n').split('\t', 1) for l in open('docs/lines_es.tsv', encoding='utf-8') if l.strip())
lines = json.load(open('lines.json'))
os.makedirs('audio/lines_es', exist_ok=True)
out = []
for L in lines:
    key = f"{L['part']}.{L['j']}"; text = es[key]
    f = f"audio/lines_es/{key.replace('.', '_')}.wav"
    if not os.path.exists(f):
        raw = f + '.raw.wav'
        subprocess.run(['piper', '-m', VOICE, '--length-scale', '0.92', '--sentence-silence', '0.25', '-f', raw], input=text.encode(), check=True, capture_output=True)
        # trim silence at both ends, keep a short tail
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-af',
          'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,apad=pad_dur=0.12',
          '-ar', '22050', '-ac', '1', f], check=True)
        os.remove(raw)
    w = wave.open(f); dur = w.getnframes() / w.getframerate()
    out.append({**L, 'text': text, 'file': f, 'dur': round(dur, 3)})
json.dump(out, open('lines_es.json', 'w'), ensure_ascii=False, indent=0)
en = sum(l['dur'] for l in lines); sp = sum(l['dur'] for l in out)
print(len(out), 'lines', round(en, 1), '->', round(sp, 1), 's')
