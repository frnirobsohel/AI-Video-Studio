# External skills research — format, token efficiency, Remotion / AI-video tooling

Date checked: 2027-01-02 (Asia/Dhaka). Repo context: `frnirobsohel/AI-Video-Studio`,
20 category folders under `skills/categories/`, `skills/shared/`, any-AI pointer files,
low-token goal. Method: opened primary sources (spec, vendor docs), not search snippets
alone. Ideas adapted in own words with attribution; no verbatim copying beyond short
field/API names and the Veo formula label sequence.

## Executive verdict

1. **The repo's biggest format risk is not body length — it is broken discovery.**
   18 of 20 category `SKILL.md` files have no `description` and a `name` that does not
   match the folder (`explainer-skill` in `explainer/`). Under the open spec both are
   invalid, so strict loaders (Claude Code, Codex, Cursor skills) may skip or
   mis-trigger them. Fix frontmatter before any other token work.
2. **Bodies are already lean** (71–108 lines, ~7.6–14 KB). Spec guidance is <500 lines /
   <5,000 tokens on activation. Do not chase further compression by deleting craft
   detail; chase *routing* (load 1 category + ≤2 shared files) and *deduplication*
   (shared rules repeated per category).
3. **Root `SKILL.md` description is ~600 chars of feature list.** With 20+ skills,
   discovery budgets truncate descriptions (Codex caps the initial list; newer Codex
   may omit descriptions, making `name` the trigger). Front-load trigger words, cut
   feature enumeration.
4. **Remotion and Veo/Flow belong in shared program tables with hard rules**, not
   re-explained per category: frame-driven animation only, caption paging API,
   transition duration subtraction, one camera move + ≤2 action beats per Veo clip,
   self-contained clip prompts. License note: Remotion is source-available, free for
   individuals / ≤3-person orgs incl. commercial + automation; larger orgs pay.
   Its official agent skills repo had no licence file found in Nov 2026 checks —
   link/install it, do not copy its files into this repo.

---

## Sources opened / checked

### 1. Agent Skills specification (agentskills.io)
- URL: https://agentskills.io/specification
- Date: page states updated 2026-08-04; crawled 2027-01-02.
- Licence/status: open standard, originally Anthropic, published as open standard
  Dec 2025 (per secondary histories checked). Spec itself is the canonical format.
- Verdict: **Adopt as the contract.** Only two required frontmatter fields:
  `name` (1–64 chars, lowercase/digits/single hyphens, must equal parent directory)
  and `description` (1–1024 chars, what + when, with task keywords). Optional:
  `license`, `compatibility` (≤500, only if real env needs), `metadata`
  (string→string map, namespaced keys), `allowed-tools` (experimental, support varies).
  Body: no format restriction; recommended steps/examples/edge cases. Optional dirs:
  `scripts/` (self-contained, good errors), `references/` (small, focused),
  `assets/` (templates/data). Progressive disclosure: metadata ~100 tokens/skill at
  startup → body <5,000 tokens recommended on activation → resources on demand.
  Keep `SKILL.md` <500 lines; file references relative, one level deep.
  Validation via `skills-ref` reference library.
- Adopt/reject: Adopt all. Reject inventing top-level fields (`version`, `category`,
  `type`, `language` as siblings of `name`) — move them under `metadata:` with a
  prefix, e.g. `metadata: {avs-version: "0.1.0", avs-category: explainer}`.
  Reject relying on `allowed-tools` for safety gates; support varies, gates must
  also be in body text + AGENTS.md.

### 2. Anthropic — context engineering + skill authoring guidance
- URLs: https://www.anthropic.com/research/effective-context-engineering-for-ai-agents
  (checked via search extract 2027-01-02); Anthropic engineering post on Agent Skills
  referenced by secondary summaries (equipping agents with skills, Oct–Dec 2025).
