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
- **SaaS Bento Motion Blueprint (`lcIV8cxJ5ZI`):** [`references/saas_bento_blueprint.md`](./references/saas_bento_blueprint.md)
- **SOCKET-X Data-Driven Tech Blueprint (`8aVZ38S30Is` & Channel):** [`references/socketx_tech_documentary_blueprint.md`](./references/socketx_tech_documentary_blueprint.md)
- **Master FFmpeg & Audit Cookbook:** [`references/master_cookbook.md`](./references/master_cookbook.md)
- **15-Video Forensic Benchmark:** [`references/reference_videos_complete_audit.md`](./references/reference_videos_complete_audit.md)
- **Voice-to-Video Master Auto-Router (All 8 Genres + Online Skills):** [`references/voice_to_video_master_router.md`](./references/voice_to_video_master_router.md)
- **Permanent Failure Modes & Fixes (Lessons 1–38):** [`lessons_learned.md`](./lessons_learned.md)
- **Unified Studio Engine & Helper Tools:** [`../../studio/src/`](../../studio/src/), [`../../studio/scripts/`](../../studio/scripts/), [`../../studio/tools/`](../../studio/tools/) (`check_env.py`, `transcribe.py`, `analyze_reference.py`, `check_storyboard.py`)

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
- **Idea-Grouped Pacing & Exact Word-Sync (`2–6s` scenes):** Group cues into scenes by **idea**, never one scene per line. Keep a new visual event every `1–2s` inside longer scenes, trigger props/badges on the exact spoken word (or `2–4` frames early), avoid unnecessary `<1.8s` flash cuts or `0.00s`-gap mid-sentence jump-cuts, and never spoil a contrast before the narrator speaks it.
- **Style Frames Gate & Safe Bangla Type:** For new visual styles, approve `2–3` rendered stills first. Never split Bangla text into per-character animations (breaks vowel signs/conjuncts); always use `Hind Siliguri` / `Noto Sans Bengali`, `lineHeight >= 1.35`, `letterSpacing: "0px"`.
- **Volumetric Lighting, Contact Shadows & Reels/Shorts Safe Zones (`ScenePrimitives.tsx`):** Use smooth SVG `<radialGradient>` halos (never flat circles), grounded elliptical contact shadows, glassmorphic `StoryBubble` (`<= 4` words), `0` filler `GlowOrb`, silky 6-frame cubic `entryY` scene transitions, karaoke word-pop subtitles (`bottom: 245px`, `padding: "0 116px 0 56px"`), and `FLOOR_Y = 1480`.
- **Seamless Long BGM & `+0.50s` Outro Hold Tail:** Always use `bgm_cinema_pad_long.mp3` (`218s` seamless 6s crossfade + `loop`) and extend the final beat by `+0.50s` (`+15f`) past voiceover end so audio never clips and BGM never dies early.
- **Episode-Unique Teasers & Thumbnails:** Every teaser previews the next episode's actual visual, and every `ThumbXX` (`1280×720`) has unique episode art, color accent, and Hero pose.
- **8kHz PCM Orphan-Free Balanced Subtitles (`SubtitleOverlay.tsx` — Lesson #36):** `0` word straddles, `overflow: "hidden"` + uniform `1px` border + straight inner `5px` `#E63B2E` strip, `splitBalancedLines()` (`<= 40` chars = 1 line; longer = 2 balanced lines at `,`/`—`, `0` single-word orphans), `width: "fit-content"`, `maxWidth: 944`, `bottom: 242px`, symmetric `padding: "0 64px"`, crisp active lift (`scale(1.02)`, zero fuzzy conjunct bloom), unspoken `#CBD5E1` `opacity: 0.88`, `#FACC15` keyword emphasis, `Hind Siliguri` + `letterSpacing: "0px"`.

### 3. Tactile Audio, Self-Check Gate & Live Preview *(Never Auto-Render Final MP4!)*
- Enforce `CLEAN_VOICE_FIRST` (`volume={0.14–0.16}`): `paper_tear.wav` (chapters), `shutter.wav` (Polaroid photos), `click.wav` (table row locks/CTAs), `stamp.wav` (final verdicts). **Strictly BANNED:** `bgm_master.mp3`, `bgm_ambient.mp3`, `marker.wav`, `scribble.wav`, `cash.wav`, and rapid `whoosh`/`pop`/`ticks` spam.
- Run `node studio/scripts/audit_v3.cjs --max-beat-sec=6.0` (and `python studio/tools/check_storyboard.py` if SRT-based) -> **`0 errors, 0 warnings`**.
- Run `node studio/scripts/verify_frames.mjs` -> inspect mid-frame contact sheets of **every beat `1..N`** + `<Still>` thumbnail preview as both **Creator and Viewer**. Self-score `1–5` (Hook, Clarity, Design Consistency, Motion Quality, Word-Sync); fix anything `< 4` (max 2 rounds) before presenting.
- Start `npx remotion studio src/index.ts --port 3110` inside `studio/`, inspect `/MainVideo` in Chrome (`0 console errors/warnings`), ask the user to watch live preview with sound (never claim 100% perfection without audio review), and **STOP for user `"render koro"` confirmation**.

### 4. Final 60fps Export, Real Thumbnail, Metadata & Archive
1. `node studio/scripts/render_resumable.mjs --fresh --out=<Slug>_Final.mp4`
2. Verify `ffprobe` + full-band/`lowpass=f=85` `volumedetect` (`mean <= -35 dB`) + 6-frame MP4 grid visual check.
3. Export final video, `1280x720` `.png` + `<2MB` `.jpg` thumbnail, and **YouTube + Facebook** metadata into `output/videos/`, `output/thumbnails/`, `output/metadata/`.
4. Run `node studio/scripts/archive_project.cjs <slug>` when done so `studio/` stays spotless for the next video.
