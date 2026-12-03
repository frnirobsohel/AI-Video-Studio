---
name: ai-video-studio
description: Autonomous Harness-AI Video Studio for end-to-end YouTube & Facebook video production across Documentary, Tech Explainer, Tutorial/How-To, Vlog/Blog, and Entertainment categories. Generates topic research, high-retention Bengali/English/Hinglish scripts, ElevenLabs-ready single-block voiceover scripts, acoustic-locked Remotion 1080p@60fps motion visuals, speech-synced subtitles, tactile speaker-safe audio, live Studio browser preview, 1280x720 thumbnails, YouTube+Facebook SEO metadata, and self-improves automatically from reference videos, tutorials, online research, and user feedback.
---

# AI Video Studio — Universal Autonomous Production Skill

> **One Studio. Any Video Category. Zero Repeated Instructions.**
> Works out-of-the-box with Antigravity, Claude Code, Codex CLI, Gemini CLI, and Cursor via [`AGENTS.md`](./AGENTS.md), [`CLAUDE.md`](./CLAUDE.md), and [`.agents/skills/ai-video-studio/SKILL.md`](./.agents/skills/ai-video-studio/SKILL.md).

---

## Quick Router — Select Category Playbook Automatically
When the user gives a short topic prompt (or drops materials in `reference/`), classify the video and load its playbook immediately:

| Category | Use When User Asks For | Playbook |
|---|---|---|
| **Documentary** | History, biography, market shock, business autopsy, geopolitics, investigation | [`skills/categories/documentary.md`](./skills/categories/documentary.md) |
| **Tech Explainer** | Hardware/software breakdown, VS comparisons (`HDD vs SSD`), *"How X Works"*, AI/PC guides | [`skills/categories/tech-explainer.md`](./skills/categories/tech-explainer.md) |
| **Tutorial / How-To** | Step-by-step guide, repair/service explainer, software walkthrough, local shop promo | [`skills/categories/tutorial-howto.md`](./skills/categories/tutorial-howto.md) |
| **Vlog / Blog** | Personal commentary, opinion piece, product review, listicle, story-driven reflection | [`skills/categories/vlog-blog.md`](./skills/categories/vlog-blog.md) |
| **Entertainment** | Gaming lore/secrets, pop-culture breakdowns, top countdowns, dramatic storytelling | [`skills/categories/entertainment.md`](./skills/categories/entertainment.md) |

---

## Core Architectural & Creative Guardrails (Permanent User Rules)

1. **Clean Single-Studio Discipline (No Clutter Folders):**
   - Never create `remotion_app_1`, `remotion_app_2`, etc. Build inside [`studio/`](./studio/).
   - Before starting a new project, run `node studio/scripts/archive_project.cjs <previous_slug>` to archive completed deliverables cleanly under `archive/projects/<previous_slug>/` and reset `studio/` for the new video.
   - Keep `reference/`, `output/videos/`, `output/thumbnails/`, `output/metadata/`, and `active_project/` clean and organized.
2. **Critical Verification Over Blind Obedience:**
   - Always test/check whether a user's visual, timing, or audio suggestion improves viewer focus or causes visual noise — explain honestly before executing.
3. **Standalone Clarity & Evergreen Scripting:**
   - Never label standalone videos `"পর্ব ১ / Part 1"` unless the user explicitly asks for a serialized series.
   - Avoid volatile market currency numbers (`৳৪,৫০০` / `৳১৫,০০০` for hardware) unless time-bound or requested (local fixed-price shop promos excepted); use evergreen ratios (`"অর্ধেক দাম"`, `"দ্বিগুণ গতি"`).
   - Use natural human Bangla vocabulary (e.g., `"কম্পিউটার বা ল্যাপটপ"`, **NEVER** `"মেশিন"` for everyday viewers).
   - Provide the final voiceover script in **ONE unbroken copy-paste block** (zero stage directions/brackets inside the voice block; numbers spelled out in spoken Bangla words) + ElevenLabs voice settings recommendation.
