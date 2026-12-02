# Category Playbook: Entertainment (Gaming Lore, Secrets, Countdowns, Pop Culture)

- **Use Cases:** Gaming mysteries & trailers (e.g., *GTA 6 Top 5 Secrets*, *Time-Travel Mysteries*), movie/anime breakdowns, dramatic storytelling, viral internet deep dives.
- **Default Style Preset:** `DARK_BROLL` (Deep Cinema Navy `#070B14` / `#0B1320`, Amber `#F2A541` highlights, Crimson `#D7263D` mystery flags) OR **Stickman / 2D Illustrated Mode** when user requests animated storytelling.
- **Script Persona:** Dramatic Cliffhanger Narrator (`~145–160 WPM` with crisp `[PAUSE 0.4s]` dramatic drops before twists).
- **Entertainment Retention Rules:**
  - **Strong Re-Hooks Every 15–20s:** Use numbered reveal cards (`সিক্রেট #০১` -> `#০৫`), clue magnifiers (`MagnifyingGlassScanSVG`), split reality-vs-rumor cards, and `"কিন্তু টুইস্টটা এখানেই শেষ না!"` pivots.
  - **Honest Lore Flagging:** Clearly separate confirmed trailer/source details from fan theories using visual `"THEORY / UNCONFIRMED"` stamps vs `"CONFIRMED"` emerald badges.
  - **Strict Non-Repeating Footage Rule:** Never replay the same gameplay/B-roll clip twice (`audit_v3.cjs` errors on duplicate B-roll). Every `<= 5s` beat must show distinct `1.0x` letterbox-cropped `30fps` footage (`clipFrames >= beatFrames`), freshly generated key art, or bespoke interactive SVG overlays.
- **Thumbnail Discipline:** High-contrast dramatic dark scene on right/center + big `3–4` word Bangla mystery hook inside glowing `#FACC15` yellow bar on top/left; bottom-right completely clear!
