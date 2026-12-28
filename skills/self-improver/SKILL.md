---
name: self-improver
description: Autonomous Harness-AI learning module that watches new tutorial and reference videos placed in reference/, extracts actionable editing/scripting/motion/audio techniques, researches GitHub and the web for better patterns, logs external skills without creating messy duplicate folders, and immediately codifies every user correction into permanent rules.
---

# Self-Improver — Autonomous Learning & Evolution Protocol

This module makes **AI-Video-Studio** improve continuously over time — just like a human editor studying tutorials, dissecting top YouTubers, auditing mistakes, and upgrading their craft permanently.

---

## Trigger 1 — New Reference or Tutorial Video in `reference/`
Whenever the user places `.mp4`, `.mov`, `.mkv`, `.mp3`, screenshots, or tutorial links in `reference/` (or passes a YouTube/Drive link):
1. **Never skim or guess.** Run `ffprobe` for exact duration, FPS, resolution, and audio channels.
2. **Audio Forensics:**
   - Extract audio -> run `ffmpeg -af volumedetect` (full band AND `lowpass=f=85`) to measure voice presence vs sub-bass cleanliness.
   - Sample/listen to hook (`0:00–0:35`), body turn, and ending CTA via audio inspection (`read_file` on sliced `.mp3` chunks) to study hook phrasing, pause rhythm, music ducking levels, and SFX restraint.
3. **Visual Frame Inspection:**
   - Extract contact sheets across timestamps (start, transitions, key diagrams, tutorials, ending cards) using `ffmpeg -vf "fps=1/5,scale=640:360,xstack=..."` and inspect them visually.
   - Measure: canvas polarity swaps per minute, headline behavior (concept-locked vs subtitle-clone), subtitle position/word count/bar style, transition duration, character/stickman/diagram style, and overlay clutter vs whitespace.
4. **Extract & Codify (`2` Steps):**
   - Append concise structured takeaways into [`../../reference/learned_patterns.md`](../../reference/learned_patterns.md).
   - If the video is a **Tutorial** (e.g., Remotion technique, After Effects motion rule, color grading, ElevenLabs tip, SEO trick), add actionable code/rule snippets straight into the appropriate file under [`../categories/`](../categories/), [`../scriptwriter/`](../scriptwriter/), or [`../video-producer/`](../video-producer/).

---

## Trigger 2 — External GitHub Skill / Online Research Harvesting
Whenever a task needs new visual motion, stickman animation, SVG charts, browser asset discovery, or cinematic techniques:
1. Search online / GitHub for battle-tested open skills & techniques (`cinematic-skill`, `explainer-video-skills`, `motion-skills`, `remotion-best-practices`, `browser-use`).
2. **Never dump raw external repos across workspace roots.** Archive a concise distilled spec + working snippets inside `reference/external_skills/<repo-name>.md` and log it in [`../../reference/external_skills_log.md`](../../reference/external_skills_log.md).
3. Test every imported pattern against `audit_v3.cjs` & `100%` beat visual inspection before enabling it as default. (For instance: reject jitter/zoom bloat even if an external skill suggested constant Ken Burns zooming!)

---

## Trigger 3 — Live User Feedback & Mistake Prevention Loop
Whenever the user corrects a flaw OR asks whether a visual/audio idea helps or hurts focus:
1. **Verify Critically First:** Check real frames or audio spectra before agreeing blindly. If an idea would hurt readability or focus (e.g., rapid dark/light strobing, muddy BGM drones, subtitle-cloning headings), explain *why* clearly and apply the cleaner editorial solution.
2. **Fix Current Production + Permanent Skill Together:** Never patch only `studio/src/` and forget the skill! Immediately record the failure mode + permanent rule in:
   - [`../video-producer/lessons_learned.md`](../video-producer/lessons_learned.md)
   - [`../../SKILL.md`](../../SKILL.md) (if it affects workflow gates or script rules)
   - [`../../studio/scripts/audit_v3.cjs`](../../studio/scripts/audit_v3.cjs) (automate an error/warning check whenever possible!)

---

## Trigger 4 — Persist Improvements to GitHub (`frnirobsohel/AI-Video-Studio`) *(Explicit Permission Required!)*
After completing major skill upgrades or absorbing a tutorial/reference study, update the markdown/component/script improvements cleanly locally (excluding heavy binaries per `.gitignore`), **and ALWAYS ask the user for explicit approval before running `git push` to GitHub (`frnirobsohel/AI-Video-Studio`)**. Never auto-push unprompted!
