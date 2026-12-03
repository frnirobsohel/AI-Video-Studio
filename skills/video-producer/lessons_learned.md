# Production Lessons

These notes summarize problems observed in earlier projects. Re-check the context before applying a lesson; a past fix is a useful prompt, not a universal rule.

## Audio clarity

Low-frequency hum and busy sound effects were distracting on small speakers in earlier mixes. Keep narration clear, listen to the result, and inspect the low end when the source or playback environment makes it relevant. A high-pass filter near 85 Hz was useful in some projects, but the right setting depends on the voice and source audio.

## Match visuals to the spoken point

Generic or mistimed graphics can make a narration feel disconnected. When narration is supplied, compare it with the approved script and align storyboard beats to the actual lines before building scenes. If a line is missing or the audio is unclear, flag it before assuming the intended timing.

## Keep the frame readable

Dense layouts, opaque marks over text, and repeated subtitle-like headlines reduced legibility in earlier edits. Give the main visual enough room, use highlights behind text, and keep supporting copy brief. Full-bleed scenes and cards are both useful when chosen for the material.

## Use footage carefully

Repeated clips and artificial slow motion looked noticeable in prior projects. Check for accidental repetition, source frame rate, crop, and clip length. Preserve natural speed unless the brief asks for a deliberate effect.

## Protect Bengali typography

Some fonts and letter spacing rendered Bengali poorly in prior exports. Use a font with Bengali coverage, avoid forced letter spacing on Bengali text, and check the actual browser or video render for broken conjuncts and clipping.

## Keep timing consistent

Remotion Sequence components use local frame time. Components that display global progress or chapter data may need the beat's global start frame passed in. Inspect each component's frame assumptions when scenes reset or labels drift.

## Verify captions and exports

Hand-entered subtitle timing can be mistaken for measured synchronization. Label the method accurately and check captions against the source audio when sync matters. Before delivery, verify the exported file's dimensions, frame rate, duration, and audio against the requested format.

## Preview before final delivery

Earlier visual defects were easier to catch in a representative contact sheet and browser preview than after export. Use the preview tools available for the current project, and inspect enough of the timeline to catch repeated, missing, or clipped elements.

## Continuity across Remotion Sequence cuts

Frame time inside a Remotion `Sequence` resets at each beat. Use local frame time for an animation that should restart at the beat entrance; use global frame time, such as `((beat.from + rawFrame) * 30) / fps`, for motion that should continue across cuts. For progressive charts and tables, carry forward already-revealed values instead of replaying their entrance. Check the active component's timing assumptions before changing it.
