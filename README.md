# PaRappa the Rapper 2 for PS Vita

An unofficial **native** PS Vita port of PaRappa the Rapper 2. It is not an emulator: the game code is compiled
for the Vita and drawn with vitaGL.

- Website: https://pkpro4.github.io/parappa2-vita/
- Download: [Releases](https://github.com/PKpro4/parappa2-vita/releases/latest) (`parappa2-vita-v0.2.vpk`)

> **Early test build.** Only the **July 12, 2001 prototype** of PaRappa the Rapper 2 (NTSC-J, `SCPS_150.17`) is
> supported. The retail release does not work. Some scenes are broken, black or white, and movies are not decoded yet.
> Gameplay runs at about 30-35 fps on a real Vita, menus at 60.

![Title screen](docs/screens/title.jpg)
![Stage map](docs/screens/stage_map.jpg)
![Stage 1](docs/screens/lesson1.jpg)
![Burger shop](docs/screens/burger_shop.jpg)

## What you need

- A PS Vita with homebrew access (HENkaku / Ensō) and **VitaShell**.
- **libshacccg.suprx** installed at `ur0:data/libshacccg.suprx` (follow any libshacccg install guide). Without it the
  game falls back to a very slow software renderer.
- Your own dump of the **PaRappa the Rapper 2 July 12, 2001 prototype** disc. No game files are provided here.

## How to install

1. Download `parappa2-vita-v0.2.vpk` from the [Releases](https://github.com/PKpro4/parappa2-vita/releases/latest) page.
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
- About 30-35 fps in gameplay, 60 fps in 2D screens; loading is slow.
- Only the 2001 prototype build is supported.

## Reporting bugs

The game writes `ux0:data/parappa2/log.txt`; crash dumps go to `ux0:data/*.psp2dmp`. Attach both to an
[issue](https://github.com/PKpro4/parappa2-vita/issues).

## Credits and legal

Unofficial fan project. Not affiliated with Sony Interactive Entertainment or NanaOn-Sha. No game files or game
assets are distributed; you need your own copy of the game. Built on the
[parappadev/parappa2](https://github.com/parappadev/parappa2) decompilation and
[vitaGL](https://github.com/Rinnegatamante/vitaGL).
