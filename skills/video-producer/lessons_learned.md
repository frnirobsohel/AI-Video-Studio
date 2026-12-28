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

## 18. Hard Mandatory Preview-First Gate, Push Gate & Workspace Isolation
- **Permanent Fix:** NEVER export MP4 automatically before browser preview (`http://localhost:3110/MainVideo`) and user `"render koro"` approval; NEVER run `git push` to GitHub without explicit user permission; NEVER scatter files outside `AI-Video-Studio/` or spawn duplicate `remotion_app_*` folders.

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



## 21. Windows PowerShell UTF-8 Mojibake Trap on Bengali `.tsx` Files
- **Failure Mode:** Running Windows PowerShell 5.1 `Get-Content` / `Set-Content -Encoding UTF8` regex edits corrupts Bengali Unicode strings inside `.tsx` and `.cjs` files into mojibake (`à¦•à¦¥à¦¾`).
- **Permanent Fix:** NEVER regex-edit `.tsx`/`.cjs` files containing Bengali glyphs with Windows PowerShell 5.1 text cmdlets; use `write_file`/`edit_file` tools or Node (`fs.readFileSync(..., 'utf8')`) exclusively.

## 22. Vertical (`9:16`) 2D Character Scale, Steady Camera & Clean Chrome
- **Failure Mode:** Small centered scenes inside `1080x1920`, continuous beat `camZoom` (`1.0 -> 1.055`), lateral `camPanX` drift, top-left beat numbers (`02 / 34`), and duplicate CTA headings look cramped or distracting on mobile Facebook/Reels feeds.
- **Permanent Fix:** Size main 2D SVGs across `940–960px` width inside `1080x1920`, lock stages at steady `1:1` scale (`translateX(0)`), omit edge beat counters, keep only subtle top-right watermark (`Kotha-কথা`) + `bottom: 185px` subtitle safe zone, and vary outro headline (`"যুক্ত থাকুন প্রতিদিন"`) from the glowing red CTA pill (`"পেজটি ফলো দিয়ে রাখুন"`).

## 23. Frame-0 Blink Bug & Blank Opening Hook Prevention
- **Failure Mode:** Writing eye-blink `frame % 68 < 4` closes character eyes on `frame = 0` (every sequence start and static `<Still>` thumbnail), while springing `opacity`/`visualIn` from `0` leaves Frame `0` black/blank on Facebook autoplay (`recording.mp4` red-team audit).
- **Permanent Fix:** Start eye blinks only after frame 36 (`frame >= 36 && (frame - 36) % 72 < 4 ? 0.1 : 1`), and lock `beatIndex === 0` entrance opacity/scale at `1` from `frame === 0` so Frame 0 immediately stops scrollers.

## 24. SVG Z-Order, Outfit Context, Vector Icons & Red-Team 100% Scene Sweeps
- **Failure Mode:** Corporate tuxedo rigs placed inside farmer/village stories; seated `desk_typing` rigs drawn *after* desks so characters stand atop laptops; burden labels overlapping faces; bare SVG `scale(pop)` transforming around `(0, 0)`; OS emoji characters (`😄👏🔇`) rendering inconsistently across Linux/Windows headless Chromium.
- **Permanent Fix:** Support role-specific `outfit="farmer"` (bamboo `মাথাল` hat + red/gold woven shoulder `গামছা`) vs `"modern"`; always draw seated heroes **before** foreground desk/laptop layers; brace heavy bars cleanly overhead (`pose="victory_peak"`); center scales inside `<g transform="translate(cx, cy) scale(s)">`; use crisp SVG geometry instead of OS emojis; and visually inspect **every beat (`1..N`)** + match `ThumbnailV3` art to each video's actual cast/metaphor before export.

## 25. Synthesized Bandpass Foley Normalization Audit (`volumedetect` Mandatory)
- **Failure Mode:** Narrow `bandpass` filtering on generated Foley (`water_pour.wav`, `storm_gust.wav`) silently dropped levels to `-61..-67 dB`—practically inaudible at `volume={0.13}`—while unfiltered thumps carry `<85Hz` rumble.
- **Permanent Fix:** Inspect every new SFX with `ffmpeg volumedetect` + `lowpass=f=85`, normalize gentle Foley cleanly (`highpass=f=180`+, `loudnorm=I=-18`) to `-23..-25 dB` mean (`~ -12..-14 dB` peak), and wrap background music (`bgm_cinema_pad.mp3`) with smooth frame `0..20` fade-in and trailing `45f` fade-out.

