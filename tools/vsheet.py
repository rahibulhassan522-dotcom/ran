# contact sheet of portrait story stills: python3 tools/vsheet.py STORY OUT.png
import sys, glob, os
from PIL import Image
st, out = sys.argv[1], sys.argv[2]
fs = sorted(glob.glob(f'previews/{st}/*.png'), key=lambda f: [float(x) for x in os.path.basename(f)[:-4].replace('_', '.').split('.')[:3]])
cols = 7; w, h = 216, 384; rows = (len(fs) + cols - 1) // cols
s = Image.new('RGB', (cols * w, rows * h), (30, 30, 30))
for i, f in enumerate(fs): s.paste(Image.open(f).resize((w, h)), ((i % cols) * w, (i // cols) * h))
s.save(out)
