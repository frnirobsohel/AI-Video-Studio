# Production Lessons Learned Log (Cumulative Videos 1 → 6 Permanent Rules)

Documented real-world failure modes and permanent studio fixes across all productions (`Boot`, `Chowgacha`, `SSD vs HDD`, and earlier documentaries). Every lesson below is enforced permanently.

---

## 1. Audio & Speaker Playback ("boxe sunle problem")
- **Failure Mode:** Continuous dark synth loops (`bgm_master.mp3`, `bgm_ambient.mp3`) carry muddy `55–85 Hz` rumble/hum; `impact.wav` contains `<90 Hz` spikes; `marker.wav`/`scribble.wav` sound like harsh paper static; `cash.wav` feels cartoonish.
- **Permanent Fix:** Reject `bgm_master.mp3`, `bgm_ambient.mp3`, `marker.wav`, `scribble.wav`, and `cash.wav` (`audit_v3.cjs` checks banned references). Master narration with `highpass=f=85,acompressor,loudnorm=I=-15.6`, pass final mix through `highpass=f=85,acompressor,alimiter=limit=0.95`, and verify `<85Hz mean <= -35 dB`. Use only crisp `click.wav`, `paper_tear.wav`, `shutter.wav`, `stamp.wav` at `volume={0.14–0.16}`.

## 2. Speech-to-Visual & Missing Voice Check First ("video kothar sathe seen er meel nai")
- **Failure Mode:** Skipping word-for-word audio diffing before building scenes left omitted lines unnoticed until late; copying generic props showed wrong visuals for specific spoken hardware/facts.
- **Permanent Fix:** Always verify uploaded narration `.mp3` word-for-word against the script **before** coding scenes. Anchor every visual beat directly to the exact spoken phrase inside `build_storyboard.cjs`.

## 3. Full-Screen Presence vs Centered Boxes ("majkhane box er vitore")
- **Permanent Fix:** Fill `1920x1080` edge-to-edge with split 50/50 layouts, Polaroid photo cutouts, animated diagrams, newsprint sheets, and progressive comparison tables (`ComparisonTableSVG`).

## 4. Authentic Newspaper Clippings vs Opaque Shapes Over Text
- **Permanent Fix:** Use `NewsScreenshotCard` (`#EFE8D6 -> #DDD3BA`, masking tape corners, blurred peripheral columns) and paint translucent `#FACC15` `VoxHighlightSweep` **behind** readable text (`<VoxHighlightSweep>` wrapping `children` cleanly!).

## 5. Smooth `1.0x` Clean B-Roll
- **Permanent Fix:** Native `1.0x` `30fps`, crop letterbox bars cleanly before import, `clipFrames >= beatFrames`, zero duplicate B-roll IDs, zero `setpts` fake slow-motion stutter.

## 6. Bengali Script & OS Flag Emoji Traps
- **Permanent Fix:** Strictly `Hind Siliguri` or `Noto Sans Bengali` with `letterSpacing: "0px"`, zero `Bebas Neue`, and custom inline SVG flags (`FlagBadge`) instead of regional indicator emojis.

## 7. Resumable Render Cache Trap & Thumbnail Deliverables
- **Permanent Fix:** Always pass `--fresh` on final MP4 export, deliver **real rendered `.png` + `<2MB` `.jpg` (`1280x720`) images** (never text descriptions!), and keep the bottom-right thumbnail corner completely clear of YouTube's duration pill.

## 8. Rock-Steady `1.0` Print-Editorial Stage vs Constant Scene Zoom
- **Permanent Fix:** Lock outer containers at `scale: 1.0` (`EditorialCamera`). Put visual life inside the stage using FPS-normalized timing `(rawFrame * 30) / fps` so `30fps` and `60fps` play identically smoothly.

## 9. Rapid-Cut SFX Restraint (`CLEAN_VOICE_FIRST`)
- **Permanent Fix:** Never spam `whoosh.wav`, `pop.wav`, or `ticks.wav` on `<5s` rapid beats. Reserve restrained tactile SFX strictly for chapters, Polaroids, table row locks, and final verdicts.

## 10. `<Sequence>` Local Frame Reset Trap in `PrintChrome`
- **Permanent Fix:** Always pass `globalStartFrame={beat.from}` and `totalDurationFrames` into `<PrintChrome>` so chapter tags and top progress scrubbers advance continuously across `<Sequence>` boundaries.

## 11. Half-Screen Opacity Washout & Duplicate Cartoon Recycling
- **Permanent Fix:** Never use low `opacity < 1` on dark split halves or photos over `#EAE5D9` Cream parchment — switch to crisp solid color hexes and give beats dedicated, relevant props.

