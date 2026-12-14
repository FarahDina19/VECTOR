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
