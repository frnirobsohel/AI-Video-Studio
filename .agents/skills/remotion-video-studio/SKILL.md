---
name: remotion-video-studio
description: Make high-quality videos with Remotion from a voiceover audio file - 2D animation, motion graphics, 3D, explainer videos, cartoon character stories, whiteboard/stickman, Facebook/Instagram Reels, Shorts, YouTube. Use whenever the user gives audio and asks for a video, animation, explainer or reel (also in Bangla or Banglish, e.g. "2d animation video baniye dao", "reels banao"), asks for an SRT or storyboard for such a video, or shares a reference video to match.
---

# Remotion Video Studio (Master Voice-to-Video Engine)

Turn any voiceover (single episode or multi-part batch) into a polished, word-synced, broadcast-ready video. Talk to the user in their language.

## Pipeline (in order; each stage saves a file)
| # | Stage | Output | Section |
|---|-------|--------|-----------|
| 0 | Setup, audio triage & brief | `brief.md` | Setup + Voice-to-Video Router |
| 1 | Audio mastering, SRT & 8kHz PCM | `public/audio/*`, `public/voice.srt`, `src/data/subtitles_*.json` | Audio & Sync |
| 2 | Reference analysis (only if given) | `reference/style.md` | Reference analysis |
| 3 | Storyboard + Red-Team Audit | `STORYBOARD.md`, `storyboard/*.json` | Storyboard |
| 4 | Style frames (2–3 stills for new looks) | `out/stills/` | Design & Motion |
| 5 | Animate (2D / 3D / Motion Graphics) | `src/components/*` | 2D / 3D / Lottie |
| 6 | Forensic QA & Live Studio Preview | `previews/*/qa_sheet.jpg`, `http://localhost:3110` | QA & Preview Gate |
| 7 | Final Resumable Broadcast Render | `output/videos/*.mp4` + `output/thumbnails/*.{png,jpg}` + metadata | Final Export |

## Step 0 — Instant Voice-to-Video Auto-Router (Drop Audio -> Auto-Decide Everything!)
When the user drops **audio only** (or minimal instructions), NEVER ask a long questionnaire. Listen/transcribe first, check chronological order if multiple files were uploaded, and auto-select the exact production blueprint:

| Audio Content / Signals | Video Type & Engine | Default Format | What To Do | What NOT To Do |
|---|---|---|---|---|
| **Mindset, psychology, motivation, life advice, serialized tips** (`Kotha-কথা`, *"পরবর্তী পর্বে"*) | **2D Cartoon Character Series** (`Character2DRig.tsx` + `SeriesEpisodePlayer.tsx`) | `9:16` (`1080×1920`, `30fps`) | Dark Cinematic + Gold (`#070B14`/`#FACC15`), volumetric radial lighting, bespoke story props, balanced poses, unique episode thumbnails & next-episode teasers | Never alter `Character2DRig.tsx` geometry/lips, never use `GlowOrb` filler, never use `<img>` backgrounds, never duplicate subtitles in top bubbles (`<=4` words) |
| **How X works, science, tips, concepts, teaching** | **2D Flat Vector Explainer** (Kurzgesagt/Vox style) | `<2.5m`: `9:16` • `>=2.5m`: `16:9` | Layered SVG shapes + `@remotion/paths` (`evolvePath`), concrete visual metaphors, 1 focal point per beat | No generic boxes/grids, no emoji as main art, no flat harsh glow circles |
| **Physical product, hardware anatomy, spatial/mechanical depth** | **3D or 2D+3D Hybrid** (`@remotion/three` `<ThreeCanvas>`) | `16:9` or `9:16` | Drive all 3D via `useCurrentFrame()`, ambient+key+rim lights, contact shadows, HTML Bangla layer above canvas, `--gl=angle` | Never use R3F `useFrame` or `clock.getElapsedTime()`, never render Bangla inside 3D WebGL text |
| **Numbers, VS comparisons, benchmarks, tech documentary, business breakdown** | **Data Motion Graphics** (Print-Editorial / SOCKET-X / SaaS Bento) | `16:9` (`1920×1080`, `30/60fps`) | Point-locked `charcoal`/`cream` canvas, progressive tables, animated counters, charts, restrained tactile foley | No strobing theme switches (`>45%`), no slow zoom drift, no muddy drone BGM |
| **Step-by-step sketch / mental model / minimalist diagram** | **Procedural Whiteboard / Stickman** (`evolvePath`) | `9:16` or `16:9` | Zero-API procedural SVG stroke reveals synced per spoken phrase, high-contrast strokes, progress bar | No cluttered multi-panel text walls |
| **Emotional story / drama / personal narrative** | **2D Emotional Character Story** | `9:16` or `16:9` | Expressive acting poses, warm-to-cool color arc, rain/light shafts, gentle ambient pad + subtle emotional foley | No goofy cartoon SFX (`cash.wav`, `scribble.wav`) |
| **Short quote / bold 15–45s hook** | **Kinetic Typography + Micro-Icons** | `9:16` (`1080×1920`) | Bold word-by-word Bangla kinetic reveals, optional `@remotion/lottie` micro-icons (no JS expressions) | Never split Bangla into individual characters (breaks vowel signs/conjuncts!) |
| **Ad / local shop / product offer** | **Commercial Motion Graphics** | `9:16` or `16:9` | Problem → Proof → Offer/Trust Badges → Animated CTA button + cursor click + ripple | No vague generic stock fluff |

