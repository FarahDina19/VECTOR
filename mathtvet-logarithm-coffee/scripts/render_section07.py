"""Section 07 (Back to Everyday Life) renderer: 1920x1080, 30 fps, silent, Pillow + FFmpeg.
Reads duration and captions from project.json. Usage: python render_section07.py <output.mp4>."""
import json, math, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageChops, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
W, H, FPS = 1920, 1080, 30
sec = [s for s in json.loads((ROOT / 'project.json').read_text(encoding='utf-8'))['sections'] if s['id'] == '07-real-life-application'][0]
DUR = float(sec['duration_s'])
CUES = [(c['start_s'], c['end_s'], c['text']) for c in sec['cues']]
OUT = Path(sys.argv[1])

NAVY = (16, 36, 58); DARK = (8, 20, 34); CREAM = (255, 248, 236); TEAL = (0, 127, 130)
TEAL_L = (104, 204, 204); ORANGE = (232, 140, 65); MUTED = (150, 165, 178); GRID = (38, 62, 88); CARD = (12, 30, 50)
FB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; FR = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
f_big = ImageFont.truetype(FB, 84); f_sub = ImageFont.truetype(FB, 44); f_lab = ImageFont.truetype(FR, 28)
f_lab_b = ImageFont.truetype(FB, 32); f_card = ImageFont.truetype(FR, 32); f_card_b = ImageFont.truetype(FB, 34)
f_cap = ImageFont.truetype(FR, 46); f_small = ImageFont.truetype(FR, 26)

def sm(x):
    x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
def win(t, t0, t1, f):
    if t < t0 or t > t1: return 0.0
    return sm(min((t - t0) / f, (t1 - t) / f, 1.0))
def model(t): return 24 + 56 * 0.5 ** (t / 10)

# graph: t = 0..30 min, T = 20..80 °C
X0, X1, Y0, Y1 = 1000, 1760, 740, 260
def PX(t): return X0 + t / 30 * (X1 - X0)
def PY(T): return Y0 - (T - 20) / 60 * (Y0 - Y1)

grad = Image.linear_gradient('L').resize((W, H))
base = Image.composite(Image.new('RGB', (W, H), DARK), Image.new('RGB', (W, H), NAVY), grad)
rad = Image.radial_gradient('L').resize((W, H))
vig = rad.point([int(255 - 0.5 * v) for v in range(256)]); vig = Image.merge('RGB', (vig, vig, vig))
glow = Image.new('L', (W, H), 0)
ImageDraw.Draw(glow).ellipse((480 - 360, 580 - 360, 480 + 360, 580 + 360), fill=255)
glow = glow.filter(ImageFilter.GaussianBlur(140))

def build_static():
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    C = CREAM + (255,)
    # cup (same drawing as Section 02, shifted left)
    d.ellipse((150, 700, 630, 752), fill=(5, 14, 24, 170))
    d.ellipse((170, 676, 610, 736), fill=(206, 196, 182, 255))
    d.ellipse((500, 520, 612, 640), outline=C, width=22)
    d.rounded_rectangle((240, 470, 540, 700), radius=40, fill=C)
    d.ellipse((240, 440, 540, 500), fill=(236, 228, 216, 255))
    d.ellipse((256, 452, 524, 492), fill=(101, 67, 45, 255))
    # graph
    for T in (20, 40, 60, 80):
        d.line((X0, PY(T), X1, PY(T)), fill=GRID + (255,), width=2)
        d.text((X0 - 14, PY(T)), f"{T}", font=f_lab, fill=MUTED + (255,), anchor='rm')
    for t in (0, 10, 20, 30):
        d.text((PX(t), Y0 + 16), f"{t}", font=f_lab, fill=MUTED + (255,), anchor='ma')
    d.line((X0, Y1 - 10, X0, Y0), fill=C, width=4)
    d.line((X0, Y0, X1 + 10, Y0), fill=C, width=4)
    d.text((X1, Y0 + 50), "Masa (min)", font=f_lab, fill=C, anchor='ra')
    d.text((X0 + 12, Y1 - 24), "Suhu (°C)", font=f_lab, fill=C, anchor='lm')
    d.text((120, 66), "MATHTVET  /  KEHIDUPAN HARIAN", font=f_small, fill=TEAL_L + (255,))
    d.text((1805, 66), "07 / 08", font=f_small, fill=MUTED + (255,), anchor='ra')
    d.rectangle((0, 900, W, H), fill=DARK + (228,))
    return im
STATIC = build_static()

