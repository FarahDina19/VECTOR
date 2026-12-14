#!/usr/bin/env bash
# Mux per-section narration into the silent full lesson.
# Usage: add_narration.sh <narration-dir> [output.mp4]
# <narration-dir> must contain one WAV per section, named like the section MP4 but ending .wav
# (e.g. section-01-real-life-hook.wav). Each WAV is padded or trimmed to its section's exact length,
# so the narration stays locked to the picture.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
NARR="${1:?narration dir required}"
OUT="${2:-$ROOT/output/full-lesson-narrated-1080p.mp4}"
SECTIONS=(section-01-real-life-hook section-02-problem-discovery section-03-math-bridge \
          section-04-concept-visualisation section-05-formula-breakdown section-06-worked-solution \
          section-07-real-life-application section-08-knowledge-check)
WORK="$(mktemp -d)"; trap 'rm -rf "$WORK"' EXIT
LIST="$WORK/audio-list.txt"; : > "$LIST"
for s in "${SECTIONS[@]}"; do
  dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$ROOT/output/$s.mp4")
  wav="$NARR/${s#section-}.wav"; [ -f "$wav" ] || { echo "missing narration: $wav" >&2; exit 1; }
  ffmpeg -hide_banner -loglevel error -y -i "$wav" -af "aresample=48000,apad,atrim=0:$dur" -ac 2 "$WORK/$s.wav"
  echo "file '$WORK/$s.wav'" >> "$LIST"
done
ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i "$LIST" -c:a aac -b:a 192k "$WORK/narration.m4a"
ffmpeg -hide_banner -loglevel error -y -i "$ROOT/output/full-lesson-silent-1080p.mp4" -i "$WORK/narration.m4a" \
  -map 0:v -map 1:a -c:v copy -c:a copy -shortest -movflags +faststart "$OUT"
echo "wrote $OUT"; ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
