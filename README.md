# Excalidraw isometric grid

<!-- modjolt:generated start -->
<img src="images/modjolt-mark.png" alt="ModJolt" width="160">

**Official ModJolt demonstration.** Not a community mod. Not endorsed by the Excalidraw project.

**Runs on macOS.** Its checks need a browser, so they do not run on a Mac: ModJolt adds the mod and marks it NOT CHECKED ON THIS MAC. It also runs on Linux. Checked on Debian, in a virtual machine. It needs the [dot-grid mod](https://github.com/modjolt/excalidraw-dot-grid) at commit `fe5864ca9d29f920c2625f40c44d5ecaeb20b1f3`. That parent is fetched with it. This mod is not a substitute for the parent.

| Excalidraw as it ships | With this mod |
|---|---|
| ![Excalidraw's standard grid lines behind an isometric box sketch](images/before-stock-grid-lines.png) | ![The same sketch on isometric dot paper](images/after-isometric-grid.png) |

**Try it now, nothing to install:** download [`excalidraw-5-mods.html`](https://github.com/modjolt/modjolt/releases/download/most-wanted-demo-1/excalidraw-5-mods.html) (8 MB) and open it in your browser. It is Excalidraw 0.18.1 with this mod and four others, and it works offline.

Isometric dot paper (dots on a triangular lattice) for sketching 3D boxes and isometric diagrams in [Excalidraw](https://github.com/excalidraw/excalidraw) **0.18.1**. It builds on the [dot-grid mod](https://github.com/modjolt/excalidraw-dot-grid), which comes along automatically, pinned to the exact version it was made on.

**Asked for in** [excalidraw #5345](https://github.com/excalidraw/excalidraw/discussions/5345) ([our answer](https://github.com/excalidraw/excalidraw/issues/6773#issuecomment-7650276803)).

## Install

**1.** Once, in Claude Code:

```text
/plugin install modjolt --marketplace modjolt/modjolt
```

**2.** Paste:

```text
Give me Excalidraw with this exact mod: https://github.com/modjolt/excalidraw-isometric-grid/tree/1c8e343f252e2c7ef6ad4b41dc2f7231f55e4f95/iso-dot-grid and nothing else. Use ModJolt from its Claude Code plugin; if ModJolt is not installed, stop and ask me to run /plugin install modjolt --marketplace modjolt/modjolt first. Use a fresh copy of the excalidraw version the mod names. Show me what the mod changes and stop for my own approval before any third-party code runs. Then open the working app.
```

Nothing from the mod runs until you approve it in your own terminal. The link is pinned to commit `1c8e343f252e2c7ef6ad4b41dc2f7231f55e4f95`, which names the parent commit above.

## What it does and does not do

A visual grid in your own local copy of Excalidraw, switched from Excalidraw's right-click menu. It doesn't change snapping or exports, and it isn't a change to excalidraw.com. The upstream proposal for the same idea is [excalidraw#9893](https://github.com/excalidraw/excalidraw/pull/9893); if Excalidraw ships it, use the built-in option.

**Create.** Ask Claude to extend this mod and keep these checks. A further mod names this one as its parent, the same way this one names dot-grid.

**Share.** A mod you publish is a community mod under your name. It is not an official ModJolt mod.

## Checks and the tested code

| | Application runtime | Check record |
|---|---|---|
| macOS | Native. Installed, built and the feature tried on a Mac, 2026-12-15, with ModJolt 0.4.0-rc.6. | Its checks need a browser and do not run on a Mac when you add the mod. See Linux. |
| Linux | The app runs on Linux, with the dot-grid parent. | Debian 13 virtual machine. Code: Excalidraw v0.18.1, mod tree `1c8e343f252e2c7ef6ad4b41dc2f7231f55e4f95`, parent `fe5864ca9d29f920c2625f40c44d5ecaeb20b1f3`. Evidence: `images/before-stock-grid-lines.png` in that tree. `images/after-isometric-grid.png` on this page is not in that tree. Checks: `iso-drawn` and `square-dots-unchanged`. |

Checked with Node.js 22. Yarn via Corepack. Builds the app before its checks. Builds on the dot-grid mod (fetched with it).

Older link: commit `486f63e` (v0.18.0) is no longer the install reference: GHSA-39h7-pwv7-rc3x in Excalidraw 0.18.0 (fixed in 0.18.1); kept so old links resolve.

## Licence

Independent mod, not endorsed by the Excalidraw project; the code change follows Excalidraw's MIT licence; this repository's own files (checks, docs) are MIT too ([LICENSE](LICENSE)) ([UPSTREAM-LICENSE](iso-dot-grid/UPSTREAM-LICENSE)).

Made with [ModJolt](https://github.com/modjolt/modjolt). Make the feature. Keep the change. Share the feature, not the fork.
<!-- modjolt:generated end -->
