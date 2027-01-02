# AI-Video-Studio — Universal AI Agent Instructions

> **Drop this repo link (`https://github.com/frnirobsohel/AI-Video-Studio`) once to any AI coding agent (Antigravity, Claude Code, Codex CLI, Gemini CLI, Cursor) and start creating.** The agent must follow this entire manual without needing repeated reminders.

---

## 1. Non-Negotiable Studio Laws (Never Ask the User to Repeat These)

1. **Workspace Isolation:** Work ONLY inside the `AI-Video-Studio` directory. **NEVER** create video scripts, skills, or renders inside unrelated user codebases (like web/e-commerce/theme folders).
2. **ONE Clean Studio — Zero Folder Sprawl:** Never spawn duplicate `remotion_app_2`, `remotion_app_3` folders for each video! Build inside [`studio/`](./studio/). When a video completes (or before starting a new video), archive the active project snapshot cleanly into `archive/projects/<slug>/` using `studio/scripts/archive_project.cjs <slug>` so `studio/` stays spotless.
3. **Organized Output Layout:** Every final deliverable lives neatly under:
   - `output/videos/` — Rendered `1920x1080` MP4 files
   - `output/thumbnails/` — Rendered `1280x720` `.png` + `.jpg` (`< 2 MB`) thumbnail art (NEVER text-only thumbnail placeholders!)
   - `output/metadata/` — Complete **YouTube + Facebook** Titles, SEO Descriptions, Tags, Hashtags, and exact `mm:ss` Chapters
   - `reference/` — User-provided reference videos, tutorials, screenshots, and external GitHub skill notes
4. **Hard Mandatory Gates (Wait for Explicit User Confirmation):**
   - **Gate A — Script & Fact Sign-off:** Present Title Options + Section Table + **One Clean Copy-Paste Voiceover Text Block** (for ElevenLabs/TTS) + voice settings note. Do not move ahead until user confirms/uploads audio.
   - **Gate B — Audio Integrity First:** Whenever the user uploads an `.mp3`/`.wav` voiceover, compare it word-by-word against the approved script **before writing any scene code**. Report missing/altered lines immediately.
   - **Gate C — Preview Before Export (`NEVER` auto-render final MP4!):** Run `audit_v3.cjs` (`0 errors, 0 warnings`) + `100%` beat contact-sheet visual audit + open Remotion Studio (`npx remotion studio src/index.ts --port 31xx`) -> let user review in browser -> export MP4 ONLY when user says `"render koro"` / `"render now"`.
   - **Gate D — Never Push to GitHub Without Asking (`ZERO` unprompted `git push`!):** You may update skill files locally (`skills/`, `reference/`), and prepare/commit cleanly if helpful, **but NEVER execute `git push` without asking and receiving explicit permission from the user first.**
5. **Harness Autonomous Improvement Loop:**
   - Before starting any production, scan `reference/` for new videos, tutorials, or images.
   - Whenever the user drops a **tutorial video**, **reference video**, or **GitHub skill link**, study it completely (FFmpeg frames + audio listening + web research), extract concrete techniques into [`reference/learned_patterns.md`](./reference/learned_patterns.md) and [`skills/self-improver/SKILL.md`](./skills/self-improver/SKILL.md), archive useful external patterns in `reference/external_skills/`, and save skill updates locally (**wait for user OK before `git push`**).
   - Whenever the user corrects ANY mistake in chat, fix the active video AND update [`skills/video-producer/lessons_learned.md`](./skills/video-producer/lessons_learned.md) immediately so the mistake never recurs.
   - Independently fact-check & critically evaluate user suggestions too (`"check whether what I suggested actually helps or harms focus/quality"`), giving honest guidance before executing.

---

## 2. Read Order on First Invocation
1. [`SKILL.md`](./SKILL.md) — End-to-end 8-stage autonomous pipeline & category router.
2. Category Playbook under [`skills/categories/`](./skills/categories/) matching the requested video (`documentary`, `tech-explainer`, `tutorial-howto`, `vlog-blog`, `entertainment`).
3. [`skills/scriptwriter/SKILL.md`](./skills/scriptwriter/SKILL.md) — High-retention script + voiceover formatting + SEO package.
4. [`skills/video-producer/SKILL.md`](./skills/video-producer/SKILL.md) & [`skills/video-producer/lessons_learned.md`](./skills/video-producer/lessons_learned.md) — Remotion visuals, acoustic sync, 8kHz RMS subtitles, speaker-safe audio, thumbnail & 60fps export.
5. [`skills/self-improver/SKILL.md`](./skills/self-improver/SKILL.md) & [`reference/learned_patterns.md`](./reference/learned_patterns.md) — Tutorial/reference digestion & autonomous online/GitHub skill evolution.

## 3. Category Folders, Any-AI Entry Points, Token Rules (2027-01-02)
- Canonical: `skills/categories/<category>/{SKILL,script-skill,thumbnail-skill,title-skill,description-skill}.md` + `references/` + `examples/` (20 categories). Legacy flat playbooks kept; folder wins.
- Shared rules in `skills/shared/`; templates in `skills/templates/`; Facebook/YouTube reference-video → skill agent in `skills/video-skill-agent/AGENT.md`.
- Any AI: start at this file + `SKILL.md`; pointers `CLAUDE.md`, `GEMINI.md`, `.cursor/rules/`, `.github/muse-instructions.md`, `CONVENTIONS.md`, `.agents/skills/` must stay thin, no duplicated rules.
- Token saving: load entry + one category + applicable shared rules only. Each category skill names its program/tool per job.
- All gates above unchanged, including NEVER push without explicit user permission.

## 4. Viral-Only + Algorithm-First (2027-01-02)
- Reference study = viral outliers only (views ÷ median of last 10–30 same-format uploads; 3x+ study, 5x+ replicate, 10x+ full teardown). Normal videos are not evidence.
- Think like the algorithms: stop? finish? send/save? Platform table in `skills/shared/algorithm-playbook.md`; per-category proof in `skills/categories/<category>/references/viral-examples.md`.
- No invented algorithm weights/thresholds; metrics only with source + snapshot date; paid views ≠ organic viral.
