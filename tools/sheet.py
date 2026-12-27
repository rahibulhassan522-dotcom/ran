import sys,glob
from PIL import Image
fs=sys.argv[2:] or sorted(glob.glob('previews/*.png'))
ims=[Image.open(f).resize((640,360)) for f in fs]
s=Image.new('RGB',(1280,360*((len(ims)+1)//2)))
for i,im in enumerate(ims): s.paste(im,((i%2)*640,(i//2)*360))
s.save(sys.argv[1])
