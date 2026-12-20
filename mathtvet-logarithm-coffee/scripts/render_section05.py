"""Section 05 (Formula Breakdown) renderer: 1920x1080, 30 fps, silent, Pillow + FFmpeg.
Reads duration and captions from project.json. Usage: python render_section05.py <output.mp4>."""
import json, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageChops, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
W, H, FPS = 1920, 1080, 30
sec = [s for s in json.loads((ROOT / 'project.json').read_text(encoding='utf-8'))['sections'] if s['id'] == '05-formula-breakdown'][0]
DUR = float(sec['duration_s'])
CUES = [(c['start_s'], c['end_s'], c['text']) for c in sec['cues']]
OUT = Path(sys.argv[1])

NAVY = (16, 36, 58); DARK = (8, 20, 34); CREAM = (255, 248, 236); TEAL = (0, 127, 130)
TEAL_L = (104, 204, 204); ORANGE = (232, 140, 65); MUTED = (150, 165, 178); CARD = (12, 30, 50); GRID = (38, 62, 88)
FB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; FR = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
f_formula = ImageFont.truetype(FB, 84); f_sup = ImageFont.truetype(FB, 56); f_head = ImageFont.truetype(FB, 44)
f_sym = ImageFont.truetype(FB, 60); f_sym_s = ImageFont.truetype(FB, 40)
f_meaning = ImageFont.truetype(FR, 28); f_unit = ImageFont.truetype(FB, 26)
f_note = ImageFont.truetype(FB, 36); f_cap = ImageFont.truetype(FR, 46); f_small = ImageFont.truetype(FR, 26)

def sm(x):
    x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
def win(t, t0, t1, f):
    if t < t0 or t > t1: return 0.0
    return sm(min((t - t0) / f, (t1 - t) / f, 1.0))

# formula segments: (text, colour, reveal time)
SEGS = [("T(t)", TEAL_L, 3.0), (" = ", CREAM, 4.0), ("24", MUTED, 5.0), (" + ", CREAM, 5.8),
        ("56", ORANGE, 6.6), (" × ", CREAM, 7.4), ("(1/2)", CREAM, 8.0), ("(t/10)", TEAL_L, 9.0)]
# cards: (time, symbol, font, colour, lines, unit, formula term index it highlights)
CARDS = [(13.0, "T(t)", f_sym, TEAL_L, ["Suhu kopi", "pada masa t"], "unit: °C", 0),
         (17.5, "24", f_sym, MUTED, ["Suhu bilik", "(tetap)"], "unit: °C", 2),
         (22.0, "56", f_sym, ORANGE, ["Beza suhu awal", "80 − 24 = 56"], "unit: °C", 4),
         (27.0, "(1/2)^(t/10)", f_sym_s, CREAM, ["Faktor separuh", "setiap 10 minit"], "tiada unit", 6),
         (32.0, "t", f_sym, TEAL_L, ["Masa", "dalam minit"], "unit: minit", 7)]
CARD_W, CARD_GAP, CARD_Y, CARD_H = 312, 28, 430, 300
CARD_X0 = (W - (5 * CARD_W + 4 * CARD_GAP)) // 2
FORMULA_Y = 300

grad = Image.linear_gradient('L').resize((W, H))
base = Image.composite(Image.new('RGB', (W, H), DARK), Image.new('RGB', (W, H), NAVY), grad)
rad = Image.radial_gradient('L').resize((W, H))
vig = rad.point([int(255 - 0.5 * v) for v in range(256)]); vig = Image.merge('RGB', (vig, vig, vig))

# measure formula segments so the whole equation is centred
_m = ImageDraw.Draw(Image.new('RGB', (1, 1)))
FONTS = [f_formula] * 7 + [f_sup]          # last segment is the superscript exponent
WIDTHS = [_m.textlength(s, font=f) for (s, _, _), f in zip(SEGS, FONTS)]
TOTAL = sum(WIDTHS); X_START = (W - TOTAL) / 2
XS = []; _x = X_START
for w_ in WIDTHS: XS.append(_x); _x += w_

def build_static():
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    C = CREAM + (255,)
    d.text((115, 66), "MATHTVET  /  KEHIDUPAN HARIAN", font=f_small, fill=TEAL_L + (255,))
    d.text((1805, 66), "05 / 08", font=f_small, fill=MUTED + (255,), anchor='ra')
    d.text((960, 170), "Formula model penyejukan", font=f_head, fill=C, anchor='mm')
    d.rectangle((0, 900, W, H), fill=DARK + (228,))
    return im
STATIC = build_static()

def frame(i):
    t = i / FPS
    img = Image.alpha_composite(base.convert('RGBA'), STATIC)
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    # formula, revealed term by term
    for k, (s, col, tr) in enumerate(SEGS):
        a = win(t, tr, DUR, 0.4)
        if a > 0:
            yy = FORMULA_Y - 52 if k == 7 else FORMULA_Y
            d.text((XS[k], yy), s, font=FONTS[k], fill=col + (int(255 * a),), anchor='ls')
    # cards and the matching highlight around each formula term
    for k, (tc, sym, fnt, col, lines, unit, term) in enumerate(CARDS):
        a = win(t, tc, DUR, 0.6)
        if a <= 0: continue
        x0 = CARD_X0 + k * (CARD_W + CARD_GAP)
        d.rounded_rectangle((x0, CARD_Y, x0 + CARD_W, CARD_Y + CARD_H), radius=22,
                            fill=CARD + (int(245 * a),), outline=col + (int(255 * a),), width=3)
        d.text((x0 + CARD_W // 2, CARD_Y + 62), sym, font=fnt, fill=col + (int(255 * a),), anchor='mm')
        for j, ln in enumerate(lines):
            d.text((x0 + CARD_W // 2, CARD_Y + 150 + j * 38), ln, font=f_meaning, fill=CREAM + (int(255 * a),), anchor='mm')
        d.text((x0 + CARD_W // 2, CARD_Y + 262), unit, font=f_unit, fill=col + (int(255 * a),), anchor='mm')
        # highlight the formula term this card explains
        seg_i = {0: [0], 1: [2], 2: [4], 3: [6, 7], 4: [7]}[k]
        ah = win(t, tc + 0.3, tc + 1.6, 0.5)
        if ah > 0:
            x_a = XS[seg_i[0]] - 8; x_b = XS[seg_i[-1]] + WIDTHS[seg_i[-1]] + 8
            d.rounded_rectangle((x_a, FORMULA_Y - 118, x_b, FORMULA_Y + 26 if seg_i[0] < 7 else FORMULA_Y - 20), radius=18,
                                outline=col + (int(255 * ah),), width=5)
    # closing note teases the next section
    an = win(t, 36.0, DUR, 0.6)
    if an > 0:
        d.text((960, 830), "Seterusnya: selesaikan formula ini untuk mencari t.", font=f_note,
               fill=TEAL_L + (int(255 * an),), anchor='mm')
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
