# Lessons Learned

## 1. Introduction

This document records lessons from building RE:ROOM. Entries should describe what actually happened. They should not describe a Preview run or a Spectacles run that has not taken place.

## 2. 5 December 2026 — Writing the first scripts without Lens Studio

Lens Studio does not run in the cloud environment that produced this drop, and it does not run in Codespaces. The useful deliverable was source plus a setup guide, not a project file that could not be generated or opened.

### What held up

- The current docs have renamed the kits. Spectacles Interaction Kit is Interaction Kit 4.0 (`InteractionKit.lspkg`, entry point `IK`). Spectacles UI Kit is UI Kit 4.0 (`UIKit.lspkg`). Scripts that still import `SIK` or `RectangleButton` target the deprecated packages. UI Kit 4 needs Lens Studio 5.25 or newer, which the setup guide now states up front.
- Interaction Kit stops the Lens when Preview is not set to SPECS, or when the camera has no World device tracking. That belongs in the setup guide as a setup check, not as a mystery crash.
- World Query can return no hit, especially before someone is close to a real surface. A Space-bar placement in front of the camera gives Preview a path that does not depend on a hit.
- A pinch is one gesture. Using it both for menu buttons and for dropping furniture at the same time would fire both. Arming surface placement with P or Aim, and ignoring that pinch for a short moment, separates the two.
- Unlit materials do not show point lights. A lighting mood that only changes a light component would be invisible on the placeholder boxes. Recoloring the lamp shade makes the mood visible, and the card still says the light is virtual.
- Two-hand rotate and scale cannot be demonstrated with the single mouse interactor in Preview. The keyboard has to cover those, or the demo will look broken on a laptop.
- Inventing prices would have conflicted with the project’s own rule that the summary is inspiration, not a quote. A relative label (lowest, middle, highest) says something useful without pretending to be a shop.

### What is still unknown

Whether the scripts compile, whether the generated boxes appear, and whether World Query returns hits in Preview. Those questions wait for a machine with Lens Studio. Until then, `docs/TESTING.md` stays at Not Tested.
