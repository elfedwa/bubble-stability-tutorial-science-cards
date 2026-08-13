# Bubble Stability Training Lab

Open `index.html` in a browser to run the tutorial. It is a static local web app with no network or build step.

For Lenovo or Android tablets, use `tablet.html`. It is a single-file version with the CSS and JavaScript embedded, which avoids Android file-browser problems with separate local files.

Modules included:

- Bubble Detective
- Stable or Unstable?
- Find the Change
- Prediction Duel
- Bubble Traits Bingo
- Model Judge

The original tutorial modules now use real microscopy snap-sequence assets instead of synthetic bubble drawings.

Extra features:

- A short animated intro plays the first time the app opens and can be replayed with the `Intro` button.
- Expert points are saved automatically in the same browser with `localStorage`.
- The `Reset` button clears the saved score.
- The `Daily Report` tab creates a supervisor-ready practice summary that can be copied or downloaded as a `.txt` file.

- `intern-test.html` provides a shuffled mastery validation test, supervisor PDF report, and AISCIA Informatics certificate. The passing standard is 100%, with retakes encouraged until mastery.

For replacing the synthetic bubble drawings with real microscopy images, see `../REAL_IMAGE_MIGRATION.md`.
