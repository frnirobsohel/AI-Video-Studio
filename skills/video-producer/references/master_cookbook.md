# AI Documentary Maker — Master Reference & Command Cookbook

Synthesized from the `@arvind.prompts` PDF workflow and battle-tested in production (`remotion_app_bd_news`).

---

## 1. Story & Beat Checklist (`@arvind.prompts` Standards)
- **Narrative Arc:** Cold Open (Date + Place + Question) -> Setup -> Build-Up -> Twist -> Consequence -> Closing Choice / CTA.
- **Retention:** Insert a pattern interrupt or turnaround hook every `~20 seconds`.
- **Beat Diversity:** Rotate visual archetypes across consecutive beats:
  1. Typewriter Date / Bold Opening
  2. Full-Bleed B-Roll + Counter / Lower-Third
  3. Split Diagram / A vs B Comparison
  4. Aged Newsprint Clipping (`NewsScreenshotCard`)
  5. Timeline / Chronology Bar (`DocTimelineBar`)
  6. Animated SVG Map (`dhakaRouteMap` pattern)
  7. Currency / Scale Bridge (`$3.79B -> BDT`)
  8. Closing Hardware/Option Split + Subscribe Animation

---

## 2. Verified FFmpeg Commands

### A. Master Voiceover (Clean Broadcast Clarity, Zero Bass Boom)
```powershell
ffmpeg -y -i raw_vo.mp3 -af "highpass=f=85,acompressor=threshold=-18dB:ratio=2.2:attack=15:release=140,loudnorm=I=-15.6:TP=-1.5:LRA=11" -ar 48000 -ac 2 -b:a 192k public/voiceover_master.mp3
```

### B. Extract Exact Spoken Pauses for Beat Syncing
```powershell
ffmpeg -i public/voiceover_master.mp3 -af silencedetect=noise=-36dB:d=0.18 -f null NUL 2>&1
```
Cut verification slices on ambiguous numbers or chapter flips to listen directly with `read_file`:
```powershell
ffmpeg -y -ss 154 -t 30 -i public/voiceover_master.mp3 -c copy scratch/slice_check.mp3
```

### C. Cut Clean `1.0x` `30fps` B-Roll (Cropping Letterbox Bars)
Always verify source dimensions/letterboxing first; never force `setpts`:
```powershell
# Example for 1920x804 scope trailer footage -> clean 16:9 1920x1080 @ 30fps, muted, 1.0x speed
ffmpeg -y -ss 27.2 -t 5.6 -i source_trailer.mp4 -an -vf "crop=1920:804:0:138,scale=1920:1080:flags=lanczos,fps=30" -c:v libx264 -crf 16 -pix_fmt yuv420p public/broll/clip_01.mp4
```

### D. Verify Final MP4 Stream & Speaker Bass Safety
```powershell
ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_type,codec_name,width,height,nb_frames,r_frame_rate,sample_rate,bit_rate -of default=noprint_wrappers=1 out/Final.mp4
ffmpeg -hide_banner -i out/Final.mp4 -vn -af volumedetect -f null NUL 2>&1
ffmpeg -hide_banner -i out/Final.mp4 -vn -af lowpass=f=85,volumedetect -f null NUL 2>&1
```

### E. Spot-Check Encoded Final MP4 Frames (6-up Grid)
```powershell
ffmpeg -y -hide_banner -loglevel error -ss 9 -i out/Final.mp4 -ss 34 -i out/Final.mp4 -ss 45 -i out/Final.mp4 -ss 90 -i out/Final.mp4 -ss 159 -i out/Final.mp4 -ss 199 -i out/Final.mp4 -filter_complex "[0:v]scale=640:360[v0];[1:v]scale=640:360[v1];[2:v]scale=640:360[v2];[3:v]scale=640:360[v3];[4:v]scale=640:360[v4];[5:v]scale=640:360[v5];[v0][v1][v2][v3][v4][v5]xstack=inputs=6:layout=0_0|w0_0|w0+w1_0|0_h0|w0_h0|w0+w1_h0" -frames:v 1 scratch/final_spotcheck.jpg
```

---

## 3. Thumbnail Prompt & Checklist
- **Image Generator Rule:** Ask for pure atmospheric key art in `16:9` with dark navy negative space on the left (`#070B14`) for legible Bangla headlines and strictly **`NO TEXT, NO LETTERS, NO NUMBERS, NO LOGOS, NO WATERMARKS`**.
- **Remotion `<Still>` Overlay Rule:**
  - Maximum `3–5` bold Bangla words + bright yellow Vox marker box (`#FACC15` with dark ink `#090D16`).
  - Keep hook on ONE line inside the yellow marker when possible (`whiteSpace: "nowrap"`).
  - Leave bottom-right unobstructed for YouTube's duration pill overlay.
  - Convert `.png` -> `.jpg` (`-q:v 2`) under `2 MB`.
