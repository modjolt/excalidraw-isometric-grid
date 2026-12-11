# excalidraw/excalidraw: Isometric dot grid for Excalidraw

> **Official ModJolt demonstration mod.** "Hana" (and "Frankie", whose mod this builds on) are simulated personas used to demonstrate ModJolt during private early access, not real community members.

_In the author's words:_ an isometric dot grid (dots on a triangular lattice, for sketching 3D boxes and isometric diagrams) as another grid option, on top of Frankie's dot grid

![Before: excalidraw/excalidraw as it ships](../images/before-stock-grid-lines.png)

![After: excalidraw/excalidraw with this mod](../images/after-isometric-grid.png)

## Get this feature

**First time?** Install ModJolt from its official page, following the request there: https://github.com/modjolt/modjolt. Make sure the address is the one you know; this page is the mod author's, not ModJolt's.

**Have ModJolt?** Paste this into your AI agent (tested: Claude Code on macOS):

```text
Add the ModJolt mod https://github.com/modjolt/excalidraw-isometric-grid/tree/486f63e739c993df6a02d83ce80ef9cf7c4d5768/iso-dot-grid to a fresh copy of excalidraw/excalidraw v0.18.0. Let me approve any third-party code myself, and show me the working app.
```

Your agent fetches excalidraw/excalidraw v0.18.0 into a new folder and shows you what the mod changes; your existing copies and data are not touched. The mod runs only after you approve it yourself, in your own terminal.

Without an agent: `modjolt get excalidraw/excalidraw v0.18.0`, then inside the folder it prints: `modjolt import https://github.com/modjolt/excalidraw-isometric-grid/tree/486f63e739c993df6a02d83ce80ef9cf7c4d5768/iso-dot-grid`.

## What changes

- `packages/excalidraw/actions/actionToggleIsometricGrid.tsx`
- `packages/excalidraw/actions/index.ts`
- `packages/excalidraw/actions/types.ts`
- `packages/excalidraw/components/App.tsx`
- `packages/excalidraw/components/CommandPalette/CommandPalette.tsx`
- `packages/excalidraw/data/restore.ts`
- `packages/excalidraw/locales/en.json`
- `packages/excalidraw/renderer/staticScene.ts`
- `packages/excalidraw/types.ts`

## Compatibility and verification

| Field | Value |
|---|---|
| Upstream source | https://github.com/excalidraw/excalidraw.git |
| Base / mod version | v0.18.0 (`817d8c553c33`) / mod `d56be6085a4c` |
| Last tested | VERIFIED on v0.18.0 · darwin-arm64 · Node 22.22.1 · 2026-12-11 |
| Behavioral checks | `iso-drawn` (fail without the mod, pass with it); guards: `square-dots-unchanged` (must not change) |
| Application regression coverage | not run by the author (your agent can run excalidraw/excalidraw's own tests: `modjolt test`) |
| Runtime | `modjolt use --link` gives you a command that runs the last verified copy |
| Permissions and trust | Someone else's code. Nothing of it runs before your own approval. Its checks, dependency install and build then run in the macOS sandbox: your home folder, other projects and drives closed, writes only inside the app copy, no network (the dependency download alone reaches package registries, with no install scripts). The app then runs with your own rights |
| Dependencies | `dot-grid` by Frankie (https://github.com/modjolt/excalidraw-dot-grid/tree/4b01d476e132c40dfe1a016c6b096a44b0748aaa/dot-grid), pinned to `c400d614c616` |

Author-reported evidence; your agent runs every check again on your copy before the mod is used. A passing check proves the behaviour it tests, not that the code is safe or bug-free. This is not a security certification.

## Make it yours

```text
Extend this mod with my idea: <your idea>. Keep iso-dot-grid as a pinned parent, verify my new behavior independently and prepare my extension for sharing without publishing it yet.
```

## Update or remove

Ask your agent to update excalidraw/excalidraw or remove this mod. An update carries the mod to the new release and checks it again; if it cannot be made green, your copy stays as it was. `modjolt undo` goes back one step. This covers the app's code only; data the app stored while the mod ran stays.

## Credits and license

- Upstream: [excalidraw/excalidraw](https://github.com/excalidraw/excalidraw.git), MIT; its notice: [UPSTREAM-LICENSE](UPSTREAM-LICENSE). The code change is a modification of excalidraw/excalidraw and is shared under its licence.
- Builds on: `dot-grid` by Frankie
- This mod: Hana
- Independent mod, not endorsed by the excalidraw/excalidraw project. Made with ModJolt (this line may be removed; licence notices stay).