### Multi-Audio Batch Rule (Serial Episodes)
- Inspect timestamps AND opening/closing teaser lines to lock exact chronological order (`Part N` teaser → `Part N+1` hook; `"এই সিরিজের শেষ পর্বে"` → penultimate; grand finale → last).
- Detect and trim accidental narrator meta-headers (e.g., *"পার্ট সাত। শিরোনাম..."*) cleanly at silence boundaries so Frame 0 hits the real hook immediately.
- Register all episodes + unique thumbnails serially in `studio/src/Root.tsx` for one-window live preview before rendering.

## Self-Check Gate (End of EVERY Stage)
Before showing output or moving on: reread the request, inspect the actual output files/stills as **both Creator and Viewer** (never rely on memory), fix defects (max 2 passes), and report in 1–2 lines what was checked, fixed, and needs sound-on verification.
- **Storyboard Critique Gate:** Always run **Devil's Advocate, Red Team, Autopsy, Expose** before coding scenes to eliminate repetition, early spoilers, `<1.8s` flash cuts, or weak metaphors.
- **Stop for Approval (Gate C — ABSOLUTE HARD LOCK):** **NEVER render any final `.mp4` video under ANY circumstances until the user has reviewed the preview and explicitly says `"render koro"` / gives explicit render permission.** Even if a prompt mentions a final report or workflow stages, ALWAYS stop at verified live preview + QA sheets and wait for explicit user approval before exporting `.mp4`. Never claim "100% perfect" on audio since AI cannot hear playback — ask the user to watch live preview with sound.
- **10/10 Quality Standard (Zero Compromise — Lesson #34):** Do NOT settle for 8/10! Push every criterion (Hook, Readability, Layout, Sync, Smoothness, Consistency, Story Flow, Visual Variety) toward **10/10** with zero overlaps, zero empty voids, exact Bezier/spring motion, standalone episode integrity (**NEVER place next-episode scenes/spoilers inside a standalone episode**), and crisp anti-theft **`• Kotha-কথা`** top-right watermark on every frame.
- **No Over-Thinking / Restrained Minimalist Harmony (Lesson #35):** Never over-design or over-crowd individual scenes with heavy boxes, extra props, or dense UI chrome that breaks harmony with surrounding scenes! Keep every scene's minimalist visual weight consistent across the whole video. When the user flags specific timestamps/scenes to fix, edit **ONLY** those scenes—never touch other scenes that are already good.

## Hard Technical & Craft Rules (Integrated from Official Remotion + Open-Source Skills + Lessons #1–#31)

### 1. Deterministic Remotion Motion (Anti-AI-Slop — Extracted from Official & Open-Source Skills)
- **Audio is the clock:** Every scene cut comes from real `silencedetect` boundaries; every word highlight comes from `8kHz PCM RMS >= 0.012` speech islands (`0` word straddles across cuts).
- **Zero CSS/Browser timers:** All motion comes from `useCurrentFrame()` with `interpolate()` / `spring()` / `Easing.bezier()`. Strictly NO CSS transitions, CSS `@keyframes`, Tailwind `animate-*`, `setTimeout`, D3 `.transition()`, Chart.js animations, or R3F `useFrame`.
- **Leaf `useCurrentFrame()` isolation (`remotion-dev/skills`):** Keep `useCurrentFrame()` in the smallest animated component; derive all timing from `fps` via `useVideoConfig()`.
- **Lock ONE Motion Personality & Exact Curves (`iart-ai/motion-skills`):**
  - Enter: `cubic-bezier(0.16, 1, 0.3, 1)` (`300–500ms`) • Exit: `cubic-bezier(0.7, 0, 0.84, 0)` (`200–300ms`, always faster than enter!) • Move: `cubic-bezier(0.65, 0, 0.35, 1)` • Playful Pop: `cubic-bezier(0.34, 1.56, 0.64, 1)` • `linear` ONLY for continuous infinite loops!
- **5-Layer Stack + 1/3 Rule + HIT Rhythm (`haidrrrry/claude-remotion-skill`):**
  - Stack: `Background Mesh/Gradient → Assets → Graphics/Type → Color Grade → Grain + Vignette`.
  - Rhythm: Something moves in the first `15` frames (`0.5s`); NEVER go `>90` frames (`3s`) without a new visual event; idle elements `>2s` get gentle sin-wave breathing.
  - 1/3 Rule: Never animate `>1/3` of elements simultaneously; never slide `>1/3` screen without an intermediate scale/opacity beat. Strictly ONE Hero focal point per frame (`Hero / Support / Texture`).
  - Use explicit **`px`** (never `em`) for flex `gap`/`margin` around large text; NEVER use OS emojis as icons.
- **Infographic, Data Chart & Explainer Rules (`iart-ai/motion-skills`):**
  - Design the complete static layout first, then reveal in Hierarchy Order (`Title → Icon pop → Eased Number + tabular-nums [one counter at a time] → Label → Connector draw-on`) on a `6–10f` stagger; hold final frame `2–3s`.
  - Fill ~80% of the frame with the main subject/metaphor; keep ONE persistent visual stage across beats instead of disconnected slides.
- **Multi-property entrances + Rock-Steady `1:1` Camera:** Combine 2–3 properties (`liftY + scale + opacity` on `StoryBubble`, 6-frame `entryY: 12px → 0` cubic scene glide). Keep outer stage locked at `scale: 1.0` (NO continuous slow zoom/scale drift).
- **Deterministic randomness:** Always use `random("seed")` from `remotion`.
- **`TransitionSeries` overlap math:** When using `@remotion/transitions`, add overlap frames to outgoing scenes so downstream beats stay locked to audio.
- **`@remotion/lottie` boundary:** Use Lottie only for self-contained micro-icons/badges (no JS expressions or `setSubFrame()`); keep narrative art and Bangla text in native React/SVG.

### 2. Visual Depth, Reels/Shorts Safe Zones & Anti-Repetition
- **Volumetric Lighting & Contact Shadows:** Use smooth multi-stop SVG `<radialGradient>` atmospheric halos (NEVER hard-edged flat circles), floor gradients, grounded elliptical contact shadows under characters/props, subtle vignette + floating gold dust, and a glowing top progress bar.
- **`1080×1920` FB Reels / YT Shorts Safe Zones:**
  - Subtitles locked at `bottom: 242px`, symmetric `padding: "0 64px"`, `maxWidth: 944`, `width: "fit-content"` (cleanly below `FLOOR_Y = 1480` contact shadows and clear of platform UI).
  - Floor & character anchors calibrated to `FLOOR_Y = 1480` (`MED_Y = 1013`, `PAIR_Y = 1069`, `BIG_Y = 1245`, `CloseUpBottomMask` at `1455`) for clean breathing room above subtitles.
- **Bangla Typography & Orphan-Free Balanced Subtitles (Lesson #36):**
  - `Hind Siliguri` / `Noto Sans Bengali` (`lineHeight >= 1.35`, `letterSpacing: "0px"`). NEVER split Bangla into characters.
  - Card geometry: `position: "relative"`, `overflow: "hidden"`, uniform `1px` border + `borderRadius: 16`, and an inner absolute straight `5px` `#E63B2E` left accent strip (NEVER mix `borderLeft: 5px` + `borderRadius`, which creates pinched hook corners!).
  - Zero-orphan line splitter (`splitBalancedLines()`): `<= 40` chars = **1 crisp centered line**; longer = **2 balanced lines** (min 2 words/line, preferring `,`/`—` near midpoint). Never use CSS `textWrap: "balance"` inside a boxed container (leaves giant empty margins in Chromium!).
  - Active word: crisp `scale(1.02)` + `0 1px 4px rgba(0,0,0,0.55)` (NO fuzzy white bloom that blurs Bangla conjuncts like `সঙ্গে`!), `#FACC15` keyword highlight, unspoken `#CBD5E1` `opacity: 0.88`.
- **Icons, Symmetry & Lists (Lesson #37):** Multi-hand icons need separated outlines/thumbs; paired hook medallions share identical scale/opacity/border luminance; laurels/wreaths are open-top paired curved leafy branches with a bottom bow; bullet manifesto lists share fixed left X-axes.
- **Platform Length & Hooks (Lesson #38):** For Reels/Shorts, target **`45–75s`** (`<= 90s` Meta guidance) with emotional story/metaphor hooks in the first 3s + clear comment prompt.
- **Zero Repetition & Concrete Props (Enforced by `audit_v3.cjs`):**
  - `GlowOrb <= 1` (target `0`) per episode; every beat draws a concrete story-specific 2D prop.
  - **Zero-Redundancy Visual Hierarchy (Lesson #33):** Show ONLY what is needed at each moment — never repeat the same idea in both a top `StoryBubble` AND mid-screen text cards/badges! If the top headline + pure visual/character is enough, skip mid-screen text boxes; if mid-screen cards/checklists carry the message, omit the top `StoryBubble`; show both ONLY when each adds distinct, non-overlapping information with clean negative space. Keep any `StoryBubble <= 4` words.
  - Balanced character pose distribution across scenes; every episode teaser previews the **next episode's actual visual**; every `ThumbXX` (`1280×720`) has unique episode hero art, palette mood, and Hero pose.

### 3. Broadcast + Speaker-Safe Audio & Seamless Long BGM
- **Outro Hold Tail:** Always add **`+0.50s` (`+15f`)** to the final beat (`durationInFrames = Math.ceil((voDur + 0.5) * fps)`) so final syllables never clip and BGM fades smoothly over the last `45` frames.
- **Seamless Crossfaded Long BGM:** Use `bgm_cinema_pad_long.mp3` (`218s` seamless 6s `acrossfade`, `highpass=f=90`, `loop` enabled) — NEVER an unlooped short track that drops silent before a 2+ min episode finishes! Fade `0..20f` (`0 → 0.11`), hold `0.11`, fade out last `45f` (`0.11 → 0`).
- **Tactile Story-Matched Foley:** Use `storm_gust.wav`, `coin_tick.wav`, `keys.wav`, `soft_chime.wav`, `sparkle_cascade.wav`, `tension_hit.wav`, `stamp.wav`, `click.wav` (`volume 0.13–0.17`) on key emotional beats only. Strictly BANNED: `bgm_master.mp3`, `bgm_ambient.mp3`, `marker.wav`, `scribble.wav`, `cash.wav`, rapid `whoosh`/`pop`/`ticks` spam.
- **Audio Mastering Targets:**
  - Voiceover chain: `highpass=f=175:poles=2,highpass=f=175:poles=2,acompressor=threshold=-25dB:ratio=4:attack=5:release=75:makeup=16dB,alimiter=limit=-1.5dB`
  - Final mux chain: `highpass=f=85,acompressor=threshold=-18dB:ratio=2.2:attack=15:release=140,loudnorm=I=-14.2:TP=-1.0:LRA=7,alimiter=limit=0.95` → verified **`-13.8 to -14.2 LUFS`**, peak `~ -0.5 dB`, **`<85Hz <= -32.8 dB`** (zero speaker rattle).

### 4. QA, Live Preview & Final Resumable Export
1. Run `audit_v3.cjs` + pre-render timeline/BGM/straddle check → **`0` errors**.
2. Render 3×3 QA contact sheets + thumbnails (`verify_frames.mjs` / `verify_parts6_to_9.mjs`) and inspect **EVERY** still via `read_file` (fix any overlap, clipping, padding, or empty hook space immediately).
3. Launch live Remotion Studio (`http://localhost:3110`), verify `0` console errors/warnings & `0` `<img>` tags in Chrome, and pause on Frame `0` for user sound-on review.
4. After explicit `"render koro"`: render via resumable H.264 High `CRF 16` `yuv420p` + 48kHz stereo `256kbps` AAC `+faststart` (`render_resumable.mjs` / `render_parts6_to_9.mjs`).
5. Post-render verify EVERY `.mp4`: `ffprobe` streams + `ebur128` LUFS + `<85Hz` `volumedetect` + extract start/mid/end frames directly from the final `.mp4` and visually inspect via `read_file`.

## Local Studio Toolchain & Full Playbook
- Master Voice-to-Video Router & Online Skills Catalog: `C:\Users\SOHEL\Desktop\AI-Video-Studio\skills\video-producer\references\voice_to_video_master_router.md`
- Permanent Lessons Learned (`#1–#38`): `C:\Users\SOHEL\Desktop\AI-Video-Studio\skills\video-producer\lessons_learned.md`
- Python Helpers (`C:\Users\SOHEL\Desktop\AI-Video-Studio\studio\tools\`): `check_env.py`, `transcribe.py`, `analyze_reference.py`, `check_storyboard.py`
- Node Production Scripts (`C:\Users\SOHEL\Desktop\AI-Video-Studio\studio\scripts\`): `audit_v3.cjs`, `verify_frames.mjs`, `verify_parts6_to_9.mjs`, `render_resumable.mjs`, `render_parts6_to_9.mjs`, `archive_project.cjs`
