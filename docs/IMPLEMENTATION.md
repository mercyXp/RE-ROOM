# Implementation Guide

## 1. Introduction

This document describes the planned implementation of **RE:ROOM**, an augmented reality interior design experience developed for Snap SPECS using Lens Studio.

It explains how the main features will be organised and implemented, including the scene structure, 3D assets, furniture placement, room transformations, user interactions and application states.

The implementation will prioritise a functional, demonstrable MVP that can be tested using Lens Studio Preview without requiring physical SPECS glasses.

Implementation details may be adjusted according to the capabilities and APIs available in the selected Lens Studio version.

---

## Current source drop (5 December 2026)

The first scripts are in the repository. They have not been opened in Lens Studio and have not been run in Preview or on Spectacles. There is no Lens Studio project file in the repo. [LENS_STUDIO_SETUP.md](LENS_STUDIO_SETUP.md) is the numbered guide for creating that project.

The scripts target Lens Studio 5.25 or newer and the current package names:

| Package | Import prefix | Notes |
|---|---|---|
| Interaction Kit 4.0 | `InteractionKit.lspkg` | Current name of the Spectacles Interaction Kit. Entry point is `IK`, not `SIK` |
| UI Kit 4.0 | `UIKit.lspkg` | Current name of the Spectacles UI Kit. Buttons use `Button`, not `RectangleButton` |
| World Query | `LensStudio:WorldQueryModule` | Hit-test session for surface placement. Floor versus wall uses the hit normal |

### Files

| File | Role |
|---|---|
| `Lens/Assets/Scripts/ReRoomPalette.ts` | Mode copy, palette, placeholder sizes, wall swatches, relative affordability text. Not a component |
| `Lens/Assets/Scripts/ReRoomMeshFactory.ts` | Builds and tints the box meshes. Not a component |
| `Lens/Assets/Scripts/ReRoomExperience.ts` | Welcome card, mode swap, wall swatches, lighting mood, before/after, summary, and the Preview keyboard |
| `Lens/Assets/Scripts/ReRoomSurfacePlacement.ts` | World Query placement when armed, plus Interactable and InteractableManipulation on each piece |
| `Lens/Assets/Scripts/ReRoomUiMenu.ts` | UI Kit buttons that call the same methods as the keyboard |

### What the scripts do

- **Welcome.** A world-space text card parented to the camera. Pressing 1, 2, or 3 leaves the welcome and selects a mode. There is no separate room picker. The only room is the living room.
- **Modes.** Refresh, Reimagine, and Elevate each have a root. Selecting a mode enables that root, hides the other two, resets that mode’s layout, and gathers the set in front of the camera. Empty roots get colored boxes. A root that already has children uses those children instead.
- **Wall.** One shared panel. Each mode has its own swatches, including simple horizontal bands built from boxes. A sideways surface hit moves the panel. This is not wall segmentation.
- **Placement.** Space, or the Place button, puts the selected piece on an assumed floor in front of the camera (eye height minus Floor Drop Cm). P, or the Aim button, arms one World Query pinch. The arm ignores the pinch that pressed Aim.
- **Manipulation.** Each piece gets a static box collider, an Interactable (direct and indirect, instant drag), and InteractableManipulation (translate, rotate, scale). Preview rotate and scale are the Q, E, Z, and X keys, because two-hand rotate and scale need two hands.
- **Lighting.** A point light and the lamp shades cycle Off, Warm, Soft, and Accent. Unlit placeholder materials do not show shading, so the shade color carries the mood. This does not light the physical room.
- **Before/after.** Hides the virtual-content root. The real camera image remains. The instruction card stays.
- **Summary.** Lists the mode, piece names, wall swatch, light mood, and a relative affordability line that says it is not a quote. No currency amounts are shown.

### What is still manual

Creating the SPECS project, importing the two packages, adding the InteractionKit prefab, creating the Unlit material, assigning the Camera and Experience inputs, Preview testing, licensed 3D models, and the demo recording. Details and every script input are in [LENS_STUDIO_SETUP.md](LENS_STUDIO_SETUP.md).

The sections below are the original implementation plan. Where they disagree with this section, this section describes the code that is actually in the repository.

---

## 2. Implementation Objectives

The implementation aims to:

- Build a working AR interior design experience for SPECS.
- Allow users to select between Refresh, Reimagine and Elevate.
- Provide a living-room-focused design experience.
- Display virtual furniture and decorative objects in the user's surroundings.
- Allow users to place and reposition virtual objects.
- Demonstrate wall transformation concepts.
- Provide a before-and-after comparison.
- Support testing through Lens Studio Preview.
- Maintain an organised and manageable project structure.