4. **Point-Locked Visual Calm & Full-Stage Visual-First Hierarchy (Zero Subtitle-Clone Text & Zero Strobe!):**
   - Keep outer Print-Editorial stages rock-steady at **`scale: 1.0`** (`EditorialCamera`: crisp `dissolve`, `28px` slide, `wipe`, or `cleanCut`). Never apply continuous beat-to-beat canvas zooming.
   - Lock background theme (`charcoal` `#14171C` vs `cream` `#EAE5D9`) across an entire logical point/chapter (`6–12` theme shifts across a 4–5 min film, NOT every 3 seconds!). Use `cleanCut` between same-theme beats and never place faded background photos (`opacity < 1`) over Cream parchment.
   - **Visual-First Full Stage (`1360–1520px`) & ZERO Subtitle-Clone Headings:** Follow `Vox` / `Kurzgesagt` / `Sohag360` visual hierarchy — eliminate explanatory `subline` paragraphs and repetitive left-side sentence titles! Use only compact `2–4` word concept anchor pills (`renderStagePill`) or full-screen `ChapterCircleView` openers so the animated diagrams, Polaroids, progressive tables, and split comparisons own the screen cleanly alongside bottom subtitles.
   - Match **every beat graphic strictly to the spoken word** at that exact timestamp (`3–5s` cadence, bespoke kinetic motion per beat — drop shock cracks, thermal/acoustic waves, battery drain counters, progressive comparison tables, sequentially moving outro cursors, zero static recycled boxes).
5. **Precision Subtitles & Speaker-Safe Tactile Audio:**
   - Trim word-level subtitle segments against `8kHz PCM RMS >= 0.012` speech islands (`<= 6` words per bar, `#111317` + `4px solid #E63B2E` left bar, `#FACC15` keyword emphasis, `opacity: spoken ? 1 : 0.7`, zero bottom borders, `Hind Siliguri` + `letterSpacing: "0px"`).
   - **Audio Hygiene:** Master narration with `highpass=f=85,acompressor,loudnorm=I=-15.6`. Strictly **NO** `bgm_master.mp3` / `bgm_ambient.mp3` muddy drones, **NO** `marker.wav`/`scribble.wav` scrapes, **NO** cartoonish `cash.wav`, and **NO** rapid-cut `whoosh`/`pop`/`ticks` spam. Default to restrained tactile foley (`paper_tear.wav`, `shutter.wav`, `click.wav`, `stamp.wav` at `volume={0.14–0.16}`). Optional BGM must be verified melodic/ambient (`>120Hz` highpass, `-22` to `-26 dB` ducked under voice).
6. **Preview-First & Dual-Platform Launch Output:**
   - **NEVER** render final MP4 before the user reviews Remotion Studio browser preview (`http://localhost:31xx/MainVideo`) and explicitly says `"render koro"`.
   - Support **60fps** (`fps=60`) final MP4 + `1280x720` real rendered `.png` + `.jpg` (`<2MB`) thumbnail (bottom-right safe zone clear) + full **YouTube & Facebook** metadata pack.

---

## Mandatory 8-Stage Autonomous Pipeline

### Stage 0 — Studio Bootstrap & Reference Check
1. Check `reference/` for any new videos, tutorial recordings, audio files, or images -> run [`skills/self-improver/SKILL.md`](./skills/self-improver/SKILL.md) first if unprocessed material exists!
2. If switching topics after a finished project, archive cleanly via `node studio/scripts/archive_project.cjs <old_slug>`.
3. Verify `studio/node_modules` exists (`npm install` inside `studio/` if newly cloned).

### Stage 1 — Online Research & External Skill Harvesting
1. Search live web/YouTube/official sources for verified facts, stats, dates, and trending viewer angles.
2. Search GitHub/web when a specialized animation, shader, diagram, or UI motion pattern helps — harvest clean reusable patterns into `reference/external_skills/` (log in `reference/external_skills_log.md`).

