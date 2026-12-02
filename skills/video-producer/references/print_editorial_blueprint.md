# Bangla Print-Editorial Documentary Blueprint (Distilled from `00_Reference_Videos`)

Direct reverse-engineering specification from visually inspecting & listening to the reference videos (`documentry/videoplayback*.mp4` + `YTDown.com_*.mp4`). Supports both **Cream+Charcoal Print-Editorial Vector** style and **Dark B-Roll Documentary** style.

---

## 1. Visual Design System (The Signature "Printmaker Editorial" Look)

### A. Dual Alternating Canvas Palette (Prevents Viewer Fatigue)
Never keep all scenes pure dark or pure light — alternate deliberately every chapter or major mood shift:
- **Day / Research / Breakdown Canvas (Warm Cream Parchment):** `#EAE5D9` -> `#DDD6C5` with subtle paper grain + faint grid lines.
- **Night / Tension / Tech / Chapters Canvas (Charcoal Slate):** `#14171C` -> `#0D0F13` with subtle dark halftone gradient.
- **Primary Accent (Vermilion Red-Orange):** `#E63B2E` (used for key stats, dashed chapter lines, red negative deltas, chapter number circles, subtitle left bar `|`).
- **Secondary Accent (Cobalt/Ultramarine Blue):** `#2E4AE8` (used for tech/AI nodes, halftone dot clusters, positive comparison bars).
- **Cutout Cards:** Cream white cards (`#F5F1E6`, crisp sharp or `2px` radius, `3px` top red accent stripe `#E63B2E`, dark charcoal ink `#111317`, soft hard drop shadow).

### B. Corner Printmaker Chrome (Zero Heavy Borders, Pure Editorial Taste)
1. **Four Corner Crop / Registration Crosshairs:** Small `+` marks (`opacity: 0.32`) near the 4 corners, giving a print-press / architectural blueprint feel.
2. **Bottom-Left CMYK Calibration Bar:** Tiny 4-square color calibration strip (`#2E4AE8`, `#FACC15`, `#E63B2E`, `#14171C`) + subtle micro monospace code (`01 / ...`).
3. **Top-Left Minimal Chapter Tag Pill:** Small compact badge `[ 02 | দাম ]` (`#111317` badge + cream tag on dark scenes, or reversed on cream scenes) + hairline top progress scrubber (`2px` vermilion line across top edge!).
4. **Chapter Divider Signature:**
   - Giant chapter number (`০২`, `০৬`) sitting on a vermilion circle `#E63B2E` with diagonal **zebra stripe mask** (`repeating-linear-gradient(-45deg, ...)`).
   - Connected horizontally by a crisp dashed white line `--------` to `[এত / হাইপ কেন]` (with second phrase boxed in solid `#E63B2E` vermilion)!

### C. Editorial Newspaper / Torn-Paper Cutouts & Stamps
- Real-feeling **torn white/cream edge** (`clip-path` jagged edge or sharp shadow paper slab) tilted `±1.5°` over dark dimmed photography/footage:
  - Headline quotes (`Grand Theft Auto 6 "Was Expensive"...`)
  - Red tilted **Rubber Stamp** (`NOT CONFIRMED`) stamped diagonally over gray/red human-icon matrices (`~4%`).

### D. Signature Storytelling Props (Build in Pure SVG + React)
Rotate across these bespoke explainer props instead of generic boxes:
1. **Human Crowd Icon Grid (`DotMatrixHumans`):** e.g. 5x4 or 10x10 tiny human silhouettes comparing counts (`১০৩ জন -> ৬৫ জন / -৩৮ জন কম` highlighted red/blue).
2. **Physical Weighing Scale / Balance (`BalanceScaleSVG`):** Compare cost vs value (`2015 1 ভরি` vs `2025 stacks of cash`, or `1 KG Rice = $48,873`).
3. **Halftone Red Sun & Dhaka Skyline Silhouettes:** Iconic urban skyline + utility poles + crows + "গরম চা" tea stall + rickshaw + vector protagonist with glowing blue smartphone.
4. **Curved Global Trade / Price Route Maps:** Clean muted landmass silhouette + pulsing red/white origin/destination cities (`NEW YORK -> LONDON -> DHAKA`, Middle East -> Bangladesh LNG chart overlay) linked by animated dashed splines.
5. **Dual-Bar Comparison + Striped Uncertain Projection (`StripedBarChart`):** Solid vermilion `#E63B2E` bar up to confirmed number (`$265M` vs `$1B`), continuing into **diagonal striped range** (`$1–1.5B ANALYST ESTIMATE`) for unconfirmed estimates!
6. **Clean Editorial Cutout Over Dimmed Photo:** Real photo background dimmed to ~20–25% brightness with sharp cutout callout card (`12GB RAM / 200MP / 5G • 120Hz`, red pointer pin + crisp white badge `PROCESSOR`).
7. **2D Top-Down / Crowd Culling Diagrams:** Overhead simplified street with tiny animated cars/NPCs turning grey/inactive (`PAUSED WHEN FAR AWAY`) outside player radius!

