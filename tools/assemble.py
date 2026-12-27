# Map every global frame (24 fps) to its rendered part frame, then encode with the mixed audio.
import json, os, math, subprocess, shutil, sys
SUF = sys.argv[1] if len(sys.argv) > 1 else ''  # '' or '_es'
T = json.load(open(f'timeline{SUF}.json')); total = T[-1]['a'] + T[-1]['d']
parts = [(p, json.load(open(f'frames{SUF}/p{p:02d}/range.json'))) for p in range(1, 13)]
shutil.rmtree('frames/all', ignore_errors=True); os.makedirs('frames/all')
for g in range(math.ceil(total * 24)):
    t = g / 24
    p, r = next(((p, r) for p, r in parts if r['a'] - 1e-6 <= t < r['b']), parts[-1])
    i = min(r['n'], max(0, round((t - r['a']) * 24)))
    src = f'frames{SUF}/p{p:02d}/f{i:05d}.png'
    if not os.path.exists(src): src = f'frames{SUF}/p{p:02d}/f{i - 1:05d}.png'
    os.symlink(os.path.abspath(src), f'frames/all/g{g:06d}.png')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '24', '-i', 'frames/all/g%06d.png', '-i', f'audio/full{SUF}.wav' if SUF else 'audio/full2.wav',
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest',
  '-movflags', '+faststart', f'take-back-full{SUF}.mp4'], check=True)
shutil.rmtree('frames/all')
