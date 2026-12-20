"""Shorten each section to its narration (+1.2 s pad, rounded up to 0.5 s) and time-scale the rendered
section video (picture, burned-in captions and reveals) by the same factor, so everything lines up
with the voice. Updates project.json durations and caption cues. Writes output/timed/<id>.mp4.
Usage: python retime_to_speech.py"""
import json, math, subprocess
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
PAD = 1.2
data = json.loads((ROOT / 'project.json').read_text(encoding='utf-8'))
(ROOT / 'output' / 'timed').mkdir(parents=True, exist_ok=True)
for s in data['sections']:
    sid = s['id']
    speech = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0',
                                   str(ROOT / 'narration' / f'{sid}.wav')], capture_output=True, text=True, check=True).stdout)
    old = float(s['duration_s']); new = math.ceil((speech + PAD) * 2) / 2
    K = new / old
    src = ROOT / 'output' / f'section-{sid}.mp4'
    dst = ROOT / 'output' / 'timed' / f'section-{sid}.mp4'
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', str(src),
                    '-vf', f'setpts={K:.6f}*PTS', '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18',
                    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(dst)], check=True)
    s['duration_s'] = new
    for c in s.get('cues', []):
        c['start_s'] = round(c['start_s'] * K, 3); c['end_s'] = round(min(c['end_s'] * K, new), 3)
    print(f'{sid}: {old:.1f}s -> {new:.1f}s (K={K:.3f}) written {dst.name}', flush=True)
(ROOT / 'project.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
print('project.json updated; total', round(sum(s['duration_s'] for s in data['sections']), 1), 's')
