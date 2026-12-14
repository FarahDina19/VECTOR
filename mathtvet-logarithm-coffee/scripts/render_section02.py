"""Section 02 (Problem Discovery) renderer: 1920x1080, 30 fps, silent, Pillow + FFmpeg.
Reads duration and captions from project.json. Usage: python render_section02.py <output.mp4>."""
import json, math, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageChops, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
W, H, FPS = 1920, 1080, 30
sec = [s for s in json.loads((ROOT / 'project.json').read_text(encoding='utf-8'))['sections'] if s['id'] == '02-problem-discovery'][0]
DUR = float(sec['duration_s'])
CUES = [(c['start_s'], c['end_s'], c['text']) for c in sec['cues']]
OUT = Path(sys.argv[1])

NAVY = (16, 36, 58); DARK = (8, 20, 34); CREAM = (255, 248, 236); TEAL = (0, 127, 130)
TEAL_L = (104, 204, 204); ORANGE = (232, 140, 65); MUTED = (150, 165, 178); BOX = (24, 52, 80)
FB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; FR = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
f_top = ImageFont.truetype(FB, 84); f_bh = ImageFont.truetype(FB, 40); f_b = ImageFont.truetype(FR, 38)
f_big = ImageFont.truetype(FB, 72); f_tag = ImageFont.truetype(FR, 28); f_cap = ImageFont.truetype(FR, 46)
f_small = ImageFont.truetype(FR, 26); f_lab = ImageFont.truetype(FB, 32)

def sm(x):
    x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
def win(t, t0, t1, f):
    if t < t0 or t > t1: return 0.0
    return sm(min((t - t0) / f, (t1 - t) / f, 1.0))
def mix(a, b, k): return tuple(int(round(a[i] + (b[i] - a[i]) * k)) for i in range(3))
def ypos(T): return 720 - (T - 20) * 6.5          # temperature (°C) -> y pixel on tube

grad = Image.linear_gradient('L').resize((W, H))
base = Image.composite(Image.new('RGB', (W, H), DARK), Image.new('RGB', (W, H), NAVY), grad)
rad = Image.radial_gradient('L').resize((W, H))
vig = rad.point([int(255 - 0.5 * v) for v in range(256)]); vig = Image.merge('RGB', (vig, vig, vig))
glow = Image.new('L', (W, H), 0)
ImageDraw.Draw(glow).ellipse((450 - 360, 600 - 360, 450 + 360, 600 + 360), fill=255)
glow = glow.filter(ImageFilter.GaussianBlur(140))

def build_static():
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    C = CREAM + (255,)
    d.ellipse((210, 700, 690, 752), fill=(5, 14, 24, 170))
    d.ellipse((230, 676, 670, 736), fill=(206, 196, 182, 255))
    d.ellipse((560, 520, 672, 640), outline=C, width=22)
    d.rounded_rectangle((300, 470, 600, 700), radius=40, fill=C)
    d.ellipse((300, 440, 600, 500), fill=(236, 228, 216, 255))
    d.ellipse((316, 452, 584, 492), fill=(101, 67, 45, 255))
    d.rounded_rectangle((764, 330, 796, 720), radius=16, fill=(10, 28, 46, 255), outline=MUTED + (255,), width=4)
    d.ellipse((734, 710, 826, 802), fill=(10, 28, 46, 255), outline=MUTED + (255,), width=4)
    for T in range(20, 81, 10):
        d.line((800, ypos(T), 812, ypos(T)), fill=MUTED + (255,), width=3)
    d.text((780, 842), "suhu (°C)", font=f_small, fill=MUTED + (255,), anchor='mm')
    d.text((115, 66), "MATHTVET  /  KEHIDUPAN HARIAN", font=f_small, fill=TEAL_L + (255,))
    d.text((1805, 66), "02 / 08", font=f_small, fill=MUTED + (255,), anchor='ra')
    d.rectangle((0, 900, W, H), fill=DARK + (228,))
    return im
STATIC = build_static()

def dashed(d, x0, x1, y, col, w=4):
    x = x0
    while x < x1:
        d.line((x, y, min(x + 18, x1), y), fill=col, width=w); x += 30

