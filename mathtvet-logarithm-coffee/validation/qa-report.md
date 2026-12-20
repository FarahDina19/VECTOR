# QA report: Section 01 (Everyday Life Hook), review draft

File: output/section-01-real-life-hook.mp4
- Container/codec: H.264 (libx264), yuv420p, 1920×1080, 30 fps (r_frame_rate 30/1), 720 frames, 24.000 s, no audio stream (silent).
- Planned duration 24 s (matches manifest). Fade in 0–0.8 s, fade out 23.2–24 s.
- Formulas and numbers: none in this scene (per brief). Checked visually on contact sheet (every 2 s).
- Captions: burned-in Bahasa Malaysia in bottom 17% band, timed to cues 0–7, 7–14, 14–23.6 s. Sidecar: sections/01-real-life-hook/captions.srt (provisional, not aligned to a voice).
- Known limitations:
  - No narration audio: no TTS engine is installed here (no espeak/piper/say). Timing is provisional.
  - The steam/title overlap on the "Kopi semakin sejuk..." on-screen line is slight; consider moving the on-screen title up ~30 px.
  - Pillow + FFmpeg renderer only; Remotion, Manim and matplotlib are not installed here.
- Status: rendered (silent review draft). Not "verified" for classroom use until human review and narration.

# QA report: Section 02 (Problem Discovery), review draft

File: output/section-02-problem-discovery.mp4
- H.264 (libx264), yuv420p, 1920×1080, 30 fps, 750 frames, 25.000 s, no audio stream (silent).
- Numbers shown: 80 °C, 24 °C, 38 °C, all hypothetical (see math-check.md). No formula shown; "t = ?" is the unknown.
- Visual checks (contact sheet and frames at 9 s, 16 s, 23 s): labels do not overlap; the 38 °C line and "t = ?" are readable; tag "Nilai andaian (rekaan)..." sits above the caption band.
- Captions: burned-in BM in bottom band, timed from project.json cues. Sidecar captions.srt is provisional (no voice track).
- Known limitations: no narration audio (no TTS installed); event timings (2, 7.5, 12, 20 s) are fixed, not aligned to speech.
- Status: rendered (silent review draft), not verified for classroom use until narration and human review.

# QA report: Section 03 (Everyday Life to Mathematics), review draft

File: output/section-03-math-bridge.mp4
- H.264 (libx264), yuv420p, 1920×1080, 30 fps, 1200 frames, 40.000 s, silent.
- Data checked against math-check.md: table and points are (0, 80), (10, 52), (20, 38), (30, 31). The plotted curve is 24 + 56·(1/2)^(t/10), which passes through each point.
- Visual checks (contact sheet and frame at 36 s): axis labels, point labels, annotations and the 24 °C reference line do not overlap; captions match cues.
- Known limitations: no narration audio; reveal times (4, 9, 14, 19, 30 s) are fixed in the renderer, not aligned to speech.
- Status: rendered (silent review draft), not verified for classroom use until narration and human review.

# QA report: Section 04 (Concept Visualisation), review draft

File: output/section-04-concept-visualisation.mp4
- H.264 (libx264), yuv420p, 1920×1080, 30 fps, 1350 frames, 45.000 s, silent.
- Maths checked against math-check.md: excess temperature 56 → 28 → 14 → 7 °C at 0, 10, 20, 30 min (each step × 1/2). The curve 56·(1/2)^(t/10) passes through the labelled dots.
- Visual checks (contact sheet, frames at 20 s and 42 s): bar labels, "× 1/2" arrows and the banner clear the bars and curve; header and axis labels do not overlap.
- Captions: burned-in BM, timed from project.json cues. Sidecar captions.srt is provisional.
- Known limitations: no narration audio; reveal times (3, 11, 18.5, 26, 30, 36, 40 s) are fixed in the renderer, not aligned to speech. The 30-minute bar (7 °C) is not in the narration; it is kept for the pattern.
- Status: rendered (silent review draft), not verified for classroom use until narration and human review.

# QA report: Section 05 (Formula Breakdown), review draft

File: output/section-05-formula-breakdown.mp4
- H.264 (libx264), yuv420p, 1920×1080, 30 fps, 1200 frames, 40.000 s, silent.
- Formula checked against math-check.md: T(t) = 24 + 56 × (1/2)^(t/10). Units: T in °C, t in minutes, 1/2 and t/10 dimensionless. Card "56" shows 80 − 24 = 56, consistent with the model.
- Visual checks (frames at 29 s, 33 s, 38 s): exponent rendered as superscript; highlight boxes clear the formula; cards do not overlap; closing teaser sits above the caption band.
- Captions: burned-in BM, timed from project.json cues. Sidecar captions.srt is provisional.
- Known limitations: no narration audio; reveal and card times (3–9 s, 13, 17.5, 22, 27, 32, 36 s) are fixed in the renderer, not aligned to speech. The superscript uses a simple font layout, not typeset maths (no LaTeX/KaTeX available here).
- Status: rendered (silent review draft), not verified for classroom use until narration and human review.

# QA report: Section 06 (Step-by-Step Solution), review draft

