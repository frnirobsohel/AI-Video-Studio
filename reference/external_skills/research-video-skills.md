# External Agent Skills for Video Production — Deep Research

> Researched 2027-01-02 (Asia/Dhaka) for `frnirobsohel/AI-Video-Studio` after the
> 2027-01-02 reorganization (20 category folders, each
> `SKILL/script/thumbnail/title/description`, `skills/shared/`, any-AI entry
> points, low-token rules).
> Method: `browser.search` + `browser.open` on every candidate below, plus
> GitHub connector `search_repositories` / `get_file_contents` for live
> stars/dates. Stars/dates are the values returned on 2027-01-02; GitHub
> `updated_at` moves with any repo activity, so treat it as "last activity",
> not last meaningful commit. No copyrighted text is copied verbatim —
> ideas are summarized for adaptation, with attribution + license noted.
> **Nothing here was installed, copied into skills, or pushed.** Adoption
> needs the owner's explicit OK, and any adapted text must keep attribution
> where the license requires it.

## TL;DR — the 7 findings that matter

1. **Our category SKILLs are not yet spec-valid.** Per agentskills.io, `name`
   must match the parent directory and `description` (≤1024 chars, what +
   when) is required. Checked locally 2027-01-02: 17/20 category
   `SKILL.md` files have **no `description`** at all, and most names carry a
   `-skill` suffix that does not match the folder (e.g. folder `ads-promo`,
   name `ads-promo-skill`). Only `comedy-meme` and `documentary` have a
   description. `version/category/type/language` are non-spec top-level
   fields — move them under `metadata:` (string values only). Fixing this
   is the single highest-value adoption: it makes every category
   auto-discoverable by Claude Code / Codex / Cursor / Gemini CLI etc.
   instead of relying on our manual router.
2. **Progressive disclosure is the industry low-token answer — we already
   do a version of it, formalize it.** Spec: metadata ~100 tokens at
   startup, body <5,000 tokens / <500 lines on activation, `references/`
   on demand, references one level deep from `SKILL.md`. Our category
   bodies (~71–108 lines) already pass; the root `SKILL.md` (121 lines,
   592-char description) also passes. Add a validator step
   (`skills-ref` from agentskills/agentskills) to CI/pre-push checklist.
3. **Remotion's official skills are a router + specialists, exactly our
   shape — reference them, don't fork them.** `remotion-best-practices`
   encompasses/routes to create/markup/studio/render/captions/maps/
   elements/docs/license/upgrade etc. Generated from the Remotion
   monorepo, so vendoring would go stale. Adopt: point category skills at
   the installed official skill per job ("program" column already does
   this — name the exact `/remotion-*` skill), and note the Remotion
   license (free for individuals / teams ≤3; company license above that)
   in shared rules so client work doesn't silently breach it.
4. **Best YouTube-packaging model found: title+thumbnail as ONE linted
   pair, hook scored before filming, retention read against the actual
   words spoken.** Jakeschincariol/youtube-agent-skill (13,058★, MIT)
   does this with dependency-free Python tools, and is unusually honest
   about limits (hook score is a heuristic, tags barely matter, nothing
   auto-publishes, no invented numbers). Those honesty rules map 1:1 onto
   our gates. Adapt the *concepts* (pair-lint, hook panel, chapters
   validator, retention-cliff reader, outlier-by-own-channel-median) into
   `skills/shared/{title,thumbnail,retention,description-tags}.md` +
   small stdlib scripts; do not paste its formulas verbatim.
5. **Best "hands" for FFmpeg work: kajisho5/ffmpeg-skill (20,273★, MIT) —
   one call, one encode, then it measures its own output.** Probe-first /
   verify-last, captions from speech or script (script-vs-spoken mismatch
   named), loudness, vertical face-follow reframe, pause/umm removal,
   before/after contact picture, untrusted-media sandbox warning. Adopt
   the *verify-your-own-output* contract and caption-clock idea into
   shared captions/voice-music rules; optionally recommend installing it
   as an external tool rather than reimplementing filter graphs.
6. **Voice/channel profile as a single file every skill reads** (both
   YouTube packs + charlie947/social-media-skills) is a pattern we lack:
   `voice.md` + `channel.md` (+ `retention-notes.md` that the script skill
   reads first). Cheap, low-token, high consistency. Adopt as
   `skills/shared/channel-voice.md` template + per-channel instance kept
   outside skill folders.