- Verdict: **Adopt principles, treat numeric budgets as guidance.** Core ideas:
  smallest high-signal token set; just-in-time loading via lightweight pointers
  (paths/queries) instead of pre-loading corpora; context is a finite attention
  budget, performance degrades as it fills; skills exist so domain know-how loads
  only when triggered; scripts execute without their code entering context (only
  output does) — the cheapest capability you can add; description is a trigger,
  not a summary; gotchas/failure modes are the highest-value section; give the
  agent a way to verify its own work (tests, expected outputs, screenshots).
  Secondary summaries of Anthropic/Claude Code guidance add: description budget
  pressure at scale (front-load keywords; keep descriptions short when many skills
  installed), compaction may re-attach only the first ~5,000 tokens of a skill —
  front-load non-negotiables in the first ~100 lines.
- Adopt/reject: Adopt: pointer-not-payload, scripts-over-prose for deterministic
  steps (audit, loudness, caption timing, thumbnail size check), gotchas section,
  verification step per skill, front-loaded gates. Reject: copying Anthropic example
  skill text; reject treating "~100 tokens" as exact — Bengali descriptions tokenise
  less efficiently than English, so budget by characters and test triggering.

### 3. OpenAI / Codex skills
- URLs: https://developers.openai.com/blog/skills-agents-sdk (opened via search
  extract); Codex skills docs summarised in checked secondary pages
  (https://skillalmanac.com/learn/codex-skills-explained , checked 2026-12-25;
  https://goiapi.com/en/blog/codex-skills ).
- Date: Codex CLI 0.176.0 behaviour change noted Dec 2026 in those checks.
- Verdict: **Adopt, with a name-first twist.** Same open format; repo skills in
  `.agents/skills/<name>/SKILL.md`, personal in `~/.agents/skills/`. Progressive
  disclosure identical. Initial skill list capped ~2% of context or 8,000 chars;
  descriptions shortened first, skills omitted if still too long. Newer Codex
  default: initial list carries names + locations, *not* descriptions — so a vague
  name (`explainer`, `business`) may not route; task-shaped names route better.
  `agents/openai.yaml` is Codex-specific UI/policy metadata (e.g. disable implicit
  invocation) — optional, not portable. Description should state when to use *and
  when not to*, with user trigger phrases, front-loaded. AGENTS.md = always-read
  repo policy; skills = on-demand workflows. Do not duplicate one into the other.
- Adopt/reject: Adopt `.agents/skills/` pointer (thin, pointing at canonical
  category folders or symlink-like stub — but see duplication warning below),
  when/when-not descriptions, AGENTS.md-as-policy-only. Reject maintaining a second
  full copy of each skill under `.agents/skills/` (drift + double discovery cost);
  reject `openai.yaml` unless implicit-invocation control is actually needed for
  expensive skills (render/publish).

### 4. Cursor rules (.cursor/rules/*.mdc)
- URL: https://cursor.com/docs/rules#project-rules (opened 2027-01-02; docs now
  carry Grok Build branding, folder/format unchanged).
- Verdict: **Adopt as pointer layer only.** Three frontmatter fields decide loading:
  `alwaysApply: true` = every session (globs/description ignored);
  `alwaysApply:false` + `globs` = auto-attach on matching files;
  `false` + `description` only = agent pulls when relevant; neither = manual
  @-mention only. Plain `.md` in `.cursor/rules` is ignored by the Agents Window
  (but some terminal surfaces load `.md` in full every session — a token trap).
  Good rules: <500 lines, focused, concrete examples or referenced files, reference
  instead of copying, don't restate what the model/linter already knows, add rules
  only after repeated mistakes. Community measurement (Cursor forum, Mar 2026,
  57 files): backbone-doc pattern — rules carry trigger + pointer, procedures live
  in on-demand docs — cut always-on load ~32% in that tree. Shorthand dictionaries
  were also reported, but see reject below.
- Adopt/reject: Adopt exactly one thin always-apply rule (gates + router pointer,
  ≤40 lines) + optionally glob-scoped rules for `studio/**` (Remotion) and
  `skills/categories/**`. Adopt backbone-doc pattern (= our shared/ + references/).
  Reject: one .mdc per category duplicating SKILL.md; reject shorthand codes
  (PCB/CL+ style) — saves tokens but hurts any-AI portability and human review,
  and Bengali+English mixed files already tax comprehension; reject `.md` files
  inside `.cursor/rules`.

