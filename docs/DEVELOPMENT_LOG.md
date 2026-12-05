Development Log

1. Introduction

This document records the development progress of RE:ROOM, an augmented reality interior design experience created for the Learn AR with SPECS — Round 2 Hackathon.

It serves as a chronological record of project activities, technical decisions, completed work, challenges, solutions and lessons learned.

The development log should be updated throughout the project to maintain an accurate record of progress.

## 5 December 2026 — First Lens scripts

Wrote the first RE:ROOM TypeScript components and a setup guide. No Lens Studio project file was created. Lens Studio is not available in the environment that wrote the scripts, so nothing in this entry was run in Preview or on Spectacles.

### What was added

- `Lens/Assets/Scripts/ReRoomPalette.ts` — palette, mode copy, placeholder sizes, swatches, and relative affordability text.
- `Lens/Assets/Scripts/ReRoomMeshFactory.ts` — runtime boxes and per-piece material clones.
- `Lens/Assets/Scripts/ReRoomExperience.ts` — welcome card, three modes, wall swatches, lighting moods, before/after, summary, and Preview keyboard.
- `Lens/Assets/Scripts/ReRoomSurfacePlacement.ts` — World Query placement and pinch move / rotate / scale through Interaction Kit.
- `Lens/Assets/Scripts/ReRoomUiMenu.ts` — UI Kit buttons for the same actions.
- `docs/LENS_STUDIO_SETUP.md` — numbered steps from installing Lens Studio through wiring every script input and recording a Preview demo.

### API choice

Checked the current Lens Studio docs rather than the 2024 Spectacles pages. Interaction Kit 4.0 replaces Spectacles Interaction Kit: the package is `InteractionKit.lspkg` and the entry point is `IK`. UI Kit 4.0 replaces Spectacles UI Kit: the package is `UIKit.lspkg`, and `Button` replaces `RectangleButton`. World placement uses `LensStudio:WorldQueryModule` hit tests. Floor versus wall uses the hit normal. The experimental surface-classification option was left off so the script does not depend on Experimental APIs.

### Decisions

- The living room is the only room, so there is no room-picker step.
- Placeholder furniture is generated from boxes so the first Preview does not depend on a downloaded model.
- A mode object that already has children is left alone, which is how real models get swapped in later.
- Surface pinch is armed with P or Aim, so a pinch on a menu button does not also drop furniture.
- Space always places in front of the camera, because World Query can return no hit in Preview.
- The summary does not invent prices. It uses a relative label (lowest, middle, highest) and says the line is not a quote.
- Virtual lights are described as virtual. Unlit boxes would not show shading, so the lamp shade changes color as well.

### Still to do on a computer with Lens Studio

Follow `docs/LENS_STUDIO_SETUP.md`: create the SPECS project, import the packages, wire the inputs, run the Preview checks, and only then mark tests as passed in `docs/TESTING.md`.