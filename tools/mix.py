import json, wave, numpy as np, sys
T = json.load(open('timeline.json'))
SR = 22050
total = T[-1]['a'] + T[-1]['d']
out = np.zeros(int((total + 0.5) * SR), np.float32)
for s in T:
    w = wave.open(s['file']); assert w.getframerate() == SR and w.getnchannels() == 1
    x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    i = int((s['a'] + 0.12) * SR); out[i:i + len(x)] += x[:len(out) - i]
# soft bus rumble on the bus shots
bus = lambda k: k.split('.')[0] in ('1', '3', '12') or (k.startswith('6.') and 20 <= int(k.split('.')[1]) <= 25)
env = np.zeros_like(out)
for s in T:
    if bus(s['key']): env[int(s['a'] * SR):int((s['a'] + s['d']) * SR)] = 1
k = int(0.4 * SR); env = np.convolve(env, np.ones(k) / k, 'same')
rng = np.random.default_rng(3); n = rng.standard_normal(len(out)).astype(np.float32)
b = np.cumsum(n); b -= np.convolve(b, np.ones(2205) / 2205, 'same'); b /= np.abs(b).max() + 1e-9
out += b * env * 0.05
out = np.clip(out, -1, 1)
w = wave.open('audio/full_raw.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close()
print('ok', total)
