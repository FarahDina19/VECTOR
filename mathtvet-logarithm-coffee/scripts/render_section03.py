"""Section 03 (Everyday Life to Mathematics) renderer: 1920x1080, 30 fps, silent, Pillow + FFmpeg.
Reads duration and captions from project.json. Usage: python render_section03.py <output.mp4>."""
import json, math, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageChops, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
W, H, FPS = 1920, 1080, 30
sec = [s for s in json.loads((ROOT / 'project.json').read_text(encoding='utf-8'))['sections'] if s['id'] == '03-math-bridge'][0]
DUR = float(sec['duration_s'])
CUES = [(c['start_s'], c['end_s'], c['text']) for c in sec['cues']]
OUT = Path(sys.argv[1])

NAVY = (16, 36, 58); DARK = (8, 20, 34); CREAM = (255, 248, 236); TEAL = (0, 127, 130)
TEAL_L = (104, 204, 204); ORANGE = (232, 140, 65); MUTED = (150, 165, 178); GRID = (38, 62, 88)
FB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; FR = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
f_h = ImageFont.truetype(FB, 44); f_th = ImageFont.truetype(FB, 32); f_td = ImageFont.truetype(FB, 40)
f_lab = ImageFont.truetype(FR, 28); f_ann = ImageFont.truetype(FB, 30); f_cap = ImageFont.truetype(FR, 46)
f_small = ImageFont.truetype(FR, 26)

def sm(x):
    x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
def win(t, t0, t1, f):
    if t < t0 or t > t1: return 0.0
    return sm(min((t - t0) / f, (t1 - t) / f, 1.0))

# plot geometry: t = 0..30 min on x, T = 20..80 °C on y
X0, X1, Y0, Y1 = 900, 1750, 760, 250
def PX(t): return X0 + t / 30 * (X1 - X0)
def PY(T): return Y0 - (T - 20) / 60 * (Y0 - Y1)
def model(t): return 24 + 56 * 0.5 ** (t / 10)
DATA = [(0, 80), (10, 52), (20, 38), (30, 31)]
ROW_T = [4.0 + 5 * k for k in range(4)]           # reveal times for each reading

grad = Image.linear_gradient('L').resize((W, H))
base = Image.composite(Image.new('RGB', (W, H), DARK), Image.new('RGB', (W, H), NAVY), grad)
rad = Image.radial_gradient('L').resize((W, H))
vig = rad.point([int(255 - 0.5 * v) for v in range(256)]); vig = Image.merge('RGB', (vig, vig, vig))

def build_static():
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    C = CREAM + (255,)
    d.text((115, 66), "MATHTVET  /  KEHIDUPAN HARIAN", font=f_small, fill=TEAL_L + (255,))
    d.text((1805, 66), "03 / 08", font=f_small, fill=MUTED + (255,), anchor='ra')
    d.text((130, 160), "Jadual: masa dan suhu", font=f_h, fill=C, anchor='lm')
    d.text((900, 160), "Graf: suhu melawan masa", font=f_h, fill=C, anchor='lm')
    # table frame
    d.rounded_rectangle((130, 230, 700, 640), radius=20, outline=GRID, width=3, fill=(12, 30, 50, 255))
    d.text((250, 270), "Masa (min)", font=f_th, fill=MUTED + (255,), anchor='mm')
    d.text((520, 270), "Suhu (°C)", font=f_th, fill=MUTED + (255,), anchor='mm')
    d.line((150, 306, 680, 306), fill=GRID + (255,), width=3)
    # graph grid and axes
    for T in (20, 40, 60, 80):
        d.line((X0, PY(T), X1, PY(T)), fill=GRID + (255,), width=2)
        d.text((X0 - 16, PY(T)), f"{T}", font=f_lab, fill=MUTED + (255,), anchor='rm')
    for t in (0, 10, 20, 30):
        d.text((PX(t), Y0 + 18), f"{t}", font=f_lab, fill=MUTED + (255,), anchor='ma')
    d.line((X0, Y1 - 10, X0, Y0), fill=C, width=4)
    d.line((X0, Y0, X1 + 10, Y0), fill=C, width=4)
    d.text((X1, Y0 + 52), "Masa (min)", font=f_lab, fill=C, anchor='ra')
    d.text((X0 + 12, Y1 - 52), "Suhu (°C)", font=f_lab, fill=C, anchor='lm')
    d.rectangle((0, 900, W, H), fill=DARK + (228,))
    return im
STATIC = build_static()

def dashed(d, x0, x1, y, col, w=3):
    x = x0
    while x < x1:
        d.line((x, y, min(x + 16, x1), y), fill=col, width=w); x += 28

def frame(i):
    t = i / FPS
    img = Image.alpha_composite(base.convert('RGBA'), STATIC)
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    # table rows and plotted points, one reading at a time
    for k, (tm, T) in enumerate(DATA):
        a = win(t, ROW_T[k] - 0.2, DUR, 0.5)
        if a <= 0: continue
        y = 350 + k * 80
        hl = (k == 2)
        col = (TEAL_L if hl else CREAM) + (int(255 * a),)
        d.text((250, y), f"{tm}", font=f_td, fill=col, anchor='mm')
        d.text((520, y), f"{T}", font=f_td, fill=(ORANGE if hl else CREAM) + (int(255 * a),), anchor='mm')
        if t >= ROW_T[k]:
            px, py = PX(tm), PY(T)
            d.ellipse((px - 10, py - 10, px + 10, py + 10), fill=ORANGE + (255,))
            d.text((px + 18, py - 16), f"{T}°C", font=f_lab, fill=ORANGE + (int(255 * a),), anchor='lm')
    # model curve, drawn progressively from 4 s to 30 s
    prog = sm((t - 4.0) / 26.0)
    if prog > 0:
        tmax = 30 * prog; pts = []
        n = 0
        while n <= 300:
            tt = tmax * n / 300
            pts.append((PX(tt), PY(model(tt)))); n += 1
        d.line(pts, fill=TEAL_L + (255,), width=7, joint='curve')
    # room-temperature reference and annotations at the end
    ar = win(t, 30.0, DUR, 0.6)
    if ar > 0:
        dashed(d, X0, X1, PY(24), MUTED + (int(255 * ar),))
        d.text((X0 + 12, PY(24) - 14), "24°C bilik", font=f_lab, fill=MUTED + (int(255 * ar),), anchor='ls')
        d.text((1000, 330), "Turun cepat dahulu", font=f_ann, fill=ORANGE + (int(255 * ar),), anchor='lm')
        d.text((1560, 692), "Kemudian semakin perlahan", font=f_ann, fill=TEAL_L + (int(255 * ar),), anchor='mm')
    for c0, c1, txt in CUES:
        ac = win(t, c0, c1, 0.25)
        if ac > 0: d.text((960, 990), txt, font=f_cap, fill=CREAM + (int(255 * ac),), anchor='mm')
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
