# Join portrait frames (shorts/NAME) and the matching audio cut from audio/full2.wav into short_N.mp4 (1080x1920, -14 LUFS)
import json, subprocess, os, shutil
SHORTS = {'short_1': ['s1a', 's1b'], 'short_2': ['s2']}
for out, segs in SHORTS.items():
    tmp = f'shorts/_{out}'; shutil.rmtree(tmp, ignore_errors=True); os.makedirs(tmp)
    k = 0; parts = []
    for s in segs:
        r = json.load(open(f'shorts/{s}/range.json'))
        for i in range(r['n']):
            src = os.path.abspath(f'shorts/{s}/f{i:05d}.png')
            os.symlink(src, f'{tmp}/g{k:06d}.png'); k += 1
        parts.append((r['a'], r['n'] / 24))
    filt = ''.join(f'[1:a]atrim=start={a:.4f}:duration={d:.4f},asetpts=PTS-STARTPTS[a{i}];' for i, (a, d) in enumerate(parts))
    filt += ''.join(f'[a{i}]' for i in range(len(parts))) + f'concat=n={len(parts)}:v=0:a=1,loudnorm=I=-14:TP=-1.5,aresample=48000[a]'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '24', '-i', f'{tmp}/g%06d.png', '-i', 'audio/full2.wav',
        '-filter_complex', filt, '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p',
        '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', f'{out}.mp4'], check=True)
    shutil.rmtree(tmp); print(out, k / 24, 's')
