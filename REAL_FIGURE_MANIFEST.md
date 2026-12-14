# Real Figure Manifest

The original tutorial modules use these tablet-optimized real microscopy assets in place of synthetic bubble drawings. GIFs are kept small for Android, and every animated cue has a JPG still fallback.

| App kind | Figure asset | Used for |
|---|---|---|
| `dense` | `assets/real-sequences/snaps/tablet/density-change-snap-tablet.gif` | density questions and intro density cue |
| `sparse` | `assets/real-sequences/snaps/tablet/density-change-snap-tablet.jpg` | low-density comparison cue |
| `stable` | `assets/real-sequences/snaps/tablet/prediction-continuity-snap-tablet.gif` | stable/continuity examples |
| `large` | `assets/real-sequences/snaps/tablet/bubble-growth-snap-tablet.gif` | bubble size and growth |
| `coalesced` | `assets/real-sequences/snaps/tablet/coalescence-candidate-snap-tablet.gif` | coalescence candidate |
| `drained` | `assets/real-sequences/snaps/tablet/drainage-collapse-candidate-snap-tablet.gif` | drainage candidate |
| `collapsed` | `assets/real-sequences/snaps/tablet/collapsed-still-tablet.jpg` | collapse/drainage still cue |
| `shuffled` | `assets/real-sequences/snaps/tablet/prediction-continuity-snap-tablet.jpg` | prediction plausibility contrast |

If an animated figure is slow to decode, the canvas switches to the still fallback after 900 ms instead of staying on a loading panel.
# Training and test frame library

`assets/foam-library/` contains 50 distinct recorded microscope stills: ten
runs (A-J), five samples per run. `foam-runs.js` lists their original capture
numbers in chronological order. Each JPEG is at most 700 by 540 pixels.
The first through fifth buttons in Training describe the order of the selected
samples, not an assumed physical stage or a fixed interval in seconds.
Keep the existing file IDs when updating the collection: visual test answers
refer to specific observations. General concept questions may use any frame
as a reference. The short introductory clip is separate from the 50 stills.