File: output/section-06-worked-solution.mp4
- H.264 (libx264), yuv420p, 1920×1080, 30 fps, 2400 frames, 80.000 s, silent.
- Every line checked against math-check.md:
  - 38 = 24 + 56(1/2)^(t/10): gantikan T = 38 ✓
  - 14 = 56(1/2)^(t/10): tolak 24 ✓
  - 1/4 = (1/2)^(t/10): bahagi 56 ✓
  - (1/2)^2 = (1/2)^(t/10), so t/10 = 2 ✓
  - t = 20 minit (darab 10) ✓
  - ln(1/4) = (t/10) ln(1/2); t/10 = ln(1/4)/ln(1/2) = 2 ✓
  - Semakan: T(20) = 24 + 56/4 = 38 ✓
- Visual checks (contact sheet, frame at 74 s): rows do not overlap; the current step and the answer stay bright; earlier steps dim.
- Row reveal times follow the narration's word positions (the same timing model as the cues). Captions are timed from project.json.
- Fixed in this pass: a bug where every row dimmed after the final check line appeared.
- Known limitations: no narration audio; the maths is shown as plain text, not typeset (no LaTeX/KaTeX here); "⇒", "²" and "✓" rely on DejaVu glyphs.
- Status: rendered (silent review draft), not verified for classroom use until narration and human review.

# QA report: Section 07 (Back to Everyday Life), review draft

File: output/section-07-real-life-application.mp4
- H.264 (libx264), yuv420p, 1920×1080, 30 fps, 750 frames, 25.000 s, silent.
- Values checked against math-check.md: T(20) = 38 °C (the 20-minute point is highlighted), T(30) = 31 °C. Dashed 38 °C line matches the curve.
- Caveat card says the model is ideal and is not a drinking-safety guide, as the narration does.
- Visual checks (frames at 20 s and 22 s, plus the final frame): the 20-minute label is moved off the curve with a leader line; long captions wrap onto two lines instead of being cut at the frame edge.
- Known limitations: no narration audio; event times (0.5, 2–13, 8, 13, 16 s) are fixed in the renderer, not aligned to speech.
- Status: rendered (silent review draft), not verified for classroom use until narration and human review.

# QA report: Section 08 (Knowledge Check), review draft

File: output/section-08-knowledge-check.mp4
- H.264 (libx264), yuv420p, 1920×1080, 30 fps, 900 frames, 30.000 s, silent.
- Working checked against math-check.md: T(30) = 24 + 56·(1/2)³ = 24 + 56/8 = 24 + 7 = 31 °C; excess 56 ÷ 8 = 7 °C. Option B (31 °C) is correct; option A (19 °C) does not match the model.
- Visual checks (frames at 16 s and 27 s): options, working lines and final answer do not overlap; captions sit in the bottom band; the question card pulses during the "Fikir dahulu" pause.
- Pedagogy: the options and question appear first, then the working, then the answer, matching the narration's pause-then-reveal design.
- Known limitations: no narration audio; reveal times (6, 7.5, 14, 19, 26 s) are taken from narration word positions, not measured speech; the pause is a fixed design choice.
- Status: rendered (silent review draft), not verified for classroom use until narration and human review.

# QA report: assembled lesson (silent review cut)

File: output/full-lesson-silent-1080p.mp4
- Joined in order with ffmpeg concat (stream copy): sections 01–08.
- H.264, yuv420p, 1920×1080, 30 fps. Duration 309.000 s, equal to the sum of the manifest section durations (24+25+40+45+40+80+25+30).
- Section boundaries (s): 0, 24, 49, 89, 134, 174, 254, 279.
- Contact sheet at 35 s intervals checked for every section.
- Known limitations: silent; no narration; captions are burned in and provisional. Do not present as classroom-ready until narration and human review.
- Status: silent review assembly.

# Narration added (review draft, NOT synchronised)

Voice: Microsoft neural voice ms-MY-YasminNeural via edge-tts (rate -5%). Narration text is the project.json narration for each section; generated by scripts/make_narration.py. Narration audio files: narration/*.mp3 (WAV intermediates not committed).
Output: output/full-lesson-narrated-1080p.mp4 (309 s, H.264 1920×1080 30 fps + AAC 48 kHz stereo).

Problem found on review: the sections were timed to their visual length, but the speech is shorter, so captions and on-screen reveals run ahead of the voice.

| Section | Section length | Speech ends | Last caption ends | Caption leads voice by |
|---|---|---|---|---|
| 01 | 24.0 s | 13.4 s | 23.6 s | +10.2 s |
| 02 | 25.0 s | 18.9 s | 25.0 s | +6.1 s |
| 03 | 40.0 s | 26.5 s | 40.0 s | +13.5 s |
| 04 | 45.0 s | 29.5 s | 45.0 s | +15.5 s |
| 05 | 40.0 s | 31.3 s | 40.0 s | +8.7 s |
| 06 | 80.0 s | 45.2 s | 80.0 s | +34.8 s |
| 07 | 25.0 s | 24.1 s | 25.0 s | +0.9 s |
| 08 | 30.0 s | 26.7 s | 30.0 s | +3.3 s |

Not fixed in this pass. Options: re-time captions and reveals to the speech, which shortens sections; or slow the narration per section, which needs very slow rates for Section 06.