## 26. Single-Line Bengali Subtitles (No 1-Word Orphan Wraps)
- **Failure Mode:** `9–12` word phrases wrap onto a 2nd line leaving awkward single-word orphans (`"না"`, `"আছে"`, `"শুরু করছ"`).
- **Permanent Fix:** Split long sentences at natural silence pauses cleanly (`<= 6–7` words per bar) so subtitles fit smoothly on one crisp readable line.

## 27. Multi-Shot 2D Explainer Variety (5 Shot Types & Zero Wide-Shot Template Fatigue)
- **Failure Mode:** Repeating the same full-body wide shot (character standing on a flat floor + 1 icon box beside them) across 25–30 consecutive beats creates "PowerPoint template fatigue" even with polished characters.
- **Permanent Fix:** Alternate deliberately across **5 cinematic 2D explainer shot types** (Kurzgesagt + Vox hybrid):
  1. **Waist-Up Close-Up (`scale=1.55–1.80`):** Framed behind a drafting desk, cafe table, or golden rim light for intimate emotional storytelling.
  2. **Wide Environment Acting (`scale=1.10–1.24`):** Full-body characters grounded in rich 2D sets (city street, cliff edge, foggy road, late-night workshop).
  3. **50/50 Split-Screen Contrast:** Top vs bottom (or left vs right) high-contrast panels for A-vs-B truths (e.g., Blind Praise vs Honest Correction, Critic vs Enemy).
  4. **Macro Object / Infographic Cutaway:** Full-stage custom illustrated diagrams (balance scales, financial freedom dashboard, X-ray lens scanner, spinning compass, archival blueprints, audio waveform silencer) with zero repetitive standing-figure clutter.
  5. **Kinetic Editorial Pause Beat:** For short `1.1–1.8s` punchlines (*"একদমই না!"*, *"মনে রেখো"*), use bold kinetic typography + iconic seal/radar pulse.
  - Pair every beat with continuous `globalFrame` micro-motion (flickering windows, drawing `pathLength="1"` blueprints, ticking metrics, blinking eyes) and chapter-locked `2–4` word visual titles instead of subtitle-cloning headings.

## 28. Mandatory Creator + Viewer Iterative Self-QA Gate (Never Deliver Until Flawless)
- **Failure Mode:** Delivering immediately after `audit_v3.cjs` passes (`0 errors`) without critically reviewing every beat through both a **Creator/Director** lens and a **Real Viewer** lens leaves subtle visual blemishes (clipped right-edge arms, close-up torsos cutting behind subtitle bars, dead middle vertical gaps, floating tables/scales, or overlapping neighbor hands).
- **Permanent Fix:** Before presenting ANY preview or final render to the user, perform a strict beat-by-beat **Creator + Viewer Audit** on 100% of rendered contact sheets (`ssd_sheet_1..N.jpg`):
  1. Check **every character limb** against frame edges (`0..1080`) and neighbor characters — zero clipped hands, zero overlapping arms.
  2. Check **lower subtitle safe zone** — close-up torsos must softly dissolve above the subtitle bar (never poke awkwardly behind caption text); stairs/floors/scales must terminate cleanly above subtitles.
  3. Check **visual balance & mute comprehension** — zero dead empty gaps between top callout and subject; every beat must communicate its exact spoken meaning within 0.5s even on mute.
  4. Loop fix → re-render → re-inspect until **zero visual defects remain**.


---