7. **Reject bulk awesome-lists as content sources.** sickn33 (4,098+
   skills, 56,300★) and similar aggregators are discovery indexes with
   mixed third-party licenses and prompt-injection surface; heilcheng /
   skillmatic lists are useful maps, not material to copy. Use them only
   to *find* a primary source, then open and judge that source (as done
   here). Same for inference.sh-style model-catalog skills: API-locked,
   churn fast, no craft.

## Comparison table

| Source (URL) | Stars | License | Updated (last activity) | Verdict | Adopt / Reject + why | Specific ideas to fold into our category/shared skills |
|---|---|---|---|---|---|---|
| https://github.com/anthropics/skills (official) | 214,452 | Apache-2.0 (per-skill LICENSE.txt; README says many + document skills are Apache-2.0) | 2027-01-02 | **Reference standard.** 19 skills (document 4 + example 12 + claude-api/academy/discernment), plugin marketplace, `spec/` + `template/`. Disclaimer: demonstration/educational, test before relying. No video skill in the set. | **Adopt (patterns only).** Canonical structure; nothing video-specific to take. | `template/` shape for `skills/templates/`; skill-creator's eval/iterate loop for our video-skill-agent; per-skill `LICENSE.txt` + frontmatter `license:`; marketplace manifest idea if we ever publish. Canvas-design / algorithmic-art / slack-gif-creator: seeded-randomness + render-and-inspect loops as models for thumbnail/still QC. |
| https://agentskills.io/specification + https://github.com/agentskills/agentskills | 28,630 (repo) | Apache-2.0 code, CC-BY-4.0 docs | Spec page 2026-08-04; repo 2027-01-02 | **Authoritative spec.** name ≤64 lowercase/hyphens, must match folder; description ≤1024, what+when+keywords; optional license/compatibility (≤500)/metadata (string map)/allowed-tools (experimental). Progressive disclosure; body <500 lines; refs one level deep; `skills-ref` validator. | **Adopt fully.** This is the interoperability contract our any-AI claim rests on. | Fix 17 missing descriptions + name/folder mismatches; move version/category/language into `metadata:`; add `compatibility:` only where a tool is truly required (e.g. Remotion/FFmpeg); run `skills-ref` validation; keep shared rules as `references/`-style one-level links from category SKILL.md. |
| https://github.com/remotion-dev/skills + https://www.remotion.dev/docs/agents/skills (official) | 10,789 | Other/NOASSERTION on GitHub; Remotion License (free: individual, team ≤3, non-profit, evaluation; company license above) | 2027-01-02 | **Excellent, official, generated from monorepo `packages/skills`** (direct edits overwritten). 14 skills: best-practices (router), create, markup, studio, render, maps, elements, captions, saas, interactivity, docs, license, upgrade, multimedia. Install: `npx remotion skills add` / `npx skills add remotion-dev/skills` / `gh skill install`. Skills-over-MCP experimental, not recommended over direct install. | **Adopt by reference, reject vendoring.** Generated + versioned with Remotion; a fork rots and may breach license terms if redistributed carelessly. | In each category "program" table, name the exact skill per job (markup for scenes, captions for subtitles, maps for documentary/history/travel, render/still for thumbnail, docs before API guesses, license check before client work). Mirror router pattern: root SKILL.md = best-practices-style router only. Add upgrade step to studio bootstrap. |
| https://github.com/Jakeschincariol/youtube-agent-skill | 13,058 | MIT | 2027-01-02 (1 commit — squashed; judge content, not history) | **Best-in-class YouTube craft pack.** 11 skills (script/package/edit/comment/plan/viral/retention/shorts/seo/chapters/audit), 6 stdlib-only Python tools, voice.md foundation, explicit fine print (heuristic hook score calibrated on 74 hooks, tags barely matter, no auto-publish, no invented numbers, public-data-only viral scan). | **Adopt concepts + tool ideas (MIT, with attribution if code adapted).** Directly matches our script/title/thumbnail/description split. | Shared: title+thumbnail pair-lint (truncation/duplication/vagueness, phone-width check) in `shared/title.md`+`thumbnail.md`; 5-property hook panel as a *checklist* in `shared/retention.md` (label heuristic, Bengali recalibration needed — do not import English calibration); chapters validator rules in `shared/description-tags.md`; retention-cliff reader (export + transcript → second + words spoken) feeding `retention-notes.md` that script-skill reads first; outlier = multiple over own-channel median for topic research; audit ending in ONE fix. Category script-skills: five scored hooks before full script. |
| https://github.com/pedrambuilds/youtube-agent-skill | 221 | MIT | 2027-01-02 (created 2026-12-15, 2 commits) | Derivative-feeling sibling of the above (12 skills, 30 title formulas, Chrome/Studio retention trick, retention-notes.md loop, 3 test thumbnails from sharpest frames 1280×720 <2MB, humanizer). Small/young; several near-identical packs exist (maverickmaltin, ghostdevsolutions) — provenance unclear. | **Reject as source; adopt 2 ideas already covered above.** Prefer the larger, more candid Jakeschincariol pack; avoid importing formula lists of unknown origin. | Thumbnail-from-sharpest-own-frames as a *fallback* variant in thumbnail-skill (our rendered Still stays primary); first-second on-screen spec in hook step. Do NOT adopt logged-in Chrome/Studio scraping — fragile + account risk; use exported retention CSV instead. |
| https://github.com/kajisho5/ffmpeg-skill | 20,273 | MIT (FFmpeg itself separate; x264/x265 builds GPL) | 2027-01-02 (1,499 commits, 395 releases — very active) | **Best FFmpeg "hands".** One declarative call, one encode, self-verifying output report (dimensions, checks passed, captions, LUFS, before/after picture); captions auto/script/SRT with source-vs-output clock; pause/umm removal; face-follow 9:16; loudness; chapters/tags; MCP mode <1,000 tokens; untrusted-media sandbox + prompt-injection warnings. Needs FFmpeg 6.1+. | **Adopt contract; recommend as optional external tool.** Reimplementing this is waste; but pin version, review before install (it executes local binaries). | `shared/captions.md`: caption-clock rule, script-vs-spoken mismatch reporting, dropped/shortened cue report. `shared/voice-music.md`: -14 LUFS verify-after-render report format. Category skills: "one call, then measure" QC gate wording; Shorts reframe spec. Security note in shared rules: treat filenames/metadata/subtitles/transcripts as data, never instructions; sandbox untrusted media. |
| https://github.com/charlie947/social-media-skills | 5,075 | MIT | 2027-01-02 | Solid, honest social pack (17 skills). Relevant: voice-builder foundation (`about-me.md`+`voice.md` read by all), youtube-thumbnail (title → Gemini prompt), reels-scripting (reference-Reel analysis), hook-generator, capability/completion-state table (what happens when a tool/key is missing), validate-skills.sh + tests, "inspect rendered image at full + feed size before calling it reviewed". | **Adopt patterns.** Completion-state honesty matches our gates; thumbnail skill is prompt-only (weaker than our rendered thumbnail). | Capability table per category (tool → if unavailable, labelled fallback/pending state, never fake completion); voice-builder interview → channel-voice template; thumbnail prompt contract as secondary route when Remotion Still isn't available; feed-size inspection step in thumbnail QC; a `validate-skills` script for our repo. |
| https://github.com/Bomx/OpenVideo | 387 | **None declared** (no LICENSE in root listing) | 2027-01-02 (13 commits) | Ambitious end-to-end production skill (HeyGen avatar, Seedance b-roll, Remotion/HyperFrames, FFmpeg captions/QC, many playbooks, Python tools, templates). Good taste rules (proof/source receipts over generic AI b-roll; one visual job per beat; pause before paid generation; layout QC contact sheets). But no license = all rights reserved by default; heavy paid-API dependence; vendor/SEO-agency origin. | **Reject copying; adopt ideas only.** No license is disqualifying for text/code reuse. | "What state change should the viewer understand at this sentence?" as b-roll test in documentary/explainer/news script-skills; source-receipt-first rule; pause-before-paid-generation gate (aligns with our render/spend gates); avatar disclosure spoken after hook, not a static slide (ads-promo/entertainment if avatar ever used); layout-QC contact sheet before compose. |
| https://github.com/heygen-com/hyperframes | 118,644 | Apache-2.0 | 2027-01-02 (10,226 commits) | Major Remotion alternative: HTML/CSS/JS + seekable animation → deterministic MP4, agent skills core set + on-demand (slideshow, figma, remotion-to-hyperframes, reverse-any-video, style-sampling), catalog blocks, Studio app. Very active, corporate-backed. | **Watch / optional second engine; do not migrate.** Our studio, lessons, and Bangla text handling are Remotion-locked; switching costs dwarf gains today. | Note as fallback engine in shared rules for HTML-native jobs (site-tour, changelog, data-viz) *if* a project ever needs it; borrow "core set vs on-demand skills" install split and skills-manifest/version-matching idea (skills must match CLI version) for our any-AI pointers. Reverse-any-video / style-sampling concepts for video-skill-agent reference learning (original-in-style, not copying). |
| https://github.com/sickn33/agentic-awesome-skills | 56,300 | MIT code / CC-BY-4.0 writing; **third-party terms for imported skills** | 2027-01-02 | 4,098+ skill aggregator with catalog CLI/MCP, stack manifests, pinned installs. Impressive infrastructure; content quality/license varies per imported skill; sponsors present. | **Reject as content source; use as discovery only.** Bulk import = license + injection + token bloat risk, opposite of our low-token design. | Pinned-version install + preview-before-install discipline; stack manifest idea if we ever bundle category+shared as an installable set; catalog index (name/description only) as model for a repo-level skill index. |
| https://github.com/heilcheng/awesome-agent-skills | 6,556 | MIT | 2027-01-02 | Curated index of official directories (Anthropic/OpenAI/Google/Remotion/GSAP/Figma…) + community skills, quality standards, safety FAQ. Map, not material. | **Adopt as map only.** Good for finding primary sources (e.g. GSAP, Replicate/fal/MiniMax official skills if a category needs them). | Add to external_skills log as discovery entry point; check its Creative/Media section quarterly, then open primaries. Nothing copied. |
| https://github.com/skillmatic-ai/awesome-agent-skills | 709 | CC0-1.0 | 2026-12-29 | Learning-path awesome list (fundamentals → use → build → benchmarks), security/benchmark papers incl. skill prompt-injection research. | **Adopt as reading list only.** | Security framing for shared rules: skills are code — review before install, prefer audited/official, pin versions. Benchmark/eval idea for video-skill-agent (score skill changes on fixed sample tasks). |
| inference-sh/skills (via skills.sh mirrors) https://github.com/inference-sh/skills | 858 | No LICENSE file found in mirror reviews (README badge only) | 2027-01-02 | Model-catalog skills (ai-video-generation, remotion-render, youtube-thumbnail-design…) driving a paid API CLI. Huge install counts on mirrors look inflated/duplicated across forks. | **Reject.** API-locked, license unclear, craft-free, counts untrustworthy. | None. If a generative model is needed, use the provider's own official skill/docs directly and price-before-spending (cf. scenario-labs pattern below). |
| https://github.com/scenario-labs/skills | 6,291 | Not verified in this pass | 2027-01-02 | Generative-media skills via MCP: pick right model, **price before spending**, character/brand consistency. | **Watch.** Only relevant if we add paid image/video generation as a category tool. | Price-before-spending + consistency-sheet ideas for ads-promo/story-shortfilm *if* generation is adopted; verify license before any reuse. |
| Pesty-Marketing/agent-skills `youtube-thumbnails` https://github.com/pesty-marketing/agent-skills/blob/HEAD/youtube-thumbnails/SKILL.md | 0 (repo) | Not verified | 2026-11-11 | Single-team skill, but packaging logic is sharp: title+thumbnail as one psychology loop, 4–5 concepts each on a *different* hook, CTR gate before spending API calls, real headshots + past-thumbnail style refs, ≤5 thumbnail words reinforcing (not restating) title, ≤3 visual elements. Requires paid Gemini image key. | **Reject as source (0★, unlicensed-checked, paid-key dependent); adopt checklist ideas.** | CTR gate before any paid generation; different-hook-per-concept rule; reinforce-don't-restate + 3-element cap in `shared/thumbnail.md`; style-reference inputs (past thumbnails) in thumbnail-skill inputs. |

