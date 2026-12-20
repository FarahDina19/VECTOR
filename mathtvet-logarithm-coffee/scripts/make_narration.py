"""Generate Bahasa Malaysia narration per section from project.json using Microsoft's neural voice
(edge-tts, ms-MY-YasminNeural). Sends only the narration text (lesson content) to the online service.
TLS verification stays on; the sandbox proxy CA bundle is used as the trust store.
Usage: python make_narration.py [--voice ms-MY-YasminNeural] [--rate -5%]"""
import argparse, asyncio, json, ssl, subprocess
from pathlib import Path
import edge_tts.communicate as ec

ap = argparse.ArgumentParser()
ap.add_argument('--voice', default='ms-MY-YasminNeural'); ap.add_argument('--rate', default='-5%')
ap.add_argument('--ca', default='/root/.ccr/ca-bundle.crt')
a = ap.parse_args()
ROOT = Path(__file__).resolve().parent.parent
N = ROOT / 'narration'; N.mkdir(exist_ok=True)
if Path(a.ca).exists():
    ec.SSL_CTX = ssl.create_default_context(cafile=a.ca)

def dur(path):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(path)],
                                capture_output=True, text=True, check=True).stdout)

async def main():
    data = json.loads((ROOT / 'project.json').read_text(encoding='utf-8'))
    for s in data['sections']:
        mp3, wav = N / f"{s['id']}.mp3", N / f"{s['id']}.wav"
        await ec.Communicate(s['narration'], a.voice, rate=a.rate).save(str(mp3))
        subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', str(mp3), '-ar', '48000', '-ac', '2', str(wav)], check=True)
        d = dur(wav)
        flag = 'OVER by %.2fs' % (d - s['duration_s']) if d > s['duration_s'] else 'fits'
        print(f"{s['id']:28s} section {s['duration_s']:>5.1f}s  speech {d:6.2f}s  {flag}")

asyncio.run(main())
