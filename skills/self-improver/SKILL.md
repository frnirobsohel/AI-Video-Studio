---
name: self-improver
description: Analyze user-provided video, tutorial, or production feedback and distill relevant, reusable lessons for this repository's scripts and production guides.
---

# Self-Improver

Use this guide when the user asks to study reference material or when feedback from a production should become a reusable project lesson. Do not run a continuous watcher or treat every conversation as permission to alter reference files.

## Analyze reference material

1. Identify the specific file, link, or clip the user wants analyzed. Check what tools are available and inspect metadata first when the media format supports it.
2. Review relevant sections of the source: for video, inspect representative scenes across the timeline; for audio, listen to relevant excerpts if audio tools are available. Be clear about what was and was not inspected.
3. Separate direct observations from interpretation. Note the source and the context so a preference from one genre is not generalized to every video.
4. Distill only actionable patterns that could help a future task. Prefer a short entry in [`references/learned_patterns.md`](references/learned_patterns.md) or a focused edit to the appropriate category, scriptwriter, or producer guide.
5. Do not copy whole external repositories or large source passages. Summarize the useful idea, cite or link its source, and respect its license.

## Use feedback carefully

- Fix the current deliverable when the user's feedback applies to it.
- Record a correction as a general rule only when it is likely to help future projects. Preserve it as a preference or lesson with its scope, rather than a universal ban.
- When a problem is caused by code, update the relevant implementation or check only if that work is part of the user's request. A note in a skill does not itself fix a code defect.
- Avoid storing private, identifying, or one-off user information in reusable project guidance.

## External and persistent changes

- Browse or inspect external sources when the user asks for research or when current information is needed. A link supplied for review authorizes reading it for that review, not copying content or modifying the source.
- Save repository changes locally as requested. Do not commit, push, publish, contact maintainers, or write to an external service unless the user explicitly asks for that action.
- Before adding a new reference file, check whether an existing guide is the right place. Keep the material focused and link it from the relevant entry point.

## Where lessons belong

- General patterns from a reviewed reference: [`references/learned_patterns.md`](references/learned_patterns.md).
- Outside resources that materially informed a change: [`references/external_skills_log.md`](references/external_skills_log.md).
- Script structure and voice: [`../scriptwriter/`](../scriptwriter/).
- Visual and audio implementation: [`../video-producer/`](../video-producer/).
- Genre-specific guidance: [`../categories/`](../categories/).
