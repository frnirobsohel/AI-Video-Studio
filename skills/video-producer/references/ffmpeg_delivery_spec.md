# FFmpeg Delivery, Loudness & Local Verification Standards

Synthesized from **`kajisho5/ffmpeg-skill`** (41-tool local FFmpeg pipeline) and broadcast speaker-safety checks.

---

## 1. Integrated Loudness (`LUFS`) & Speaker-Safe Targets
Always verify final exported MP4 audio with FFmpeg `ebur128` + `lowpass=f=85`:
- **YouTube / Shorts / Facebook Target:** `-14.0` to `-15.5 LUFS` integrated loudness, True Peak `<= -1.0 dBTP` (zero clipping).
- **Sub-85Hz Speaker Protection:** `lowpass=f=85` `mean_volume <= -35.0 dB` (`max <= -13 dB`) so laptops, desktop boxes, and phone speakers reproduce crisp narration with zero muddy boom.
- **Measure Integrated LUFS Command:**
  ```powershell
  ffmpeg -hide_banner -i out/Final.mp4 -vn -af "ebur128=framelog=quiet" -f null NUL 2>&1
  ```

## 2. Clean Resumable Mastering & Platform Export Rules
- Prefer `-c copy` lossless muxing whenever re-encoding video isn't required.
- For final `16:9` master (`1920x1080`, `30fps` or `60fps`): `libx264`, `-crf 18`, `-pix_fmt yuv420p`, `AAC 192k 48kHz Stereo`, `-movflags +faststart`.
- For deriving **`9:16` Shorts / Reels highlight cuts (`1080x1920`)** from a `16:9` master without losing visual diagrams:
  - Pad cleanly onto a textured Charcoal (`#14171C`) vertical stage with a bold `3–7` word Bengali top hook inside the upper safe zone (`y = 220–420px`) and crisp bottom-safe captions, keeping key graphs uncropped in the center!

## 3. Mandatory Output Verification Before Shipping
1. **Probe streams (`ffprobe`):** Check exact `width`, `height`, `r_frame_rate`, `duration`, `nb_frames`, `sample_rate`.
2. **Visual Tile Sheet (`3x2` grid via FFmpeg):** Extract frames across the actual rendered `.mp4` and inspect pixels directly via image reader (`Never trust blind pass reports`).
3. **Never Overwrite Masters:** Save intermediate drafts safely; overwrite only final deliverables inside `output/`.
