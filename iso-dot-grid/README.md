# excalidraw/excalidraw: Isometric dot grid for Excalidraw

_In the author's words:_ an isometric dot grid (dots on a triangular lattice, for sketching 3D boxes and isometric diagrams) as another grid option, on top of Frankie's dot grid

## Get this feature

_No link to this mod has been added yet, so there is no request to paste. Its author adds one when they publish it (`modjolt export iso-dot-grid --url <its GitHub address, pinned to a commit>`)._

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
| Base / mod version | v0.18.1 (`a2ec2889babf`) / mod `1a7e05f4da81` |
| Last tested | VERIFIED on v0.18.1 · darwin-arm64 · Node 22.22.1 · 2026-12-11 |
| Behavioral checks | `iso-drawn` (fail without the mod, pass with it); guards: `square-dots-unchanged` (must not change) |
| Application regression coverage | not run by the author (your agent can run excalidraw/excalidraw's own tests: `modjolt test`) |
| Runtime | `modjolt use --link` gives you a command that runs the last verified copy |
| Permissions and trust | Someone else's code. Nothing of it runs before your own approval. Its checks, dependency install and build then run in the macOS sandbox: your home folder, other projects and drives closed, writes only inside the app copy, no network (the dependency download alone reaches package registries, with no install scripts). The app then runs with your own rights |
| Dependencies | `dot-grid` by Frankie (https://github.com/modjolt/excalidraw-dot-grid/tree/fe5864ca9d29f920c2625f40c44d5ecaeb20b1f3/dot-grid), pinned to `eb3136fa4e8f` |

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
