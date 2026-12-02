# AI Documentary Maker — Visual, Typography & Audio Style Guide

Standards distilled from Vox, Johnny Harris, MagnatesMedia, and multi-video Bengali YouTube documentary verification.

---

## 1. Canvas & Video Specs
- **Video Output:** `1920x1080`, `30 fps`, H.264 (`yuv420p`, `crf: 18`), `AAC 192 kbps`, `48 kHz` Stereo, `-movflags +faststart`
- **Thumbnail Output:** `1280x720`, PNG + JPG (`< 2 MB`)

## 2. Editorial Dark Color Palette
| Token | Hex | Usage |
|---|---|---|
| Deep Navy Canvas | `#0B1320` / `#070B14` | Primary backdrop, dark gradient scrims |
| Charcoal Surface | `#141923` / `#0f172a` | Editorial panels, caption pill base |
| Aged Newsprint | `#EFE8D6 -> #DDD3BA` | Vox/Johnny Harris paper clipping sheets |
| Warm Amber Accent | `#F2A541` / `#fbbf24` | Key stats, active caption words, chapter indicators |
| Highlighter Yellow | `#FACC15` (translucent `rgba(250,204,21,0.75-0.85)`) | Marker highlight behind dark ink text |
| Crimson Alert | `#D7263D` / `#ef4444` | Warnings, errors, urgent crisis beats |
| Verified Emerald | `#10b981` / `#22c55e` | Positive metrics, scores (`99`), fixed checks |
| Clean Sky Cyan | `#38bdf8` | Technical telemetry, PC / future timelines |
| Off-White Ink | `#EDE6D6` / `#ffffff` | Headlines and editorial body copy |

## 3. Typography Rules (Bengali & Multilingual Critical Locks)
- **Bengali / Devanagari:** ONLY **`Hind Siliguri`** or **`Noto Sans Bengali`** with strictly **`letterSpacing: "0px"`**.
  - **BANNED:** Never use `Bebas Neue` or positive `letterSpacing` on Bengali text — breaks conjuncts (যুক্তাক্ষর) and produces broken boxes.
- **English / Telemetry / Numbers:** `Plus Jakarta Sans`, `JetBrains Mono`, `Inter`.
- **Captions:** Bottom center (`bottom: 54px`), max width `1220px`, `<= 5–7` words per segment, key nouns/numbers colored Amber (`#F2A541`), soft dark translucent backdrop.

## 4. Layout & Composition Rules (Full-Screen Mandate)
- **NEVER cage graphics inside small centered cards floating in blank screen space.** Always fill the `1920x1080` frame cleanly via:
  - Edge-anchored editorial headlines + left-accent border over `94%`-clarity B-roll with directional dark gradient scrims
  - 50/50 split comparisons
  - Macro newsprint clippings (`1440px` width) with masking tape corners, faint paper fold sheen, double ink rule, blurred peripheral side columns (`filter: blur(1.4px)`), and yellow highlighter sweep **behind** readable text
  - Animated SVG route maps & custom inline SVG country flags (NEVER OS flag emojis!)
- **NEVER** draw thick opaque red circles over text (obscures readability). Highlight with translucent yellow marker sweeps BEHIND ink instead.

## 5. Motion, Continuity & B-Roll Standards
- **Static Paper/Film Tooth (No Flicker):** Keep paper texture and film grain **static per drawing/frame** (`FilmGrain` overlay seeded statically — never randomizing grain pixels every frame).
- **Variable Easing & Acting on Twos:** Mix decisive snaps (`E.out3`) + wind-up anticipation (`E.in2`) + smooth camera pans (`E.io2`) instead of repeating identical easing everywhere; illustrated characters/diagrams can step cleanly on twos (`12fps`) while camera pans stay smooth on ones (`24/30fps`).
- **Tapered Ink & Cut Continuity:** Use varied line weights (`ink`/`inkLoop`) rather than uniform strokes, preserve structural landmarks (walls, skylines, poles, lamps) identically across wide->medium->close cuts, and clip light rays to actual openings.
- **Smooth `1.0x` B-Roll & Steady Print-Editorial Canvas:** On Print-Editorial vector/cutout explainers with `3–5s` cuts, keep the outer frame **rock-steady at `1.0` scale** (`EditorialCamera`: crisp `5f` dissolve or short `28px` slide — zero constant cut zooming!). Use gentle slow zoom (`DocCamera`) only inside long cinema B-roll scenes (`>= 8s`). Real/game B-roll strictly rendered at **`1.0x` native `30fps`** (`<OffthreadVideo muted>`). Never apply `setpts` artificial slow-motion.
- Always crop black letterbox bars before import and ensure `clipFrames >= beatFrames` (zero mid-beat looping).

## 6. Speaker-Safe Audio Standards
- **Voiceover Master:** `highpass=f=85`, `acompressor`, `loudnorm=I=-15.6` (`max_volume` around `-4.5 dB`).
- **SFX Mix (`public/sfx/` — `CLEAN_VOICE_FIRST` Default):** On rapid `3–5s` cuts, omit `whoosh.wav`, `pop.wav`, and `ticks.wav` noise spam. Place at most soft tactile cues (`paper_tear`, `stamp`, `shutter`) on major chapter/cutout beats at `volume={0.14–0.16}` (`0.28` only on sparse long-form beats).
- **STRICTLY BANNED:** Continuous `55–65 Hz` background synth/bass drones (`bgm_master.mp3`) — causes harsh speaker rumble/boom.
- **Final Mux Filter:** Always pass rendered audio mix through `highpass=f=85,acompressor=threshold=-18dB:ratio=2.2:attack=15:release=140,alimiter=limit=0.95` so `<85Hz` rumble remains `-35 dB` or lower.
