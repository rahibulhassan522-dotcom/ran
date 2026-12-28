# shorts/NAME/fNNNNN.png + stories/NAME/mix.wav -> short_NAME.mp4 (1080x1920, 24 fps)
import json, subprocess, sys, os
SUF = os.environ.get('SUF', '')  # SUF=_es for the Spanish dub
for name in sys.argv[1:]:
    r = json.load(open(f'shorts/{name}{SUF}/range.json'))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '24', '-i', f'shorts/{name}{SUF}/f%05d.png', '-i', f'stories/{name}/mix{SUF}.wav',
        '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k',
        '-shortest', '-movflags', '+faststart', f'short_{name}{SUF}.mp4'], check=True)
    print(name, r['n'] / 24, 's')