---

## 3. Development Environment

The project will be developed using the following tools and resources:

| Tool | Purpose |
|---|---|
| Lens Studio | Building and testing the AR experience |
| SPECS Base Template | Starting point for the SPECS project |
| CLAD | AI-assisted development workflow |
| Lens Studio MCP | Allowing the coding agent to interact with Lens Studio |
| Devpost Learn skill pack | Planning and documentation |
| Node.js | Supporting required development tooling |
| Git and GitHub | Version control and project hosting |
| 3D assets | Virtual furniture and decorations |
| Lens Studio Preview | Testing without physical glasses |

The exact scripting language, APIs and input capabilities will follow the selected Lens Studio project configuration.

---

## 4. Project Structure

The implementation should maintain a clear separation between project assets, scripts and documentation.

The following is a proposed organisational structure. Actual Lens Studio-generated folders and files should be preserved.

The scripts that exist today live at `Lens/Assets/Scripts/`, which is the folder to copy into a Lens Studio project. The tree below remains the original proposed layout.

```text
RE:ROOM/
│
├── Lens/
│   └── Assets/
│       └── Scripts/          (actual TypeScript for this drop)
│
├── Assets/
│   ├── Models/
│   │   ├── Furniture/
│   │   ├── Decorations/
│   │   └── Lighting/
│   │
│   ├── Materials/
│   │   ├── WallMaterials/
│   │   └── ObjectMaterials/
│   │
│   ├── Textures/
│   │
│   ├── Prefabs/
│   │   ├── Furniture/
│   │   ├── Decorations/
│   │   └── Environment/
│   │
│   └── UI/
│
├── Scripts/
│   ├── App/
│   ├── Interaction/
│   ├── Placement/
│   ├── Transformations/
│   └── UI/
│
├── Scenes/
│
├── docs/
│   ├── PROJECT_OVERVIEW.md
│   ├── FEATURES.md
│   ├── AR_DESIGN.md
│   ├── TECHNICAL_OVERVIEW.md
│   ├── IMPLEMENTATION.md
│   ├── TESTING.md
│   ├── DEVELOPMENT_LOG.md
│   ├── ASSETS_AND_CREDITS.md
│   ├── LESSONS_LEARNED.md
│   └── CHANGELOG.md
│
├── devpost/
│
└── README.md
```

This structure is a guide rather than a requirement to create folders that conflict with Lens Studio's native project organisation.

---

## 5. Scene Organisation

The main scene will contain the elements needed to run the RE:ROOM experience.

### 5.1 Main Scene Components

The scene should organise the following components:

| Component | Responsibility |
|---|---|
| Experience Root | Holds the main experience objects |
| Camera | Provides the user's AR view |
| Environment | Holds spatial and environmental elements |
| Interface | Displays menus and interaction prompts |
| Furniture Assets | Contains virtual furniture |
| Decoration Assets | Contains decorative objects |
| Transformation System | Manages selected design modes |
| Interaction System | Handles user input |
| Placement System | Manages virtual object placement |

The actual scene hierarchy should follow the conventions of the SPECS Base Template.

### 5.2 Scene Design Principles

- Keep scene objects organised and clearly named.
- Avoid unnecessary objects and duplicate assets.
- Separate interface elements from world-placed content.
- Keep reusable assets organised.
- Make it easy to enable and disable design elements.
- Optimise the scene for the SPECS target platform.

---

## 6. Application State Management

RE:ROOM will use application states to control the user's journey.

### 6.1 Proposed States

| State | Description |
|---|---|
| Welcome | Introduces the RE:ROOM experience |
| Room Selection | Allows the user to select a room type |
| Mode Selection | Allows the user to choose a design mode |
| Active Design | Displays the selected design experience |
| Object Placement | Allows furniture to be positioned |
| Before/After | Compares the original and transformed view |
| Makeover Summary | Presents the selected design elements |

### 6.2 State Transitions

The expected user journey is:

```text
WELCOME
   |
   v
ROOM SELECTION
   |
   v
MODE SELECTION
   |
   v
ACTIVE DESIGN
   |
   v
OBJECT PLACEMENT
   |
   v
BEFORE / AFTER
   |
   v
MAKEOVER SUMMARY
```

Users should be able to return to previous selections where practical.

### 6.3 State Management Requirements

- Only the relevant interface should be visible at a given stage.
- Selecting a new mode should update the active design.
- Returning to a previous stage should not unnecessarily reset the experience.
- The selected furniture and design mode should remain consistent during the session.
- Before-and-after comparison should switch between clearly defined scene states.