### 5. Remotion docs — captions, transitions, three, render, agents, licence
- URLs opened: https://www.remotion.dev/llms.txt (docs index for agents),
  https://www.remotion.dev/docs/license/faq ;
  checked: https://www.remotion.dev/docs/api ,
  https://www.remotion.dev/docs/captions/create-tiktok-style-captions ,
  licence/pricing https://www.remotion.dev/docs/license/pricing .
- Date: docs crawled 2027-01-02; captions API notes include v4.0.514/v4.0.517
  additions; stills excluded from render counts since Nov 2026.
- Verdict: **Adopt as shared program skill; pin versions; respect licence.**
  Key facts for our tables:
  - Determinism law: every animation from `useCurrentFrame()` + `interpolate()` /
    `spring()` with clamping; CSS animations/transitions and Tailwind animation
    classes do not render frame-by-frame — forbid in skill text. No wall-clock,
    no unseeded randomness in compositions (parallel frame rendering).
  - Composition: explicit `id/component/durationInFrames/fps/width/height`;
    `Sequence` gives local frame 0; `Series` for back-to-back scenes.
  - Transitions (`@remotion/transitions`): `TransitionSeries` interleaves
    Sequence + Transition (presentation e.g. fade/slide/wipe/flip + timing
    linear/spring); total duration = sum of scenes **minus** transition durations
    (overlap) — the classic off-by-N-frames bug; state the formula in the table.
  - Captions (`@remotion/captions`): `Caption` token type (text/startMs/endMs/
    timestampMs); `parseSrt()` / serialize back; `createTikTokStyleCaptions({
    captions, combineTokensWithinMilliseconds })` pages tokens for word highlight;
    newer options break pages on silence / explicit page-break flag. Whitespace
    sensitivity: leading space marks word boundary, render with `white-space: pre`.
    Bengali implication: verify tokenisation/word boundaries on real Bangla SRT
    before promising word-highlight; sentence-page fallback if tokens merge.
    Pipeline: Whisper(-cpp) → captions JSON → paging → one `Sequence` per page.
  - Three (`@remotion/three`): `ThreeCanvas` with explicit width/height; drive
    scene from Remotion frame, never R3F `useFrame()` (flicker/desync).
  - Render: Studio preview first (matches our Gate C), `npx remotion render`,
    stills for thumbnails/contact sheets, renderer APIs / Lambda / Cloud Run for
    automation; props + `calculateMetadata()` for data-driven duration/size;
    fonts must load before measurement (`@remotion/layout-utils`, fonts packages)
    or text pops/shifts.
  - Agents: Remotion publishes official Agent Skills (`npx skills add
    remotion-dev/skills`) and an llms.txt index of Markdown doc pages — ideal
    progressive-disclosure target: link the specific `.md` doc page in references,
    fetch on demand, don't paste docs into SKILL.md.
  - Licence: source-available, not OSI open source. Free License: individuals,
    orgs/teams ≤3 people, non-profits, evaluation — full features, commercial use,
    automation/SaaS allowed, no account needed. Company License otherwise:
    Creators $25/mo/seat (incl. people prompting AI agents), Automators
    $0.01/render, $100/mo minimum; Enterprise from $500/mo. Agency rule: delivering
    only MP4 → client headcount doesn't count; client owns/operates project →
    headcounts aggregate. LLM-generated Remotion code services allowed; letting
    users upload arbitrary Remotion projects for rendering is not.
- Adopt/reject: Adopt llms.txt-style reference links, version-pinned program table,
  licence line in shared rules (protects future client work). Reject copying
  official/community Remotion skill files wholesale (licence unclear for skills
  repo in Nov 2026 checks; also stale-copy risk) — adapt rules, attribute, link.

### 6. Veo / Google Flow prompting
- URLs: https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1
  (Google primary, checked via extract 2027-01-02);
  practitioner skill checked: https://github.com/raphaelbgr/ai-video-prompting/blob/HEAD/skills/veo-flow-prompting/SKILL.md
  (claim-tagged FACT/ESTIMATE/UNVERIFIED — good model for our references).
