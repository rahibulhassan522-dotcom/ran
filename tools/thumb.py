# Thumbnail: previews/thumb1.png (render.mjs thumb 1, 2560x1440) -> thumbnail.jpg 1280x720. No words.
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance, ImageChops
W, H = 1280, 720
im = Image.open('previews/thumb1.png').convert('RGB').resize((W, H), Image.LANCZOS)
im = ImageEnhance.Color(im).enhance(1.22); im = ImageEnhance.Contrast(im).enhance(1.12); im = ImageEnhance.Sharpness(im).enhance(1.3)
# warm magic glow from the box (lower left), screen-blended
g = Image.new('RGB', (W, H), (0, 0, 0)); d = ImageDraw.Draw(g)
d.ellipse((170, 260, 620, 740), fill=(255, 190, 70)); g = g.filter(ImageFilter.GaussianBlur(110))
im = ImageChops.screen(im, ImageEnhance.Brightness(g).enhance(0.75))
# sparkles around the flying notes
s = Image.new('RGBA', (W, H), (0, 0, 0, 0)); sd = ImageDraw.Draw(s)
for x, y, r in [(150, 120, 16), (330, 70, 12), (470, 250, 10), (120, 330, 11), (560, 140, 9), (260, 420, 13)]:
    sd.polygon([(x, y - r * 2), (x + r * 0.45, y - r * 0.45), (x + r * 2, y), (x + r * 0.45, y + r * 0.45), (x, y + r * 2), (x - r * 0.45, y + r * 0.45), (x - r * 2, y), (x - r * 0.45, y - r * 0.45)], fill=(255, 250, 210, 235))
glow = s.filter(ImageFilter.GaussianBlur(6))
im = Image.alpha_composite(Image.alpha_composite(im.convert('RGBA'), glow), s)
# vignette
v = Image.new('L', (W, H), 0); ImageDraw.Draw(v).ellipse((-220, -180, W + 220, H + 180), fill=255); v = v.filter(ImageFilter.GaussianBlur(140))
im = Image.composite(im.convert('RGB'), ImageEnhance.Brightness(im.convert('RGB')).enhance(0.6), v)
im.save('thumbnail.jpg', quality=93); print('ok')