The final implementation may use Lens Studio's supported scripting and scene-management mechanisms.

---

## 7. Welcome and Navigation Implementation

The welcome experience introduces the purpose of RE:ROOM.

### Implementation Steps

1. Create a simple welcome interface.
2. Display the RE:ROOM name and tagline.
3. Provide a clear start action.
4. Transition to room selection.
5. Display short instructions explaining how to interact with the experience.

The interface should remain minimal so it does not distract from the real environment.

---

## 8. Room Selection Implementation

The MVP will initially focus on the living room.

### Implementation Steps

1. Create a room-selection interface.
2. Display the available room type.
3. Allow the user to select the living room.
4. Load or activate the living-room design experience.
5. Provide a clear transition to design-mode selection.

Additional room types may be introduced in future versions.

---

## 9. Design Mode Implementation

RE:ROOM will provide three design modes.

### 9.1 Refresh

**Purpose:** Introduce affordable, smaller changes.

Potential elements include:

- Wall-colour previews.
- Decorative wall art.
- Curtains and cushion concepts.
- Small lighting changes.
- Simple decorative accessories.

**Implementation approach:**

1. Create a collection of Refresh assets.
2. Assign assets to the Refresh mode.
3. Activate the relevant objects when Refresh is selected.
4. Provide options for previewing individual changes.
5. Allow users to return to the mode-selection interface.

### 9.2 Reimagine

**Purpose:** Introduce a different design identity.

Potential elements include:

- Furniture arrangements.
- Modern African-inspired decorative objects.
- Minimalist furniture concepts.
- Alternative wall finishes.
- Coordinated interior styling.

**Implementation approach:**

1. Create a Reimagine asset collection.
2. Prepare suitable furniture and decorative models.
3. Define the available design combinations.
4. Activate the selected combination.
5. Allow individual objects to be repositioned where supported.

### 9.3 Elevate

**Purpose:** Demonstrate a sophisticated, luxury-inspired finish.

Potential elements include:

- More refined furniture models.
- Decorative statement pieces.
- Layered lighting concepts.
- Premium-looking materials.
- Coordinated interior accessories.

**Implementation approach:**

1. Create an Elevate asset collection.
2. Prepare suitable furniture and material variations.
3. Group related design elements.
4. Activate the selected combination.
5. Allow users to compare the elevated design with their original surroundings.

The three modes should be visually distinct while maintaining a consistent RE:ROOM identity.

---

## 10. Furniture Asset Implementation

Furniture is one of the main interactive components of RE:ROOM.

### 10.1 MVP Furniture Assets

At least three furniture objects should be prepared for the MVP.

Examples include:

- Sofa.
- Coffee table.
- Accent chair.

Additional objects may include:

- Side table.
- Television stand.
- Bookshelf.
- Decorative cabinet.

The final selection should reflect the available assets and the living-room demonstration environment.

### 10.2 Asset Preparation

Each model should be:

- Properly scaled.
- Correctly oriented.
- Optimised for real-time rendering.
- Assigned suitable materials.
- Given a clear and consistent name.
- Tested inside Lens Studio.

### 10.3 Asset Organisation

Furniture assets should be organised into reusable prefabs or equivalent scene objects where supported.

Example naming convention:

```text
Furniture_Sofa
Furniture_CoffeeTable
Furniture_AccentChair
Furniture_SideTable
```

### 10.4 Asset Activation

When a user selects a furniture item:

1. Identify the selected asset.
2. Activate or instantiate the corresponding object.
3. Place it in the supported AR placement area.
4. Allow the user to reposition it if interaction support is available.
5. Provide a way to remove or replace the object.

---

## 11. Object Placement and Manipulation

Object placement is central to the AR experience.

### 11.1 Placement Approach

The placement system should use the spatial capabilities supported by the selected Lens Studio version.

Where available, World Query or depth-related capabilities may assist with discovering suitable surfaces or placement positions.

The implementation should not assume that the system automatically understands every wall, floor or furniture surface in a room.

If automatic surface detection is unavailable or unreliable, a controlled placement approach should be used.

### 11.2 Placement Workflow

1. User selects a furniture object.
2. The system prepares the object for placement.
3. A placement preview or suitable placement indicator is displayed, if supported.
4. The user selects a position.
5. The object is placed in the AR scene.
6. The user can reposition or replace the object using supported interactions.

### 11.3 Object Manipulation

Where supported, users should be able to:

- Select an object.
- Move it to a different position.
- Rotate it.
- Remove it.
- Replace it with another object.

The MVP should prioritise reliable placement and repositioning over complex manipulation features.

### 11.4 Placement Constraints

