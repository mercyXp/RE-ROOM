# RE:ROOM — Technical Overview

> **See the beauty your space could become.**

## 1. Introduction

This document describes the technical architecture, development tools, implementation approach and technical considerations for RE:ROOM.

RE:ROOM is an augmented reality interior design experience developed for Snap SPECS using Lens Studio.

The project aims to combine spatial computing, virtual 3D objects, interactive design modes and world-aware content to help users visualise potential interior transformations within their actual surroundings.

Development follows the Learn AR with SPECS hackathon workflow, using an AI coding agent, Snap's CLAD framework and the Lens Studio MCP.

---

## 2. Project Technology Stack

The project uses the following technologies and development tools.

| Technology | Purpose |
|---|---|
| Snap Lens Studio | Primary AR development environment |
| Snap SPECS | Target AR glasses platform |
| Devpost Learn Skill Pack | Planning and design brief generation |
| AI Coding Agent | Assists with project implementation |
| CLAD | Agentic development workflow for Lens Studio |
| Lens Studio MCP | Enables the coding agent to interact with Lens Studio |
| LEAF | Testing workflow, where supported and used |
| JavaScript / TypeScript | Scripting, depending on project support and implementation |
| 3D Models | Virtual furniture and interior design elements |
| Materials and Textures | Visual appearance of virtual objects |

Actual dependencies and versions should be documented as implementation progresses.

---

## 3. Development Environment

### 3.1 Operating System

Development environment:

- Windows 11.
- A computer capable of running Lens Studio.
- Internet access for installing tools and accessing development resources.

### 3.2 Required Software

The development environment requires:

- Lens Studio.
- Node.js.
- Git.
- An AI coding agent that supports skills.
- Devpost Learn skill pack.
- CLAD plugin.
- Lens Studio MCP.

### 3.3 Development Without Physical SPECS Glasses

RE:ROOM is developed and tested using Lens Studio Preview.

Physical SPECS glasses are not required for the hackathon submission.

The preview environment allows development and demonstration of the experience on a computer, although some physical glasses capabilities may behave differently.

---

## 4. Development Architecture

RE:ROOM follows an AR application architecture with several conceptual layers.

### 4.1 Experience Layer

Responsible for the overall user experience.

Components include:

- Welcome experience.
- Design mode selection.
- Refresh mode.
- Reimagine mode.
- Elevate mode.
- Before-and-after comparison.
- Makeover summary.

### 4.2 Interaction Layer

Responsible for user input and interaction.

Potential responsibilities include:

- Mode selection.
- Object selection.
- Object placement.
- Object repositioning.
- Navigation.
- Comparison controls.

Interactions should use the input capabilities supported by the SPECS development environment.

### 4.3 Spatial Layer

Responsible for positioning virtual content in relation to the physical environment.

Potential responsibilities include:

- Surface discovery.
- Floor-level placement.
- Wall-oriented placement.
- Spatial positioning.
- Object alignment.
- Anchoring where supported.

Spatial capabilities must be implemented using APIs and systems verified in the installed Lens Studio version.

### 4.4 Content Layer

Responsible for virtual interior design assets.

Content includes:

- Furniture models.
- Decorations.
- Wall treatment assets.
- Materials.
- Textures.
- Lighting concepts.

### 4.5 Presentation Layer

Responsible for the visual appearance of the experience.

Components include:

- Typography.
- Interface elements.
- Colour palette.
- Visual feedback.
- Design mode presentation.
- Instructions and prompts.

---

## 5. Conceptual Architecture Diagram

The following diagram illustrates the intended relationship between the major components.

```mermaid
flowchart TD
    A[User wearing or previewing SPECS] --> B[RE:ROOM Lens]
    B --> C[Experience Layer]
    C --> D[Design Mode Selection]
    D --> E[Refresh]
    D --> F[Reimagine]
    D --> G[Elevate]

    E --> H[Interior Design Content]
    F --> H
    G --> H

    H --> I[3D Furniture and Decorations]
    H --> J[Wall Treatments and Materials]
    H --> K[Lighting Concepts]

    C --> L[Interaction Layer]
    L --> M[Selection and Placement]
    L --> N[Object Manipulation]
    L --> O[Before and After]

    M --> P[Spatial Layer]
    N --> P
    P --> Q[Physical Environment]
```

This is a conceptual architecture, not a claim that every component has already been implemented.

---

## 6. AI-Assisted Development Workflow

RE:ROOM follows the development process specified by the Learn AR with SPECS hackathon.

