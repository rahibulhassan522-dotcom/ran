# Shorts mix: narration + soft effects + room beds -> stories/NAME/mix.wav (48 kHz stereo, -14 LUFS)
# python3 tools/mix_story.py NAME
import json, wave, sys, subprocess, os, numpy as np
NAME = sys.argv[1]; D = f'stories/{NAME}'; SUF = sys.argv[2] if len(sys.argv) > 2 else ''  # '' or '_es'
T = json.load(open(f'{D}/timeline{SUF}.json')); E = {e['key']: e for e in json.load(open(f'{D}/events{SUF}.json'))}
SR = 22050; PRE = 0.12
total = T[-1]['a'] + T[-1]['d']; N = int((total + 0.5) * SR)
voice = np.zeros(N, np.float32); fx = np.zeros(N, np.float32); bed = np.zeros(N, np.float32)
rng = np.random.default_rng(11); db = lambda d: 10 ** (d / 20)
key = {s['key']: s for s in T}
def put(buf, t, x, g=1.0):
    i = int(t * SR)
    if i >= N: return
    x = x[:N - i]; buf[i:i + len(x)] += x * g
def read(path):
    w = wave.open(path); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    assert w.getframerate() == SR and w.getnchannels() == 1, path; return x
def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x)).astype(np.float32)
def norm(x): return (x / (np.abs(x).max() + 1e-9)).astype(np.float32)
def movavg(x, n):
    c = np.cumsum(np.concatenate([np.zeros(n // 2 + 1), x, np.zeros(n)]).astype(np.float64)); return ((c[n:n + len(x)] - c[:len(x)]) / n).astype(np.float32)
t_ = lambda d: np.arange(int(d * SR)) / SR
# ---- effects
def ding(f, d=1.2):
    t = t_(d); return norm(sum(a * np.sin(2 * np.pi * f * m * t) for m, a in [(1, 1), (2.76, 0.3), (5.4, 0.1)]) * np.exp(-t * 3.5) * np.minimum(1, t * 400))
def clink(): t = t_(0.35); return norm((np.sin(2 * np.pi * 2300 * t) + 0.5 * np.sin(2 * np.pi * 3650 * t)) * np.exp(-t * 18))
def pop():
    t = t_(0.16); f = 900 * np.exp(-t * 18) + 250; ph = 2 * np.pi * np.cumsum(f) / SR
    return norm(np.sin(ph) * np.exp(-t * 22) + 0.3 * band(rng.standard_normal(len(t)).astype(np.float32), 1500, 6000) * np.exp(-t * 90))
def whoosh(d=0.5, up=True):
    n = int(d * SR); x = rng.standard_normal(n).astype(np.float32); out = np.zeros(n, np.float32); seg = n // 8
    for k in range(8):
        fc = 400 * (2 ** ((k if up else 7 - k) * 0.5)); s = band(x[k * seg:(k + 1) * seg], fc * 0.6, fc * 1.6); out[k * seg:(k + 1) * seg] = s
    return norm(movavg(out, 8) * np.sin(np.linspace(0, np.pi, n)) ** 1.5)
def rewind(d=1.0):  # reversed swish with a rising warble
    t = t_(d); f = 300 + 900 * (t / d) ** 2 + 40 * np.sin(2 * np.pi * 9 * t); ph = 2 * np.pi * np.cumsum(f) / SR
    return norm(0.5 * np.sin(ph) * np.sin(np.linspace(0, np.pi, len(t))) + whoosh(d, True)[:len(t)] * 0.8)
def splash():
    t = t_(0.7); x = band(rng.standard_normal(len(t)).astype(np.float32), 300, 5000)
    drops = (rng.random(len(t)) < 0.003).astype(np.float32); drops = np.convolve(drops, np.hanning(120), 'same')
    return norm(x * np.exp(-t * 7) + drops * np.exp(-t * 3) * 0.6)
def thump(): t = t_(0.18); return norm(np.sin(2 * np.pi * 90 * t) * np.exp(-t * 30) + 0.3 * band(rng.standard_normal(len(t)).astype(np.float32), 150, 1200) * np.exp(-t * 50))
def buzz(d):
    t = t_(d); f = 210 + 15 * np.sin(2 * np.pi * 3 * t) + 8 * np.sin(2 * np.pi * 7.3 * t); ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sign(np.sin(ph)) * 0.6 + np.sin(2 * ph) * 0.4; return norm(band(x.astype(np.float32), 150, 2500) * (0.6 + 0.4 * np.sin(2 * np.pi * 1.3 * t)) * np.minimum(1, t * 4) * np.minimum(1, (d - t) * 4))
def sparkle(d=0.9):
    out = np.zeros(int(d * SR), np.float32)
    for k in range(6): x = ding(1800 + 400 * k, 0.4) * 0.6; i = int(k * d / 7 * SR); out[i:i + len(x)] += x[:len(out) - i]
    return norm(out)
KIP_LAUGH = None
def kip_laugh():
    global KIP_LAUGH
    if KIP_LAUGH is None:
        f = f'{D}/audio/kip_laugh.wav'
        if not os.path.exists(f):
            raw = f + '.raw.wav'
            subprocess.run(['piper', '-m', os.environ.get('VOICE', '/tmp/claude-0/s/854341910147/scratchpad/voice/en_US-ryan-high.onnx'), '--length-scale', '0.75', '-f', raw], input=b'Ha ha ha ha! Ha ha!', check=True, capture_output=True)
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-af', 'asetrate=22050*1.45,aresample=22050,atempo=0.85', '-ac', '1', f], check=True); os.remove(raw)
        KIP_LAUGH = read(f)
    return KIP_LAUGH
# ---- beds
def babble(seconds, streams=12):
    n = int(seconds * SR); out = np.zeros(n, np.float32); pool = [read(s['file']) for s in T]
    for k in range(streams):
        sp = rng.uniform(1.25, 1.6); pos = int(rng.integers(0, SR))
        while pos < n:
            x = pool[rng.integers(len(pool))]; idx = np.arange(0, len(x) - 1, sp); y = np.interp(idx, np.arange(len(x)), x).astype(np.float32)[::-1]
            out[pos:pos + len(y)] += y[:max(0, n - pos)] * rng.uniform(0.5, 1.0); pos += len(y) + int(rng.integers(0, SR // 2))
    X = np.fft.rfft(out); f = np.fft.rfftfreq(n, 1 / SR); X[f > 1600] *= np.exp(-((f[f > 1600] - 1600) / 500) ** 2); return norm(np.fft.irfft(X, n))
def rumble():
    b = np.cumsum(rng.standard_normal(N)).astype(np.float32); b -= movavg(b, 2205); b = movavg(b, 40); b[:4410] = 0; b[-4410:] = 0
    return (b / (4 * np.sqrt((b ** 2).mean()))).astype(np.float32)
envC = np.zeros(N, np.float32); envB = np.zeros(N, np.float32); envR = np.zeros(N, np.float32)
for s in T:
    p = E[s['key']]['place']; i0, i1 = int(s['a'] * SR), int((s['a'] + s['d']) * SR)
    if p == 'classroom': envC[i0:i1] = 1
    elif p == 'bus': envB[i0:i1] = 1
    else: envR[i0:i1] = 1
sm = lambda e: movavg(e, int(0.4 * SR))
bed += np.tile(babble(30), N // (30 * SR) + 2)[:N] * sm(envC) * db(-33)
bed += rumble() * sm(envB) * db(-27)
room = band(rng.standard_normal(N).astype(np.float32), 80, 900); bed += norm(room) * sm(envR) * db(-52)
# ---- voice
for s in T: put(voice, s['a'] + PRE, read(s['file']))
# ---- per-story effects: (shot key, seconds into the shot, sound, gain dB)
FX = {
  'jar': [('1.0', 0.3, sparkle(), -24), ('1.3', PRE + 1.0, kip_laugh(), -10), ('1.5', PRE + 0.1, whoosh(1.0), -22), ('1.5', PRE + 1.1, ding(1320), -20),
          ('1.6', PRE + 0.7, clink(), -18), ('1.9', PRE + 1.5, pop(), -18), ('1.10', PRE + 0.1, sparkle(1.2), -24), ('1.10', PRE + 0.5, band(kip_laugh(), 400, 3000), -12),
          ('1.11', PRE + 0.8, kip_laugh(), -10), ('1.12', 0.4, kip_laugh(), -14)],
  'hic': [('1.0', 0.55, rewind(0.4), -22), ('1.0', 1.65, rewind(0.4), -22), ('1.0', 2.75, rewind(0.4), -22), ('1.1', PRE + 1.0, clink(), -16), ('1.1', PRE + 1.1, splash(), -16),
          ('1.3', PRE, rewind(1.4), -18), ('1.6', PRE + 0.15, rewind(0.6), -20), ('1.9', PRE + 0.2, rewind(0.3), -22), ('1.9', PRE + 0.85, rewind(0.3), -22), ('1.9', PRE + 1.5, rewind(0.3), -22),
          ('1.12', PRE + 0.2, thump(), -16), ('1.14', PRE + 0.15, clink(), -16), ('1.14', PRE + 0.3, splash(), -14), ('1.14', PRE + 0.9, kip_laugh(), -14)],
  'sneeze': [('1.0', 1.6, whoosh(0.35), -18), ('1.2', T0 := PRE + 0.4, whoosh(0.35), -18), ('1.4', PRE + 0.4, whoosh(0.35), -18), ('1.6', PRE + 0.4, whoosh(0.35), -18),
             ('1.10', PRE + 0.4, whoosh(0.35), -18), ('1.12', PRE + 1.7, whoosh(0.35), -18)],
  'sorry': [('1.0', PRE + 0.9, pop(), -16), ('1.1', PRE + 1.0, thump(), -16), ('1.3', PRE + 0.05, pop(), -15), ('1.4', PRE + 0.85, thump(), -18), ('1.5', PRE + 0.05, pop(), -15),
            ('1.7', PRE + 0.5, pop(), -16), ('1.7', PRE + 1.55, pop(), -16), ('1.7', PRE + 2.6, pop(), -16), ('1.12', PRE + 0.05, pop(), -15), ('1.13', 0.3, sparkle(), -26)],
}[NAME]
for k, t, x, g in FX: put(fx, key[k]['a'] + t, x, db(g))
if NAME == 'hic':  # the sit loop: a small swish on every rewind
    s = key['1.10']; t = s['a']
    while t < s['a'] + s['d'] - 0.3: put(fx, t, rewind(0.3), db(-24)); t += 1 / 1.6
if NAME == 'sorry':  # flowers popping while walking, bees buzzing
    s = key['1.6']; t = s['a'] + 0.1
    while t < s['a'] + s['d'] - 0.2: put(fx, t, pop(), db(-20)); t += 0.9
    s = key['1.9']; put(fx, s['a'], buzz(s['d']), db(-26))
out = np.clip(voice + fx + bed, -1, 1)
w = wave.open(f'{D}/mix_raw{SUF}.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close()
def lufs(f): r = subprocess.run(['ffmpeg', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr; return float([l for l in r.splitlines() if 'I:' in l][-1].split()[1])
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{D}/mix_raw{SUF}.wav', '-af', 'loudnorm=I=-14:TP=-1.5', '-ar', '48000', '-ac', '2', f'{D}/mix_n{SUF}.wav'], check=True)
g = -14 - lufs(f'{D}/mix_n{SUF}.wav')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{D}/mix_n{SUF}.wav', '-af', f'volume={g:.2f}dB,alimiter=limit=0.89', f'{D}/mix{SUF}.wav'], check=True)
g2 = -14 - lufs(f'{D}/mix{SUF}.wav')  # second pass, no limiter, lands on -14
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{D}/mix{SUF}.wav', '-af', f'volume={g2:.2f}dB', f'{D}/mix2{SUF}.wav'], check=True); os.replace(f'{D}/mix2{SUF}.wav', f'{D}/mix{SUF}.wav')
os.remove(f'{D}/mix_n{SUF}.wav'); os.remove(f'{D}/mix_raw{SUF}.wav')
print(NAME + SUF, 'mix', round(total, 2), 's', 'LUFS', lufs(f'{D}/mix{SUF}.wav'))