- Objects should have realistic proportions.
- Objects should not obscure important parts of the real environment unnecessarily.
- Placement should be tested at different distances.
- The experience should provide understandable feedback.
- Unsupported interactions should not be presented as working features.

---

## 12. Wall Transformation Implementation

Wall transformation is an important part of RE:ROOM's design experience.

### 12.1 Intended Experience

Users should be able to preview different wall finishes and decorative treatments in their surroundings.

Examples include:

- Neutral wall colours.
- Warm earthy tones.
- Modern African-inspired patterns.
- Decorative wall art.
- Minimalist wall treatments.

### 12.2 Implementation Approach

The implementation should use the most reliable wall-preview method supported by Lens Studio.

Possible approaches include:

**Approach A: Supported Surface Detection**

If suitable spatial surface detection is available:

1. Identify a suitable wall surface.
2. Determine an appropriate placement position.
3. Display the selected wall material or decorative element.
4. Allow the user to switch between available finishes.

**Approach B: Manually Positioned Surface Panel**

If reliable wall detection is unavailable:

1. Provide a controlled wall-preview panel.
2. Allow the user to position or align the panel against a visible wall.
3. Apply the selected material to the panel.
4. Allow the user to switch between finishes.
5. Provide a reset option.

The second approach is an acceptable MVP alternative.

### 12.3 Wall Transformation Limitations

The project should not claim complete automatic wall segmentation or perfect replacement of existing wall surfaces unless these capabilities are successfully implemented and tested.

The goal is to demonstrate a convincing wall-design preview.

---

## 13. Decoration and Accessories

Decorative elements help users understand how small changes can improve a space.

Potential assets include:

- Wall art.
- Decorative objects.
- Cushions.
- Small furniture accessories.
- Tabletop decorations.

### Implementation Steps

1. Prepare lightweight decorative assets.
2. Organise them by design mode.
3. Make selected objects available through the interface.
4. Allow placement where supported.
5. Provide an option to remove or replace decorations.

The design should remain practical for a small living-room environment.

---

## 14. Lighting Concepts

Lighting will contribute to the visual identity of the three design modes.

Potential lighting concepts include:

- Warm ambient lighting.
- Soft accent lighting.
- Decorative lamp models.
- Modern statement-light fixtures.

### Implementation Approach

Lighting can be represented through suitable virtual lighting assets, materials and visual effects supported by Lens Studio.

The implementation should distinguish between:

- A virtual lamp model.
- A virtual light source.
- A visual representation of a lighting concept.

A virtual light source does not necessarily change the actual illumination of the physical room.

The feature should therefore be presented as an AR lighting preview rather than a guaranteed real-world lighting simulation.

---

## 15. Before-and-After Comparison

The comparison feature allows users to see the difference between the original surroundings and their selected design.

### Implementation Approach

The MVP should use two clearly defined visual states.

**Before State**
- Original room view.
- RE:ROOM furniture and decoration previews hidden.
- Original wall appearance visible.

**After State**
- Selected furniture visible.
- Selected decorations visible.
- Selected wall preview visible.
- Selected design mode represented.

### Implementation Steps

1. Define the original scene state.
2. Define the transformed scene state.
3. Group the relevant virtual objects.
4. Provide a clear comparison control.
5. Switch between the two states.
6. Ensure the original environment remains visible.

The comparison should not depend on generating a photograph of the room unless that capability is separately implemented.

---

## 16. Makeover Summary

The makeover summary provides a simple overview of the user's selected design.

It may display:

- Selected design mode.
- Selected furniture.
- Selected decorations.
- Selected wall finish.
- Selected lighting concept.

Where reliable pricing information is available, the experience may also present indicative affordability information.

The MVP should avoid presenting invented prices or claiming that it provides accurate shopping estimates.

### Implementation Steps

1. Collect the user's active design selections.
2. Organise the selected items.
3. Display a simple summary.
4. Provide an option to return to the design experience.

---

## 17. Interaction Implementation

RE:ROOM is intended to provide an eyes-up and hands-free experience where possible.

### Preferred Interaction Methods

| Interaction | Intended use |
|---|---|
| Hand interaction | Selecting and manipulating virtual objects |
| Gaze or focus | Identifying interface elements |
| Voice | Optional commands, only if successfully supported |
| Preview controls | Mouse and keyboard testing on a computer |

### Implementation Principles

- Prioritise simple and understandable interactions.
- Provide feedback when an action is recognised.
- Avoid unnecessary interface complexity.
- Keep important content visible.
- Use supported SPECS interaction capabilities.
- Provide practical preview controls for development and testing.

The final interaction method must be verified in Lens Studio Preview.

