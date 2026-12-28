# Voice-to-Video Master Auto-Router & Motion Craft Playbook

> **Zero-Guesswork Rule:** Whenever the user drops **1 or more voiceover files** (`.mp3` / `.wav`), NEVER blindly pick a generic template and NEVER ask a long list of redundant questions. Listen/transcribe first, classify the audio using this matrix, lock the exact visual style + DO/DO-NOT guardrails, build the storyboard & scenes, and verify visually before presenting live preview.

---

## 1. Instant Voice-to-Video Auto-Classification Matrix (8 Video Types)

| # | Voice Content & Signals | Auto-Selected Video Type | Aspect & FPS | Visual Engine & Signature Craft |
|---|---|---|---|---|
| **1** | **Personal growth, motivation, psychology, mindset, serialized advice** (e.g., `Kotha-কথা` series, *"জানবে পরবর্তী পর্বে"*, *"পেজটি ফলো দিয়ে রাখো"*) | **2D Character Explainer Series** | `9:16` (`1080×1920`, `30fps`) | `Character2DRig.tsx` (design & lip-sync LOCKED!) + Dark Cinematic + Golden Light (`#070B14` / `#FACC15`) + `ScenePrimitives.tsx` volumetric radial lighting + bespoke story props + `SeriesEpisodePlayer.tsx` |
| **2** | **How something works, tips, concepts, education, science, biology, mental models** | **2D Flat Vector / Kurzgesagt-Style Explainer** | `< 2.5 min`: `9:16` (`1080×1920`) • `>= 2.5 min`: `16:9` (`1920×1080`) | Pure SVG layered shapes (base + shade + highlight, consistent strokes), `@remotion/paths` (`evolvePath`) line draws, concrete visual metaphors, clean chapter progress bar |
| **3** | **Physical product, hardware anatomy, spatial geometry, architecture, PC/gadget internals** | **3D or 2D + 3D Hybrid Explainer** | `16:9` (`1920×1080`) or `9:16` (`1080×1920`) | `@remotion/three` `<ThreeCanvas>` driven strictly by `useCurrentFrame()` (NEVER `useFrame`), ambient + key + colored rim lights, contact shadows, HTML Bangla text overlay above canvas, render with `--gl=angle` |
| **4** | **Numbers, VS comparisons (`HDD vs SSD`), benchmarks, tech documentary, business autopsy, news** | **Vox / SOCKET-X Data Motion Graphics** | `16:9` (`1920×1080`, `30/60fps`) | Point-locked `charcoal` / `cream` editorial canvas, progressive `ComparisonTableSVG`, animated counters, charts, `VoxHighlightSweep`, tactile `paper_tear` / `shutter` / `click` / `stamp` foley |
| **5** | **Fast sketch teaching, step-by-step mental diagram, minimalist whiteboard breakdown** | **Procedural Whiteboard / Stickman Explainer** | `9:16` or `16:9` (`30fps`) | Zero-API procedural SVG strokes via `evolvePath`, high-contrast ink lines on clean canvas, rapid 1–2s visual draw reveals synced per spoken phrase (`doorlessai/stickman-video-director` + `anything2explainer` pattern) |
| **6** | **Emotional narrative, family story, drama, life lesson story** (e.g., *"মায়ের চিঠি"*, *"মাটির ব্যাংক"*) | **2D Emotional Animated Story** | `9:16` (`1080×1920`) or `16:9` | Expressive 2D character acting & facial expressions, warm-to-cool emotional color arc, atmospheric rain/light shafts, gentle ambient cinema pad + subtle emotional foley |
| **7** | **Short punchy quote, bold hook, 15–45s reel/short** | **Kinetic Typography + Micro-Icons** | `9:16` (`1080×1920`, `30fps`) | Word-by-word animated Bangla typography (`Hind Siliguri`, NEVER split into characters!), high-contrast accent reveals, tight 0.8–1.5s visual rhythm, optional `@remotion/lottie` micro-icons |
| **8** | **Product ad, local shop offer, app launch, SaaS promo** | **SaaS Bento / Commercial Motion Graphics** | `9:16` (Reels) or `16:9` (YouTube) | Problem → Visual Proof → Offer/Price Card → Urgent CTA button with animated cursor click + ripple (`saas_bento_blueprint.md`) |

