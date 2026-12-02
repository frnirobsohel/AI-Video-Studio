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
- **Real Image Files Mandatory:** Render `1280x720` `<Still>` -> `.png` + `< 2MB` `.jpg` (`-q:v 2`). Keep bottom-right corner completely empty for YouTube duration badge; put 3–5 word Bangla yellow marker hook cleanly on top/left over textless AI dark key art.
- **Dual Platform Launch Pack:** Generate complete **YouTube** (Titles, SEO Description, `mm:ss` exact chapters, Tags, Hashtags) AND **Facebook** (Native scroll-stopping post copy, hook caption, tags) inside `output/metadata/`.
