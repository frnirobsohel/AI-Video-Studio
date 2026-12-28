# External Skill Reference: `OpenMontageInc/OpenMontage` & Motion Direction Blueprint

- **Source:** https://github.com/OpenMontageInc/OpenMontage (`90.9K★` open-source agentic video production system) + Studio Motion Direction Spec
- **Core Extracted Standards:**
  1. **Character Rigging (`character-rigging` + `svg-character-animation`):**
     - Explicit layer order (`parts` sorted by z-layer, never relying on accidental source order).
     - Explicit joint constraints (`min/max` rotation clamping) so limbs stay anatomically plausible and never clip across torso/lapels.
     - Frame-driven deterministic timelines (`useCurrentFrame()` / paused timeline progress — never `requestAnimationFrame` drift).
  2. **Readable Acting (`pose-library-design`):**
     - Structure motion as **`anticipation -> action -> hold -> settle`**. Never wiggle every limb continuously; clean pose holds make emotion immediately readable.
  3. **6-Layer Character Animation QA (`character-animation-qa`):**
     - Check schema (`storyboard.json`), static asset paths, browser preview console (`0 errors`), frame motion deltas, visual proportions/text-clearance inspection, and final `ffprobe`/FFmpeg pixel verification.
  4. **Zero Generic AI Clutter (`Visual Direction`):**
     - Avoid random glowing noise, empty floating SaaS cards, text covering visuals, or meaningless camera shake/zoom. Every visual prop must work visually even on mute.