def dashed(d, x0, x1, y, col, w=3):
    x = x0
    while x < x1:
        d.line((x, y, min(x + 16, x1), y), fill=col, width=w); x += 28

_m = ImageDraw.Draw(Image.new('RGB', (1, 1)))

def frame(i):
    t = i / FPS
    warm = 1 - 0.35 * sm((t - 10) / 8)           # glow cools slightly as the model reaches 20 min
    k = 0.30 * warm
    img = Image.composite(Image.new('RGB', (W, H), ORANGE),
                          base, glow.point([int(v * k) for v in range(256)]))
    img = Image.alpha_composite(img.convert('RGBA'), STATIC)
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    # gentle steam
    s = 0.5
    for j in range(3):
        x0 = 390 - 50 + j * 50; prev = None
        for n in range(61):
            y = 430 - 260 * s * n / 60
            x = x0 + 16 * math.sin(n / 6.0 + j * 1.7 + t * 1.8) * (0.4 + n / 60)
            if prev: d.line((prev[0], prev[1], x, y), fill=(235, 235, 235, int(110 * (1 - n / 60))), width=6)
            prev = (x, y)
    # headline values
    a1 = win(t, 0.5, DUR, 0.6)
    d.text((120, 170), "20 minit", font=f_big, fill=ORANGE + (int(255 * a1),), anchor='lm')
    d.text((120, 262), "Suhu sasaran: 38°C", font=f_sub, fill=TEAL_L + (int(255 * a1),), anchor='lm')
    # curve, drawn 2 s to 13 s
    prog = sm((t - 2.0) / 11.0)
    if prog > 0:
        tmax = 30 * prog; pts = []
        for n in range(241):
            tt = tmax * n / 240; pts.append((PX(tt), PY(model(tt))))
        d.line(pts, fill=TEAL_L + (255,), width=7, joint='curve')
    # highlighted 20-minute point (38 °C) and 30-minute point (31 °C)
    a20 = win(t, 8.0, DUR, 0.4)
    if a20 > 0:
        dashed(d, X0, X1, PY(38), ORANGE + (int(200 * a20),), 3)
        px, py = PX(20), PY(38)
        d.ellipse((px - 14, py - 14, px + 14, py + 14), fill=ORANGE + (int(255 * a20),))
        lx, ly = PX(20) + 60, PY(54)
        d.line((px + 10, py - 10, lx - 6, ly + 6), fill=ORANGE + (int(255 * a20),), width=3)
        d.text((lx, ly), "38°C  ·  20 minit", font=f_lab_b, fill=ORANGE + (int(255 * a20),), anchor='lm')
    a30 = win(t, 13.0, DUR, 0.4)
    if a30 > 0:
        px, py = PX(30), PY(31)
        d.ellipse((px - 10, py - 10, px + 10, py + 10), fill=TEAL_L + (int(255 * a30),))
        d.text((px - 6, py - 26), "31°C", font=f_lab_b, fill=TEAL_L + (int(255 * a30),), anchor='rm')
    # caveat card: ideal model, not a drinking-safety guide
    ac = win(t, 16.0, DUR, 0.6)
    if ac > 0:
        off = 40 * (1 - sm((t - 16.0) / 0.8))
        d.rounded_rectangle((120, 800 + off, 1000, 880 + off), radius=20, fill=CARD + (int(240 * ac),),
                            outline=ORANGE + (int(255 * ac),), width=3)
        d.text((150, 826 + off), "Model ideal, bukan bacaan sebenar", font=f_card_b, fill=ORANGE + (int(255 * ac),), anchor='lm')
        d.text((150, 862 + off), "Bukan panduan keselamatan minuman", font=f_card, fill=CREAM + (int(255 * ac),), anchor='lm')
    for c0, c1, txt in CUES:
        acp = win(t, c0, c1, 0.25)
        if acp > 0:
            col = CREAM + (int(255 * acp),)
            if _m.textlength(txt, font=f_cap) > 1700:   # wrap long captions onto two lines
                words = txt.split(); half = len(words) // 2
                d.text((960, 972), ' '.join(words[:half]), font=f_cap, fill=col, anchor='mm')
                d.text((960, 1014), ' '.join(words[half:]), font=f_cap, fill=col, anchor='mm')
            else:
                d.text((960, 990), txt, font=f_cap, fill=col, anchor='mm')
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
    n = int(round(DUR * FPS))
    for i in range(n): p.stdin.write(frame(i).tobytes())
    p.stdin.close()
    if p.wait() != 0: raise SystemExit('FFmpeg failed')
    print('wrote', OUT, n, 'frames')
