# PaRappa the Rapper 2 for PS Vita

An unofficial **native** PS Vita port of PaRappa the Rapper 2. It is not an emulator: the game code is compiled
for the Vita and drawn with vitaGL.

- Website: https://pkpro4.github.io/parappa2-vita/
- Download: [Releases](https://github.com/PKpro4/parappa2-vita/releases/latest) (`parappa2-vita-v0.1-prototype.vpk`)

> **Early test build.** Only the **July 12, 2001 prototype** of PaRappa the Rapper 2 (NTSC-J, `SCPS_150.17`) is
> supported. The retail release does not work. Some scenes are broken, black or white, and movies are not decoded yet.
> Gameplay runs at about 25 fps on a real Vita.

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

1. Download `parappa2-vita-v0.1-prototype.vpk` from the [Releases](https://github.com/PKpro4/parappa2-vita/releases/latest) page.
2. Copy the whole contents of your disc dump to `ux0:data/parappa2/` on the Vita, keeping the folder layout:
   ```
   ux0:data/parappa2/SCPS_150.17
   ux0:data/parappa2/SYSTEM.CNF
   ux0:data/parappa2/IRX/  DATA/  DATAS/  MDL/  XTR/  SND/  VS/  EXT/
   ```
3. Copy the VPK to the Vita (VitaShell USB or FTP), open it in VitaShell and install it.
4. Start **PaRappa the Rapper 2** from the home screen. Press START to skip the intro.

## Controls

Same as the PS2 game. In menus **✕ confirms** and **○ goes back**. For the original Japanese layout
(○ confirms), put a file `swap_confirm.txt` containing `0` into `ux0:data/parappa2/`.

## Optional settings

Plain text files in `ux0:data/parappa2/`. No file means the default.

| File | Values | Default |
|---|---|---|
| `native3d.txt` | `2` GPU 3D (fast), `1` CPU 3D (slower, try it if models look wrong), `0` old VU1 interpreter | `2` |
| `vsync.txt` | `0` off, `1` always on, `2` adaptive | `2` |
| `filter.txt` | `0` as the game asks, `1` smooth 3D textures, `2` smooth everything | `1` |
| `swap_confirm.txt` | `0` original (○ confirms), `1` ✕ confirms outside stages, `2` swapped everywhere | `1` |
| `force_soft.txt` | file exists: software renderer (slow, testing only) | off |

## Known problems

- Some scenes are partly broken, black or white.
- Movies (XTR streams) are not decoded yet.
- About 25 fps in gameplay, 60 fps in 2D screens; loading is slow.
- Only the 2001 prototype build is supported.

## Reporting bugs

The game writes `ux0:data/parappa2/log.txt`; crash dumps go to `ux0:data/*.psp2dmp`. Attach both to an
[issue](https://github.com/PKpro4/parappa2-vita/issues).

## Credits and legal

Unofficial fan project. Not affiliated with Sony Interactive Entertainment or NanaOn-Sha. No game files or game
assets are distributed; you need your own copy of the game. Built on the
[parappadev/parappa2](https://github.com/parappadev/parappa2) decompilation and
[vitaGL](https://github.com/Rinnegatamante/vitaGL).
