---
name: video-producer
description: Build or revise video storyboards, Remotion scenes, motion graphics, subtitles, audio, thumbnails, and render workflows in this repository.
---

# Video Producer

Use this guide for implementation or production work in the repository's Remotion studio. Start by inspecting the current project: do not assume old notes, sample projects, or command recipes still match the active code.

## Before editing

- Read [`../../SKILL.md`](../../SKILL.md) for repository workflow and the relevant category playbook.
- Inspect `studio/package.json`, `studio/src/Root.tsx`, the active composition, storyboard, and any scripts or assets the change depends on.
- Keep work in the existing `studio/` and the requested output folders. Do not create a second app folder for a new video.
- Check uploaded narration against the approved script before timing visuals to it. If there is no narration, do not invent audio timing.

## Production guidance

- Build beats around the actual narration or user brief. Give each scene a clear purpose and keep on-screen copy distinct from captions where possible.
- Keep text legible and contrast strong. A stable frame, restrained motion, and the print-editorial palette are useful defaults; use a different visual language when the subject or user calls for it.
- Match subtitles to the source audio when timing matters. Do not describe hand-entered timestamps as waveform-verified. Check the current subtitle schema and font availability before changing them.
- Mix narration so it remains clear. Use SFX or music only when they improve the scene, and listen/check the final mix rather than assuming a filter guarantees quality.
- Use source footage and generated assets only when they fit the brief and licensing/attribution requirements are clear. Avoid duplicating footage unintentionally.

## Preview and export

1. Run only the checks relevant to the requested change. Inspect the current audit and preview scripts before relying on them; if a script references a missing composition, path, or asset, report or fix that mismatch as part of the authorized task.
2. Preview representative scenes and check timing, typography, clipping, and audio sync. For a full video, inspect enough of the timeline to catch repeated or missing beats.
3. Treat final rendering, paid asset use, uploads, and publication as separate actions. Follow the user's explicit request and repository setup; do not render or publish merely because a preview or draft was requested.
4. Verify the exported file's dimensions, frame rate, duration, and audio presence against the brief. Save deliverables to the agreed output location and summarize what was produced.

## References

- [`style_guide.md`](style_guide.md): typography, color, layout, motion, and sound preferences.
- [`lessons_learned.md`](lessons_learned.md): prior production failures and their fixes; evaluate whether each lesson applies.
- [`references/print_editorial_blueprint.md`](references/print_editorial_blueprint.md): optional print-editorial examples.
- [`references/master_cookbook.md`](references/master_cookbook.md): FFmpeg command examples; confirm paths and options against the current environment.
- [`../../studio/src/`](../../studio/src/) and [`../../studio/scripts/`](../../studio/scripts/): current implementation and helper scripts.

Use detailed references only when their subject applies. A reference is not proof that the current code already implements the described feature.
