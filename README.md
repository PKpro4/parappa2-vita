# PaRappa 2 Decomp: Vita effort

A small website for an unofficial fan effort around the matching decompilation of PaRappa the Rapper 2 (PS2),
with the long-term goal of a PS Vita port. Glowing towers grow out of a dark grid; click one to see the project
status, how to build the decompilation, how it was made, and the Vita roadmap.

- Site: https://pkpro4.github.io/parappa2-vita/
- The decompilation itself is the work of [parappadev/parappa2](https://github.com/parappadev/parappa2).

**Status:** the page content is a draft. There is no playable Vita version yet.

## Files

- `docs/index.html`, `docs/style.css`, `docs/app.js`: the site (three.js loaded from cdnjs, no build step).
- `docs/progress.json`: numbers shown on the status tower. Regenerate with
  `python3 docs/tools/make_progress.py path/to/progress/report.json docs/progress.json`.

## Legal

Unofficial fan project. Not affiliated with Sony Interactive Entertainment or NanaOn-Sha. No game files or game
assets are included or hosted; you need your own copy of the game.

## Port status: first pictures (Vita3K emulator)

The PS Vita port boots and renders in the Vita3K emulator (software video path, slow, not yet tested on a real Vita).
Frames below are dumps of the emulated GS framebuffer, 640x224.

![Title scene](docs/screens/title.png)
![Stage map](docs/screens/stage_map.png)
![Logo](docs/screens/logo.png)
![Hair salon stage](docs/screens/salon_stage.png)
![Hair salon stage](docs/screens/salon_stage2.png)

The logo and salon-stage frames come from the 32-bit Mac test build of the same game code (software renderer); the title and stage map are from Vita3K.

Unofficial fan project. Game content belongs to its owners; you need your own copy of the game.
