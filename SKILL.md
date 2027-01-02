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
| **Shorts & Reels (`9:16`)** | 20–60s vertical TikTok / YouTube Shorts / FB Reels + long-form funnel clips | [`skills/categories/shorts-reels.md`](./skills/categories/shorts-reels.md) |
| **Voice-to-Video Auto-Router (ALL 8 Genres)** | **User drops ANY 1 or more voiceover MP3/WAV files** (2D Cartoon Character, 2D Flat Explainer, 3D `@remotion/three`, Data Motion Graphics, Whiteboard/Stickman, Emotional Story, Kinetic Typography, Ad/Promo) | [`skills/video-producer/references/voice_to_video_master_router.md`](./skills/video-producer/references/voice_to_video_master_router.md) |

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
4. **Point-Locked Visual Calm, Idea-Grouped Pacing & Full-Stage Visual-First Hierarchy (Zero Subtitle-Clone Text & Zero Strobe!):**
   - Keep outer stages rock-steady at **`scale: 1.0`** (crisp `dissolve`, `28px` slide, `wipe`, or `cleanCut`). Never apply continuous beat-to-beat canvas zooming or slow scale drift.
   - Lock background theme across an entire logical point/chapter (`6–12` theme shifts across a 4–5 min film, NOT every 3 seconds!). Use `cleanCut` between same-theme beats and never place faded background photos (`opacity < 1`) over Cream parchment.
   - **Idea-Grouped Pacing & Exact Word-Sync:** Group cues into scenes by **idea**, NOT one scene per line (`2–6s` per scene with a new visual event every `1–2s` *inside* longer beats). Eliminate unnecessary `<1.8s` flash cuts and `0.00s`-gap mid-sentence jump-cuts unless bounded by clear dramatic silence (e.g., a crisp `"একদমই না!"` punch). Never spoil the second half of a contrast before the narrator speaks it — stage a 2-phase reveal or split cleanly at the phrase boundary so every prop/badge pops with its spoken word (or `2–4` frames before).
   - **Visual-First Full Stage, Volumetric Lighting & ZERO-REDUNDANCY HIERARCHY (Lesson #33):** Use smooth multi-stop SVG `<radialGradient>` halos + grounded elliptical contact shadows + glassmorphic `StoryBubble` (`<= 4` words, enforced by `audit_v3.cjs`) + `0` filler `GlowOrb` + silky 6-frame cubic `entryY` scene lifts + karaoke word-pop subtitles inside Reels/Shorts safe zones (`bottom: 242px`, symmetric `padding: "0 64px"`, `FLOOR_Y = 1480`). **Never stack redundant text elements:** if a top headline (`StoryBubble`) + pure visual/character is enough, omit duplicate mid-screen text boxes/badges; if mid-screen cards/checklists carry the message, omit the redundant top `StoryBubble`; show both ONLY when each adds distinct non-overlapping meaning (`Character2DRig.tsx` design & lip-sync LOCKED; `Hind Siliguri`, `lineHeight >= 1.35`, `letterSpacing: "0px"`, never split Bangla into individual characters).
   - **Audio-Only Auto-Propose & Multi-Episode Batch Routing:** When the user drops 1 or more voiceovers without instructions, transcribe/inspect chronological order first, classify automatically via [`voice_to_video_master_router.md`](./skills/video-producer/references/voice_to_video_master_router.md) across all 8 genres (2D Cartoon Character / 2D Flat Explainer / 3D `@remotion/three` / Data Motion Graphics / Whiteboard-Stickman / Emotional Story / Kinetic Type / Commercial Ad), register multi-part batches serially in `Root.tsx` (`SeriesEpisodePlayer.tsx`), and propose type + style + reason cleanly.
5. **Orphan-Free Balanced Subtitles, Seamless Long BGM & Speaker-Safe Broadcast Audio (Lessons #36–#37):**
   - Trim word-level subtitle segments against `8kHz PCM RMS >= 0.012` speech islands (`0` word straddles across cuts). Use **`SubtitleOverlay.tsx`** with `overflow: "hidden"`, uniform `1px` border + inner straight `5px` `#E63B2E` accent strip (never uneven `borderLeft` + `borderRadius`!), **`splitBalancedLines()`** (`<= 40` chars = 1 crisp line; longer = 2 balanced lines at natural `,`/`—` pauses, `0` single-word orphans!), `width: "fit-content"`, `maxWidth: 944`, `#FACC15` keyword emphasis, crisp conjunct-safe active lift (`scale(1.02)`, subtle shadow — NO blurry white bloom!), unspoken `#CBD5E1` `opacity: 0.88`, `bottom: 242px`, `Hind Siliguri` + `letterSpacing: "0px"`.
   - **Icons & Lists Hygiene:** Draw multi-hand icons with separated outlines/thumbs, keep paired hook medallions matched in scale/opacity/border luminance, draw open-top curved laurel branches with bottom bow ties, and left-align bullet lists on shared X-axes.
   - **Seamless Long BGM & `+0.50s` Outro Tail:** Always add **`+0.50s` (`+15f`)** hold tail on the final beat so final syllables never clip. Always use seamless crossfaded **`bgm_cinema_pad_long.mp3` (`218s` + `loop`)** (fade `0..20f` → `0.11` → last `45f` fade-out) so 2–3+ min videos NEVER lose BGM before ending!
   - **Audio Hygiene & Broadcast Loudness:** Prep voiceovers with `highpass=f=175:poles=2` (4th-order) + compressor + `-1.5dB` limiter, and mux final MP4s with `highpass=f=85,acompressor,loudnorm=I=-14.2:TP=-1.0:LRA=7,alimiter=limit=0.95` → verified **`-13.8 to -14.2 LUFS`** and **`<85Hz <= -32.8 dB`** (zero speaker rattle). Strictly **NO** `bgm_master.mp3` / `bgm_ambient.mp3` muddy drones, **NO** `marker.wav`/`scribble.wav`/`cash.wav`, and **NO** rapid-cut `whoosh`/`pop`/`ticks` spam. Match tactile story foley (`storm_gust.wav`, `coin_tick.wav`, `keys.wav`, `soft_chime.wav`, `sparkle_cascade.wav`, `paper_tear.wav`, `shutter.wav`, `click.wav`, `stamp.wav` at `volume={0.13–0.17}`).
6. **Preview-First & Dual-Platform Launch Output:**
   - **NEVER** render final MP4 before the user reviews Remotion Studio browser preview (`http://localhost:31xx/MainVideo`) and explicitly says `"render koro"`.
   - Support **60fps** (`fps=60`) final MP4 + `1280x720` real rendered `.png` + `.jpg` (`<2MB`) thumbnail (bottom-right safe zone clear) + full **YouTube & Facebook** metadata pack.

---

## Mandatory 8-Stage Autonomous Pipeline

### Stage 0 — Studio Bootstrap, Environment & Reference Check
1. Verify toolchain once per machine via `python studio/tools/check_env.py` (`node`, `npm`, `ffmpeg`, `ffprobe`, `python`, `faster-whisper`).
2. Check `reference/` for any new videos, tutorial recordings, audio files, or images -> run `python studio/tools/analyze_reference.py <ref.mp4> --out reference` (generates `report.json` + 2fps contact sheets) + [`skills/self-improver/SKILL.md`](./skills/self-improver/SKILL.md) to write `reference/style.md` (Hook, Pacing, Grid, Palette, Motion, Transitions, Captions, Take/Adapt/Skip).
3. If switching topics after a finished project, archive cleanly via `node studio/scripts/archive_project.cjs <old_slug>`.
4. Verify `studio/node_modules` exists (`npm install` inside `studio/` if newly cloned).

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

### Stage 4 — Style Frames Gate, Visual Assets & Scene Construction
1. **Style Frames Gate (for new visual directions):** Render `2–3` key stills (`out/stills/`) and confirm phone readability, safe zones, and Bangla glyph integrity with the user BEFORE animating all 25–40 scenes (skip only when reusing an already-approved series look such as `Kotha-কথা` Dark Cinematic + Gold `Character2DRig`).
2. Build pure 2D React/SVG components (`Character2DRig.tsx`, concrete story props, `evolvePath` from `@remotion/paths`, `<Sequence premountFor={30}>`), clean editorial media, or 3D (`@remotion/three` driven strictly by `useCurrentFrame()` with HTML Bangla text above canvas, `--gl=angle`) strictly matched to the audio's purpose.
3. Keep backgrounds point-locked, camera rock-steady (`1.0`), and all randomness deterministic via `random("seed")`.

### Stage 5 — Stage-End Self-Check Gate, 10/10 Independent QA & Browser Preview *(ABSOLUTE LOCK: NEVER Render MP4 Until User Explicitly Commands It)*
1. Run `node studio/scripts/audit_v3.cjs --max-beat-sec=6.0` (plus `python studio/tools/check_storyboard.py` when using SRT) and verify word-level pacing (zero unnecessary `<1.8s` flashes, zero early spoilers). Must pass **`0 errors, 0 warnings`**.
2. **10/10 Quality Bar + Independent Blind QA Critic (Lesson #34):** Render ALL beats + Start/Mid/End transition frames + thumbnail and have an independent QA critic score all 8 criteria out of 10 (**Hook, Readability, Layout, Sync, Smoothness, Consistency, Story Flow, Visual Variety**). Do NOT stop at 8/10 — push EVERY criterion toward **10/10** with zero overlaps, zero empty voids, standalone episode integrity (**NEVER include next-episode scenes/spoilers inside a standalone episode**), and crisp anti-theft **`• Kotha-কথা`** watermark on every frame.
3. Launch `npx remotion studio src/index.ts --port 3110` inside `studio/` and **STOP HERE**. **NEVER render any `.mp4` (not even a draft or final MP4) without the user's explicit permission (`"render koro"`).** Ask the user to watch live preview with sound and wait for explicit render command.

### Stage 6 — Resumable Speaker-Safe Export (After User `"render koro"`)
1. Export final `1920x1080` MP4 (`30fps` or `60fps` as selected) via `node studio/scripts/render_resumable.mjs --fresh --out=<Slug>_Final.mp4`.
2. Verify final MP4 streams (`ffprobe`), full-band + `<85Hz` `volumedetect` (`lowpass=f=85 mean <= -35 dB`), extract 6-frame MP4 spot-check grid, and visually confirm playback integrity.
3. Copy verified video to `output/videos/<Slug>.mp4`.

### Stage 7 — Real Thumbnail Render & Dual YouTube + Facebook Metadata Package (Lesson #38)
1. Render `<Still id="VideoThumbnail" width={1280} height={720} />` -> `output/thumbnails/<Slug>_Thumbnail.png` + `< 2MB` `.jpg`, inspect visually (bottom-right duration-pill safe zone unobstructed).
2. Save full SEO launch file to `output/metadata/<Slug>_YouTube_FB_Metadata.md` (YouTube Titles, SEO Description, `mm:ss` Chapters matching `storyboard.json`, comma-separated Tags, Hashtags + Facebook Post Copy, Caption Hook & Reels/Feed tags).
3. **Platform Publishing Checklist:** Set YouTube Upload Defaults (`Video language = Bangla`, `Category = Education`, concise description + 3–4 focused hashtags); organize `1 Series = 1 Playlist` + `1 Common Playlist` for standalone stories; fill cross-platform Bio/Links (`YT ↔ FB`), pin top Reel; target `45–75s` story/metaphor hooks for future Reels (`<= 90s` Meta guidance); keep auto-generated captions OFF when burned-in subtitles exist; and on Meta Business Suite DraftJS Bengali caption editors use synthetic `ClipboardEvent('paste')` (never `fill()`) and verify after reload.

### Stage 8 — Autonomous Skill Evolution & Clean Archive
1. Log any newly solved problem, visual prop, or user preference into [`skills/video-producer/lessons_learned.md`](./skills/video-producer/lessons_learned.md) and [`reference/learned_patterns.md`](./reference/learned_patterns.md), and push clean skill improvements to `frnirobsohel/AI-Video-Studio` when ready.
2. Archive project deliverables via `node studio/scripts/archive_project.cjs <slug>` before beginning the next video.

---

## Category Skill Folders (2027-01-02 reorganization)
Canonical category skills now live as folders: `skills/categories/<category>/` each with
`SKILL.md`, `script-skill.md`, `thumbnail-skill.md`, `title-skill.md`, `description-skill.md`,
`references/`, `examples/`. Categories: documentary, explainer, comedy-meme, story-shortfilm,
islamic, motivational, news, review, tutorial-howto, vlog-blog, tech-ai, history-mystery,
business, kids, music-nasheed, food, travel, gaming, ads-promo, entertainment.
Old flat `skills/categories/*.md` playbooks remain as legacy reference; folder wins on conflict.
Common rules: `skills/shared/{retention,captions,voice-music,thumbnail,title,description-tags}.md`.
Templates: `skills/templates/`. Reference-video learning agent: `skills/video-skill-agent/AGENT.md`.

## Any-AI Support + Token Saving
Works with Claude, Codex, Gemini, Antigravity, Cursor, Muse, Grok, Aider, Muse — entry pointers:
`AGENTS.md` (universal), `CLAUDE.md`, `GEMINI.md`, `.cursor/rules/`, `.github/muse-instructions.md`,
`CONVENTIONS.md`, `.agents/skills/`. Single source of truth stays here + AGENTS.md; pointers never duplicate rules.
Token rule: read entry + ONLY the relevant category folder + applicable shared rules. Never load the whole repo.
Each category SKILL.md states which program to use (Remotion / Google Flow-Veo / ElevenLabs / FFmpeg / Whisper / Pixabay).
