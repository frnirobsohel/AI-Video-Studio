# AI Video Studio

AI Video Studio is a repository of production guidance and a reusable Remotion project. The guides help an agent plan scripts and video assets; they do not make every described workflow or feature automatic. Check the current code and tools before promising a render, subtitle sync, or export.

## Skill and guide layout

- [AGENTS.md](AGENTS.md): short repository entry instructions.
- [SKILL.md](SKILL.md): canonical task router and workflow.
- [.agents/skills/ai-video-studio/SKILL.md](.agents/skills/ai-video-studio/SKILL.md): auto-discovery entrypoint that links to the canonical workflow.
- [skills/scriptwriter/](skills/scriptwriter/): writing guide, examples, and optional script template.
- [skills/video-producer/](skills/video-producer/): Remotion, visual, audio, and export guidance with supporting references.
- [skills/self-improver/](skills/self-improver/): reference analysis and its reusable notes/logs under `references/`.
- [skills/categories/](skills/categories/): focused playbooks for documentaries, tech explainers, tutorials, vlogs, and entertainment.
- [studio/](studio/): the current Remotion project and helper scripts.
- [active_project/](active_project/): working material for a current production.
- [reference/](reference/): user-provided source material and tutorial drop zone. Maintained notes live under `skills/self-improver/references/`.
- [output/](output/) and [archive/projects/](archive/projects/): deliverables and archived project material.

## Start a task

1. Clone or open the repository and read [SKILL.md](SKILL.md).
2. Give the agent the topic, audience, language, format, and any source material or constraints you already know.
3. For a script, thumbnail, or production task, the agent should read the matching specialist guide and only the category playbook that applies.
4. If you provide narration or references, specify how they should be used. The agent should inspect the relevant material and report what it could not verify.
5. Preview and review production work before requesting a final render. Rendering and publishing depend on the current project setup and your explicit request.

## Local Remotion setup

The app lives in studio/. From that directory, install its dependencies with npm install. For the exact preview or render command, inspect package.json and the relevant helper script first; paths, browser availability, and media tools can vary by machine.
