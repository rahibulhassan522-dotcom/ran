# stories/NAME/lines.txt -> stories/NAME/audio/*.wav + lines.json (same narrator voice and settings as the main video)
import json, subprocess, wave, os, sys
VOICE = os.environ.get('VOICE', '/tmp/claude-0/s/854341910147/scratchpad/voice/en_US-ryan-high.onnx')
for name in sys.argv[1:]:
    d = f'stories/{name}'; os.makedirs(f'{d}/audio', exist_ok=True)
    texts = [l.strip() for l in open(f'{d}/lines.txt', encoding='utf-8') if l.strip()]
    out = []
    for j, text in enumerate(texts):
        f = f'{d}/audio/l{j:02d}.wav'
        if not os.path.exists(f):
            subprocess.run(['piper', '-m', VOICE, '--length-scale', '1.05', '--sentence-silence', '0.3', '-f', f], input=text.encode(), check=True, capture_output=True)
        w = wave.open(f); out.append({'part': 1, 'sub': 0, 'j': j, 'text': text, 'file': f, 'dur': round(w.getnframes() / w.getframerate(), 3)})
    json.dump(out, open(f'{d}/lines.json', 'w'), indent=0)
    print(name, len(out), 'lines', round(sum(x['dur'] for x in out), 1), 's')