### 6.1 Devpost Learn Skill Pack

The skill pack guides the initial planning process.

Its purpose is to:

- Interview the developer about the project idea.
- Explore the intended AR experience.
- Evaluate the concept against AR design principles.
- Generate a design brief.
- Produce planning documentation.

The generated planning documents are maintained in the root-level `devpost/` folder.

### 6.2 AI Coding Agent

The AI coding agent assists with the development of the Lens.

Its responsibilities include:

- Understanding the design brief.
- Creating and modifying project components.
- Implementing interactions.
- Integrating assets.
- Working with Lens Studio through the development tools.
- Helping diagnose implementation issues.

### 6.3 CLAD

CLAD is Snap's Closed Loop Agentic Development framework.

It provides the agentic development workflow used to build and refine Lens Studio experiences.

The coding agent uses the CLAD workflow to implement the project and work through development feedback.

### 6.4 Lens Studio MCP

The Lens Studio MCP provides the connection between the coding agent and Lens Studio.

It allows the agent to interact with the supported Lens Studio development environment.

### 6.5 LEAF Testing

LEAF is part of the hackathon's testing resources.

Where supported and configured, it can be incorporated into the testing workflow to help validate the experience.

Specific testing capabilities and results should be documented after they have been used.

---

## 7. RE:ROOM Feature Architecture

### 7.1 Welcome Experience

Responsible for introducing the application and allowing users to enter the experience.

### 7.2 Design Mode Manager

Responsible for managing the selected transformation mode:

- Refresh.
- Reimagine.
- Elevate.

The selected mode determines which design direction and associated content are presented.

### 7.3 Interior Content Manager

Responsible for organising and presenting available design assets.

Content categories include:

- Furniture.
- Decorations.
- Wall treatments.
- Materials.
- Lighting concepts.

### 7.4 Object Placement System

Responsible for introducing virtual furniture and decorations into the environment.

Expected responsibilities:

- Object selection.
- Placement guidance.
- Positioning.
- Repositioning where supported.
- Object visibility management.

### 7.5 Wall Treatment System

Responsible for presenting virtual wall finishes and decorative treatments.

The initial approach may use manually positioned virtual panels or supported surface placement.

### 7.6 Comparison System

Responsible for switching between original and transformed scene states.

The initial implementation may use visibility controls or separate scene configurations.

### 7.7 Makeover Summary

Responsible for presenting a summary of the user's selected design direction and elements.

---

## 8. 3D Asset Management

Virtual furniture and interior elements are central to RE:ROOM.

### Asset Categories

| Category | Examples |
|---|---|
| Furniture | Sofas, chairs, coffee tables |
| Decorations | Vases, artwork, accessories |
| Wall Treatments | Panels, patterns, finishes |
| Materials | Wood, fabric, stone-inspired surfaces |
| Textures | Decorative patterns and surface details |
| Lighting | Virtual fixtures and visual lighting elements |

### Asset Requirements

Assets should:

- Have appropriate real-world dimensions.
- Use suitable polygon counts.
- Have optimised textures.
- Be compatible with the Lens Studio project.
- Maintain visual consistency.
- Be organised into logical folders.

### Performance Considerations

Large models and textures can negatively affect performance.

Assets should be optimised to balance visual quality and responsiveness.

---

## 9. Spatial Understanding and Placement

RE:ROOM depends on positioning virtual elements in relation to the user's physical surroundings.

### Intended Capabilities

- Position furniture at believable floor level.
- Place decorative elements in meaningful locations.
- Align wall treatments with intended wall areas.
- Support repositioning where available.

### Technical Approach

Use the spatial and surface-understanding capabilities supported by the installed Lens Studio environment.

Where automatic surface detection is not sufficiently reliable, manual placement or positioning controls may be used.

### Limitations

The project does not assume complete automatic room reconstruction.

Accurate floor detection, wall segmentation, spatial persistence and environmental understanding must be verified before being described as completed features.

---

## 10. Interaction and Input Architecture

RE:ROOM should support interactions appropriate for AR glasses.

Potential input methods include:

- Hand interactions.
- Gaze or focus-based selection.
- Voice commands.
- Supported preview controls.

The implementation should use only input methods verified in the target development environment.

### Desktop Preview

During development, mouse and keyboard controls may provide substitutes for interactions that require physical glasses.

The final experience should be tested using the actual available SPECS Preview capabilities.

---

## 11. Visual and Interface Architecture

The visual system follows RE:ROOM's design identity.

### Colour Palette