### Multi-Audio Batch Intake Rule (2+ Audio Files Dropped Together)
1. **Auto-Order Chronologically:** Inspect filenames/timestamps AND transcribe the opening & closing teaser lines (`"জানবে পরবর্তী পর্বে"` → next episode's hook, `"এই সিরিজের শেষ পর্বে"` → penultimate, grand finale with no teaser → final part).
2. **Trim Meta Intros:** Check if the narrator accidentally spoke a meta header like *"পার্ট সাত। শিরোনাম..."* before the real hook — verify with the user or trim cleanly at the exact silence boundary before building timelines.
3. **Unified Serial Preview:** Register all episodes (`PartXX-...`) and all episode-unique thumbnails (`ThumbXX`) serially in one `studio/src/Root.tsx` using `SeriesEpisodePlayer.tsx` so the user can preview every episode back-to-back in Remotion Studio (`http://localhost:3110`) before any final MP4 render.

---

## 2. Hard-Won Visual, Motion & Audio Laws (DO vs DO NOT)

### DO (Mandatory Production Standards)
1. **Volumetric Atmospheric Lighting + Contact Shadows (`ScenePrimitives.tsx`):**
   - Always use smooth multi-stop SVG `<radialGradient>` atmospheric halos (NEVER flat hard-edged `<circle opacity={0.08} />`), subtle floor gradients, grounded elliptical contact shadows under characters/props, and warm vignette + subtle gold dust.
2. **Anti-AI-Slop Human Motion (`haidrrrry/claude-remotion-skill` + `claude-animation-skills`):**
   - **No robotic linear entrances.** Use spring physics (`smooth {damping:200}`, `snappy {damping:20, stiffness:200}`, `pop {damping:12, stiffness:180}`) or `Easing.out(Easing.cubic)`.
   - **Multi-property entrances:** Combine 2–3 properties (`liftY + scale + opacity` — e.g., `StoryBubble` glassmorphic rise, 6-frame `entryY: 12px → 0` cubic scene glide). Exits faster (`6–10` frames) than entrances (`10–18` frames).
   - **Rock-Steady `1:1` Camera:** Keep the outer stage locked at `scale: 1.0`. NEVER apply slow continuous camera zoom/scale drift — animate characters (breathing, blinking every 2–4s, lip-sync, balanced poses) and props *inside* the frame.
3. **FB Reels / YT Shorts Safe Zones (`1080×1920`):**
   - Subtitles locked at `bottom: 245px` with `padding: "0 116px 0 56px"` (`maxWidth: 890`) to stay 100% clear of platform bottom captions & right-edge action icons.
   - Stage floor calibrated to `FLOOR_Y = 1480` (`MED_Y = 1013`, `PAIR_Y = 1069`, `BIG_Y = 1245`, `CloseUpBottomMask` at `1455`) giving `>= 70px` breathing room between shoes and subtitles.
   - Karaoke word-pop subtitles: animate strictly **per word** (`scale(1.06)` + warm glow on currently spoken word, `#FACC15` keyword highlight), `Hind Siliguri` (`lineHeight >= 1.35`, `letterSpacing: "0px"`). NEVER split Bengali into individual characters!
4. **Zero Repetition & Concrete Visual Metaphors (Lesson #30):**
   - **`GlowOrb <= 1` (target `0`) per episode** — enforced by `audit_v3.cjs`. Draw actual bespoke 2D story props matching every spoken metaphor (e.g., empty auditorium + stage spotlight beam, storm + wooden cradle with swaddled sleeping baby, open daily diary + pen, interlocked gears, red-to-green self-talk toggle switch, acoustic glass dome).
   - **Top Concept Bubbles `<= 4` words (`StoryBubble`) & ZERO-REDUNDANCY LAW (Lesson #33):**
     - **Case 1:** When the top headline + pure visual/character is enough → NO redundant mid-screen text boxes/badges below!
     - **Case 2:** When mid-screen cards/badges/checklist carry the real message (e.g., split comparison cards, 3-step checklists, `X ≠ Y` cards) → OMIT the redundant top `StoryBubble`!
     - **Case 3:** Only show both when each adds distinct, non-overlapping value with clean breathing room. Never duplicate the same idea in two places on screen!
   - **Balanced Pose Variety:** Spread character poses evenly across the episode (never repeat one pose >20% of scenes).
   - **Episode-Unique Teasers & Thumbnails:** Every episode teaser previews the **next episode's actual visual** (never a recycled generic padlock), and every `ThumbXX` (`1280×720`) has its own unique right-side illustration, palette mood, and Hero pose.
5. **Acoustic-Locked Timing, Seamless Long BGM & Speaker-Safe Audio (Lessons #30–#31):**
   - **Audio is the clock:** Align every beat to real `silencedetect` boundaries and trim every subtitle phrase to `8kHz PCM RMS >= 0.012` speech islands with **`0` word straddles** across cuts.
   - **Idea-grouped pacing:** `2–6s` scenes with internal visual events every `1–2s`; avoid unnecessary `<1.8s` flashes and early spoilers.
   - **Outro Hold Tail:** Always add **`+0.50s` (`+15f`)** to the final beat so the last spoken syllable is never clipped and BGM fades smoothly over the final `45` frames.
   - **Seamless Long BGM (`bgm_cinema_pad_long.mp3` `218s` + `loop`):** NEVER use an unlooped short BGM clip that cuts out silently before a 2+ minute video ends! Fade in `0..20f` (`0 → 0.11`), hold `0.11`, fade out last `45f` (`0.11 → 0`).
   - **Tactile Story-Matched Foley:** Match organic SFX (`storm_gust.wav`, `coin_tick.wav`, `keys.wav`, `soft_chime.wav`, `sparkle_cascade.wav`, `tension_hit.wav`, `stamp.wav`, `click.wav`) at `0.13–0.17` on key beats only — zero rapid-cut spam.
   - **Broadcast + Speaker-Safe Vocal & Final Mastering:**
     - Voiceover prep: `highpass=f=175:poles=2,highpass=f=175:poles=2,acompressor=threshold=-25dB:ratio=4:attack=5:release=75:makeup=16dB,alimiter=limit=-1.5dB`
     - Final MP4 mux: `highpass=f=85,acompressor=threshold=-18dB:ratio=2.2:attack=15:release=140,loudnorm=I=-14.2:TP=-1.0:LRA=7,alimiter=limit=0.95` → verified **`-13.8 to -14.2 LUFS`**, peak `~ -0.5 dB`, **`<85Hz <= -32.8 dB`** (zero laptop/phone speaker rattle).
6. **Devil's Advocate + Creator/Viewer QA Loop & Preview-First Gate:**
   - Run **Devil's Advocate / Red Team / Autopsy / Expose** critique on every storyboard BEFORE coding scenes.
   - Run automated pre-render audit (`0` errors, `0` straddles, BGM coverage >= duration, tail `+0.5s`) + render 3×3 QA contact sheets + thumbnails and inspect EVERY single image visually with `read_file` before showing the user.
   - **Preview-First Gate (Gate C):** Launch Remotion Studio (`http://localhost:3110`), verify `0` console errors & `0` `<img>` tags (for pure 2D vector), and NEVER render final MP4s until the user explicitly approves.
   - **Post-Render Final MP4 Check:** After export, verify `ffprobe` + `ebur128` LUFS + `<85Hz` `volumedetect` AND extract start/mid/end frames straight from the final `.mp4` to visually verify zero black frames or mux glitches.

### DO NOT (Strictly Forbidden)
- **NEVER** use CSS transitions, CSS `@keyframes`, Tailwind `animate-*`, `setTimeout`, or R3F `useFrame` (causes non-deterministic frame glitches in Remotion).
- **NEVER** use static AI raster background images (`<img>`) inside pure 2D vector explainer compositions unless explicitly requested.
- **NEVER** touch or redesign `Character2DRig.tsx` geometry or lip-sync mouth logic without explicit user request.
- **NEVER** use `bgm_master.mp3`, `bgm_ambient.mp3`, `marker.wav`, `scribble.wav`, `cash.wav`, `Bebas Neue`, or OS flag emojis.
- **NEVER** run `Set-Content` regex via PowerShell on UTF-8 Bengali files (corrupts Bengali encoding — always use Node UTF-8 or file edit tools).
- **NEVER** claim a video is "100% perfect" without reminding the user to review playback with sound on.

---

## 3. Concrete Motion Engineering & Choreography Spec (Extracted from 12 Live GitHub `SKILL.md` Files)

### A. Pick ONE Motion Personality Per Video (`iart-ai/motion-skills`)
Lock one personality + one easing family before animating Scene 1 (mixing personalities makes a video feel amateur):

| Personality | Use For | Duration | Signature Curve | Overshoot |
|---|---|---|---|---|
| **Playful** | Cartoon character explainers, lifestyle, kid/story hooks | `150–300ms` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | `10–20%` |
| **Corporate** | Tech explainers, SaaS Bento, product UI, data stories | `200–400ms` | `cubic-bezier(0.2, 0, 0, 1)` | `0–3%` |
| **Premium** | Editorial documentary, calm philosophy, mindset series | `350–600ms` | `cubic-bezier(0.4, 0, 0.2, 1)` | `0%` |
| **Energetic** | Viral 0–3s Hooks, countdowns, bold reveals | `100–250ms` | `ease-out-expo` | `15–30%` |

**Action-Matched Curves:**
- **Enter / Appear:** `cubic-bezier(0.16, 1, 0.3, 1)` (`300–500ms`) — fast launch, gentle settle.
- **Exit / Disappear:** `cubic-bezier(0.7, 0, 0.84, 0)` (`200–300ms`) — ALWAYS faster than entrance!
- **Reposition / Move:** `cubic-bezier(0.65, 0, 0.35, 1)` (`300–400ms`).
- **Linear:** Continuous infinite loops ONLY (spinners, dust drift, steady clocks) — NEVER for discrete entrances!

### B. Five-Layer Scene Stack & Rhythm Discipline (`haidrrrry/claude-remotion-skill` + `iart-ai/motion-skills`)
1. **Five-Layer Stack (Bottom → Top):** `1. Background Mesh/Radial Gradient` → `2. Scene Assets / Stage` → `3. Hero Graphics & Type` → `4. Color Grade / Lighting` → `5. Subtle Grain + Vignette`.
2. **HIT → Hold (`15–20` still frames) → Build → HIT:** Something meaningful must move within the first **`15` frames** (`0.5s`); NEVER go **`>90` frames (`3.0s`)** without a new visual event!
3. **The Universal 1/3 Rule:**
   - *Distance:* No element travels `>1/3` of the canvas without an intermediate keyframe or scale/opacity change.
   - *Simultaneity:* With `3+` elements, never put `>1/3` in active motion at the same time — the rest hold or breathe subtly.
4. **Three Motion Tiers (Hero / Support / Texture):** Strictly ONE Hero focal point per frame; if two elements compete for the eye, demote one to Support.
5. **Idle Breathing (`>2s`):** Any visual element staying on screen `>2s` receives gentle sin-wave micro-motion (`±3–6px` float, blink, subtle pulse) — without zooming the outer camera.
6. **CSS Spacing & Emoji Traps:** Always use explicit **`px`** (never `em`) for `gap`/`margin` around big hero typography; NEVER use OS emojis as icons (draw theme-colored SVG paths instead).
7. **Isolate `useCurrentFrame()` (`remotion-dev/skills` v4.0.551):** Keep `useCurrentFrame()` inside the smallest animated leaf component so static background trees don't waste render cycles; derive all timing from `fps` via `useVideoConfig()`.

### C. Explainer, Infographic, Data Chart & Cartoon Craft Rules
- **Subject Fills 80% of Frame (`explainer-video`):** Scale main subjects/diagrams generously (`~80%` width, `60–70%` height) — never shrink them into tiny boxes floating in empty canvas. Use ONE persistent visual metaphor/stage across the whole story rather than disconnected slides.
- **Design Static Frame First (`animated-infographic`):** Balance the complete final frame BEFORE animating, then reveal strictly in **Hierarchy Order**: `Title → Icon (pop spring) → Key Number (eased count-up + tabular-nums, NEVER two counters at once) → Label → Connector (path draw-on)` on a `6–10f` stagger, holding the finished infographic `2–3s`.
- **Data-to-Pixels Math (`chart-animation`):** Separate value scale (`scaleLinear`/`scaleBand`) from frame interpolation (`useCurrentFrame()` + `easeOutCubic`). Always `Math.round()` before `Intl.NumberFormat()`, always apply `font-variant-numeric: tabular-nums`, and disable all third-party chart animation loops (`animation: false`, zero D3 `.transition()`).
- **Cartoon / Stickman Acting (`cartoon-skill` + `stickman-video-director`):** Maintain a consistent multi-pose character rig (9+ poses + 3-state RMS mouth sync), explain **one visible change at a time** (pause briefly so its result lands), and prefer crisp graphic state substitution + whole-object comic motion over over-simulated joint flailing.
- **Visual Consistency Block (`ai-video-storyboard-skill`):** Lock Palette + Lighting + Framing + Film Look + Motion Language before Shot 1 — *"A consistent set of shots edits together; six gorgeous but mismatched shots do not."*

---

## 4. Verified Online Open-Source Skills Catalog (Directly Harvested From GitHub `SKILL.md`)

| Source Repository | Real Harvested File(s) | Core Craft Integrated Into Our Studio |
|---|---|---|
| **`remotion-dev/skills`** (Official v4.0.551) | `remotion-markup`, `remotion-elements`, `remotion-captions`, `remotion-best-practices` | Leaf `useCurrentFrame()` isolation, `fps`-derived timing, `@remotion/transitions` overlap math, `@remotion/three` (`<ThreeCanvas>` + `--gl=angle`), `@remotion/lottie` (no JS expressions) |
| **`haidrrrry/claude-remotion-skill`** | `remotion-motion-graphics/SKILL.md` | 5-layer scene stack, `HIT→Hold→Build` (`15f` start / `<=90f` event cadence), zero linear easing, multi-property entrances, faster exits, `px` vs `em` spacing guard, no emoji icons, procedural Node WAV SFX fallback |
| **`iart-ai/motion-skills`** | `animation-principles`, `motion-art-direction`, `explainer-video`, `animated-infographic`, `chart-animation` | 4 named Motion Personalities & exact cubic-bezier curves, 1/3 Rule, Hero/Support/Texture tiers, 80%-frame subject scale, Static-First Infographic Hierarchy, `tabular-nums` + eased chart/counter rules |
| **`artemiimillier/cartoon-skill`** | `.claude/skills/cartoon/SKILL.md` | 9-pose waist-up character atlas discipline, word-driven vertical cartoon architecture, style-sheet lock before animation |
| **`doorlessai/stickman-video-director`** | `skills/directing-stickman-videos/SKILL.md` | One visible change at a time, RMS 3-state mouth sync, graphic state substitution before joint tweening, actual-MP4 audio+picture review |
| **`artemnovitckii/claude-animation-skills`** | `chars.js`, `lib.js`, animation skill docs | Expressive 2D jointed rigs, white-sclera specular eyes, cel shading, secondary motion, cartoon props |
| **`OpenMontageInc/OpenMontage`** | `rig_plan` & `character-animation-qa` | `anticipation → action → hold → settle`, mute-understandable metaphors, 6-layer QA |
| **`aicontentskills/ai-video-storyboard-skill`** | `SKILL.md` | Upfront Visual Consistency Block (Palette/Lighting/Lens/Film/Motion) + Hook→Build→Payoff→CTA shot cadences |
| **`kajisho5/ffmpeg-skill`** | `SKILL.md` | `ffprobe` stream validation, `<85Hz` speaker-safe filtering, seamless `acrossfade` BGM looping, `-fps_mode vfr`, EBU R128 loudness (`-14 LUFS`) |