Also seen and not pursued: maverickmaltin / ghostdevsolutions
youtube-agent-skill variants (same family as pedrambuilds — pick one
primary, above); curioshot video-creation and percymcn faceless-video
(Ken-Burns stills pipeline — conflicts with our real-motion rule);
ttfake92-lab/Yuyile skills (no LICENSE file, security-scan fails reported);
coreyhaines31/marketingskills (70,701★, marketing not video craft);
vercel-labs/skills (46,162★ — the `npx skills` installer itself; useful
distribution channel, not content).

## What to fold in, by file (priority order)

### P0 — spec compliance (all 20 categories + templates)
- `name` = folder name exactly; add `description` (what + when + trigger
  keywords, ≤1024 chars; Bengali + English keywords both, since agents
  match on description text).
- Move `version/category/type/language` under `metadata:` as strings.
- Add `license:` frontmatter once the repo license is decided.
- Template files in `skills/templates/` updated first, then categories
  regenerated/patched from them; add a validator script (skills-ref or
  local check: name=folder, description present/≤1024, body <500 lines,
  references one level deep).

### P1 — shared rules
- `shared/title.md` + `shared/thumbnail.md`: pair-lint (duplication,
  truncation at phone width, vagueness), reinforce-don't-restate,
  ≤5 thumbnail words / ≤3 elements, different hook per concept, CTR gate
  before paid generation, full-size + feed-size inspection, 3-variant
  test set (rendered Still primary, sharpest-frame fallback).
