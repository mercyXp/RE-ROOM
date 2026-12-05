# RE:ROOM — Lens Studio setup

This is the human setup for the first RE:ROOM scripts. The repository holds TypeScript source. It does not hold a Lens Studio project file, because that project has to be created in Lens Studio on your computer.

The scripts were written against the Lens Studio docs as of 5 December 2026. They target **Lens Studio 5.25 or newer**, **Interaction Kit 4.0** (`InteractionKit.lspkg`), and **UI Kit 4.0** (`UIKit.lspkg`). They have **not** been opened in Lens Studio, **not** been run in Preview, and **not** been tested on Spectacles.

Interaction Kit is the current name of the Spectacles Interaction Kit. UI Kit is the current name of the Spectacles UI Kit. Do not import the older `SpectaclesInteractionKit` or `SpectaclesUIKit` packages, and do not write `SIK` in new scripts. The current entry point is `IK` from `InteractionKit.lspkg/IK`.

---

## What you still do in Lens Studio

The scripts cannot do these steps. They need the editor.

1. Install Lens Studio 5.25 or newer and create a SPECS project.
2. Import Interaction Kit and UI Kit from the Asset Library, and put the InteractionKit prefab in the scene.
3. Copy `Lens/Assets/Scripts/` into that project.
4. Create one Unlit material and assign it.
5. Add the three script components and connect the inputs in the tables below.
6. Press Preview and run the checks in [Test in Preview](#14-test-in-preview).
7. Optionally replace the colored boxes with Asset Library or other licensed models.
8. Record the Preview demo yourself.

---

## 1. Install Lens Studio

1. Download the current Lens Studio 5.x from [developers.snap.com/lens-studio](https://developers.snap.com/lens-studio).
2. Install it on Windows or macOS. Lens Studio does not run in this repository’s cloud environment, and it does not run in GitHub Codespaces.
3. Open Lens Studio once so it can finish its own setup.

UI Kit 4.0 needs Lens Studio 5.25 or later. If your install is older, update Lens Studio before you import the packages. Updating is safer than rewriting the scripts back to the deprecated package names.

---

## 2. Create a SPECS project

1. Choose **File > New Project**.
2. If the window lists a **Spectacles** or **SPECS** template, choose that template.
3. If it does not, create a blank project, then choose **File > Project Settings** and set **Target Platform** to **SPECS**.
4. In the Preview panel toolbar, open the device menu (the glasses icon) and choose **SPECS 27**.
5. Select the main camera in the Scene Hierarchy.
6. If the camera has no **Device Tracking** component, choose **Add Component > Device Tracking** and set **Tracking Mode** to **World**.

Interaction Kit stops the Lens when Preview is not set to SPECS, and it stops the Lens when the main camera has no Device Tracking component. Both of those look like a crash on Reset. They are setup checks.

7. Save the project somewhere you can find again, such as `Documents/RE-ROOM`.

Keep this Lens Studio project as your working copy. You will copy scripts into it from the git repository.

---

## 3. Import Interaction Kit

1. Choose **Window > Utilities > TypeScript Status** and leave that panel open. Later steps wait until it says compilation has finished.
2. Open the **Asset Library** from the toolbar.
3. Search for `InteractionKit`.
4. Select **Import** on the Interaction Kit card. The package should appear as **Packages > InteractionKit** in the Asset Browser.
5. Wait until TypeScript Status reports that compilation is finished. Dragging the prefab in before that can drop its script links.
6. Expand **Packages > InteractionKit > Prefabs**.
7. Drag **InteractionKit** into the Scene Hierarchy.
8. Leave exactly one InteractionKit prefab in the scene. Do not unpack the package unless you intend to edit the kit itself. An unpacked copy stops receiving Asset Library updates.

The prefab supplies the hand interactors and the mouse interactor that Preview uses as a stand-in for a hand.

---

## 4. Import UI Kit

1. In the Asset Library, search for `UIKit`.
2. Select **Import**.
3. Confirm that **Packages** now contains `UIKit`, `InteractionKit`, `Icons`, and `Motion`. UI Kit 4.0 needs those dependencies at 4.0.
4. Wait again until TypeScript Status says compilation has finished.

UI Kit draws the pinch buttons. The keyboard path in `ReRoomExperience` still works if you skip this import, but then you must move `ReRoomUiMenu.ts` out of the project so the missing import does not fail compilation.

---

## 5. Copy the scripts in

Copy every file from this repository:

```text
Lens/Assets/Scripts/
├── ReRoomPalette.ts
├── ReRoomMeshFactory.ts
├── ReRoomExperience.ts
├── ReRoomSurfacePlacement.ts
└── ReRoomUiMenu.ts
```

Into the Lens Studio project’s `Assets` folder. Dragging the folder from your file explorer onto the Asset Browser is the usual way. `Assets/Scripts/` matches this repo.

Wait until TypeScript Status is finished. The three components below should then appear in **Add Component**.

If the Logger or TypeScript Status reports that `InteractionKit.lspkg` or `UIKit.lspkg` cannot be found, the package from step 3 or 4 is missing. Import it and wait. Do not change the imports to `SpectaclesInteractionKit.lspkg`.

`ReRoomPalette.ts` and `ReRoomMeshFactory.ts` are modules. You do not add them as components. The other three files are components.

---

## 6. Create the Unlit material

Placeholder furniture is made of boxes. A box is invisible until it has a material.

1. In the Asset Browser, choose **Add (+) > Material**.
2. Rename the material to `RE_ROOM_Unlit`.
3. Select it. If the Inspector offers a shader or graph choice, choose **Unlit**.
4. Leave the color parameter named **Base Color**. The scripts set `mainPass.baseColor` on a clone of this material. Renaming that parameter leaves the boxes at the material’s default color.
5. If your Add menu has an **Unlit** material directly, you can create that instead and use the same rule: do not rename Base Color.

Unlit materials ignore scene lights. The lighting control still changes a real point light (useful later, when a model uses a lit material) and it recolors the lamp shade so you can see the mood on the Unlit boxes. The light does not change the real room.

---

## 7. Optional font

Spectacles draws **Text** in the world, not as a screen overlay. If the instruction card or the button labels are invisible:

1. In the Asset Browser, choose **Add (+) > Font**, or import a font you are allowed to use.
2. Assign that font to the **Font** input on `ReRoomExperience` and on `ReRoomUiMenu`.

You can add the font after the first Preview if the default font already shows the text.

---

## 8. Create the RE:ROOM object

1. In the Scene Hierarchy, create an empty object at the scene root. Do not parent it to the camera.
2. Name it `RE:ROOM`.
3. Leave its position at the origin. On the first mode press, the script moves the virtual set in front of the camera.

The script builds this runtime hierarchy the first time you press Preview. You do not have to create these children yourself:

```text
RE:ROOM
├── RR_VirtualContent          (hidden by Before)
│   ├── RR_Refresh
│   ├── RR_Reimagine
│   ├── RR_Elevate
│   ├── RR_WallPanel
│   └── RR_MoodLight
├── RR_Marker                  (the surface-placement cursor)
├── RR_Status                  (parented to the camera when Preview starts)
└── RR_StatusCard              (parented to the camera)
```

`ReRoomUiMenu` adds `RR_Menu` under the camera as well.

---

## 9. Add ReRoomExperience and wire every input

1. Select `RE:ROOM`.
2. Choose **Add Component**.
3. Search for `ReRoomExperience` and add it.

Set the inputs as follows. Empty optional inputs are intentional. The Inspector label is the field name with spaces. The hint under each field matches the table.

| Inspector field | Set it to | Required |
|---|---|---|
| Camera | The scene camera | Yes |
| Placeholder Material | `RE_ROOM_Unlit` | Yes, or the boxes are invisible |
| Build Placeholders | On | Yes for the first Preview |
| Floor Drop Cm | `140` | Yes. Centimeters from the camera down to an assumed floor |
| Place Distance Cm | `180` | Yes. How far in front of you the set appears |
| Menu Distance Cm | `70` | Yes. How far in front of you the instruction card sits |
| Nudge Cm | `10` | Yes. Keyboard move step |
| Font | Your font, or empty | Optional |
| Status Text | Empty | Optional. The script creates the card |
| Virtual Content Root | Empty | Optional. The script creates `RR_VirtualContent` |
| Refresh Root | Empty | Optional. Fill this in only when you add your own Refresh models |
| Reimagine Root | Empty | Optional. Same, for Reimagine |
| Elevate Root | Empty | Optional. Same, for Elevate |
| Wall Root | Empty | Optional. The script creates the wall panel |
| Enable Logs | On | Yes while you are setting up. Lines start with `RE:ROOM` |

`140` for Floor Drop Cm is about standing eye height. If furniture appears above or below the Preview floor, change this number. It is only used when World Query has not returned a surface.

---

## 10. Add ReRoomSurfacePlacement

1. With `RE:ROOM` still selected, **Add Component > ReRoomSurfacePlacement**.

| Inspector field | Set it to | Required |
|---|---|---|
| Experience | The `RE:ROOM` object (choose `ReRoomExperience` if Lens Studio asks which component) | Yes |
| Filter Enabled | On | Yes. Smooths World Query hits |
| Enable Logs | On | Yes while you are setting up |

This component arms World Query only after you press **P** or the **Aim** button, so a pinch on a menu button does not also drop a sofa.

---

## 11. Add ReRoomUiMenu

1. **Add Component > ReRoomUiMenu**.

| Inspector field | Set it to | Required |
|---|---|---|
| Experience | The `RE:ROOM` object, same as the step above | Yes |
| Camera | The scene camera | Yes |
| Font | Your font, or empty | Optional |
| Menu Distance Cm | `70` | Yes. Keep this near the card distance |
| Menu Vertical Cm | `-28` | Yes. Negative moves the buttons down, clear of the card |
| Enable Logs | On | Yes while you are setting up |

The buttons call the same methods as the keys. If a button’s label is hard to read against the UI Kit color, use the keys. The instruction card lists them.

---

## 12. Save

Choose **File > Save**.

If you change a script later, wait for TypeScript Status, then press **Reset** in the Preview toolbar (the circular arrow) so the Lens starts clean.

---

## 13. What the first Preview is meant to show

Press **Reset** in the Preview toolbar.

You should see a charcoal card in front of the camera with the RE:ROOM welcome, and the Logger should contain:

```text
RE:ROOM: Ready. Press 1 Refresh, 2 Reimagine, or 3 Elevate.
```

Click inside the Preview panel before you use the keyboard. Keys go to whichever panel is focused.

| Key | What it should do |
|---|---|
| 1 | Refresh. Rug, cushion, throw, floor lamp, and a wall panel, gathered in front of you |
| 2 | Reimagine. Rug, sofa, coffee table, accent chair, vessel, and a banded wall |
| 3 | Elevate. Rug, ivory sofa, dark table, side table, statement lamp, charcoal or brass wall |
| Left / Right | Select the previous or next piece. The card names it |
| Up / Down | Move the selected piece forward or back |
| A / D | Move it left or right |
| I / K | Raise or lower it |
| Q / E | Rotate it in 15 degree steps |
| Z / X | Scale it down or up |
| Space | Put the selected piece on the assumed floor in front of the camera |
| G | Gather the whole set in front of the camera again |
| W | Next wall swatch for the current mode |
| L | Next lighting mood: Off, Warm, Soft, Accent |
| B | Hide every virtual piece (Before), then show them again (After) |
| M | Open and close the makeover summary |
| N | Duplicate the selected furniture piece |
| Backspace | Remove the last duplicate |
| R | Reset positions and remove duplicates |
| P | Arm surface placement. Point at the room, then pinch (mouse click in Preview). Press P again to cancel |

The three modes use warm ivory, charcoal, soft sage, and earthy clay, terracotta, wood, indigo, and brass. Refresh is the small set. Reimagine is the busier seating set with horizontal wall bands. Elevate is the larger ivory sofa and darker finish. The bands are original box geometry, not a copied textile.

Pinch and drag, after Interaction Kit is in the scene:

- In Preview, the mouse stands in for a hand. Click a piece and drag to move it. **Enable Instant Drag** is turned on by the script so the drag can start immediately.
- Rotate and scale in InteractableManipulation are two-hand gestures on device. A single Preview mouse will not do that. Use Q, E, Z, and X in Preview.
- Surface placement: press P, aim at a floor or a wall, then click. A small sage marker is the hit point. A floor-like normal places the selected furniture. A wall-like normal moves the wall panel. If the Logger says there is no surface, move the Preview camera closer to the floor mesh, or press Space.

World Query depth updates at about 5 Hz and only while placement is armed. It is for a still room. It does not reconstruct the room, and this project does not turn on the experimental surface-classification option.

The summary’s affordability line is a relative label (lowest, middle, highest of the three modes) plus a sentence about the kind of spend. It is not a price and not a shopping quote.

---

## 14. Test in Preview

Run this once and write the result in `docs/TESTING.md`. Do not mark a test passed until you have seen it.

1. Reset Preview. Confirm the welcome card and the Logger line from the previous section. If the Lens stops immediately, return to [Create a SPECS project](#2-create-a-specs-project) and check SPECS 27 plus Device Tracking.
2. Press 1, then 2, then 3. Each press should hide the previous set and show the next one, and the wall color should change with the mode.
3. On Reimagine, press Left and Right until the card says `Selected: Coffee table`. Press Up a few times and confirm the table moves.
4. Press Q and E and confirm the table yaws. Press Z and X and confirm it scales.
5. Press W three times and confirm the wall finish changes, including the banded swatch.
6. Press L four times and confirm the card cycles Off, Warm, Soft, and Accent. The lamp shade should change color. The real camera image should not get brighter.
7. Press B. The furniture, wall, and lamps should disappear and the room image should remain. Press B again. They should return.
8. Press M. The card should list the mode, the piece names, the wall, the light, and the illustrative affordability line. Press M to close it.
9. Press N, then Backspace. A copy should appear, then the copy should disappear.
10. Press P, aim at the Preview floor, and click. Either the selected piece moves to the marker, or the Logger explains that no surface was found. Then press Space and confirm the piece still moves in front of you.
11. Pinch or click **Compare**, **Wall**, **Light**, and one mode button if the menu is visible. Each should match the key with the same job.

Record anything that fails, using the bug template already in `docs/TESTING.md`.

---

## 15. Record a demo

Record the Preview window on the computer. This repository does not contain a recording.

- Windows: Xbox Game Bar (`Win+Alt+R`) or another screen recorder.
- macOS: `Shift+Command+5`.

A useful take, kept under three minutes:

1. Show the welcome card.
2. Press 2 and look around the Reimagine set.
3. Move and rotate one piece.
4. Change the wall and the light.
5. Press B to compare before and after.
6. Press M and read the summary line that says the affordability text is not a quote.

Upload the video yourself (the hackathon notes in `docs/TESTING.md` ask for a public YouTube link under three minutes) and put that link in the README Demonstration section. Do not describe the video as an on-device Spectacles capture unless you actually recorded on Spectacles.

---

## 16. Replace the boxes with real models

Leave **Build Placeholders** on until the colored boxes look right. Then, for any mode you want to art-direct:

1. Stop Preview.
2. Under `RE:ROOM`, create an empty object named `VirtualContent` if you want to own the hierarchy yourself. Assign it to **Virtual Content Root**.
3. Create empty children `Refresh`, `Reimagine`, and `Elevate`. Assign them to **Refresh Root**, **Reimagine Root**, and **Elevate Root**.
4. Import a model (**Add > Import Asset**, or drag an FBX or GLB into the Asset Browser) or import a free item from the Asset Library. Search for simple furniture. Check that item’s licence before you import it.
5. Parent each model as a **direct child** of the mode object. Keep the Render Mesh on that same object, not on an empty parent, so the grab box can fit the mesh.
6. Name lamps with the word `lamp` or `light` so the script adds a point light. Names containing cushion, rug, vase, vessel, decor, or art are treated as decoration. Other names are treated as furniture.
7. If a mode object has any child when Preview starts, the script uses those children and does **not** build boxes for that mode. Other empty modes still get boxes while **Build Placeholders** is on.
8. Scale the imported model in the Inspector until it looks right in centimeters. A sofa near 180 cm wide is a reasonable check.
9. Record the model in `docs/ASSETS_AND_CREDITS.md` before you treat it as part of the project. This repository does not include any downloaded model, texture, or audio file.

Suggested first replacements, once you have found licensed files: a sofa, a coffee table, and an accent chair. Those three cover the MVP furniture set. The script does not require those names.

To use your own wall object, assign it to **Wall Root**. Swatches recolor the first Render Mesh Visual they find on it, and they only show the stripe bars on the generated panel.

---

## 17. If something goes wrong

| What you see | What to check |
|---|---|
| The Lens stops as soon as Preview starts | Preview device is SPECS 27. The camera has Device Tracking set to World. There is exactly one InteractionKit prefab |
| TypeScript cannot find `InteractionKit.lspkg` or `UIKit.lspkg` | Import that package from the Asset Library and wait for compilation. Do not switch the imports to the old SIK paths |
| `ReRoomExperience` is not in Add Component | The `.ts` files are not under Assets, or compilation failed. Read TypeScript Status |
| The Logger says to assign the Camera | The Camera input on `ReRoomExperience` is empty |
| The card appears and the Logger works, but there is no furniture | Placeholder Material is empty, or Build Placeholders is off and the mode objects are empty |
| Text is missing but the Logger shows `RE:ROOM` lines | Assign a Font. The logic is running |
| Furniture appears behind you or at the origin | Press G, or press the mode key again after moving the Preview camera. Lower or raise Floor Drop Cm if the set floats or sinks |
| P does nothing | Click the Preview first. Press P and wait until the card says surface place is armed, then click a floor or wall. If the Logger says there is no surface, press Space instead |
| A piece will not drag | InteractionKit prefab is in the scene. Preview device is SPECS. Click the piece itself. Rotate and scale in Preview are Q, E, Z, and X |
| Buttons and a pinch also move furniture | Press P so surface placement is not armed. Placement only runs while it is armed |
| Wall swatches do nothing | You are on a mode (press 1, 2, or 3). A custom Wall Root with no Render Mesh Visual cannot be recolored |
| The room image does not change brightness when you press L | That is expected. The mood is a virtual light and a lamp-shade color |

---

## 18. What this drop deliberately does not do

- It does not include a `.esproj` or any other Lens Studio binary.
- It does not claim a Preview run or a Spectacles run. Those are still yours to do.
- It does not persist the layout after the Lens stops.
- It does not reconstruct or segment the room. Floor versus wall uses the hit normal only.
- It does not light the real room.
- It does not include voice commands.
- It does not ship a second room. The living room is the only room in this drop.
- It does not include prices. The summary says the affordability line is illustrative.

When a step above works on your machine, record it in `docs/TESTING.md` and `docs/DEVELOPMENT_LOG.md`. Leave the status as untested until you have seen it.