### Lesson #29 — `remotion-video-studio` Integration: Idea-Grouped Pacing, Exact Word-Sync, Early Style Frames & Honest Self-Scoring
- **Root Cause Observed:** Even visually clean beats can feel jarring when short transitional phrases (`1.17s–1.77s`, `0.00s` gap) trigger hard scene cuts, when two consecutive scenes show similar setups (e.g., 3 people -> 3 people), or when a contrast/twist (e.g., mistake document or `"স্বপ্ন"` on a scale) appears 2+ seconds before the narrator speaks it.
- **Permanent Upgrade Integrated:**
  1. **Group by Idea (`2–6s`), Not Per Line:** Merge brief transitional phrases (`<1.8s`, zero-gap continuations) into smooth evolving scenes with timed mid-beat reveals every `1–2s`. Reserve rapid `<1.5s` cuts strictly for deliberate dramatic punchlines bounded by clear silence (e.g., `"একদমই না!"` with instant pop-in).
  2. **Zero Early Spoilers + Exact Word Sync:** Split contrasting ideas cleanly at phrase boundaries (e.g., `"যারা শুধু তোমার প্রশংসা করবে না"` vs `"প্রয়োজনে ভুলগুলোও ধরিয়ে দেবে"`), and trigger checkmarks/badges/crosses on the exact spoken word (or `2–4` frames early).
  3. **Early Style Frames Gate:** For any brand-new style, approve `2–3` rendered stills before animating all scenes.
  4. **Python Toolchain Installed (`studio/tools/`):** `check_env.py`, `transcribe.py`, `analyze_reference.py`, and `check_storyboard.py` are permanently available for future projects.
  5. **Honest `1–5` Self-Score + Sound-On Preview:** Score every cut on Hook, Clarity, Consistency, Motion, and Sync (fix `<4`), and always ask the user to review live preview (`http://localhost:3110/MainVideo`) with sound before final MP4 render (keep rock-steady `1:1` camera — NO slow scale zoom drift).

## Lesson #30: Forensic Series Audit — Zero Repetition, Reels/Shorts Safe Zones, Concrete Metaphors & Crisp `<85Hz` Audio (Parts 06–09+)
- **Symptom (found by auditing Parts 1–5 & early Parts 6–9):**
  1. Subtitles placed at `bottom: 138px` sit inside Facebook Reels / YouTube Shorts bottom caption/UI overlay zones and right-edge action icons.
  2. Generic filler `<GlowOrb>` and recycled stairs/shields/padlock teasers made multi-part episodes feel repetitive, and metaphorical scripts (like *"নবজাতক শিশু"*) used generic bubbles instead of concrete visual art (actual wooden cradle + sleeping baby).
  3. Long `StoryBubble` top headers (`5–7` words) duplicated the spoken bottom subtitles verbatim instead of acting as crisp concept anchors.
  4. Reusing identical dashed-circle thumbnail compositions across multiple episodes hurt series CTR.
  5. Single-pass `loudnorm` left voiceover mean quiet (`~ -19.5 dB`) and `<85Hz` sub-bass around `-30 dB`.
- **Permanent Rules (Enforced by `audit_v3.cjs` & `ScenePrimitives.tsx`):**
  1. **Reels/Shorts Safe Zones (`1080×1920`):** Keep `SubtitleOverlay` at `bottom: 245px` with `padding: "0 116px 0 56px"` (`maxWidth: 890`), and calibrate `FLOOR_Y = 1480` (`MED_Y = 1013`, `PAIR_Y = 1069`, `BIG_Y = 1245`, `CloseUpBottomMask` at `1455`) so shoes/props sit cleanly above subtitles with `>=70px` breathing room.
  2. **Zero Generic Filler (`GlowOrb <= 1` per episode):** Every scene must draw a concrete story-specific 2D prop matching the spoken metaphor (e.g., empty auditorium seats, wooden cradle with swaddled baby, open daily diary, interlocked gears, mind toggle switch), and every episode teaser must preview the **next episode's actual visual**.
  3. **Crisp Top Concept Anchors (`<= 4` words):** `StoryBubble` must be `2–4` punchy Bengali words—never a subtitle clone.
  4. **Episode-Distinct Thumbnails:** Every `ThumbXX` must have its own unique right-side hero illustration, color accent mood, and Hero pose.
  5. **Broadcast + Speaker-Safe Vocal Chain:** Use `highpass=f=175:poles=2,highpass=f=175:poles=2,acompressor=threshold=-25dB:ratio=4:attack=5:release=75:makeup=16dB,alimiter=limit=-1.5dB` targeting full-band mean `~ -18 dB` (`-14 LUFS`), peak `~ -2.5 dB`, and `<85Hz <= -33 dB` (zero speaker rattle).

## Lesson #31: Volumetric Lighting, Seamless Long BGM (`218s` + `loop`), `+0.50s` Outro Tails, Karaoke Word-Pop & Voice-to-Video Auto-Routing (Parts 06–09 Production Standard)
- **Symptom / Opportunity:**
  1. `bgm_cinema_pad.mp3` was only `112.11s` without `loop` — Parts 01–05 stayed under `112s`, so it never surfaced until Parts 07–09 (`117–123s`), where BGM would have dropped silent 5–11s before the ending!
  2. Ending compositions at `0.00s` after voiceover risked clipping the final trailing breath of `"রাখো"` before BGM finished fading.
  3. Flat `<circle opacity={0.08}>` glows left visible circular edges behind characters, and plain cuts lacked subtle motion polish.
