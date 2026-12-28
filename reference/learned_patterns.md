# Learned Visual, Audio & Script Patterns (Cumulative Studio Memory)

All proven forensic findings distilled from reference videos, production builds (Videos 1–6), and user feedback.

---

## A. Narrative & Script Forensic Patterns
- **Zero Fluff Cold Opens:** Start inside an exact scene, date, everyday dilemma, or sharp contrast (`"১৯শে নভেম্বর রাত ১২টা..."` / `"পাওয়ার বাটন চাপার পর..."` / `"দুটো দেখতে একই..."`). Cut generic *"টেকনোলজি দিন দিন..."* intros completely.
- **Standalone Clarity:** Never mark independent videos as `"পর্ব ১ / Part 1"`.
- **Evergreen Technical Comparisons:** Never put volatile hardware prices (`৳৪,৫০০`, `৳১৫,০০০`) in evergreen tech explainers — use stable ratios (`"সাধারণত অর্ধেক দাম"`, `"দ্বিগুণ বা তিনগুণ খরচ"`). Keep exact prices ONLY for intentional fixed-price promos (`"মাত্র ১৫০ টাকায়..."`).
- **Natural Bangla Vocabulary:** Always write `"কম্পিউটার বা ল্যাপটপ"`, **never** cold awkward jargon like `"মেশিন"`.
- **Open Loop -> Callback Payoff:** Plant one unanswered question inside the first `0:25`, resolve it explicitly near the end, and close with a 1-word poll + friend-share hook.
- **Single-Block TTS Delivery:** Always output clean narration in ONE copy-paste block (Bengali numbers written out in words, zero visual tags inside the spoken block) plus recommended ElevenLabs settings.