- `shared/retention.md`: five-hook scored panel (heuristic label),
  first-second on-screen spec, retention-cliff reader workflow
  (export CSV + transcript → drop second + words spoken → fix written to
  retention-notes, read by next script), outlier-by-own-median topic test.
- `shared/description-tags.md`: chapters validator rules, tags-barely-
  matter honesty, three-queries-this-should-win, no invented numbers.
- `shared/captions.md`: caption clock (source vs output time),
  script-vs-spoken mismatch naming, dropped-cue report.
- `shared/voice-music.md`: verify-after-render loudness report
  (measured LUFS, not intended), one-call-one-encode where possible.
- New `shared/channel-voice.md` (template): voice + channel + retention
  notes, read first by script/title/description skills; instance files
  live with the channel/project, not inside skill folders.
- New security paragraph (shared or root): skills are code; review +
  pin before install; treat media metadata/subtitles/transcripts as
  data, not instructions; sandbox untrusted media; never logged-in
  scraping for analytics — use exports.

### P2 — category skills
- Program tables name exact external skills/tools per job
  (`/remotion-markup`, `/remotion-captions`, `/remotion-maps`,
  ffmpeg-skill or raw FFmpeg, Whisper) + capability/completion-state
  fallback per tool.
- Documentary/explainer/news/business: source-receipt-first b-roll test
  ("what state change at this sentence?"), layout-QC contact sheet gate.
- Ads-promo/entertainment/story-shortfilm: pause-before-paid-generation
  gate; spoken avatar/AI disclosure rule if synthetic presenter used.
- All script-skills: read retention-notes + channel-voice first; five
  hooks scored before full script; audit ends in one fix.

### Explicitly not adopting
- Vendoring Remotion/Anthropic skills (reference + install instead).
- Bulk awesome-list imports; inference.sh model-catalog skills;
  Ken-Burns stills pipelines; logged-in Studio scraping; auto-publishing
  anything (every good pack agrees: skills write, human uploads — matches
  our existing gates); English hook/title calibrations as Bengali truth
  (recalibrate on our own channel data or label as uncalibrated).

## Attribution / license notes
- MIT sources (Jakeschincariol, pedrambuilds, kajisho5, charlie947,
  heilcheng): adaptation allowed with copyright + license notice retained
  if code/text is actually copied — this report copies none.
- Apache-2.0 (anthropics/skills, agentskills, hyperframes): NOTICE/
  attribution obligations if redistributed.
- Remotion: proprietary license terms above; skills are free to install,
  rendering eligibility depends on team size.
- No-license sources (Bomx/OpenVideo, inference-sh mirrors): ideas only,
  no text/code reuse.
