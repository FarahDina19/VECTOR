"""Section 06 (Step-by-Step Solution) renderer: 1920x1080, 30 fps, silent, Pillow + FFmpeg.
Reads duration, captions and narration from project.json. Row reveal times follow the
narration's word positions (same proportional timing as the cues). Usage: python render_section06.py <output.mp4>."""
import json, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageChops, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
W, H, FPS = 1920, 1080, 30
sec = [s for s in json.loads((ROOT / 'project.json').read_text(encoding='utf-8'))['sections'] if s['id'] == '06-worked-solution'][0]
DUR = float(sec['duration_s'])
CUES = [(c['start_s'], c['end_s'], c['text']) for c in sec['cues']]
OUT = Path(sys.argv[1])

NAVY = (16, 36, 58); DARK = (8, 20, 34); CREAM = (255, 248, 236); TEAL = (0, 127, 130)
TEAL_L = (104, 204, 204); ORANGE = (232, 140, 65); MUTED = (150, 165, 178); ROW = (12, 30, 50); ROW_ON = (18, 52, 74)
FB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; FR = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
f_head = ImageFont.truetype(FB, 40); f_row = ImageFont.truetype(FB, 44); f_ans = ImageFont.truetype(FB, 60)
f_reason = ImageFont.truetype(FR, 28); f_chk = ImageFont.truetype(FB, 34); f_cap = ImageFont.truetype(FR, 46)
f_small = ImageFont.truetype(FR, 26)

def sm(x):
    x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
def win(t, t0, t1, f):
    if t < t0 or t > t1: return 0.0
    return sm(min((t - t0) / f, (t1 - t) / f, 1.0))

# reveal time of each row = proportional position of its trigger word in the narration
TOKENS = sec['narration'].split()
def t_of(prefix):
    idx = next(i for i, w in enumerate(TOKENS) if w.startswith(prefix))
    return idx / len(TOKENS) * DUR
TRIG = ['gantikan', 'Tolak', 'Bahagi', 'kuasa', 'Maka', 'Dengan', 'dibahagi', 'Semak']
REVEAL = [t_of(k) for k in TRIG]
ROWS = [  # (formula, reason, colour, font)
 ("38 = 24 + 56 · (1/2)^(t/10)", "Gantikan T dengan 38", CREAM, f_row),
 ("14 = 56 · (1/2)^(t/10)", "Tolak 24 dari kedua-dua belah", CREAM, f_row),
 ("1/4 = (1/2)^(t/10)", "Bahagi dengan 56", CREAM, f_row),
 ("(1/2)² = (1/2)^(t/10)  ⇒  t/10 = 2", "1/4 = (1/2)²: samakan eksponen", CREAM, f_row),
 ("t = 20 minit", "Darab kedua-dua belah dengan 10", ORANGE, f_ans),
 ("ln(1/4) = (t/10) · ln(1/2)", "Ambil ln pada kedua-dua belah", CREAM, f_row),
 ("t/10 = ln(1/4) ÷ ln(1/2) = 2", "Bahagi dengan ln(1/2)", CREAM, f_row),
]
CHECK = "Semak: T(20) = 24 + 56 ÷ 4 = 38 ✓"
ROW_Y0, ROW_DY, ROW_H = 215, 78, 64

grad = Image.linear_gradient('L').resize((W, H))
base = Image.composite(Image.new('RGB', (W, H), DARK), Image.new('RGB', (W, H), NAVY), grad)
rad = Image.radial_gradient('L').resize((W, H))
vig = rad.point([int(255 - 0.5 * v) for v in range(256)]); vig = Image.merge('RGB', (vig, vig, vig))

def build_static():
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.text((115, 66), "MATHTVET  /  KEHIDUPAN HARIAN", font=f_small, fill=TEAL_L + (255,))
    d.text((1805, 66), "06 / 08", font=f_small, fill=MUTED + (255,), anchor='ra')
    d.text((120, 150), "Penyelesaian: cari t bila T = 38", font=f_head, fill=CREAM + (255,), anchor='lm')
    d.rectangle((0, 900, W, H), fill=DARK + (228,))
    return im
STATIC = build_static()

def frame(i):
    t = i / FPS
    img = Image.alpha_composite(base.convert('RGBA'), STATIC)
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    for k, (formula, reason, col, fnt) in enumerate(ROWS + [(CHECK, "", TEAL_L, f_chk)]):
        tr = REVEAL[k]
        a = win(t, tr, DUR, 0.5)
        if a <= 0: continue
        # bright while it is the current step; the answer row (k=4) and the last step stay bright
        active = k >= len(ROWS) or k == 4 or k == len(ROWS) - 1 or (t >= tr and t < REVEAL[k + 1])
        dim = 1.0 if active else 0.55
        y = ROW_Y0 + k * ROW_DY
        if k == len(ROWS):  # check line sits under the steps
            y = ROW_Y0 + len(ROWS) * ROW_DY + 18
            d.text((160, y + 20), formula, font=f_chk, fill=TEAL_L + (int(255 * a),), anchor='lm')
            continue
        fill = ROW_ON if active else ROW
        d.rounded_rectangle((120, y - ROW_H // 2, 1800, y + ROW_H // 2), radius=16,
                            fill=fill + (int(235 * a),))
        if active:
            d.rectangle((120, y - ROW_H // 2 + 8, 130, y + ROW_H // 2 - 8), fill=TEAL_L + (int(255 * a),))
        c = tuple(int(v) for v in col)
        d.text((165, y), formula, font=fnt, fill=c + (int(255 * a * dim),), anchor='lm')
        d.text((1775, y), reason, font=f_reason, fill=MUTED + (int(255 * a * dim),), anchor='rm')
    for c0, c1, txt in CUES:
        ac = win(t, c0, c1, 0.25)
        if ac > 0: d.text((960, 990), txt, font=f_cap, fill=CREAM + (int(255 * ac),), anchor='mm')
    d.rectangle((0, 1072, int(W * t / DUR), H), fill=ORANGE + (255,))
    img = Image.alpha_composite(img, ov).convert('RGB')
    fade = min(1.0, t / 0.8, (DUR - t) / 0.8)
    if fade < 1.0: img = Image.blend(Image.new('RGB', (W, H), (0, 0, 0)), img, max(0.0, fade))
    return ImageChops.multiply(img, vig)

if __name__ == '__main__':
    print('reveal times (s):', [round(x, 1) for x in REVEAL])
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
