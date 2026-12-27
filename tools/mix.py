# Narration + sound effects mix from timeline{SUF}.json and events{SUF}.json.
# python3 tools/mix.py [SUF]   (SUF '' for English, '_es' for Spanish) -> audio/full{SUF}_raw.wav
# No music here: the checklist wants real recorded tracks (Mixkit), never music made in code.
import json, wave, sys, numpy as np
SUF = sys.argv[1] if len(sys.argv) > 1 else ''
T = json.load(open(f'timeline{SUF}.json'))
E = {e['key']: e for e in json.load(open(f'events{SUF}.json'))}
SR = 22050; PRE = 0.12
total = T[-1]['a'] + T[-1]['d']
N = int((total + 1.0) * SR)
voice = np.zeros(N, np.float32); fx = np.zeros(N, np.float32); bed = np.zeros(N, np.float32)
rng = np.random.default_rng(7)
db = lambda d: 10 ** (d / 20)
def put(buf, t, x, g=1.0):
    i = int(t * SR); x = x[:max(0, N - i)]; buf[i:i + len(x)] += x * g
def movavg(x, n):  # fast moving average (same length)
    c = np.cumsum(np.concatenate([np.zeros(n // 2 + 1), x, np.zeros(n)]).astype(np.float64)); return ((c[n:n + len(x)] - c[:len(x)]) / n).astype(np.float32)
def fastlp(x, fc):  # FFT brick-ish lowpass, fine for beds
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[f > fc] *= np.exp(-((f[f > fc] - fc) / (fc * 0.3)) ** 2); return np.fft.irfft(X, len(x)).astype(np.float32)
def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x)).astype(np.float32)
def norm(x): return (x / (np.abs(x).max() + 1e-9)).astype(np.float32)
def read(path):
    w = wave.open(path); assert w.getframerate() == SR and w.getnchannels() == 1
    return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
# ---- effects (short, soft)
def rustle(d=0.32):
    n = int(d * SR); x = band(rng.standard_normal(n).astype(np.float32), 1800, 7000)
    crack = (rng.random(n) < 0.004).astype(np.float32); crack = np.convolve(crack, np.hanning(90), 'same')
    env = np.sin(np.linspace(0, np.pi, n)) ** 0.7
    return norm(x * (0.35 + crack * 2.0) * env)
def ding(f, d=1.3):
    t = np.arange(int(d * SR)) / SR
    x = sum(a * np.sin(2 * np.pi * f * m * t) for m, a in [(1, 1), (2.76, 0.35), (5.4, 0.12)])
    return norm(x * np.exp(-t * 3.2) * np.minimum(1, t * 400))
def knock():
    t = np.arange(int(0.12 * SR)) / SR
    x = np.sin(2 * np.pi * 110 * t) * np.exp(-t * 45) + 0.4 * band(rng.standard_normal(len(t)).astype(np.float32), 200, 1500) * np.exp(-t * 70)
    return norm(x)
def clap():
    n = int(0.06 * SR); t = np.arange(n) / SR
    return norm(band(rng.standard_normal(n).astype(np.float32), 700, 5000) * np.exp(-t * 60))
def hiss(d=0.7):
    n = int(d * SR); env = np.minimum(1, np.arange(n) / (0.05 * SR)) * np.exp(-np.arange(n) / (0.35 * SR))
    return norm(band(rng.standard_normal(n).astype(np.float32), 2500, 9000) * env)
# ---- beds
def babble(seconds, kids=True, streams=14):
    """crowd murmur built from the narration voice, pitched up for kids, blurred so no word is clear"""
    n = int(seconds * SR); out = np.zeros(n, np.float32)
    pool = [read(s['file']) for s in rng.choice(T, 40, replace=False)]
    for k in range(streams):
        sp = rng.uniform(1.25, 1.6) if kids else rng.uniform(0.85, 1.1)
        pos = rng.integers(0, SR)
        while pos < n:
            x = pool[rng.integers(len(pool))]; idx = np.arange(0, len(x) - 1, sp); y = np.interp(idx, np.arange(len(x)), x).astype(np.float32)
            y = y[::-1] if rng.random() < 0.5 else y  # reversed half the time: no words
            out[pos:pos + len(y)] += y[:max(0, n - pos)] * rng.uniform(0.5, 1.0); pos += len(y) + rng.integers(0, SR // 2)
    return norm(fastlp(out, 1600))
CLASS = babble(60, kids=True); HALL = babble(60, kids=False, streams=22)
def loop(src, d):
    reps = int(np.ceil(d * SR / len(src))) + 1; return np.tile(src, reps)[:int(d * SR)]
def bus_rumble(d):
    n = int(d * SR); b = np.cumsum(rng.standard_normal(n)).astype(np.float32); b -= movavg(b, 2205); b = movavg(b, 40); b[:4410] = 0; b[-4410:] = 0
    return (b / (4 * np.sqrt((b ** 2).mean()))).astype(np.float32)
# ---- voice: the note's voice sounds "inside paper"
NOTE_VOICE = {'3.8', '6.32', '8.5', '8.6', '8.7', '10.5', '10.7', '10.9', '10.14'}
for s in T:
    x = read(s['file'])
    if s['key'] in NOTE_VOICE:
        x = band(x, 350, 3200); x = x + 0.35 * np.concatenate([np.zeros(int(0.012 * SR), np.float32), x])[:len(x)]; x = norm(x) * 0.8
    put(voice, s['a'] + PRE, x)
# ---- beds per shot
QUIET = {f'6.{j}' for j in range(30, 39)} | {f'9.{j}' for j in range(14, 21)}
LAUGH = {'4.7', '6.45', '6.50', '9.6', '9.7', '11.17'}
env = np.zeros(N, np.float32); envH = np.zeros(N, np.float32); envB = np.zeros(N, np.float32)
for s in T:
    k, p = s['key'], E[s['key']]['place']; i0, i1 = int(s['a'] * SR), int((s['a'] + s['d']) * SR)
    if p == 'classroom' and k not in QUIET: env[i0:i1] = 2.2 if k in LAUGH else 1.0
    if p == 'hall' and k.startswith('9.') and k not in QUIET: envH[i0:i1] = 2.0 if k in LAUGH else 1.0
    if p == 'bus': envB[i0:i1] = 1.0
sm = lambda e: movavg(e, int(0.5 * SR))
bed += loop(CLASS, N / SR) * sm(env) * db(-31)
bed += loop(HALL, N / SR) * sm(envH) * db(-30)
bed += bus_rumble(N / SR) * sm(envB) * db(-27)
# ---- point effects
for s in T:
    k, a = s['key'], s['a']; e = E[k]
    for t0 in e['drops']: put(fx, a + t0 + 0.55, rustle(0.3), db(-20))
OPEN = {'1.8': 0.6, '3.6': 0.3, '3.7': 0.25, '6.30': 0.45, '6.31': 0.1, '8.1': 0.2, '10.4': 0.3, '10.6': 0.35, '10.8': 0.3, '10.13': 0.35}
key = {s['key']: s for s in T}
for k, t in OPEN.items(): put(fx, key[k]['a'] + t, rustle(0.45), db(-19))
put(fx, key['6.65']['a'] + PRE + 0.1, ding(659), db(-16)); put(fx, key['6.65']['a'] + PRE + 0.55, ding(523, 1.6), db(-16))
for k, ts in {'8.11': [0.32, 0.67], '10.0': [0.42, 0.77]}.items():
    for t in ts: put(fx, key[k]['a'] + t, knock(), db(-14))
put(fx, key['1.0']['a'] + key['1.0']['d'] * 0.42, hiss(), db(-24))
cl = key['7.11']; t = cl['a'] + 0.2
while t < cl['a'] + cl['d'] - 0.3: put(fx, t, clap(), db(-22) * rng.uniform(0.7, 1)); t += 1 / 4.3 + rng.uniform(-0.02, 0.02)
out = np.clip(voice + fx + bed, -1, 1)
w = wave.open(f'audio/full{SUF}_raw.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close()
print('ok', round(total, 2))
