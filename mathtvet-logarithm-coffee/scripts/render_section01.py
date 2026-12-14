"""Section 01 (Everyday Life Hook) renderer: 1920x1080, 30 fps, silent, Pillow + FFmpeg.
Usage: python render_section01.py <output.mp4>. No formulas or numbers appear in this scene."""
import math, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageChops, ImageFilter

W, H, FPS, DUR = 1920, 1080, 30, 24.0
OUT = Path(sys.argv[1])
NAVY = (16, 36, 58); DARK = (8, 20, 34); CREAM = (255, 248, 236); TEAL = (0, 127, 130)
TEAL_L = (104, 204, 204); ORANGE = (232, 140, 65); MUTED = (150, 165, 178)
FB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
FR = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
f_title = ImageFont.truetype(FB, 92); f_cap = ImageFont.truetype(FR, 46)
f_small = ImageFont.truetype(FR, 26); f_lab = ImageFont.truetype(FR, 30)

CUES = [(0.0, 7.0, "Pernah buat kopi, tetapi terpaksa tunggu kerana terlalu panas?"),
        (7.0, 14.0, "Selepas beberapa minit, kopi semakin sejuk."),
        (14.0, 23.6, "Adakah kita boleh anggarkan masa menunggu?")]
ONSCREEN = [(0.8, 4.0, "Kopi terlalu panas?", CREAM),
            (9.5, 14.0, "Kopi semakin sejuk...", TEAL_L),
            (17.0, 23.0, "Berapa lama perlu menunggu?", ORANGE)]

def sm(x):
    x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
def win(t, t0, t1, f):
    if t < t0 or t > t1: return 0.0
    return sm(min((t - t0) / f, (t1 - t) / f, 1.0))
def mix(a, b, k): return tuple(int(round(a[i] + (b[i] - a[i]) * k)) for i in range(3))

grad = Image.linear_gradient('L').resize((W, H))
base = Image.composite(Image.new('RGB', (W, H), DARK), Image.new('RGB', (W, H), NAVY), grad)
rad = Image.radial_gradient('L').resize((W, H))
vig = rad.point([int(255 - 0.5 * v) for v in range(256)])
vig = Image.merge('RGB', (vig, vig, vig))
glow = Image.new('L', (W, H), 0)
ImageDraw.Draw(glow).ellipse((620 - 420, 600 - 420, 620 + 420, 600 + 420), fill=255)
glow = glow.filter(ImageFilter.GaussianBlur(140))

def build_static():
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    C = CREAM + (255,)
    d.ellipse((380, 700, 860, 752), fill=(5, 14, 24, 170))           # cup shadow
    d.ellipse((400, 676, 840, 736), fill=(206, 196, 182, 255))        # saucer
    d.ellipse((730, 520, 842, 640), outline=C, width=22)              # handle
    d.rounded_rectangle((470, 470, 770, 700), radius=40, fill=C)      # cup body
    d.ellipse((470, 440, 770, 500), fill=(236, 228, 216, 255))        # rim
    d.ellipse((486, 452, 754, 492), fill=(101, 67, 45, 255))          # coffee
    d.rounded_rectangle((1020, 300, 1060, 700), radius=20, fill=(10, 28, 46, 255), outline=MUTED + (255,), width=4)
    d.ellipse((998, 688, 1082, 772), fill=(10, 28, 46, 255), outline=MUTED + (255,), width=4)
    for k in range(6):
        y = 640 - k * 60
        d.line((1066, y, 1082, y), fill=MUTED + (255,), width=3)
    d.text((1040, 840), "suhu", font=f_lab, fill=C, anchor='mm')
    cx, cy, r = 1400, 520, 150
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(12, 30, 50, 255), outline=C, width=8)
    for k in range(12):
        a = 2 * math.pi * k / 12 - math.pi / 2
        d.line((cx + 128 * math.cos(a), cy + 128 * math.sin(a), cx + 142 * math.cos(a), cy + 142 * math.sin(a)), fill=MUTED + (255,), width=5)
    d.text((cx, 725), "masa", font=f_lab, fill=C, anchor='mm')
    d.text((115, 66), "MATHTVET  /  KEHIDUPAN HARIAN", font=f_small, fill=TEAL_L + (255,))
    d.text((1805, 66), "01 / 08", font=f_small, fill=MUTED + (255,), anchor='ra')
    d.rectangle((0, 900, W, H), fill=DARK + (228,))                    # caption band (bottom 17%)
    return im

STATIC = build_static()

def frame(i):
    t = i / FPS
    w = 1 - sm(t / 20.0)                       # warmth: 1 = hot, 0 = cooled (teal)
    k = 0.12 + 0.40 * w
    col = mix(TEAL, ORANGE, w)
    img = Image.composite(Image.new('RGB', (W, H), col), base, glow.point([int(v * k) for v in range(256)]))
    img = Image.alpha_composite(img.convert('RGBA'), STATIC)
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    s = w ** 0.7                               # steam strength
    if s > 0.02:
        for j in range(3):
            x0 = 620 - 50 + j * 50; prev = None
            for n in range(61):
                y = 430 - 280 * s * n / 60
                x = x0 + 16 * math.sin(n / 6.0 + j * 1.7 + t * 1.8) * (0.4 + n / 60)
                if prev: d.line((prev[0], prev[1], x, y), fill=(235, 235, 235, int(170 * s * (1 - n / 60))), width=6)
                prev = (x, y)
    level = 0.25 + 0.70 * w                    # thermometer column
    mc = mix(TEAL, ORANGE, w) + (255,)
    d.rectangle((1028, 700 - 400 * level, 1052, 700), fill=mc)
    d.ellipse((1004, 694, 1076, 766), fill=mc)
    a = -math.pi / 2 + 2 * math.pi * t / 24.0  # clock hand
    cx, cy = 1400, 520
    d.line((cx, cy, cx + 115 * math.cos(a), cy + 115 * math.sin(a)), fill=CREAM + (255,), width=9)
    d.ellipse((cx - 10, cy - 10, cx + 10, cy + 10), fill=ORANGE + (255,))
    for t0, t1, txt, c in ONSCREEN:
        al = win(t, t0, t1, 0.5)
        if al > 0: d.text((960, 230), txt, font=f_title, fill=c + (int(255 * al),), anchor='mm')
    for c0, c1, txt in CUES:
        al = win(t, c0, c1, 0.25)
        if al > 0: d.text((960, 990), txt, font=f_cap, fill=CREAM + (int(255 * al),), anchor='mm')
    d.rectangle((0, 1072, int(W * t / DUR), H), fill=ORANGE + (255,))
    img = Image.alpha_composite(img, ov).convert('RGB')
    fade = min(1.0, t / 0.8, (DUR - t) / 0.8)
    if fade < 1.0: img = Image.blend(Image.new('RGB', (W, H), (0, 0, 0)), img, max(0.0, fade))
    return ImageChops.multiply(img, vig)

if __name__ == '__main__':
    OUT.parent.mkdir(parents=True, exist_ok=True)
    cmd = ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pixel_format', 'rgb24',
           '-video_size', f'{W}x{H}', '-framerate', str(FPS), '-i', '-', '-an', '-c:v', 'libx264',
           '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(OUT)]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    n = int(DUR * FPS)
    for i in range(n): p.stdin.write(frame(i).tobytes())
    p.stdin.close()
    if p.wait() != 0: raise SystemExit('FFmpeg failed')
    print('wrote', OUT, n, 'frames')