- **Permanent Rules (Enforced Across All Future Projects):**
  1. **Seamless Crossfaded Long BGM (`bgm_cinema_pad_long.mp3`):** Always build/use a `218s+` seamlessly crossfaded (`acrossfade=d=6`) BGM with `loop` enabled in `SeriesEpisodePlayer.tsx` (`0..20f` fade-in to `0.11`, last `45f` fade-out to `0`). Pre-render audit MUST assert `bgmDur >= compDur || hasLoop`.
  2. **Mandatory `+0.50s` (`+15f`) Clean Outro Hold Tail:** Set final beat `to = Math.ceil((voDur + 0.5) * fps)` so the closing CTA holds cleanly while BGM fades out.
  3. **Volumetric Radial Lighting + Ground Contact Shadows + Glassmorphic Bubbles + Karaoke Word-Pop:** Use SVG `<radialGradient>` atmospheric halos, elliptical floor contact shadows, specular-rim `StoryBubble`, 6-frame cubic `entryY: 12px → 0` scene glide (camera locked at `1:1`), and active-word `scale(1.06)` + glow subtitles.
  4. **Final Exported MP4 Visual Verification:** After rendering `.mp4` files (`-13.8 to -14.2 LUFS`, `<85Hz <= -32.8 dB`), always extract start/mid/end frames straight from the final muxed `.mp4` files and visually inspect the contact strip via `read_file` before delivery.
  5. **Voice-to-Video 8-Genre Auto-Router:** Whenever any 1+ audio files are uploaded, immediately classify via `skills/video-producer/references/voice_to_video_master_router.md` (covering 2D Cartoon Character, 2D Flat Vector, 3D `@remotion/three`, Data Motion Graphics, Whiteboard/Stickman, Emotional Story, Kinetic Typography, and Commercial Ad) + integrated online skill standards (`remotion-dev/skills`, `haidrrrry/claude-remotion-skill`, `artemiimillier/cartoon-skill`, `doorlessai/stickman-video-director`, `anything2explainer`, `aicontentskills/ai-video-storyboard-skill`).

## Lesson #32: Direct Extraction From 12 Live GitHub Motion/Animation/Cartoon/Explainer `SKILL.md` Files
- **Rule:** Never rely only on web-search summaries when updating skills—fetch and read the actual raw `SKILL.md` source files from GitHub to extract concrete numeric curves, layout math, and edge-case failure modes.
- **Directly Harvested & Integrated Engineering Laws:**
  1. **Exact Motion Personalities & Curves (`iart-ai/motion-skills`):** Lock ONE personality per video (`Playful`, `Corporate`, `Premium`, `Energetic`); Enter `cubic-bezier(0.16, 1, 0.3, 1)`, Exit `cubic-bezier(0.7, 0, 0.84, 0)` (faster than enter), Move `cubic-bezier(0.65, 0, 0.35, 1)`, `linear` ONLY for infinite loops.
  2. **5-Layer Stack, 1/3 Rule & HIT Rhythm (`haidrrrry/claude-remotion-skill` + `iart-ai`):** `Mesh/Gradient → Assets → Graphics/Type → Color Grade → Grain+Vignette`; move within first `15f`, never `>90f` without a new visual event; max `1/3` simultaneous moving elements; Hero/Support/Texture tiers; explicit `px` (never `em`) spacing on hero text; zero OS emoji icons.
  3. **Static-First Infographic & `tabular-nums` Data Math (`iart-ai`):** Balance the static frame before keyframing; reveal `Title → Icon Pop → Eased Counter (tabular-nums, 1 counter at a time) → Label → Connector Draw` on `6–10f` stagger; fill `~80%` of frame with the main subject.
  4. **Leaf `useCurrentFrame()` Isolation (`remotion-dev/skills` v4.0.551):** Scope `useCurrentFrame()` to small leaf components and compute all timing from `fps` via `useVideoConfig()`.
  5. **Cartoon/Stickman & Storyboard Consistency (`artemiimillier/cartoon-skill`, `doorlessai/stickman-video-director`, `aicontentskills`):** One visible change at a time, crisp state substitution over awkward joint flailing, and upfront locked Visual Theme Block before Shot 1.

