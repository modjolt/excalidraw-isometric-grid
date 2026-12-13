# Excalidraw isometric grid

> **Official ModJolt demonstration mod.** "Hana", credited as its author (and "Frankie", author of the dot-grid mod it builds on), are simulated personas, not real community members.

Isometric dot paper (dots on a triangular lattice) for sketching 3D boxes and isometric diagrams in [Excalidraw](https://github.com/excalidraw/excalidraw) **0.18.1**. It builds on the [dot-grid mod](https://github.com/modjolt/excalidraw-dot-grid), which comes along automatically, pinned to the exact version it was made on.

| Excalidraw as it ships | With this mod |
|---|---|
| ![Excalidraw's standard grid lines behind an isometric box sketch](images/before-stock-grid-lines.png) | ![The same sketch on isometric dot paper](images/after-isometric-grid.png) |

## Try this mod

**Where it works** (ModJolt 0.4.0-rc.2, adding this mod as someone else's code):

| System | This mod | How we know |
|---|---|---|
| macOS (Apple silicon) | Not supported in 0.4.0-rc.2 | Its checks drive a browser, and on macOS ModJolt starts no browser for someone else's code. After your approval the import stops with the reason; `modjolt abort` leaves the mod out. |
| Linux | Not yet verified | This mod's checks have not been run on Linux yet. |

Build notes: Node.js 22. Yarn via Corepack. Builds the app before its checks. Builds on the dot-grid mod (fetched with it).

For Linux: paste this into Claude Code on a Linux machine. This mod is not yet verified on Linux; browser checks of someone else's mods are verified there only in the maintainers' virtual machines, never on real hardware. On a Mac it stops after your approval (see above).

```text
Give me Excalidraw with this exact mod: https://github.com/modjolt/excalidraw-isometric-grid/tree/1c8e343f252e2c7ef6ad4b41dc2f7231f55e4f95/iso-dot-grid and nothing else. If ModJolt is not installed, get it only from its official release https://github.com/modjolt/modjolt/releases/tag/v0.4.0-rc.2 and, before installing, verify the release and asset attestations with gh and check that the archive's SHA-256 is 09773da947a08d640c4d4aff7e0b2ada770cc4765cc15750557ea306b13207db. Use a fresh copy of the Excalidraw version the mod names. Show me what the mods change and stop for my own approval before any third-party code runs. Then open the working app. Stop if any verification fails.
```

This link is pinned to one exact version (commit `1c8e343f252e2c7ef6ad4b41dc2f7231f55e4f95`), which names the exact dot-grid version (`fe5864ca9d29f920c2625f40c44d5ecaeb20b1f3`) it builds on; this page can change, the pinned files can't.

**Before you paste it:**
- Check that the ModJolt link in it really is `github.com/modjolt/modjolt`. An attestation shows the file came from that release; it doesn't make the code safe.
- It needs Claude Code on macOS (Apple silicon) or Linux ([see PLATFORMS](https://github.com/modjolt/modjolt/blob/main/docs/PLATFORMS.md)), Node.js 22, git, the GitHub CLI (`gh`) signed in to any GitHub account (to verify the release), on Linux also bubblewrap and Chromium from the distribution (not a snap), and about 10 GB free ([full list](https://github.com/modjolt/modjolt/blob/main/docs/QUICKSTART.md)).
- Use a test setup: the customised app runs with your own rights, and undo restores code, not data.

**What it does and doesn't do:** a visual grid in your own local copy of Excalidraw, switched from Excalidraw's right-click menu. It doesn't change snapping or exports, and it isn't a change to excalidraw.com. The upstream proposal for the same idea is [excalidraw#9893](https://github.com/excalidraw/excalidraw/pull/9893); if Excalidraw ships it, use the built-in option.

**Older links:** Commit `486f63e` was made on Excalidraw 0.18.0, which is affected by [GHSA-39h7-pwv7-rc3x](https://github.com/excalidraw/excalidraw/security/advisories/GHSA-39h7-pwv7-rc3x) (fixed in 0.18.1). It stays reachable so old links keep working; use the link above for new copies.

**[What it changes, its checks and evidence →](iso-dot-grid/README.md)** · **Did it work for you? [Tell us](https://github.com/modjolt/modjolt/issues/new?template=it-worked.yml&title=Worked%3A%20modjolt/excalidraw-isometric-grid%20on%20%3Csystem%3E)** (two minutes, optional) · Problems with this mod: open an issue here (no tokens, private files or personal drawings). ModJolt itself: [its repository](https://github.com/modjolt/modjolt).

Made with [ModJolt](https://github.com/modjolt/modjolt): *Don't rebuild it. Make it yours.* Independent mod, not endorsed by the Excalidraw project; the code change follows Excalidraw's MIT licence; this repository's own files (checks, docs) are MIT too ([LICENSE](LICENSE)) ([UPSTREAM-LICENSE](iso-dot-grid/UPSTREAM-LICENSE)).

---

**This is a ModJolt mod:** one feature for your own copy of Excalidraw, with the checks that show it works and the exact version it was built on. [ModJolt](https://github.com/modjolt/modjolt) brings game-style modding to the open-source apps you use every day, powered by AI: create features, install and combine other people's mods, share your own, and keep them working as the app evolves.

**[More mods in the catalog →](https://github.com/modjolt/modjolt#the-catalog)** · **[Make your own →](https://github.com/modjolt/modjolt#what-would-you-change)** · *Make the feature. Keep the change.*