- Warm ivory.
- Charcoal.
- Soft sage.
- Earthy neutral tones.

### Interface Principles

- Minimal visual clutter.
- Readable typography.
- Simple navigation.
- Clear selection feedback.
- Consistent visual hierarchy.
- Unobtrusive interface positioning.

The interface should support the spatial experience without becoming the main focus.

---

## 12. Scene and State Management

The application needs a clear way to manage its different experiences.

### Suggested Application States

| State | Description |
|---|---|
| Welcome | Initial introduction |
| Mode Selection | Choose a transformation mode |
| Refresh | Display Refresh content |
| Reimagine | Display Reimagine content |
| Elevate | Display Elevate content |
| Object Placement | Place or reposition an object |
| Comparison | Switch between original and transformed views |
| Summary | Present selected design elements |

The final implementation may combine or simplify these states depending on the Lens architecture.

---

## 13. Performance and Optimisation

Performance is important for an AR experience.

The project should consider:

- Optimised 3D models.
- Appropriate texture resolutions.
- Efficient scripts.
- Limited unnecessary scene complexity.
- Reusable assets.
- Appropriate object visibility management.
- Consistent visual responsiveness.

The application should prioritise a stable and usable experience over unnecessary visual complexity.

---

## 14. Testing Environment

Primary development and testing environment:

**Lens Studio Preview on Windows 11.**

Testing should cover:

- Lens startup.
- Navigation.
- Design mode selection.
- Asset loading.
- Furniture placement.
- Object manipulation.
- Wall treatment previews.
- Comparison states.
- Performance.
- Visual consistency.

See [TESTING.md](TESTING.md) for the testing strategy and results.

---

## 15. Known Technical Constraints

| Area | Constraint |
|---|---|
| Physical Glasses | Not required for development or submission |
| Desktop Preview | May not reproduce every physical glasses interaction |
| Spatial Understanding | Depends on supported Lens Studio capabilities |
| Wall Segmentation | Complete automatic wall detection is not assumed |
| Furniture Placement | Requires supported positioning and placement mechanisms |
| Object Persistence | Must be implemented and verified |
| Lighting | Virtual lighting may not change real-world illumination |
| Voice Input | Depends on available and tested support |
| Hand Input | Depends on available and tested support |
| Performance | Depends on asset complexity and scene design |

---

## 16. Development Principles

The technical implementation should follow these principles:

1. Build the smallest working version before expanding functionality.
2. Keep the Lens architecture organised and maintainable.
3. Reuse assets and components where practical.
4. Test features in Lens Studio Preview as they are implemented.
5. Avoid claiming unsupported AR capabilities.
6. Optimise assets for the target environment.
7. Keep implementation aligned with the generated design brief.
8. Document important technical decisions.

---

## 17. Summary

RE:ROOM combines Lens Studio, Snap SPECS development tools and AI-assisted development to explore interior design through augmented reality.

Its technical architecture separates the experience, interaction, spatial, content and presentation responsibilities.

The development workflow follows the Learn AR with SPECS requirements, using the Devpost Learn skill pack, an AI coding agent, CLAD and Lens Studio MCP.

The technical objective is to produce a working, coherent AR experience that demonstrates how spatial computing can help people explore affordable interior design possibilities.

---

## 18. Source drop (5 December 2026)

The first scripts are in `Lens/Assets/Scripts/`. They have not been run in Lens Studio or on Spectacles. [LENS_STUDIO_SETUP.md](LENS_STUDIO_SETUP.md) is the setup procedure. [IMPLEMENTATION.md](IMPLEMENTATION.md) describes what each script does.

Checked against the current Lens Studio docs, not the legacy 2024 Spectacles pages:

- Interaction Kit 4.0 (`InteractionKit.lspkg`, entry point `IK`). This is the current Spectacles Interaction Kit. The old `SIK` / `SpectaclesInteractionKit.lspkg` name is not used.
- UI Kit 4.0 (`UIKit.lspkg`). Buttons are the `Button` component. `RectangleButton` is deprecated and is not used.
- World Query through `require("LensStudio:WorldQueryModule")`, with a hit-test session that starts only while surface placement is armed.
- Floor versus wall is the hit normal. Experimental surface classification is not enabled.

Preview input is the keyboard map in `ReRoomExperience` plus the mouse interactor that ships inside the InteractionKit prefab. Two-hand rotate and scale are left to InteractableManipulation on device. The Preview keys Q, E, Z, and X cover rotate and scale when only one mouse interactor exists.

---

**RE:ROOM — See the beauty your space could become.**