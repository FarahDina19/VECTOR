"""Section 08 (Knowledge Check) renderer: 1920x1080, 30 fps, silent, Pillow + FFmpeg.
Reads duration and captions from project.json. Reveal times follow the narration's word positions.
Usage: python render_section08.py <output.mp4>."""
import json, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageChops

ROOT = Path(__file__).resolve().parent.parent
W, H, FPS = 1920, 1080, 30
sec = [s for s in json.loads((ROOT / 'project.json').read_text(encoding='utf-8'))['sections'] if s['id'] == '08-knowledge-check'][0]
DUR = float(sec['duration_s'])
CUES = [(c['start_s'], c['end_s'], c['text']) for c in sec['cues']]
OUT = Path(sys.argv[1])

NAVY = (16, 36, 58); DARK = (8, 20, 34); CREAM = (255, 248, 236); TEAL = (0, 127, 130)
TEAL_L = (104, 204, 204); ORANGE = (232, 140, 65); MUTED = (150, 165, 178); CARD = (12, 30, 50); GRID = (38, 62, 88)
FB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; FR = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
f_head = ImageFont.truetype(FB, 44); f_q = ImageFont.truetype(FB, 56); f_opt = ImageFont.truetype(FB, 64)
f_opt_s = ImageFont.truetype(FR, 28); f_work = ImageFont.truetype(FB, 42); f_ans = ImageFont.truetype(FB, 64)
f_cap = ImageFont.truetype(FR, 46); f_small = ImageFont.truetype(FR, 26); f_think = ImageFont.truetype(FR, 32)

def sm(x):
    x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
def win(t, t0, t1, f):
    if t < t0 or t > t1: return 0.0
    return sm(min((t - t0) / f, (t1 - t) / f, 1.0))

# reveal times from word positions in the narration (same proportional timing as the cues)
TOKENS = sec['narration'].split()
def t_of(prefix):
    idx = next(i for i, w in enumerate(TOKENS) if w.startswith(prefix))
    return idx / len(TOKENS) * DUR
T_THINK = t_of('Fikir')           # pause before the working
T_WORK1 = t_of('Tiga')            # three 10-minute periods
T_WORK2 = t_of('56')              # excess: 56 × (1/2)^3 = 7
T_ANS = t_of('Maka')              # 24 + 7 = 31
T_OK = t_of('Pilihan')            # option B confirmed

grad = Image.linear_gradient('L').resize((W, H))
base = Image.composite(Image.new('RGB', (W, H), DARK), Image.new('RGB', (W, H), NAVY), grad)
rad = Image.radial_gradient('L').resize((W, H))
vig = rad.point([int(255 - 0.5 * v) for v in range(256)]); vig = Image.merge('RGB', (vig, vig, vig))

def build_static():
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.text((115, 66), "MATHTVET  /  KEHIDUPAN HARIAN", font=f_small, fill=TEAL_L + (255,))
    d.text((1805, 66), "08 / 08", font=f_small, fill=MUTED + (255,), anchor='ra')
    d.text((120, 150), "Semak kefahaman", font=f_head, fill=CREAM + (255,), anchor='lm')
    d.rounded_rectangle((120, 200, 1800, 330), radius=24, fill=CARD + (255,), outline=GRID + (255,), width=3)
    d.text((960, 265), "Selepas 30 minit, suhu kopi ialah ...?", font=f_q, fill=CREAM + (255,), anchor='mm')
    d.rectangle((0, 900, W, H), fill=DARK + (228,))
    return im
STATIC = build_static()

def frame(i):
    t = i / FPS
    img = Image.alpha_composite(base.convert('RGBA'), STATIC)
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    # think pulse on the question card
    pulse = 0.5 + 0.5 * __import__('math').sin(t * 2.2)
    if T_THINK - 0.5 <= t < T_WORK1:
        d.rounded_rectangle((116, 196, 1804, 334), radius=28, outline=TEAL_L + (int(120 * (0.4 + 0.6 * pulse)),), width=4)
    # options
    ans = t >= T_OK
    for k, (x0, label, sub) in enumerate([(120, "A   19 °C", "tidak sepadan dengan model"), (1020, "B   31 °C", "")]):
        a = win(t, 0.6, DUR, 0.5)
        if a <= 0: continue
        is_b = (k == 1)
        hit = is_b and ans
        fill = (TEAL if hit else CARD)
        dim = 0.45 if (not is_b and ans) else 1.0
        d.rounded_rectangle((x0, 380, x0 + 780, 520), radius=24, fill=fill + (int(255 * a),),
                            outline=(TEAL_L if hit else GRID) + (int(255 * a),), width=4)
        d.text((x0 + 390, 430), label, font=f_opt, fill=CREAM + (int(255 * a * dim),), anchor='mm')
        if sub and ans:
            d.text((x0 + 390, 492), sub, font=f_opt_s, fill=MUTED + (int(255 * a * dim),), anchor='mm')
    # working, one line at a time
    w1 = win(t, T_WORK1, DUR, 0.5)
    if w1 > 0:
        d.text((120, 600), "3 tempoh × 10 minit = 30 minit   →   (1/2) × (1/2) × (1/2) = (1/2)³", font=f_work,
               fill=TEAL_L + (int(255 * w1),), anchor='lm')
    w2 = win(t, T_WORK2, DUR, 0.5)
    if w2 > 0:
        d.text((120, 672), "Beza = 56 × (1/2)³ = 56 ÷ 8 = 7 °C", font=f_work, fill=ORANGE + (int(255 * w2),), anchor='lm')
    w3 = win(t, T_ANS, DUR, 0.5)
    if w3 > 0:
        d.text((120, 760), "T = 24 + 7 = 31 °C   ✓", font=f_ans, fill=CREAM + (int(255 * w3),), anchor='lm')
    for c0, c1, txt in CUES:
        ac = win(t, c0, c1, 0.25)
        if ac > 0:
            d.text((960, 990), txt, font=f_cap, fill=CREAM + (int(255 * ac),), anchor='mm')
    d.rectangle((0, 1072, int(W * t / DUR), H), fill=ORANGE + (255,))
    img = Image.alpha_composite(img, ov).convert('RGB')
    fade = min(1.0, t / 0.8, (DUR - t) / 0.8)
    if fade < 1.0: img = Image.blend(Image.new('RGB', (W, H), (0, 0, 0)), img, max(0.0, fade))
    return ImageChops.multiply(img, vig)

if __name__ == '__main__':
    print('reveal times (s):', [round(x, 1) for x in (T_THINK, T_WORK1, T_WORK2, T_ANS, T_OK)])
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