- Verdict: **Adopt formula + complexity budget; mark practitioner rules as estimates.**
  Google's five-part structure: Cinematography + Subject + Action + Context +
  Style & Ambiance, camera first. Audio directed separately: named speaker +
  colon + line (newer Google guidance avoids quotation marks around dialogue —
  quotes can render as on-screen text), labelled `SFX:` and `Ambient noise:`.
  Exclusions stated positively/specific ("no subtitles, no captions, no logos…").
  Timestamp prompting can pack multiple shots in one generation. Image-to-video:
  prompt motion only, image already sets subject/style. Practitioner budget
  (estimate, production-learned): self-contained prompt per clip (generator sees
  no other clips — restate character/wardrobe/setting/light every time), exactly
  one camera move, ≤2 action beats, ~100–200 words, 4–8s beats; directions in
  English, dialogue in target language with diacritics preserved (directly relevant
  to Bangla dialogue: never strip/compress the spoken line).
- Adopt/reject: Adopt a shared `veo-flow.md` program reference with the formula as
  a fill-in table + budget + exclusion line + claim tags. Reject per-category
  re-teaching of Veo syntax; categories only supply subject/style/dialogue values.
  Reject presenting practitioner limits as Google facts.

### 7. Community skill collections (SkillMD / skills.rest / Skillopedia Remotion skills)
- URLs checked: https://skillmd.com/skills/ericrisco/remotion-video ,
  https://www.skillopedia.ai/skills/remotion , skills.rest remotion-best-practices.
- Verdict: **Useful cross-check, not a source to copy.** They converge on the same
  Remotion laws above (frame-driven, captions paging, ThreeCanvas, transition
  subtraction), which raises confidence. But versions/dates vary (2026-06 to
  2026-09), licences not verified per file, and some claims (exact current version)
  go stale fast. Adopt: their *structure* lesson — quick-reference table up top,
  references/ split by topic (captions, transitions, advanced), explicit
  "not for general React UI" boundary in description. Reject importing their text.

---

## Concrete improvements for this repo

### A. Frontmatter (do first — discovery is currently broken)
Current state measured 2027-01-02: root `SKILL.md` valid but description bloated;
`comedy-meme` + `documentary` have name+description (plus extra fields);
other 18 categories: `name: <cat>-skill` ≠ folder, **no description**, extra
top-level `version/category/type/language`.

Target template per category (adapt values, keep ≤ ~220 chars description):

```yaml
---
name: explainer            # MUST equal folder name
description: "Bengali explainer video: one question, hook, 3-step explanation, diagram-led visuals. Use for how/why topics; not for news, review or story."
metadata:
  avs-version: "0.1.0"
  avs-category: "explainer"
  avs-language: "bn"
---
```

Rules: quote descriptions containing `: ` (YAML parse trap); front-load category +
trigger nouns in first ~60 chars (truncation survival); include a "not for…"
boundary to prevent 20-way mis-routing; English trigger words + one Bangla keyword
optional — test, don't assume (Bengali costs more tokens/char). Root description:
cut to trigger + router promise, e.g. name the categories and "use for any
YouTube/Facebook video production request in this repo", move feature list to body.

### B. Progressive disclosure / routing budget
- Level 0 (always): AGENTS.md gates + router only. Target ≤60 lines; it currently
  mixes laws, read-order and changelog — move changelog to docs/.
- Level 1 (discovery): 20 descriptions × ~40 tokens ≈ 800 tokens if kept short;
  at 1024 chars each it would be ~5,000+ and get truncated/omitted by Codex-style
  caps. Budget: **description ≤240 chars, name = folder**.
- Level 2 (activation): one category SKILL.md. Current 71–108 lines is good;
  cap at ~120 lines / ~2,500 tokens (stricter than spec's 500/5,000 because
  Bengali + shared files stack). Front-load: gates reminder (1 line pointer),
  format, hook, timing table — non-negotiables in first 100 lines for compaction.
