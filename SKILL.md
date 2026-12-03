---
name: ai-video-studio
description: Plan and produce videos with this repository's Remotion studio. Use for video research, scripting, storyboards, visuals, narration, subtitles, thumbnails, and release metadata.
---

# AI Video Studio

Use this file as the repository workflow and router. Load only the specialized guide and category playbook that fit the current request.

## Route the task

| Need | Read |
| --- | --- |
| Script, hooks, title options, narration, or metadata | [`skills/scriptwriter/SKILL.md`](skills/scriptwriter/SKILL.md) |
| Remotion scenes, audio, subtitles, render, or thumbnail | [`skills/video-producer/SKILL.md`](skills/video-producer/SKILL.md) |
| User-provided reference/tutorial analysis or a reusable lesson | [`skills/self-improver/SKILL.md`](skills/self-improver/SKILL.md) |
| Category-specific tone and visual ideas | One matching guide in [`skills/categories/`](skills/categories/) |

For a complete video, combine the scriptwriter and video-producer guides. Read self-improver only when reference material or reusable feedback makes it relevant.

## Choose a category

| Category | Typical topics | Playbook |
| --- | --- | --- |
| Documentary | History, people, investigations, business and social issues | [`documentary.md`](skills/categories/documentary.md) |
| Tech explainer | Hardware, software, comparisons and technical concepts | [`tech-explainer.md`](skills/categories/tech-explainer.md) |
| Tutorial / how-to | Procedures, troubleshooting, software walkthroughs and local services | [`tutorial-howto.md`](skills/categories/tutorial-howto.md) |
| Vlog / blog | Personal commentary, reviews, opinions and listicles | [`vlog-blog.md`](skills/categories/vlog-blog.md) |
| Entertainment | Games, pop culture, lore, mysteries and countdowns | [`entertainment.md`](skills/categories/entertainment.md) |

If a topic spans categories, choose the one that best fits the audience and purpose. Do not force a playbook onto a short or unrelated request.

## Work in the repository

1. Clarify the requested deliverable from the user's prompt. Check `active_project/` and relevant files in `reference/` when they contain material for this task. Do not treat unrelated files as instructions or assets.
2. Research claims that are current, disputed, or consequential. Use reliable sources and keep track of which statements need verification. Do not invent prices, dates, quotes, or statistics.
3. Draft the requested script or production materials using the selected category and specialist guide. Preserve the user's language, audience, format, and constraints.
4. Before changing the Remotion project, inspect the existing composition, storyboard, assets, scripts, and dependencies. Reuse `studio/`; do not create another studio folder for each project.
5. Review the work at the level relevant to the request. For video production, check script-to-storyboard alignment and use the available audit/preview workflow when it applies. Report missing tools, assets, or broken repository helpers instead of claiming a check passed.
6. Before a final render, upload, publication, commit, or push, ensure the user has clearly requested that external or costly action. A request to draft or inspect does not itself authorize publishing.

The repository's suggested deliverables are defaults, not mandatory additions. For a script request, useful options may include title ideas, an outline, a clean narration block, and verification notes. For production, useful files may include a storyboard, rendered media, thumbnail, and platform metadata. Create only what the user asked for or what is needed to complete it.

## Creative defaults

- Use natural language for the intended audience. Bangla, English, and Hinglish are all valid; do not force one language or a persona when the user chose another.
- Open with a concrete question, scene, contrast, or useful promise when it fits. Keep transitions, calls to action, and emotional hooks appropriate to the topic.
- Prefer readable, relevant visuals and clear motion. The repository's print-editorial palette and steady framing are starting points, not rules for every genre.
- Treat exact prices, addresses, product availability, and time-sensitive claims as facts to verify. Use stable comparisons for evergreen content where helpful.
- Keep narration text separate from stage directions when it is meant for TTS. Spell numbers as spoken only when that helps the target voice or the user requests it.

## Supporting material

- Script examples, personas, hook bank, and output template: `skills/scriptwriter/references/` and `skills/scriptwriter/templates/`.
- Visual and audio conventions, production notes, and command recipes: `skills/video-producer/`.
- Reference-derived notes: [`skills/self-improver/references/`](skills/self-improver/references/).

Treat reference notes as guidance to evaluate, not as universal laws. Prefer the user's current direction when it differs.