## Lesson #33: Zero-Redundancy Visual Hierarchy — Show Only What Is Needed Per Moment (Permanent User Design Law)
- **User Principle (Applies Universally Across Every Scene, Thumbnail & Graphic):**
  - Never clutter a frame by stacking multiple text elements, badges, or labels that repeat the same information at the same time (e.g., showing top heading `"পরিবর্তন নাকি প্রশংসা?"` AND two text boxes `"জীবন বদল ✓"` / `"শুধু প্রশংসা ×"` right below it, or `"ভয়ে লুকানো নয়"` above `"গোপন রাখা ≠ ভয়"`).
  - **Three-Case Decision Rule for EVERY Scene:**
    1. **When the top headline (`StoryBubble`) alone is enough** (paired with pure visual metaphor/character acting) → **DO NOT** add redundant mid-screen text boxes/badges/labels below it!
    2. **When the mid-screen visual cards/badges/checklist carry the core meaning** (e.g., split comparison cards, 3-item check steps, numbered vows, `X ≠ Y` emblem) → **OMIT** the redundant top `StoryBubble` so the focal element breathes in clean negative space!
    3. **When both truly add distinct, non-overlapping information** → Show both with deliberate spacing and zero visual clutter, never repeating the same words/idea twice.
  - **Goal:** Show only what matters most at each exact moment — eliminate information duplication to maintain a crisp, uncluttered, premium minimalist look.

### Lesson #34 — 10/10 Quality Mandate, Standalone Integrity, Anti-Theft Watermark & Absolute No-Auto-Render Lock
- **Date:** 2026-12-28 (Permanent User Mandate)
- **Rules (NON-NEGOTIABLE):**
  1. **ABSOLUTE NO-MP4-RENDER LOCK:** NEVER render any `.mp4` file until the user explicitly commands it (`"render koro"`). Always stop at verified live Remotion Studio preview + QA stills and wait for explicit user approval.
  2. **10/10 Quality Standard:** Never settle for 8/10 or "good enough." Push every visual, motion, sync, layout, readability, consistency, story flow, and variety dimension to true **10/10** broadcast excellence using blind independent frame-by-frame Start/Mid/End QA rounds.
  3. **100% Standalone Episodes (No Next-Episode Scenes):** Never place scenes, props, or spoilers from the next episode inside the current episode's closing beat. Every video must stand completely on its own.
  4. **Anti-Theft Brand Watermark:** Always include the crisp, non-overlapping top-right **`• Kotha-কথা`** watermark pill across every frame of every episode so videos cannot be easily stolen/re-uploaded.

### Lesson #35 — No Over-Improving / No Over-Thinking (Restrained Minimalist Harmony & Strict Scope Lock)
- **Date:** 2026-12-28 (Permanent User Rule)
- **Rule:**
  1. **Never over-improve or over-think a scene:** Over-designing scenes with heavy UI windows, giant boxed diagrams, extra walls/boulders, or crowded multi-text panels breaks visual harmony with the calm, clean minimalist style of the rest of the video.
  2. **Match surrounding scenes:** Every upgraded scene must match the exact visual weight, breathing space, clean icon scale, and effortless flow of the previous and next scenes.
  3. **Strict Scope Lock:** When the user asks to refine specific timestamps/scenes, modify **ONLY** those exact scenes — NEVER touch other scenes that are already working well.

### Lesson #36 — Broadcast Subtitle Card Geometry, Zero-Orphan Balanced Line Splitter & Conjunct-Safe Rendering (`SubtitleOverlay.tsx`)
- **Date:** 2026-12-28 (Verified across Parts 08–14)
- **Failure Modes Found:**
  1. Mixing `borderLeft: "5px solid #E63B2E"` with `1px` top/right/bottom borders and `borderRadius: 14` created pinched/curved red hook slivers at the top-left and bottom-left corners.
  2. Using CSS `textWrap: "balance"` inside a boxed subtitle container balanced line breaks in Chromium *without* shrinking the container width — leaving huge empty black side gaps.
  3. Removing `textWrap: "balance"` without an explicit splitter caused plain `flex-wrap` to dump lone 1-word orphans (`"নয়"`, `"রাখো"`, `"করো"`) on line 2.
  4. Strong white `textShadow` blooms (`0 0 12px`) blurred Bangla conjuncts (e.g., `ঙ্গ`+`ে` in `সঙ্গে`), `opacity: 0.62` washed out unspoken words on mobile dark backgrounds, and `bottom: 272px` pushed 2-line captions up against `FLOOR_Y = 1480` shadows.
