"""Section 04 (Concept Visualisation) renderer: 1920x1080, 30 fps, silent, Pillow + FFmpeg.
Reads duration and captions from project.json. Usage: python render_section04.py <output.mp4>."""
import json, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageChops, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
W, H, FPS = 1920, 1080, 30
sec = [s for s in json.loads((ROOT / 'project.json').read_text(encoding='utf-8'))['sections'] if s['id'] == '04-concept-visualisation'][0]
DUR = float(sec['duration_s'])
CUES = [(c['start_s'], c['end_s'], c['text']) for c in sec['cues']]
OUT = Path(sys.argv[1])

NAVY = (16, 36, 58); DARK = (8, 20, 34); CREAM = (255, 248, 236); TEAL = (0, 127, 130)
TEAL_L = (104, 204, 204); ORANGE = (232, 140, 65); MUTED = (150, 165, 178); GRID = (38, 62, 88)
FB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; FR = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
f_title = ImageFont.truetype(FB, 56); f_h = ImageFont.truetype(FB, 40); f_val = ImageFont.truetype(FB, 40)
f_lab = ImageFont.truetype(FR, 28); f_arrow = ImageFont.truetype(FB, 34); f_ban = ImageFont.truetype(FB, 40)
f_cap = ImageFont.truetype(FR, 46); f_small = ImageFont.truetype(FR, 26)

def sm(x):
    x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
def win(t, t0, t1, f):
    if t < t0 or t > t1: return 0.0
    return sm(min((t - t0) / f, (t1 - t) / f, 1.0))
def excess(t): return 56 * 0.5 ** (t / 10)

# left: bars of the temperature excess (beza) at 0, 10, 20, 30 minutes
BASE_Y, SCALE = 740, 6.5                        # pixels per °C of excess
BAR_X = [220, 400, 580, 760]; BAR_W = 96
BAR_T = [3.0, 11.0, 18.5, 26.0]                # reveal times
BAR_V = [56, 28, 14, 7]
# right: decay curve panel
X0, X1, YB = 1060, 1760, 740
def PX(t): return X0 + t / 30 * (X1 - X0)
def PY(E): return YB - E / 60 * 450

grad = Image.linear_gradient('L').resize((W, H))
base = Image.composite(Image.new('RGB', (W, H), DARK), Image.new('RGB', (W, H), NAVY), grad)
rad = Image.radial_gradient('L').resize((W, H))
vig = rad.point([int(255 - 0.5 * v) for v in range(256)]); vig = Image.merge('RGB', (vig, vig, vig))

def build_static():
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    C = CREAM + (255,)
    d.text((115, 66), "MATHTVET  /  KEHIDUPAN HARIAN", font=f_small, fill=TEAL_L + (255,))
    d.text((1805, 66), "04 / 08", font=f_small, fill=MUTED + (255,), anchor='ra')
    d.text((960, 165), "Beza = suhu kopi − suhu bilik", font=f_title, fill=C, anchor='mm')
    d.text((120, 260), "Bar: beza suhu dibahagi separuh", font=f_h, fill=C, anchor='lm')
    d.text((1060, 260), "Lengkung: beza (°C)", font=f_h, fill=C, anchor='lm')
    d.line((110, BASE_Y, 900, BASE_Y), fill=C, width=4)
    for x, t in zip(BAR_X, (0, 10, 20, 30)):
        d.text((x, BASE_Y + 26), f"{t} min", font=f_lab, fill=MUTED + (255,), anchor='ma')
    for E in (20, 40, 60):
        d.line((X0, PY(E), X1, PY(E)), fill=GRID + (255,), width=2)
        d.text((X0 - 14, PY(E)), f"{E}", font=f_lab, fill=MUTED + (255,), anchor='rm')
    d.line((X0, PY(60) - 10, X0, YB), fill=C, width=4)
    d.line((X0, YB, X1 + 10, YB), fill=C, width=4)
    for t in (0, 10, 20, 30):
        d.text((PX(t), YB + 18), f"{t}", font=f_lab, fill=MUTED + (255,), anchor='ma')
    d.text((X1, YB + 52), "Masa (min)", font=f_lab, fill=C, anchor='ra')
    d.rectangle((0, 900, W, H), fill=DARK + (228,))
    return im
STATIC = build_static()

def frame(i):
    t = i / FPS
    img = Image.alpha_composite(base.convert('RGBA'), STATIC)
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    # bars: each one halves the previous; arrows "× 1/2" between them
    for k, (x, v) in enumerate(zip(BAR_X, BAR_V)):
        a = win(t, BAR_T[k], DUR, 0.6)
        if a <= 0: continue
        grow = sm((t - BAR_T[k]) / 1.0)
        h = v * SCALE * grow
        fillc = (TEAL if k else ORANGE) + (int(255 * a),)
        d.rounded_rectangle((x - BAR_W // 2, BASE_Y - h, x + BAR_W // 2, BASE_Y), radius=10, fill=fillc)
        if grow > 0.95:
            d.text((x, BASE_Y - v * SCALE - 26), f"{v}°C", font=f_val, fill=CREAM + (int(255 * a),), anchor='mm')
        if k > 0:
            aa = win(t, BAR_T[k] + 0.4, DUR, 0.5)
            mx = (BAR_X[k - 1] + x) // 2
            d.text((mx, 470), "× 1/2", font=f_arrow, fill=ORANGE + (int(255 * aa),), anchor='mm')
    # decay curve, drawn 30 s to 36 s, with dots at each 10 min
    prog = sm((t - 30.0) / 6.0)
    if prog > 0:
        tmax = 30 * prog; pts = []
        for n in range(301):
            tt = tmax * n / 300; pts.append((PX(tt), PY(excess(tt))))
        d.line(pts, fill=TEAL_L + (255,), width=7, joint='curve')
    for tm in (0, 10, 20, 30):
        if t >= 30.0 + 6.0 * tm / 30:
            ad = win(t, 30.0 + 6.0 * tm / 30, DUR, 0.4)
            px, py = PX(tm), PY(excess(tm))
            d.ellipse((px - 10, py - 10, px + 10, py + 10), fill=ORANGE + (int(255 * ad),))
            d.text((px + 16, py - 18), f"{excess(tm):.0f}°C", font=f_lab, fill=ORANGE + (int(255 * ad),), anchor='lm')
    # rule for the ratio, then the concept name
    ar = win(t, 36.0, DUR, 0.6)
    if ar > 0:
        d.text((1480, 500), "× 1/2 setiap 10 minit", font=f_ban, fill=ORANGE + (int(255 * ar),), anchor='mm')
    an = win(t, 40.0, DUR, 0.6)
    if an > 0:
        d.rounded_rectangle((460, 800, 1460, 884), radius=20, fill=(12, 30, 50, int(240 * an)), outline=TEAL_L + (int(255 * an),), width=3)
        d.text((960, 842), "Pereputan eksponen (exponential decay)", font=f_ban, fill=TEAL_L + (int(255 * an),), anchor='mm')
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
