<p align="center"><img src="docs/screens/new/banner.jpg" alt="PaRappa the Rapper 2 on PS Vita"></p>

<h1 align="center">PaRappa the Rapper 2 for PS Vita</h1>

<p align="center">A native PS Vita port. Not an emulator: the game's own code, rebuilt from a matching decompilation,
with the PS2 graphics and sound hardware re-implemented for the Vita.</p>

<p align="center">
<a href="https://github.com/PKpro4/parappa2-vita/releases/latest"><img alt="release" src="https://img.shields.io/badge/release-v1.0-ff7a00"></a>
<img alt="platform" src="https://img.shields.io/badge/platform-PS%20Vita-003791">
<img alt="game" src="https://img.shields.io/badge/game-2001%20prototype-8a2be2">
<img alt="fps" src="https://img.shields.io/badge/gameplay-mostly%2060%20fps-2ea44f">
</p>

<p align="center"><a href="https://pkpro4.github.io/parappa2-vita/">Website</a> ·
<a href="https://github.com/PKpro4/parappa2-vita/releases/latest">Download v1.0</a> ·
<a href="https://github.com/parappadev/parappa2">Decompilation</a></p>

> **Only the July 12, 2001 prototype** (NTSC-J, `SCPS_150.17`) is supported. Retail discs do not work yet. Some parts
> are still broken, black or white, and stage cutscene movies are not drawn.

| Menus | Gameplay | Intro |
|---|---|---|
| 60 fps | mostly 60 fps, sometimes 30 | 20-30 fps |

## Screenshots

Frames from the port running the prototype (rendered at 4:3, no overlay).

| | |
|---|---|
| ![Title](docs/screens/new/title.jpg) | ![Intro](docs/screens/new/intro.jpg) |
| ![Stage map](docs/screens/new/map.jpg) | ![Stage 1 with Chop Chop Master Onion](docs/screens/new/stage1_play.jpg) |

<p align="center"><img src="docs/screens/art/cover.png" height="200" alt="PaRappa the Rapper 2 cover art"></p>

*PaRappa the Rapper is a trademark of Sony Interactive Entertainment; the cover art and game artwork belong to their
owners.*

## How it was made

The game code comes from the [parappadev/parappa2](https://github.com/parappadev/parappa2) matching decompilation. A
port layer re-implements the PS2 Graphics Synthesizer on vitaGL (with a native 3D path instead of vector-unit
microcode), the IOP sound modules in a software mixer, and the memory card as a folder. A desktop simulator, a GS
recorder and a profiler were used to fix bugs before each device test. Much of the porting work was done with Claude.

## What you need

- A PS Vita with homebrew access (HENkaku / Ensō) and **VitaShell**.
- **libshacccg.suprx** installed at `ur0:data/libshacccg.suprx` (follow any libshacccg install guide). Without it the
  game falls back to a very slow software renderer.
- Your own dump of the **PaRappa the Rapper 2 July 12, 2001 prototype** disc. No game files are provided here.

## How to install

1. Download `parappa2-vita-v1.0.vpk` from the [Releases](https://github.com/PKpro4/parappa2-vita/releases/latest) page.
2. Copy the whole contents of your disc dump to `ux0:data/parappa2/` on the Vita, keeping the folder layout:
   ```
   ux0:data/parappa2/SCPS_150.17
   ux0:data/parappa2/SYSTEM.CNF
   ux0:data/parappa2/IRX/  DATA/  DATAS/  MDL/  XTR/  SND/  VS/  EXT/
   ```
3. Copy the VPK to the Vita (VitaShell USB or FTP), open it in VitaShell and install it.
4. Start **PaRappa the Rapper 2** from the home screen. Press START to skip the intro.

## Launcher and settings

Starting the game opens a small launcher with **Play**, **Settings** and **Exit**. In Settings, use Left/Right to change
a value, □ to reset it, ○ to save and go back. A preview in the corner shows the picture size.

| Setting | Choices | Default |
|---|---|---|
| Resolution | 100% / 75% / 50% (smaller picture, more fps, stays sharp) | 100% |
| Screen | 4:3 with black bars / stretched 16:9 | 4:3 |
| 3D renderer | GPU (fast) / CPU / PS2 interpreter | GPU |
| Texture smoothing | as the game / smooth 3D / smooth all | smooth 3D |
| VSync | adaptive / on / off | adaptive |
| Confirm button | ✕ in menus / ✕ everywhere / ○ (Japanese layout) | ✕ in menus |
| Model buffers (VBO), Merge small draws | experimental speed-ups | off |
| GL state cache, GL thread | speed-ups, turn off only if graphics break | on |
| Software renderer | very slow, testing only | off |
| Launcher at start | show / skip (hold L at start to open it again) | show |

The launcher writes plain text files into `ux0:data/parappa2/` (`res.txt`, `aspect.txt`, `native3d.txt`, `filter.txt`,
`vsync.txt`, `swap_confirm.txt`, `vbo.txt`, `merge.txt`, `glcache.txt`, `threads.txt`, `force_soft.txt`, `launcher.txt`),
so you can also edit them by hand. If the launcher misbehaves, create `launcher.txt` containing `0` to skip it.

## Controls

Same as the PS2 game. In menus **✕ confirms** and **○ goes back** by default (change it in Settings).

## Known problems

- Some scenes are partly broken, black or white.
- Only the intro cutscene was checked with real data on the developer's side; the other cutscenes load their data from your disc files.
- Gameplay is mostly 60 fps but sometimes drops to 30; the intro cutscenes are slower.
- Only the 2001 prototype build is supported.

## Reporting bugs

The game writes `ux0:data/parappa2/log.txt`; crash dumps go to `ux0:data/*.psp2dmp`. Attach both to an
[issue](https://github.com/PKpro4/parappa2-vita/issues).

## Credits and legal

Unofficial fan project. Not affiliated with Sony Interactive Entertainment or NanaOn-Sha. No game files or game
assets are distributed; you need your own copy of the game. Built on the
[parappadev/parappa2](https://github.com/parappadev/parappa2) decompilation and
[vitaGL](https://github.com/Rinnegatamante/vitaGL).