## B. Visual Calm & Reference Craft Rules
- **Point-Locked Canvas Stability:** Lock `charcoal` (`#14171C`) or `cream` (`#EAE5D9`) across an entire logical point (`6–12` theme shifts in a 4–5m video), NOT toggling light/dark every 3 seconds! Use `cleanCut` between same-theme beats.
- **Pure Cream Parchment Rule:** Never lay low-opacity faded background photos (`opacity < 1`) over `#EAE5D9` Cream parchment — keep Cream scenes razor-clean like fine editorial print.
- **Concept-Locked Headlines (Never Clone Subtitles!):** Display concise `4–7` word visual concept headings held across 2–4 sub-beats; NEVER mirror or rephrase every spoken sentence at the top of the screen like a duplicate subtitle.
- **Live Progressive Comparison Tables:** For A-vs-B explainers, reveal and lock rows progressively inside `ComparisonTableSVG` matching each spoken criterion, ending on a clean full-screen 5-row verdict table (`verdict_balance`).
- **Rock-Steady `1.0` Editorial Camera:** Zero beat-to-beat canvas zooming (`zoomFrom/zoomTo` on `EditorialCamera`). Animate elements *inside* the steady `1920x1080` frame (`onTwos()`, animated graphs with axes, `VoxHighlightSweep` behind ink, `AnimatedCursorSVG`).
- **Speech-Exact Prop Matching:** Every frame (`0..N`) must depict what the voice is saying *right at that second* (e.g., IBM 1956 platter -> 2.5" SATA -> M.2 NVMe -> exact table row).
- **`1.0x` Clean B-Roll:** Native `30fps`, black bars cropped before import, `clipFrames >= beatFrames`, zero duplicate B-roll IDs, zero `setpts` fake slow-motion stutter.

## C. Subtitle Precision Rules (`remotion_app_boot` / `remotion_app_ssd` Gold Standard)
- **Acoustic Word Trimming:** Align word boundaries against `8kHz PCM RMS >= 0.012` speech islands (`<= 6` words per subtitle bar).
- **Minimalist Printmaker Strip:** `#111317` dark bar, `borderLeft: "4px solid #E63B2E"`, **NO bottom border underline**, keyword highlight `#FACC15`, active opacity `1` vs upcoming `0.7`, `Hind Siliguri` `32px`, strictly `letterSpacing: "0px"`.

## D. Speaker-Safe Audio Rules
- **Vocal Chain:** `highpass=f=85,acompressor=threshold=-18dB:ratio=2.2:attack=15:release=140,loudnorm=I=-15.6:TP=-1.5:LRA=11`. Final MP4 `lowpass=f=85 mean <= -35 dB`.
- **Tactile Foley Over Noise Spam:** Reject `bgm_master.mp3`, `bgm_ambient.mp3` (muddy `60Hz` hum), `marker.wav` / `scribble.wav` (harsh paper scrape), `cash.wav` (cartoonish bell), and rapid-cut `whoosh`/`pop`/`ticks` spam. Keep only restrained `click.wav`, `paper_tear.wav`, `shutter.wav`, `stamp.wav` at `volume={0.14–0.16}`. Optional BGM must be real melodic/ambient music high-passed `>120Hz` and ducked `-22` to `-26 dB`.

## E. Thumbnail & Metadata Standards
- **Real Image Files Mandatory & Strict 50/50 Split:** Render `1280x720` `<Still>` -> `.png` + `< 2MB` `.jpg` (`-q:v 2`). Keep bottom-right corner clear for YouTube duration badge. Always use a **unified 50/50 split** (all big text stacked cleanly top-to-bottom on ONE half, hero key-art filling the opposite half)—NEVER scatter small boxes across multiple corners.
- **Dual Platform Launch Pack:** Generate complete **YouTube** (Titles, SEO Description, `mm:ss` exact chapters, Tags, Hashtags) AND **Facebook** (Native scroll-stopping post copy, hook caption, tags) inside `output/metadata/`.
- **Floating Bento Action Dock (Outro):** For clean SaaS motion videos, group poll/CTA buttons inside a pill-shaped white glass bar (`borderRadius: 999`) paired with smooth `AnimatedCursorSVG` click ripples.

## F. SaaS Bento Motion Graphics Preset (`lcIV8cxJ5ZI` • Ref: `skills/video-producer/references/saas_bento_blueprint.md`)
- **Airy Pastel Aura + Dual-Contrast Bento:** Light mode uses crisp `#F8FAFC` base with softly drifting coral/sky/lavender radial aura orbs; dark mode uses `#0B0F19`. Float **White Elevated Bento Cards** (`#FFFFFF`, `rx: 24–30`, `1.5px solid #E2E8F0`, diffused drop shadows) next to **Dark macOS Window Cards** (`#0F172A` + `● ● ●` traffic lights) for instant contrast on both themes.
- **UI Signature Patterns:** Use cubic Bezier Hub-and-Spoke node graphs (`● OS CORE / APPS / DATA`), 50/50 Split Option Countdown Cards (`⏳ ০১` vs `⚡ ০২`), `[ ! ]` amber alert pills (`#FEF3C7`), rounded analytics bar columns, and sleek macOS photo frames instead of yellow masking tape when doing modern SaaS/Tech explainers.
- **Zero Duplicate SVG `<filter>`/`<clipPath>` IDs in Remotion:** Never wrap `<Sequence>` SVG cards in `filter="url(#...)"` or shared `<clipPath id="...">` — Chromium drops entire `<g>` layers in Remotion Studio live preview when sequences share DOM IDs. Use pure SVG geometry or HTML CSS `boxShadow`.
- **Audio Loudness Guardrail:** Even if viral tech references measure loud (`lcIV8cxJ5ZI` measured `-7.0 LUFS`), NEVER copy over-compression; enforce `-14.2` to `-15.6 LUFS` speaker-safe final export.

## G. SOCKET-X Data-Driven Tech Ranking Style (52-Video Study • Ref: `skills/video-producer/references/socketx_tech_documentary_blueprint.md`)
- **Minimal Studio Spotlights (Less Box Clutter):** Alternate Cool Ice Silver (`#EEF2F7 -> #DCE4F5`) and Deep Midnight Sapphire (`#070B14 -> #0F294A`) canvases cleanly per chapter/brand, placing floating hardware PNGs (with subtle `scaleY(-1)` floor mirror reflections), bare rounded pill track charts (`Exos X16 0.68%` vs `14TB 5.88%`), and `120px` hero stats **directly onto the studio backdrop** without trapping every chart inside boxy borders.
- **3-Era Visual & Proven Mix Recipe (`655K / 600K / 556K` Hits):** Socket-X evolved from clean `#FFFFFF` punch cards (`"THE CRITICISM?"`, `"COST OF MISTAKE:"`), supply-chain OEM trees (`Samsung / SK hynix / Micron -> retail brands`), real OS UI captures (`Task Manager`, `BIOS`, `Control Center`), overhead hands-on installation, and 2-second meme breaks (Eras 1–2) into bespoke 2026 spotlight UI with corner halftone vignettes, `4x2` parts bento grids, fanned card decks, and glowing `schematic` diagrams (Era 3). Keep real hardware/UI proof mixed with clean motion so videos never feel synthetic.
- **Top-Center Segmented Dot Stepper Pill:** For multi-brand/ranked explainers (`01..13`), float a compact frosted top-center stepper pill (`[05 SSDs ●●●●●○○○○○○○○]`) so viewers track progress effortlessly without noisy edge HUDs.
- **Credibility & High-CTR Title Playbook:** Lead titles with `"Every [X] Explained... Which One Should You Buy?"` or `"What's the Real Difference?"` (`177K–655K`). Open cold on `"Same chip inside, huge price gap outside"` or a shocking failure stat (`47% died in a single year`), plant an end-reward check hook at `0:28`, and deliberately break down confounding bias (drive age skew, enterprise vs consumer exclusion pill `not in this data`, intra-brand `9x` spread, vertical NAND+controller+firmware ownership).
- **Calm Pacing Audio (`I: -16.1 LUFS`):** Measured conversational tone paired with very low subtle underscore groove and tactile thuds ONLY on number reveals (always enforce studio `<85Hz <= -35 dB` filter on final export).

## H. Dark Cinematic + Golden Light 2D Storytelling Preset (`9:16` Facebook / Reels)
- **Palette & Atmosphere (`#050811` Obsidian + `#FACC15` Gold Glow):** Layer volumetric warm golden spotlights (`radial-gradient`), faint architectural gridlines, rising golden bokeh particles, `#0D1426` elevated cards, and `#E63B2E` high-stakes accents over `#050811`.
- **Articulated `onTwos` 2D Rig (`Character2DRig.tsx`):** Use `12fps` stepped limbs (`Math.floor(frame / 2) * 2`) with expressive brows/mouths, `frame >= 36` blinking, and story-matched attire (`outfit="farmer"` vs `"modern"`) across 11 poses (`idle_hero`, `hold_dream`, `walk_forward`, `desk_typing`, `sad_slump`, `think_hand`, `point_critic`, `shield_dream`, `climb_walk`, `victory_peak`, `mentor_talk`).
- **Storytelling Discipline:** Show active physical cause-and-effect in every beat (sowing seeds, pouring droplets, curved underground Bezier roots, sand flowing through hourglasses, critics vs overburdened hero, split focus counters alongside hero rig, premature celebration irony)—never isolate small floating PowerPoint boxes inside empty black canvases.
- **Audio & Export Target:** Warm high-passed pad (`bgm_cinema_pad.mp3`, `<85Hz <= -42 dB`) with smooth start/end volume fade + normalized contextual Foley (`volume={0.13}`), exported cleanly at `1080x1920 @ 30fps` (`CRF 16`, `+faststart`, `I ~ -14 LUFS`, `<85Hz` speaker-safe).

## I. `artemnovitckii/claude-animation-skills` Motion Craft (`animMotion.ts` & `Character2DRig v2`)
- **Weighted Ground Contact Shadows:** Render soft dark contact ellipses (`rx: 44, ry: 8`) directly beneath feet so 2D characters sit anchored in scenes rather than floating.
- **Sclera + Specular Catchlight Eyes & Expression Library:** Replace flat eye dots with crisp white sclera ellipses, tracking pupils, specular white catchlights, half-lidded `smug` eyelids, wide shocked `o` eyes/mouths, `happy` curved eye arcs + grin teeth, and brow `sweat` beads.
- **2-Bone Analytical Limb IK + Squash & Stretch (`solveArmIKDeg`, `squashX/squashY`):** Use deterministic cubic `easeOut`/`backOut(1.9)`/`kf` timing and 2-bone inverse kinematics instead of stiff robotic arms.
- **Comic Visual Accents (`MotionProps2D.tsx`):** Pair discoveries with rotating `FourPointSparkle` flares, breakthroughs/impacts with `ComicBurst` polygons + micro `shake2D` shock impulses (`12f` settle), and movement/drops with layered `CartoonPuff` dust clouds.
- **Clean >180Hz Bell/Pluck Foley:** Use multi-partial glockenspiel chimes (`sparkle_cascade.wav`: `1046->2093 Hz`), warm string plucks (`pluck_hint.wav`), layered hand-claps (`applause_clap.wav`), and crisp metallic coins (`coin_tick.wav`).

## J. `OpenMontage` Rigging, Acting Holds & Visual QA Discipline
- **Anticipation -> Action -> Hold -> Settle:** Let animated poses snap cleanly into an expressive **hold** so viewers read emotion effortlessly instead of constant jittery motion on every limb.
- **Mathematically Verified Joint IK & Constraints:** Always verify `Math.atan2(-vx, vy)` coordinate handedness (`+deg` = clockwise in SVG) and joint angle clamps on visual contact sheets so arms never cross awkwardly into lapel/neck geometry.
- **Understandable on Mute:** Ensure every beat's core metaphor (`treadmill = running in place`, `৳ 0.00 = empty bank`, `closed shop`, `umbrella over sprout`) communicates instantly even with sound off.