---

## 2. Typography & Subtitle Specification

- **Font Pairing:**
  - Bengali Headlines & Subtitles: **`Hind Siliguri`** or **`Noto Sans Bengali`** (`letterSpacing: "0px"` ALWAYS!). Bold weighted headlines on dark scenes use crisp cream (`#EAE5D9`); on cream scenes use charcoal (`#14171C`) with key stat words accented in vermilion (`#E63B2E`).
  - Telemetry / Axis / Chapter Labels: **`JetBrains Mono`** or **`Space Mono`** uppercase (`fontSize: 12–16px`, `letterSpacing: "1.5px"`).
- **Signature Minimal Subtitle Strip (`SubtitleBar`):**
  - Position: Bottom center (`bottom: 28–36px`), sleek slim dark bar (`backgroundColor: "#111317"`, minimal `borderRadius: 2px`, padding `8px 18px`).
  - **2px–3px vertical vermilion left stripe** (`borderLeft: "3px solid #E63B2E"`) — NO bulky rounded neon pills, NO oversized font blocking visuals! Clean crisp single-line phrase (`26–30px` @ `1080p`).

---

## 3. Audio, Narrative Pacing & Hook Blueprint (From Listening to `00_Reference_Videos`)

### A. Story Hook Psychology (Bangla Retention Mastery)
Never open cold with *"আজকের ভিডিওতে স্বাগতম"*! Use one of the 3 proven hooks observed:
1. **Local Relatable Micro-Story Contrast (`yt_7` style):** *"১৯শে নভেম্বর, রাত ১২টা... মিরপুরে ১৭ বছরের রিফাতের হাতে আম্মুর ফোন, চার্জ ১৭%। কেন নিজে খেলছে না? ঢাকায় খেলতে লাগবে ১ লাখ ১১ হাজার টাকা—একজন বাংলাদেশির ১১০ দিনের আয়, আর আমেরিকায় ৩ দিনও লাগে না!"* (Global scale + ultra-local BD human mirror!)
2. **Historical Flashback Scene (`yt_IMULwyoqdEE` style):** Sound SFX (crowd roar / clock tick) -> *"২০১৩ সালের ১৭ সেপ্টেম্বর... রাত ১২টা বাজার আগেই লন্ডন-নিউইয়র্কের দোকানের সামনে লাইন..."* -> surprise turnaround (`কিন্তু আসল অবাক করা ব্যাপার এটা না!`).
3. **Direct Provocation Split Question (`yt_l7Z` & `vp5` style):** *"আপনার চাকরি কি আসলেই সেফ?"* or *"দামি কম্পিউটার থাকতেও GTA 6 চলবে না কেন? চলুন দুটোকে পাশাপাশি রেখে পোস্টমর্টেম করি!"*

### B. Audio Mix Rules (Measured via `ffmpeg volumedetect`)
- Clean voice targets observed in best Bangla documentary channels (`IMULwyoqdEE`, `l7Z`, `tm4ZMn3pxdE`):
  - **Narration + Subtle Duck Mix:** `mean_volume ≈ -20 to -25 dB`, `max_volume ≈ -2 to -6 dB`.
  - **Sub-85Hz Energy (`lowpass=f=85`):** Strictly `-37 to -40 dB` mean (`max <= -13 dB`) — crisp clear mids/highs on speakers without booming sub-bass!
- **Audio Layering:**
  1. Dry crisp Bangla voiceover (`~150 wpm`, conversational emphasis on twists + short 0.3s dramatic breath pauses before stats).
  2. **Micro-SFX Restrained (`CLEAN_VOICE_FIRST` default):** On rapid `3–5s` cuts, NEVER trigger `whoosh.wav`, `pop.wav`, or `ticks.wav` on every scene switch (creates fatiguing *"wash / tub-tub"* noise). Keep only `4–8` soft tactile cues (`paper_tear.wav`, `stamp.wav`, `shutter.wav`) at `volume={0.14–0.16}` on major chapter dividers & Polaroid reveals (or zero SFX if dry voiceover is requested).
  3. **Rock-Steady `1.0` Camera Discipline:** Outer Print-Editorial stage remains locked at `scale: 1.0` (`EditorialCamera` uses gentle `5f` dissolve or short `28px` lateral slide — strictly ZERO constant scene zoom). Animate charts, vector characters (`onTwos()`), magnifying glass, and cursors *inside* the steady frame, and pass `globalStartFrame={beat.from}` into `PrintChrome` so chapter pills & progress bars advance continuously across `<Sequence>` boundaries.
  4. **Optional Music:** Only clean ambient tension/piano/lo-fi percussion **ducked `-22 to -26 dB` under voice** (zero `55–65Hz` synth bass drones!).