- **Permanent Fix (`studio/src/components/SubtitleOverlay.tsx`):**
  1. Use `position: "relative"`, `overflow: "hidden"`, uniform `border: "1px solid rgba(255,255,255,0.12)"`, `borderRadius: 16`, and an inner absolute `5px` straight `#E63B2E` left accent strip.
  2. Use deterministic **`splitBalancedLines()`**: cues `<= 40` chars render on **1 crisp centered line** (`flexWrap: "nowrap"`); longer cues split into **2 balanced lines** (minimum 2 words per line — **`0` single-word orphans**), preferring `,`/`—`/`;` pause boundaries near the midpoint, inside `width: "fit-content"`, `maxWidth: 944`, symmetric outer `padding: "0 64px"`.
  3. Use crisp active-word shadow (`highlight ? "0 0 8px rgba(250,204,21,0.32)" : "0 1px 4px rgba(0,0,0,0.55)"`) and gentle `scale(1.02)` so Bangla conjuncts stay razor-sharp.
  4. Keep unspoken word contrast high (`#CBD5E1`, `opacity: 0.88`) and calibrate `bottom: 242px` cleanly below the floor shadow.

### Lesson #37 — Multi-Hand Icons, Medallion Weight Symmetry, Open-Top Laurel Geometry & Left-Aligned Lists (`PureIcons2D.tsx`)
- **Date:** 2026-12-28 (Verified via Blind QA Passes 1–3 on Parts 08–14 & `Thumb13`)
- **Permanent Craft Rules:**
  1. **Multi-hand icons (`IconClapHands`):** Separate angled palms with bold dark outlines (`#0B1120`), distinct outer thumbs, tapered fingers, and keep soundburst rays strictly inside the medallion ring (clear of any red `×` overlay).
  2. **Comparison medallion symmetry:** Side-by-side hook choices must share matching circular dark frames (`r=86`), identical `scale`, equal resting `opacity`, and matched border luminance (e.g., `#34D399` emerald `6.5px` vs `#FACC15` gold `6px`).
  3. **Wreath/laurel icons (`IconLaurelStar`):** Draw paired curved leafy branches **open at the top** with a bottom gold ribbon tie — never 360° dashed ring arcs.
  4. **Manifesto / bullet lists:** Left-align both circular bullets and Bangla text lines on fixed shared X-axes (`anchor="start"`) for uniform dot-to-text spacing across every line.
  5. **Global variant edit check:** When editing shared multi-variant files (`ThumbnailV3.tsx`), verify exact replacement counts so already-finalized variants (`Thumb07`) are never modified unintentionally.

### Lesson #38 — YouTube & Facebook Series Launch & Meta DraftJS Automation Checklist (Live Analytics-Backed)
- **Date:** 2026-12-28 (From Live Audit of `Sohel Akter (Nirob)` & `Kotha-কথা`)
- **Data-Backed Platform Laws:**
  1. **YouTube Upload Defaults (NEVER Leave `English` on Bangla Channels):** Set `Video language = Bangla`, `Title & description language = Bangla`, `Category = Education`, concise 2-line description + 3–4 focused hashtags, and Bengali channel keywords before launching a series.
  2. **Playlist Scaling Rule (Never 1 Giant Messy List):** `1 Series = 1 Playlist` (e.g., 7–15 episodes closed once finished) + `1 Common Playlist` for standalone stories (grows Returning Viewers & Watch Time without clutter).
  3. **Cross-Platform Storefront:** Fill Bangla Bio, link YouTube ↔ Facebook, pin the highest-engagement/follower-driving Reel under Featured, and connect Instagram when ready.
  4. **Content Length & Hook Winner Pattern:** Real analytics showed **emotional story/metaphor hooks** drive **2–3× more watch time, shares, comments, and followers** than pure lecture episodes, and Meta Reels warns against exceeding `90s` — target **`45–75s`** story-driven hooks with a clear comment prompt for future series.
  5. **Meta Business Suite DraftJS Bengali Editor Trap:** Never use Playwright `fill()` on DraftJS caption fields (drops Bengali vowel signs, leaves stray trailing characters like `আ`, or blanks captions after processing). Insert captions via a **synthetic `ClipboardEvent('paste')`** and verify after reloading `Scheduled Posts`.
