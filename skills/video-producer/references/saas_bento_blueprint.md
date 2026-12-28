# SaaS Bento Motion Graphics Blueprint (Ref: `lcIV8cxJ5ZI` • Modern Tech & AI Explainer DNA)

Distilled from A-to-Z visual & audio forensics of `lcIV8cxJ5ZI` (`1916x1080`, `443.73s`) and implemented in `remotion_app_ssd`. Use this preset alongside `print_editorial_blueprint.md` whenever the topic calls for a modern, airy SaaS UI, tech comparison, AI workflow, or tutorial explainer.

---

## 1. Canvas & Color Architecture (Airy Pastel Aura + Deep Contrast Slate)
- **Light Mode ("Warm Luminous Pastel Aura" — `lcIV8cxJ5ZI` `grid_1` fidelity):** Base clean `#FFFFFF` / `#F6F8FF` studio surface accented by 4 slowly drifting luminous pastel blobs (peach/coral `rgba(254,215,170,0.68)`, sky cyan `rgba(186,230,253,0.66)`, warm lavender `rgba(221,214,254,0.64)`, gentle mint `rgba(187,247,208,0.52)`), avoiding muddy grayish edge vignettes.
- **Dark Mode ("Deep Slate Showcase"):** `#0B0F19` radial glow with restrained cyan/rose aura accents (`#38BDF8`, `#E11D48`).
- **Dual-Contrast Bento Strategy:** Pair **Elevated White Cards** (`#FFFFFF`, `borderRadius: 24–30`, `1.5px solid #E2E8F0`, diffused drop shadow `0 20px 55px rgba(15,23,42,0.08–0.12)`) directly alongside **Dark macOS / Terminal Cards** (`#0F172A`, `● ● ●` `#FF5F56 / #FFBD2E / #27C93F` traffic-light chrome) so focal points pop cleanly on **both** light and dark canvases. Never drop inactive white card opacity below `0.78` on dark backdrops — instead use `scale(0.96–0.97)` vs `scale(1.02–1.03)` + colored border focus so secondary white cards never turn murky gray.
- **Top Chrome:** Thin horizontal gradient progress rail (`#2563EB -> #7C3AED -> #E11D48`), clean floating pill badge (`borderRadius: 999`) for Chapter title, minimalist viewfinder L-brackets (`14px`) instead of heavy print crosshairs.

## 2. Core Component Patterns (`lcIV8cxJ5ZI` Signatures)
1. **macOS Window Media Container (`PolaroidCutout` upgraded):** Rounded `22px` white frame, top `● ● ●` traffic light dots, inner `14px` rounded media slot, glassmorphism status pill (`● badge`), zero tape/newspaper clutter.
2. **Connected Hub-and-Spoke Topology Graph:** Central glowing system/product hub with concentric animated pulse rings connected via smooth cubic Bezier dashed paths and animated packet pulses to floating white satellite Bento cards (`● OS CORE`, `● APPS`, `● DATA`).
3. **Split Bento Option Cards with Animated Hourglass (`⏳`) / Bolt (`⚡`):** Equal 50/50 white vs dark slate Bento panels with top colored status pill tags (`⏳ ০১ • HDD` vs `⚡ ০২ • SSD`), giant `Plus Jakarta Sans` hero numbers (`96–158px`), live SVG sand-dripping hourglass / telemetry tachometer, and rounded progress bars.
4. **Yellow `[ ! ]` Alert Callout Strip & Comparison Pill Matrix:** `#FEF3C7` soft amber surface with `#F59E0B` border & `#B45309` ink for single caveat callouts, and soft status pills (`#DCFCE7` / `#FFE4E6`) inside feature comparison tables.
5. **Hero Metric Highlight Card & Telemetry Gauge:** Clean rounded white Bento panel showcasing one oversized bold metric (`1956`, `7200 RPM`, `25x`), star/accent kicker, tachometer fill bar, and empty-stage benchmark readiness badges (`⚡ BENCHMARK READY`).
6. **Floating SaaS Action Pill Dock (Outro):** Full-width clean white rounded bar (`borderRadius: 999`, subtle border + shadow) holding pill buttons (`লাইক`, `কমেন্ট`, `শেয়ার`, `সাবস্ক্রাইব 🔔`) plus `ARCHIVE / ⚡ সেরা স্পিড` floating micro-tags swept by `AnimatedCursorSVG`.

## 3. Motion, Typography & Audio Discipline
- **Typography:** Headings/numerals in `Plus Jakarta Sans` (`700–900`) + Bangla in `Hind Siliguri` (`letterSpacing: "0px"`) + tech labels in `JetBrains Mono`. Keep stage headers strictly `2–5` words; never clone bottom subtitles inside cards.
- **Camera Discipline:** Lock canvas at `1.0` scale; animate components cleanly *inside* steady `1920x1080` frames using damped `spring({ damping: 17, stiffness: 175 })` and smooth SVG telemetry.
- **Rock-Solid Chromium SVG Rule (No Duplicate SVG IDs):** NEVER put `<filter id="...">`, `<feDropShadow>`, `<clipPath id="...">`, or `<linearGradient id="...">` inside Remotion `<Sequence>` SVG components! When multiple sequences mount/unmount in Remotion Studio's shared DOM, duplicate `#id` references cause Chromium to hide entire `<g filter="url(#...)">` card groups in live preview. Use direct hex fills, math-clamped bounds, layered SVG shadow rects, or CSS `boxShadow` on HTML wrappers instead.
- **Audio Calibration Guardrail:** While raw YouTube reference `lcIV8cxJ5ZI` was loudness-compressed to `-7.0 LUFS` (`ebur128`), our studio **must always export at speaker-safe `-14.2` to `-15.6 LUFS` (`TP <= -1.5 dBTP`, `lowpass=f=85 mean <= -35 dB`)** so mobile & desktop speakers never distort. Keep restrained tactile SFX only (`volume={0.14}`).