### Stage 2 — Script, Hook, Title & Voice-Ready Package *(STOP for User OK)*
Follow [`skills/scriptwriter/SKILL.md`](./skills/scriptwriter/SKILL.md) + active [`skills/categories/<cat>.md`](./skills/categories/) playbook:
- Deliver **3–4 clickable Title options**, Section-by-Section Production Table (with `[VISUAL]` + `[PAUSE]` cues), `[VERIFY]` fact checklist, and **ONE clean unbroken Voiceover Copy-Paste Block** (`active_project/voiceover_script.txt`) + ElevenLabs recommended settings (`Stability / Similarity / Style`).

### Stage 3 — Audio Intake, Missing-Line Verification & Mastering
When user uploads narration `.mp3`/`.wav` (or uses TTS):
1. **FIRST**, check narration word-for-word against `active_project/voiceover_script.txt` (`ffprobe` + targeted slice `read_file` listening / transcript check). Flag any skipped or mispronounced sentences BEFORE building scenes!
2. Master into `studio/public/voiceover_master.mp3` with `highpass=f=85,acompressor,loudnorm=I=-15.6`.
3. Detect speech pauses (`ffmpeg silencedetect=noise=-32dB:d=0.07`) + `8kHz PCM` word timing (`build_storyboard.cjs`).

### Stage 4 — Visual Assets, Stock B-Roll & Scene Construction
1. Fetch clean non-watermarked B-roll (`1.0x`, letterbox-cropped, zero duplicate clip IDs) or generate strictly textless 16:9 editorial photography (`studio/public/media/`) + custom React/SVG animated props, progressive comparison tables (`ComparisonTableSVG`), stickman/vector motion, maps, newsprint clippings.
2. Keep backgrounds point-locked and headings concept-locked (`43` concept headers instead of `88` subtitle clones!).

### Stage 5 — 100% Audit, Full-Beat Contact Sheets & Browser Preview *(STOP & WAIT for User `"render koro"`)*
1. Run `node studio/scripts/audit_v3.cjs --max-beat-sec=5.0` (add domain `--ban-words=...`). Must pass **`0 errors, 0 warnings`**.
2. Run `node studio/scripts/verify_frames.mjs` to generate `65%` mid-frame `xstack` contact sheets of **100% of beats (`1..N`)** + thumbnail preview, and inspect every frame visually via image reading to verify spoken-word sync, contrast, typography, and zero overlaps.
3. Launch `npx remotion studio src/index.ts --port 3110` inside `studio/`, open `/MainVideo` cleanly in Chrome with zero console errors/warnings, and hand off preview to the user.

### Stage 6 — Resumable Speaker-Safe Export (After User `"render koro"`)
1. Export final `1920x1080` MP4 (`30fps` or `60fps` as selected) via `node studio/scripts/render_resumable.mjs --fresh --out=<Slug>_Final.mp4`.
2. Verify final MP4 streams (`ffprobe`), full-band + `<85Hz` `volumedetect` (`lowpass=f=85 mean <= -35 dB`), extract 6-frame MP4 spot-check grid, and visually confirm playback integrity.
3. Copy verified video to `output/videos/<Slug>.mp4`.

### Stage 7 — Real Thumbnail Render & Dual YouTube + Facebook Metadata Package
1. Render `<Still id="VideoThumbnail" width={1280} height={720} />` -> `output/thumbnails/<Slug>_Thumbnail.png` + `< 2MB` `.jpg`, inspect visually (bottom-right duration-pill safe zone unobstructed).
2. Save full SEO launch file to `output/metadata/<Slug>_YouTube_FB_Metadata.md` (YouTube Titles, SEO Description, `mm:ss` Chapters matching `storyboard.json`, comma-separated Tags, Hashtags + Facebook Post Copy, Caption Hook & Reels/Feed tags).

### Stage 8 — Autonomous Skill Evolution & Clean Archive
1. Log any newly solved problem, visual prop, or user preference into [`skills/video-producer/lessons_learned.md`](./skills/video-producer/lessons_learned.md) and [`reference/learned_patterns.md`](./reference/learned_patterns.md), and push clean skill improvements to `frnirobsohel/AI-Video-Studio` when ready.
2. Archive project deliverables via `node studio/scripts/archive_project.cjs <slug>` before beginning the next video.