- Level 3 (on demand): `script/thumbnail/title/description-skill.md`, references/,
  examples/, shared/. SKILL.md must say *when* to open each ("open title-skill.md
  only at metadata stage"), one level deep, relative paths. Empty references/
  README placeholders: either fill or delete — a pointer to nothing wastes a load.
- Shared dedup: token-rule paragraph, QC tail, workflow steps and post-publish
  learning repeat near-identically across categories. Keep category-specific delta
  (1–3 lines) in SKILL.md; canonical text once in `skills/shared/`. Estimated saving
  ~25–35% of activation tokens, and one edit fixes all 20.
- Scripts over prose: audit/contact-sheet/loudness/thumbnail-size/caption-timing
  checks as `scripts/` with terse pass/fail output. Code never enters context.

### C. Token rules to write into shared/ (replace per-category copies)
1. Load order: AGENTS.md → root router → 1 category → ≤2 shared → stage file only.
   Never load all 20 categories to "compare" unless user asks.
2. Pointer, not payload: reference files by path + what to look for; don't paste
   shared rules, docs, or transcripts into chat/skill body.
3. Draft cheap, render once: outline → script gate → low-res/short draft →
   Studio preview → single final render (already Gate C; keep).
4. Generation budget per video stated in brief (max Veo clips, thumbnail variants
   ≤2–3, retakes) — credits are tokens' expensive cousin.
5. Reuse locked strings: character/style prompt, caption style, loudness target
   stored once in assets/templates, referenced by name.
6. Verify with tools, report deltas only (audit 0/0, contact sheet, ffprobe),
   not full logs.

### D. Program tables (shared, version-aware)
Replace per-category tool lists with one canonical table in shared/, categories
keep only deviations. Columns: Program | Use for | Hard rule | Reference link.

| Program | Use for | Hard rule |
|---|---|---|
| Remotion (+transitions/captions/three) | motion, diagrams, captions, 3D | frame-driven only; no CSS animation; transition time subtracts; ThreeCanvas explicit size, no useFrame |
| Google Flow / Veo | generated scenes | 5-part formula, 1 camera move, ≤2 beats, self-contained clip, colon dialogue, SFX/Ambient labels, exclusion line |
| ElevenLabs/TTS | Bangla voice | approved script block only (Gate A/B) |
| Whisper | SRT/timing | verify Bangla tokens before word-highlight captions |
| FFmpeg | join, loudness, burn-in | script it; report numbers only |
| Pixabay/stock | context footage | licence check per asset, log source |

Add licence row: Remotion free ≤3-person org incl. commercial/automation;
4+ people → Company License (Creators $25/seat, Automators $0.01/render $100 min)
— recheck at https://www.remotion.dev/docs/license/faq before client/SaaS work.

### E. Any-AI pointers
- `AGENTS.md` canonical policy; `CLAUDE.md`, `GEMINI.md`, `CONVENTIONS.md`,
  `.github/muse-instructions.md`: ≤10 lines each, pointer + gates summary only.
- `.cursor/rules/`: one `alwaysApply:true` thin rule; optional glob rules for
  `studio/**`. No `.md` in that folder, no per-category .mdc copies.
- `.agents/skills/`: stub skills only if needed for Codex discovery, each stub
  pointing to canonical category folder — never a second full copy. Prefer fixing
  canonical frontmatter and documenting install path.
- Validate: run `skills-ref validate` (or equivalent script in scripts/) over all
  21 SKILL.md files in CI/pre-push; fail on name≠folder, missing/long description,
  unquoted colon, body >120 lines.

### F. Evaluation (Anthropic/OpenAI both push this)
Add `evals/` (not loaded by default): 2 trigger prompts + 1 near-miss per category
("should route to explainer, not documentary"), 1 golden brief→outline example.
Re-run when descriptions change. This is how we prove routing works across AIs
instead of assuming.

## Reject list (explicit)
- Shorthand-code compression, minified prose: hurts portability/review.
- Copying external skill files (Remotion official/community, Veo practitioner):
  licence + staleness; adapt + attribute + link instead.
- `allowed-tools` as a safety mechanism; experimental, uneven support.
- Always-apply everything: every always-on line is paid every turn.
- 20 full copies in each harness folder (.agents/.cursor/.claude): drift factory.

## Attribution
Format/budgets: agentskills.io specification. Context principles: Anthropic
context-engineering research + Agent Skills guidance. Codex caps/name routing:
OpenAI developers blog + Codex docs via checked summaries. Rule loading:
Cursor/Grok Build rules docs; backbone-doc measurement: Cursor forum community post.
Remotion APIs/licence: remotion.dev docs + licence FAQ. Veo formula/audio syntax:
Google Cloud Veo 3.1 prompting guide; complexity budget: practitioner skill
(raphaelbgr/ai-video-prompting), labelled estimate.
