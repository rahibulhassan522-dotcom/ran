# Thumbnail (no words, works for every language): hero's hand at lips + glowing note inset.
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
W, H = 1280, 720
hero = Image.open('previews/9.16_0.6.png').convert('RGB')
bg = hero.resize((int(W * 1.3), int(H * 1.3)), Image.LANCZOS).crop((200, 120, 200 + W, 120 + H))
bg = ImageEnhance.Color(bg).enhance(1.25); bg = ImageEnhance.Contrast(bg).enhance(1.08)
# soft dark vignette on the right so the inset pops
v = Image.new('L', (W, H), 0); d = ImageDraw.Draw(v); d.ellipse((-300, -200, 900, 920), fill=255); v = v.filter(ImageFilter.GaussianBlur(160))
bg = Image.composite(bg, ImageEnhance.Brightness(bg).enhance(0.55), v)
note = Image.open('previews/3.8_0.6.png').convert('RGB').crop((520, 380, 900, 720))
note = ImageEnhance.Color(note).enhance(1.2).resize((380, 340), Image.LANCZOS)
R = 300; cx, cy = 1010, 380
inset = note.resize((R, int(R * 340 / 380))); sq = Image.new('RGB', (R, R), (255, 230, 120)); sq.paste(inset, (0, (R - inset.height) // 2))
mask = Image.new('L', (R, R), 0); ImageDraw.Draw(mask).ellipse((0, 0, R, R), fill=255)
glow = Image.new('RGBA', (W, H), (0, 0, 0, 0)); g = ImageDraw.Draw(glow)
g.ellipse((cx - R // 2 - 45, cy - R // 2 - 45, cx + R // 2 + 45, cy + R // 2 + 45), fill=(255, 220, 80, 230))
glow = glow.filter(ImageFilter.GaussianBlur(28)); bg = Image.alpha_composite(bg.convert('RGBA'), glow)
ring = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(ring).ellipse((cx - R // 2 - 10, cy - R // 2 - 10, cx + R // 2 + 10, cy + R // 2 + 10), fill=(255, 255, 255, 255))
bg = Image.alpha_composite(bg, ring); bg.paste(sq, (cx - R // 2, cy - R // 2), mask)
# curved arrow from the lips to the note
a = ImageDraw.Draw(bg)
import math
pts = [(672 + 140 * u, 362 - 28 * math.sin(math.pi * u) + 30 * u) for u in [i / 24 for i in range(25)]]
a.line(pts, fill=(255, 255, 255), width=22, joint='curve'); a.line(pts, fill=(255, 70, 90), width=12, joint='curve')
ex, ey = pts[-1]; a.polygon([(ex + 44, ey + 14), (ex - 4, ey - 26), (ex - 6, ey + 34)], fill=(255, 70, 90), outline=(255, 255, 255), width=5)
bg.convert('RGB').save('thumbnail.png'); bg.convert('RGB').save('thumbnail.jpg', quality=92)
print('ok')
