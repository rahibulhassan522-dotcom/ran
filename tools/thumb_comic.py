# Comic-style thumbnail from previews/layer_*.png (render.mjs layer bg hero dani lund). No words.
import json, numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance, ImageChops
W, H = 2560, 1440
def load(n):
    a = np.asarray(Image.open(f'previews/layer_{n}.png').convert('RGB')).astype(np.float32)
    d = np.sqrt((a[..., 0] - 255) ** 2 + a[..., 1] ** 2 + (a[..., 2] - 255) ** 2)
    al = np.clip((d - 60) / 90, 0, 1)
    # despill magenta on the edges
    m = np.minimum(a[..., 0], a[..., 2]) - a[..., 1]; sp = np.clip(m, 0, None) * (1 - al) * 0.9
    a[..., 0] -= sp; a[..., 2] -= sp
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); A = Image.fromarray((al * 255).astype(np.uint8))
    return im, A, json.load(open(f'previews/layer_{n}.json'))
def ink(im, A):
    """comic look: punchy color, posterized shading, dark ink on edges, thick black outline"""
    im = ImageEnhance.Color(im).enhance(1.45); im = ImageEnhance.Contrast(im).enhance(1.15)
    g = np.asarray(im.convert('L').filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32)
    gx = np.abs(np.diff(g, axis=1, prepend=g[:, :1])); gy = np.abs(np.diff(g, axis=0, prepend=g[:1]))
    e = np.clip((np.maximum(gx, gy) - 7) / 10, 0, 1)
    e = np.asarray(Image.fromarray((e * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3))).astype(np.float32) / 255
    a = np.asarray(im).astype(np.float32) * (1 - 0.85 * e[..., None])
    im = Image.fromarray(a.astype(np.uint8))
    out = A.filter(ImageFilter.MaxFilter(15)).filter(ImageFilter.GaussianBlur(1.5))
    return im, A, out
def mouth_laugh(d, cx, cy, s):
    w, h = 1.2 * s, 0.8 * s; lw = int(s * 0.07)
    box = (cx - w / 2, cy - h, cx + w / 2, cy + h)  # lower half of this ellipse = open laughing "D"
    d.chord(box, 0, 180, fill=(120, 20, 35))
    d.chord((cx - w * 0.28, cy + h * 0.35, cx + w * 0.28, cy + h * 1.05), 180, 360, fill=(240, 110, 130))
    d.chord((cx - w / 2 + lw, cy - h * 0.25, cx + w / 2 - lw, cy + h * 0.28), 0, 180, fill=(255, 255, 255))
    d.chord(box, 0, 180, outline=(15, 10, 10), width=lw)
def mouth_shout(d, cx, cy, s):
    w, h = 1.0 * s, 0.75 * s
    box = (cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2)
    d.rounded_rectangle(box, radius=int(h * 0.45), fill=(120, 20, 35), outline=(15, 10, 10), width=int(s * 0.07))
    d.rounded_rectangle((cx - w * 0.38, cy - h / 2 + s * 0.05, cx + w * 0.38, cy - h * 0.22), radius=8, fill=(255, 255, 255))
    d.rounded_rectangle((cx - w * 0.3, cy + h * 0.2, cx + w * 0.3, cy + h / 2 - s * 0.05), radius=12, fill=(240, 110, 130))
    d.rounded_rectangle(box, radius=int(h * 0.45), outline=(15, 10, 10), width=int(s * 0.07))
def place(canvas, n, hx, hy, scale, mouth=None, glow=None, flip=False):
    im, A, inf = load(n)
    im, A, out = ink(im, A)
    if mouth:
        d = ImageDraw.Draw(im); mx, my = inf['mouth'][0] * W, inf['mouth'][1] * H; s = inf['r'] * H * 0.62
        (mouth_laugh if mouth == 'laugh' else mouth_shout)(d, mx, my + s * 0.1, s)
    if flip: im, A, out = [x.transpose(Image.FLIP_LEFT_RIGHT) for x in (im, A, out)]; inf['head'][0] = 1 - inf['head'][0]
    sz = (int(W * scale), int(H * scale))
    im, A, out = im.resize(sz, Image.LANCZOS), A.resize(sz, Image.LANCZOS), out.resize(sz, Image.LANCZOS)
    ox, oy = int(hx - inf['head'][0] * sz[0]), int(hy - inf['head'][1] * sz[1])
    if glow:
        gl = Image.new('RGB', canvas.size, (0, 0, 0)); gm = Image.new('L', canvas.size, 0); gm.paste(out.filter(ImageFilter.MaxFilter(41)), (ox, oy))
        gl.paste(Image.new('RGB', canvas.size, glow), (0, 0), gm.filter(ImageFilter.GaussianBlur(55)))
        canvas = ImageChops.screen(canvas, gl); canvas = ImageChops.screen(canvas, gl)
    black = Image.new('RGB', sz, (12, 8, 18))
    canvas.paste(black, (ox, oy), out); canvas.paste(im, (ox, oy), A)
    return canvas, (ox, oy, sz, inf)
# background: sunny classroom, soft and saturated
bg = Image.open('previews/layer_bg.png').convert('RGB').resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(9))
bg = ImageEnhance.Color(bg).enhance(1.6); bg = ImageEnhance.Brightness(bg).enhance(1.08)
canvas = bg
canvas, _ = place(canvas, 'dani', 450, 690, 1.13, mouth='laugh')
canvas, L = place(canvas, 'lund', 1990, 660, 1.22, mouth='shout')
canvas, Hh = place(canvas, 'hero', 1280, 650, 1.17, glow=(255, 70, 200))
# sweat drops beside the hero's head (effects beside the head, never on the face)
d = ImageDraw.Draw(canvas)
ox, oy, sz, inf = Hh; hx, hy, r = ox + inf['head'][0] * sz[0], oy + inf['head'][1] * sz[1], inf['r'] * sz[1]
for dx, dy, s in [(1.12, -0.25, 70), (1.25, 0.05, 48), (-1.15, -0.1, 55)]:
    x, y = hx + dx * r, hy + dy * r
    d.polygon([(x, y - s * 1.5), (x + s * 0.62, y), (x - s * 0.62, y)], fill=(120, 210, 255), outline=(15, 10, 10))
    d.ellipse((x - s * 0.66, y - s * 0.66, x + s * 0.66, y + s * 0.66), fill=(120, 210, 255), outline=(15, 10, 10), width=8)
    d.ellipse((x - s * 0.3, y - s * 0.35, x - s * 0.05, y - s * 0.05), fill=(255, 255, 255))
# shock lines over the hero's head
for a in np.linspace(-2.4, -0.75, 5):
    x0, y0 = hx + np.cos(a) * r * 1.2, hy + np.sin(a) * r * 1.2; x1, y1 = hx + np.cos(a) * r * 1.45, hy + np.sin(a) * r * 1.45
    d.line((x0, y0, x1, y1), fill=(15, 10, 10), width=22); d.line((x0, y0, x1, y1), fill=(255, 230, 60), width=10)
# vignette + final
v = Image.new('L', (W, H), 0); ImageDraw.Draw(v).ellipse((-400, -300, W + 400, H + 300), fill=255); v = v.filter(ImageFilter.GaussianBlur(220))
canvas = Image.composite(canvas, ImageEnhance.Brightness(canvas).enhance(0.7), v)
canvas.resize((1280, 720), Image.LANCZOS).save('thumbnail_comic.jpg', quality=93); print('ok')