---

## 18. Spatial Anchoring and Persistence

Where supported, Spatial Anchors may be used to help maintain the position of virtual objects within the AR environment.

However, persistent placement should not be assumed to work automatically across sessions or in every preview environment.

For the MVP:

- Prioritise stable placement during the active experience.
- Test anchor behaviour in the available development environment.
- Avoid promising persistent room layouts unless verified.
- Provide a reset mechanism if placement becomes unstable.

---

## 19. Performance Optimisation

The experience should be designed for real-time AR performance.

### Optimisation Strategies

- Use appropriately sized 3D models.
- Reduce unnecessary polygons.
- Compress textures where appropriate.
- Avoid loading too many assets simultaneously.
- Reuse materials where possible.
- Limit unnecessary visual effects.
- Keep scripts and scene objects organised.
- Test the experience regularly in Lens Studio Preview.

Performance should be evaluated using the tools and profiling capabilities available in the selected Lens Studio version.

---

## 20. Error Handling and User Feedback

The experience should provide clear feedback when an interaction cannot be completed.

Examples include:

| Situation | Expected response |
|---|---|
| No object selected | Prompt the user to select furniture |
| Placement unsuccessful | Ask the user to try another position |
| Unsupported surface | Provide an alternative placement method |
| Asset unavailable | Prevent the unavailable item from being selected |
| Invalid interaction | Maintain the current experience state |
| Reset requested | Return to the defined starting state |

The user should not be left uncertain about whether an action was successful.

---

## 21. Testing During Implementation

Each feature should be tested as it is developed.

| Feature | What to verify |
|---|---|
| Welcome | Start action works |
| Room selection | Living-room selection works |
| Design modes | Each mode activates the correct content |
| Furniture | Models load and display correctly |
| Placement | Objects can be positioned reliably |
| Manipulation | Supported interactions work |
| Wall preview | Wall treatments display as intended |
| Decorations | Selected assets appear correctly |
| Lighting | Lighting concepts display correctly |
| Before/after | Scene states switch correctly |
| Summary | Selected design elements are displayed |
| Performance | Experience remains responsive |

Testing details and results should be recorded in `TESTING.md` and `DEVELOPMENT_LOG.md`.

---

## 22. MVP Implementation Priority

The following implementation order is recommended.

| Priority | Feature | Target |
|---|---|---|
| 1 | SPECS Base Template setup | Working project |
| 2 | Welcome experience | Functional |
| 3 | Room selection | Living room |
| 4 | Design mode selection | Three modes |
| 5 | Furniture assets | At least three objects |
| 6 | Object placement | Functional basic placement |
| 7 | Wall transformation | Working preview approach |
| 8 | Decorations | Basic selection and placement |
| 9 | Before-and-after | Functional comparison |
| 10 | Makeover summary | Basic summary |
| 11 | Testing and optimisation | Preview-tested experience |

The priority is to deliver a complete and reliable experience rather than many unfinished features.

---

## 23. Known Implementation Limitations

The following limitations should be considered during development:

- Physical SPECS glasses are not available for development testing.
- Lens Studio Preview may not reproduce every behaviour of physical glasses.
- Automatic room reconstruction is not assumed.
- Reliable wall segmentation is not guaranteed.
- Object placement depends on the supported spatial capabilities.
- Spatial anchor persistence must be tested.
- Voice interaction is optional and depends on verified support.
- Virtual lighting does not guarantee changes to real-world illumination.
- Performance depends on the selected assets and project configuration.

These limitations should be communicated honestly in the final project presentation.

---

## 24. Implementation Completion Criteria

The MVP implementation will be considered ready for demonstration when:

- The project opens successfully in Lens Studio.
- The experience runs in Lens Studio Preview.
- The user can start the RE:ROOM experience.
- The user can select the living room.
- The user can choose Refresh, Reimagine or Elevate.
- At least three furniture objects are available.
- The user can place and reposition objects using the implemented interaction method.
- A wall transformation preview is demonstrated.
- The before-and-after comparison works.
- A basic makeover summary is displayed.
- The experience has been tested and documented.
- The demonstration video shows the working experience.

Only features that have actually been implemented and tested should be marked as complete.

---

## 25. Conclusion

The RE:ROOM implementation is designed around a practical, achievable AR interior design experience.

By combining virtual furniture, wall-design previews, decorations and accessible design modes, the project aims to help users imagine how their existing spaces could look with thoughtful improvements.

The implementation prioritises reliable AR interactions, clear user experiences, realistic technical expectations and a working MVP that can be demonstrated through Lens Studio Preview.

**RE:ROOM — See the beauty your space could become.**