def frame(i):
    t = i / FPS
    img = Image.composite(Image.new('RGB', (W, H), ORANGE), base, glow.point([int(v * 0.30) for v in range(256)]))
    img = Image.alpha_composite(img.convert('RGBA'), STATIC)
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    # steam (hot coffee, gentle drift)
    for j in range(3):
        x0 = 450 - 50 + j * 50; prev = None
        for n in range(61):
            y = 430 - 260 * 0.55 * n / 60
            x = x0 + 16 * math.sin(n / 6.0 + j * 1.7 + t * 1.8) * (0.4 + n / 60)
            if prev: d.line((prev[0], prev[1], x, y), fill=(235, 235, 235, int(120 * (1 - n / 60))), width=6)
            prev = (x, y)
    # mercury rises from room temperature to 80 °C as the coffee is poured (1-7 s)
    p = sm((t - 1.0) / 6.0); Tcur = 24 + 56 * p; yT = ypos(Tcur)
    mc = ORANGE + (255,)
    d.rectangle((772, yT, 788, 756), fill=mc)
    d.ellipse((734, 710, 826, 802), fill=mc)
    # room-temperature reference line (24 °C) and target line (38 °C)
    a24 = win(t, 7.5, DUR, 0.6)
    if a24 > 0:
        dashed(d, 760, 1000, ypos(24), MUTED + (int(255 * a24),))
        d.text((818, ypos(24) - 24), "24°C bilik", font=f_lab, fill=MUTED + (int(255 * a24),), anchor='lm')
    a38 = win(t, 12.0, DUR, 0.6)
    if a38 > 0:
        dashed(d, 760, 1000, ypos(38), TEAL_L + (int(255 * a38),), 5)
        d.text((818, ypos(38) - 24), "38°C ?", font=f_lab, fill=TEAL_L + (int(255 * a38),), anchor='lm')
    d.text((818, ypos(80)), "80°C", font=f_lab, fill=ORANGE + (255,), anchor='lm')
    # knowns box slides in at 2 s
    if t >= 2.0:
        al = sm((t - 2.0) / 0.6); off = 90 * (1 - sm((t - 2.0) / 1.0))
        x0 = 1010 + off
        d.rounded_rectangle((x0, 330, 1800 + off, 540), radius=24, fill=BOX + (int(235 * al),), outline=TEAL_L + (int(255 * al),), width=3)
        d.text((x0 + 40, 372), "Diketahui", font=f_bh, fill=TEAL_L + (int(255 * al),), anchor='lm')
        d.text((x0 + 40, 440), "Suhu awal kopi = 80°C", font=f_b, fill=CREAM + (int(255 * al),), anchor='lm')
        d.text((x0 + 40, 500), "Suhu bilik = 24°C", font=f_b, fill=CREAM + (int(255 * al),), anchor='lm')
    # unknown box slides in at 12 s
    if t >= 12.0:
        al = sm((t - 12.0) / 0.6); off = 90 * (1 - sm((t - 12.0) / 1.0))
        x0 = 1010 + off
        d.rounded_rectangle((x0, 590, 1800 + off, 800), radius=24, fill=BOX + (int(235 * al),), outline=ORANGE + (int(255 * al),), width=3)
        d.text((x0 + 40, 632), "Dicari", font=f_bh, fill=ORANGE + (int(255 * al),), anchor='lm')
        d.text((x0 + 40, 706), "Masa t apabila suhu kopi = 38°C", font=f_b, fill=CREAM + (int(255 * al),), anchor='lm')
        d.text((1760 + off, 632), "t = ?", font=f_bh, fill=ORANGE + (int(255 * al),), anchor='rm')
    # headline equation-like sequence (no formulas, just the problem)
    al = win(t, 0.5, DUR, 0.8)
    d.text((960, 175), "80°C  →  ?  →  38°C", font=f_top, fill=CREAM + (int(255 * al),), anchor='mm')
    at = win(t, 20.0, DUR, 0.6)
    d.text((960, 876), "Nilai andaian (rekaan), bukan bacaan sebenar", font=f_tag, fill=MUTED + (int(255 * at),), anchor='mm')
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
