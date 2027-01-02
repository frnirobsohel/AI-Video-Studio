# Conventions (Aider / Grok / any AI)
Single source of truth: [AGENTS.md](AGENTS.md) + [SKILL.md](SKILL.md).
Any AI (Claude, Codex, Gemini, Antigravity, Cursor, Muse, Grok, Aider, Muse) starts there, then reads only the relevant category under `skills/categories/<category>/`.
Entry-point files (CLAUDE.md, GEMINI.md, .cursor/rules/, .github/muse-instructions.md) are thin pointers — never duplicate rules into them.
