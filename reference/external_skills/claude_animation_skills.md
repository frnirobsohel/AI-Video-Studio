# External Skill Reference: `artemnovitckii/claude-animation-skills`

- **Source:** https://github.com/artemnovitckii/claude-animation-skills
- **Extracted Craft Patterns Applied to Remotion Studio:**
  1. **Character Rig (`chars.js` + IK Solver):**
     - Crisp **white sclera eyes + dark pupil + specular catchlight dot** (`cx - r*0.35`) paired with dedicated expressions (`happy`, `sad`, `smug`, `wide`, `determined`, `squint`).
     - Soft **ground contact shadow** (`rgba(0,0,0,0.32)` ellipse under feet) so characters sit weighted in space rather than floating.
     - **Cel shading & directional rim lighting** (consistent top-left highlight / dark crescent shadow across limbs, heads, and props — shared lighting angle across every object in a scene).
     - **Analytical 2-bone IK** (`ik(side, sx, sy, tx, ty, l1, l2, bend)`) and **squash & stretch** (`scaleX, scaleY` anchored at feet).
  2. **Deterministic Easing & Keyframes (`lib.js`):**
     - Use semantic easing curves instead of flat linear motion: `easeOut` (entrances/landing), `easeIn` (exits), `backOut(1.9)` (cartoon pop/overshoot), `elastic` (snaps), `shake(t, amp, freq)` (brief shock tremor), and `kf(t, keys)` multi-stage keyframes.
  3. **Expressive Cartoon & Scene Props (`lib.js`):**
     - Multi-blob layered **`puff`** dust clouds, spiky **`burst`** impact stars, curved four-point **`sparkle`** flares, and brow **`sweat`** drops.
  4. **Harmonic & Foley Procedural SFX (`audio.py`):**
     - Clean high-frequency bell arpeggios (`sparkle_sfx`: `2093 -> 2637 -> 3136 -> 4186 Hz` exponential decay), Karplus-Strong string plucks (`pluck`), tactile ticks (`tick`), and crisp metallic `clang` partials — all >180Hz so mobile speakers stay rumble-free.
  5. **Narrative Pacing (`stick-figure` & `kurzgesagt`):**
     - Start Frame 0 **in active motion** ("hook in action on frame 1"), keep one unified visual metaphor per beat, protect caption zones cleanly, and avoid cluttered text paragraphs.
