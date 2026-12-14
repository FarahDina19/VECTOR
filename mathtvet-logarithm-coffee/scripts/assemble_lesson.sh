#!/usr/bin/env bash
# Concatenate the eight rendered section videos, in order, into one silent 1080p lesson.
# Run from anywhere: assumes the section MP4s exist in output/. Uses stream copy (all sections share codec settings).
set -euo pipefail
cd "$(dirname "$0")/../output"
ORDER=(section-01-real-life-hook.mp4 section-02-problem-discovery.mp4 section-03-math-bridge.mp4 \
       section-04-concept-visualisation.mp4 section-05-formula-breakdown.mp4 section-06-worked-solution.mp4 \
       section-07-real-life-application.mp4 section-08-knowledge-check.mp4)
printf "file '%s'\n" "${ORDER[@]}" > concat-list.txt
ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i concat-list.txt -c copy -movflags +faststart full-lesson-silent-1080p.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 full-lesson-silent-1080p.mp4
