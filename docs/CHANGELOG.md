# Changelog

Notable changes to RE:ROOM are recorded here. Dates are the day the change landed in the repository.

This file does not treat untested scripts as a finished Lens.

## 2026-12-05

### Added

- TypeScript sources in `Lens/Assets/Scripts/` for the first living-room Lens:
  - `ReRoomPalette.ts` — colors, mode copy, placeholder sizes, wall swatches, and relative affordability text.
  - `ReRoomMeshFactory.ts` — runtime boxes and per-piece Unlit color clones.
  - `ReRoomExperience.ts` — welcome card, Refresh / Reimagine / Elevate, wall swatches, lighting moods, before/after, summary, and the Preview keyboard.
  - `ReRoomSurfacePlacement.ts` — World Query placement and Interaction Kit move / rotate / scale.
  - `ReRoomUiMenu.ts` — UI Kit 4 buttons for the same actions.
- `docs/LENS_STUDIO_SETUP.md` — numbered steps from installing Lens Studio 5.25+ through wiring every script input, Preview checks, and recording a demo.

### Notes

- APIs follow Interaction Kit 4.0 (`InteractionKit.lspkg`, `IK`) and UI Kit 4.0 (`UIKit.lspkg`, `Button`). The older Spectacles Interaction Kit and Spectacles UI Kit package names are not used.
- No Lens Studio project file is included. The scripts have not been opened in Lens Studio and have not been tested in Preview or on Spectacles.
- No third-party 3D models or textures are included. Placeholder furniture is generated from boxes.
- The makeover summary uses a relative affordability label and states that it is not a quote. No prices were added.