## 12. 100% Beat Contact-Sheet Audit Before Studio Preview
- **Permanent Fix:** Render a `65%` mid-frame of **every beat (`1..N`)** via `verify_frames.mjs` and inspect every sheet visually before opening preview.

## 13. Point-Locked Background Stability ("background bar bar change hoye focus nosto hoi")
- **Permanent Fix:** Never strobe/flip `charcoal` vs `cream` themes back-and-forth on every `3s` cut! Lock canvas polarity cleanly across each logical point/chapter (`6–12` intentional shifts in a 4–5 min video) and use `transition="cleanCut"` across consecutive same-theme beats.

## 14. Concept-Locked Headlines vs Subtitle-Clone Titles ("subtitle er moto title bar bar change")
- **Permanent Fix:** Top scene headings (`4–7` concise topic words) identify the **visual concept/chapter section** across 2–4 related sub-beats — never mirror or paraphrase every spoken line like a second top subtitle!

## 15. `8kHz PCM RMS` Precision Subtitles (`remotion_app_boot` / `remotion_app_ssd` Gold Standard)
- **Permanent Fix:** Sync subtitle word timestamps directly against `8kHz` WAV PCM speech islands (`RMS >= 0.012`), limit bars cleanly (`<= 6` words), style `#111317` + `4px solid #E63B2E`, `#FACC15` keyword focus, `opacity: spoken ? 1 : 0.7`, and zero bottom borders.

## 16. Evergreen Terminology & No Unrequested Part Labels
- **Permanent Fix:** Omit `"পর্ব ১"` on standalone videos, use timeless cost ratios instead of volatile hardware prices unless explicitly promo-locked, and ban cold jargon like `"মেশিন"` (`--ban-words=মেশিন`).

## 17. Live Progressive Comparison Tables (`HddVsSsdComparisonTableSVG`)
- **Permanent Fix:** For A-vs-B tech topics, render a clean animated multi-row SVG comparison table that locks criteria progressively with spoken beats and closes with a crisp full-screen summary matrix.

## 18. Hard Mandatory Preview-First Gate & Workspace Isolation
- **Permanent Fix:** NEVER export MP4 automatically before browser preview (`http://localhost:3110/MainVideo`) and user `"render koro"` approval; NEVER scatter files outside `AI-Video-Studio/` or spawn duplicate `remotion_app_*` folders.

## 19. Visual-First Full Stage vs Subtitle-Cloning Titles ("sereen er title subtitle er moto change hawa")
- **Failure Mode:** Placing a persistent left-column 2–3 line Bangla sentence headline + `subline` explanation paragraph next to small right-side boxes on almost every scene — and swapping it dozens of times — creates a giant rotating second subtitle fighting the bottom caption strip, while compressing animated visuals into small static corners.
- **Permanent Fix:** Inspect reference frames (`Sohag360`, `Vox`, `Kurzgesagt`, `remotion_app_boot`) directly:
  1. **Zero `subline` Explanatory Sentences Next to Diagrams:** Keep body scenes purely visual-first across `1360–1520px` full-stage (or `100%` 50/50 split) animated diagrams, Polaroid reveals, cutaway mechanisms, progressive comparison tables, and interactive cursor actions.
  2. **Compact `2–4` Word Anchor Tags Only:** Use crisp non-intrusive `tag` pills or `1–4` word labels *inside* the artwork (`1956 • IBM`, `7,200 RPM`, `M.2 NVMe`, `10s vs 60s`), holding persistent section context cleanly instead of swapping sentence headings every 5 seconds.
  3. **Bespoke Kinetic Action on Every Sub-Point:** Never hold identical static UI rectangles motionless across 3–5 consecutive beats — animate drop cracks, thermal ripples + `dB` waves, battery drain percentages, sequential table row locks, and moving CTA cursors.

## 20. Global-Frame Continuity Across Cuts (`remotion-dev/skills` & Vox Cut Continuity)
- **Failure Mode:** Inside Remotion `<Sequence from={beat.from}>`, local `useCurrentFrame()` resets to `0` at every 3–5s beat boundary—causing spinning platters, flowing data packets, growing bar charts, boot stopwatches, and comparison table rows to snap backward or replay entrance fades across cuts.
- **Permanent Fix:**
  - Pass **`globalFrame = ((beat.from + rawFrame) * 30) / fps`** into continuous physics (platter rotation, actuator sweep, bus pulse, acoustic waveform, blinking cursors) while keeping `localFrame` strictly for intentional one-time beat entrances.
  - Guard progressive charts (`animateBar`), multi-row tables (`animateRow`), and multi-beat counters (`hdd_early` `8->38s` -> `hdd_late` `38->60s+`) so continuation beats hold prior bars/rows steady instead of re-growing from zero.


