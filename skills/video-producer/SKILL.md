---
name: video-producer
description: Remotion + FFmpeg visual & audio production engine for 1080p@30/60fps Print-Editorial, Dark B-Roll, Tech Comparison, and Tutorial videos with speech-locked beats, 8kHz PCM RMS subtitles, speaker-safe tactile audio, 100% contact-sheet visual audits, live preview, 1280x720 thumbnails, and clean archiving.
---

# Video Producer Module — Remotion & Audio Craft Engine

All production work executes cleanly inside the single unified [`../../studio/`](../../studio/) folder and exports final files to [`../../output/`](../../output/).

---

## Supporting References & Assets
- **Style Guide:** [`style_guide.md`](./style_guide.md)
- **Print-Editorial Blueprint:** [`references/print_editorial_blueprint.md`](./references/print_editorial_blueprint.md)
- **Master FFmpeg & Audit Cookbook:** [`references/master_cookbook.md`](./references/master_cookbook.md)
- **15-Video Forensic Benchmark:** [`references/reference_videos_complete_audit.md`](./references/reference_videos_complete_audit.md)
- **Permanent Failure Modes & Fixes (Lessons 1–18):** [`lessons_learned.md`](./lessons_learned.md)
- **Unified Studio Engine:** [`../../studio/src/`](../../studio/src/) & [`../../studio/scripts/`](../../studio/scripts/)

---

## Mandatory Production Sequence

### 1. Audio Check & Mastering (Always Run First!)
1. Verify user's uploaded voiceover MP3/WAV word-for-word against `active_project/voiceover_script.txt` before creating visual beats. Report any skipped/altered phrases immediately.
2. Master cleanly:
   `ffmpeg -y -i raw_vo.mp3 -af "highpass=f=85,acompressor=threshold=-18dB:ratio=2.2:attack=15:release=140,loudnorm=I=-15.6:TP=-1.5:LRA=11" -ar 48000 -ac 2 -b:a 192k studio/public/voiceover_master.mp3`
3. Run pause detection (`silencedetect=noise=-32dB:d=0.07`) and trim word segments against `8kHz PCM` (`RMS >= 0.012`) speech islands in your storyboard builder script.

### 2. Visual & Editorial Stability Laws
- **Point-Locked Background Canvas:** Hold `charcoal` (`#14171C`) or `cream` (`#EAE5D9`) across an entire logical topic/chapter (`6–12` theme shifts across a 4–5 min video). Use `transition="cleanCut"` inside matching theme zones, and keep Cream parchment 100% clean (zero low-opacity photo washes!).
- **Concept-Locked Headlines:** Display concise `4–7` word visual concept headings anchored over 2–4 related beats; **never** echo/rephrase every spoken subtitle sentence at the top!
- **Rock-Steady `1.0` Stage (`EditorialCamera`):** Zero beat-to-beat canvas zooming. Animate components *inside* the frame (`(rawFrame * 30) / fps` so `30fps` and `60fps` behave identically), progressive comparison tables (`ComparisonTableSVG`), `VoxHighlightSweep` (`behind` ink), and `onTwos()` vector illustrations.
- **Speech-Exact Prop Sync + `<= 5.0s` Cadence:** Every beat shows the exact subject spoken in that timestamp; zero consecutive identical `type` visuals; zero duplicated `1.0x` B-roll clips.
- **8kHz PCM Subtitles (`SubtitleOverlay.tsx`):** `<= 6` words per bar, `#111317` + `4px solid #E63B2E`, `#FACC15` keyword highlights, `opacity: spoken ? 1 : 0.7`, strictly zero bottom border lines, `Hind Siliguri` + `letterSpacing: "0px"`.

### 3. Tactile Audio & Audit Before Preview *(Never Auto-Render Final MP4!)*
- Enforce `CLEAN_VOICE_FIRST` (`volume={0.14–0.16}`): `paper_tear.wav` (chapters), `shutter.wav` (Polaroid photos), `click.wav` (table row locks/CTAs), `stamp.wav` (final verdicts). **Strictly BANNED:** `bgm_master.mp3`, `bgm_ambient.mp3`, `marker.wav`, `scribble.wav`, `cash.wav`, and rapid `whoosh`/`pop`/`ticks` spam.
- Run `node studio/scripts/audit_v3.cjs --max-beat-sec=5.0` -> **`0 errors, 0 warnings`**.
- Run `node studio/scripts/verify_frames.mjs` -> inspect `65%` mid-frame contact sheets of **every beat `1..N`** + `<Still>` thumbnail preview visually.
- Start `npx remotion studio src/index.ts --port 3110` inside `studio/`, inspect `/MainVideo` in Chrome (`0 console errors/warnings`), and **STOP for user `"render koro"` confirmation**.

### 4. Final 60fps Export, Real Thumbnail, Metadata & Archive
1. `node studio/scripts/render_resumable.mjs --fresh --out=<Slug>_Final.mp4`
2. Verify `ffprobe` + full-band/`lowpass=f=85` `volumedetect` (`mean <= -35 dB`) + 6-frame MP4 grid visual check.
3. Export final video, `1280x720` `.png` + `<2MB` `.jpg` thumbnail, and **YouTube + Facebook** metadata into `output/videos/`, `output/thumbnails/`, `output/metadata/`.
4. Run `node studio/scripts/archive_project.cjs <slug>` when done so `studio/` stays spotless for the next video.
