# stories/NAME/lines.txt -> stories/NAME/audio/*.wav + lines.json (same narrator voice and settings as the main video)
import json, subprocess, wave, os, sys
# LANG_DUB=es: lines_es.txt -> audio_es/ + lines_es.json, Spanish voice, trimmed and a bit faster (same as the main video's dub)
LANG = os.environ.get('LANG_DUB', ''); SUF = f'_{LANG}' if LANG else ''
VS = '/tmp/claude-0/s/854341910147/scratchpad/voice/'
VOICE = os.environ.get('VOICE', VS + ('es_MX-ald-medium.onnx' if LANG == 'es' else 'en_US-ryan-high.onnx'))
for name in sys.argv[1:]:
    d = f'stories/{name}'; os.makedirs(f'{d}/audio{SUF}', exist_ok=True)
    texts = [l.strip() for l in open(f'{d}/lines{SUF}.txt', encoding='utf-8') if l.strip()]
    out = []
    for j, text in enumerate(texts):
        f = f'{d}/audio{SUF}/l{j:02d}.wav'
        if not os.path.exists(f) and LANG:
            raw = f + '.raw.wav'
            subprocess.run(['piper', '-m', VOICE, '--length-scale', '0.92', '--sentence-silence', '0.25', '-f', raw], input=text.encode(), check=True, capture_output=True)
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-af',
              'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,apad=pad_dur=0.12',
              '-ar', '22050', '-ac', '1', f], check=True); os.remove(raw)
        elif not os.path.exists(f):
            subprocess.run(['piper', '-m', VOICE, '--length-scale', '1.05', '--sentence-silence', '0.3', '-f', f], input=text.encode(), check=True, capture_output=True)
        w = wave.open(f); out.append({'part': 1, 'sub': 0, 'j': j, 'text': text, 'file': f, 'dur': round(w.getnframes() / w.getframerate(), 3)})
    json.dump(out, open(f'{d}/lines{SUF}.json', 'w'), indent=0, ensure_ascii=False)
    print(name, len(out), 'lines', round(sum(x['dur'] for x in out), 1), 's')
