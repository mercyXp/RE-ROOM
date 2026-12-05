# RE:ROOM — Features Documentation

> **See the beauty your space could become.**

## 1. Introduction

This document describes the core features, user interactions and planned functionality of RE:ROOM, an augmented reality interior design experience for Snap SPECS.

RE:ROOM helps users visualise interior design possibilities within their existing surroundings. It focuses on making home transformations more accessible through interactive spatial experiences.

The experience is organised around three main transformation modes:

- Refresh
- Reimagine
- Elevate

The initial version focuses on transforming a living room.

---

## 2. Feature Overview

| Feature | Description | Priority |
|---|---|---|
| Welcome Experience | Introduces RE:ROOM and its purpose | High |
| Design Mode Selection | Allows users to select a transformation style | High |
| Refresh Mode | Explores affordable room improvements | High |
| Reimagine Mode | Explores alternative room designs | High |
| Elevate Mode | Explores sophisticated interior concepts | High |
| Wall Transformation | Previews wall finishes and decorative treatments | High |
| Virtual Furniture | Places furniture within the user's surroundings | High |
| Object Manipulation | Allows users to reposition virtual objects | High |
| Decorations | Introduces accessories and decorative elements | Medium |
| Lighting Concepts | Previews lighting design ideas | Medium |
| Before-and-After | Compares the original room with a proposed design | High |
| Makeover Summary | Presents a summary of the selected design ideas | Medium |

Priority describes the intended development importance, not implementation status.

---

## 3. Welcome Experience

### Purpose

Introduce users to RE:ROOM and establish the purpose of the experience.

### Intended Behaviour

When RE:ROOM launches, users should encounter a welcoming introduction that communicates the idea of transforming ordinary spaces into beautiful homes.

### Expected Elements

- RE:ROOM identity and branding.
- Project tagline.
- Brief explanation of the experience.
- A clear way to begin.
- Consistent visual styling.

### Design Direction

The welcome experience should feel warm, modern, elegant and inviting.

**Primary message:**

"See the beauty your space could become."

---

## 4. Design Mode Selection

### Purpose

Allow users to choose the type of transformation they want to explore.

### Available Modes

1. Refresh
2. Reimagine
3. Elevate

### Intended Behaviour

After entering the experience, users should be able to explore the three modes and select one.

Each mode should communicate its design direction clearly.

The mode selection should not overwhelm the user's view or distract from the surrounding environment.

---

## 5. Refresh Mode

**Small changes. A fresh feeling.**

### Purpose

Help users explore affordable improvements that can make their rooms feel more welcoming.

### Planned Design Elements

- Wall decorations.
- Cushions and accessories.
- Curtains and finishing touches.
- Subtle colour combinations.
- Simple lighting concepts.

### User Experience

The user selects Refresh and explores smaller design changes that could improve the appearance of their living room.

### Intended Outcome

Demonstrate that a room can feel different and more beautiful without requiring an expensive complete makeover.

---

## 6. Reimagine Mode

**A different look. A new identity.**

### Purpose

Allow users to explore a more noticeable transformation of their living spaces.

### Planned Design Elements

- Alternative furniture arrangements.
- Modern African-inspired interior styles.
- Minimalist furniture concepts.
- New wall treatments.
- Different decorative combinations.

### User Experience

The user selects Reimagine and experiments with different furniture and design combinations.

### Intended Outcome

Help users imagine their existing living room with a different interior design identity.

---

## 7. Elevate Mode

**Everyday spaces. A more refined experience.**

### Purpose

Present sophisticated and luxury-inspired interior design possibilities.

### Planned Design Elements

- Elegant furniture.
- Premium-looking finishes.
- Refined decorations.
- Layered lighting concepts.
- Sophisticated colour combinations.

### User Experience

The user selects Elevate and explores a more polished and luxurious interpretation of their living room.

### Intended Outcome

Show how thoughtful design choices can create a more sophisticated atmosphere.

---

## 8. Wall Transformation

### Purpose

Allow users to explore how alternative wall appearances could change the atmosphere of a room.

### Planned Functionality

- Preview alternative wall colours.
- Explore decorative wall treatments.
- Experiment with selected textures or finishes.
- Compare different wall design concepts.

### Intended Behaviour

The user should be able to select a wall treatment and preview it in the appropriate position within the environment.

### Technical Considerations

Wall transformations may use manually positioned virtual panels or supported surface-placement techniques.

Accurate automatic wall segmentation should not be assumed unless it has been implemented and tested.

---

## 9. Virtual Furniture Placement

### Purpose

Allow users to visualise furniture within their existing living spaces.

### Planned Furniture Categories

- Sofas.
- Chairs.
- Coffee tables.
- Side tables.
- Shelving and decorative furniture.

### Initial MVP Requirement

At least three virtual furniture or decorative objects should be available for demonstration.

### Intended Behaviour

Users should be able to:

- Explore available furniture.
- Select a furniture item.
- Place it within the environment.
- Reposition it where supported.
- Compare different furniture arrangements.

### Design Considerations

Furniture should:

- Have believable proportions.
- Use appropriate real-world scale.
- Be visually consistent with the selected design mode.
- Avoid unnecessary visual complexity.

---

## 10. Object Manipulation

### Purpose

Give users control over virtual interior objects.

### Planned Interactions

- Select an object.
- Move or reposition an object.
- Change the selected object where supported.
- Remove or reset an object where implemented.

### Interaction Principles

Interactions should feel intuitive and suitable for AR glasses.

The experience should minimise unnecessary interface elements and keep attention on the room.

Mouse and keyboard interaction may be used during Lens Studio Preview testing where physical glasses interactions are unavailable.

---

## 11. Decorations and Accessories

### Purpose

Help users explore the smaller details that make a room feel complete.

### Planned Elements

- Vases.
- Decorative objects.
- Cushions.
- Artwork.
- African-inspired decorative elements.
- Other suitable interior accessories.

### Intended Outcome

Allow users to experiment with finishing touches that complement the furniture and overall room design.

---

## 12. Lighting Concepts

### Purpose

Help users explore how different lighting arrangements and visual lighting styles could influence a room's atmosphere.

### Planned Concepts

- Warm lighting.
- Ambient lighting.
- Accent lighting.
- Decorative lighting fixtures.

### Intended Behaviour

Users should be able to preview different lighting concepts within the room.

### Technical Considerations

Virtual lighting elements may communicate lighting design ideas, but they do not necessarily change the actual illumination of the physical environment.

---

## 13. Before-and-After Comparison

### Purpose

Allow users to compare the original appearance of their room with their proposed transformation.

### Intended Behaviour

Users should be able to switch between:

- Original room view.
- Transformed room view.

### Expected Benefits

- Makes design changes easier to understand.
- Shows the impact of selected furniture and decorations.
- Helps communicate the purpose of RE:ROOM.
- Provides a clear demonstration feature for the hackathon.

The comparison should use implemented scene states or visibility controls rather than claiming to reconstruct a room automatically.

---

## 14. Makeover Summary

### Purpose

Provide users with a simple summary of their selected design direction.

### Planned Information

- Selected transformation mode.
- Selected furniture and decorations.
- Main design elements.
- Suggested affordable improvement ideas.

### Intended Outcome

Help users understand the design choices they explored and identify practical ideas they may want to apply to their homes.

The summary is intended as design inspiration, not a verified quotation or live product price estimate.

---

## 15. User Experience Principles

RE:ROOM should follow these principles throughout its development.

### 15.1 Eyes Up

Keep important information readable without requiring users to look away from their surroundings unnecessarily.

### 15.2 World-Aware

Place virtual design elements meaningfully within the user's environment.

### 15.3 Hands-Free Where Possible

Use supported natural interactions where practical, rather than relying entirely on traditional screen-based controls.

### 15.4 Simplicity

Keep navigation and interaction straightforward.

### 15.5 Visual Consistency

Maintain a coherent aesthetic across all three transformation modes.

### 15.6 Accessibility

Make the experience understandable for people without professional interior design knowledge.

---

## 16. Minimum Viable Product (MVP)

The MVP is the first complete version of RE:ROOM that demonstrates its central purpose.

### Required MVP Features

| Feature | MVP Requirement |
|---|---|
| Welcome Experience | Introduce RE:ROOM |
| Design Mode Selection | Provide three transformation modes |
| Refresh | Demonstrate affordable design changes |
| Reimagine | Demonstrate a different room design |
| Elevate | Demonstrate a luxury-inspired direction |
| Wall Transformation | Preview at least one wall treatment |
| Virtual Furniture | Provide at least three virtual objects |
| Object Placement | Support object placement |
| Object Repositioning | Support repositioning where feasible |
| Before-and-After | Compare original and transformed states |
| Makeover Summary | Present a basic design summary |

### MVP Development Focus

The first release prioritises a living-room transformation.

The objective is to demonstrate a coherent and usable AR experience rather than attempting to implement every possible interior design feature.

---

## 17. Future Features

Potential future improvements include:

- Bedroom transformation.
- Kitchen transformation.
- More furniture collections.
- Additional wall materials and textures.
- More modern African-inspired design collections.
- Expanded decoration libraries.
- More advanced spatial understanding.
- Improved object manipulation.
- Personalised design suggestions.
- More detailed makeover summaries.

These features are outside the initial MVP unless development time and technical feasibility allow.

---

## 18. Feature Implementation Status

**Implemented** in this table means the behaviour exists in `Lens/Assets/Scripts/`. **None of these rows has been run in Lens Studio or on Spectacles.** Do not read Implemented as Tested.

Room selection is not a separate step in this drop. The only room is the living room, named on the welcome card.

| Feature | Status |
|---|---|
| Welcome Experience | Implemented |
| Design Mode Selection | Implemented |
| Refresh Mode | Implemented |
| Reimagine Mode | Implemented |
| Elevate Mode | Implemented |
| Wall Transformation | Implemented |
| Virtual Furniture Placement | Implemented |
| Object Manipulation | Implemented |
| Decorations | Implemented |
| Lighting Concepts | Implemented |
| Before-and-After Comparison | Implemented |
| Makeover Summary | Implemented |

The furniture, decorations, and wall panel in this drop are colored boxes generated by script, unless you parent your own models under a mode object. Lighting is a virtual point light plus a lamp-shade color. It does not change the real room. The summary gives a relative affordability label and states that it is not a quote.

Update a row to **Tested** only after that behaviour has been seen in Lens Studio Preview. The checks are in [LENS_STUDIO_SETUP.md](LENS_STUDIO_SETUP.md) and [TESTING.md](TESTING.md).

---

## 19. Summary

RE:ROOM aims to make interior design more accessible by allowing users to explore beautiful home transformations through augmented reality.

Its three transformation modes — Refresh, Reimagine and Elevate — provide different approaches to improving an existing living space.

The initial MVP focuses on furniture placement, wall transformations, decorations, lighting concepts and before-and-after comparisons.

The ultimate goal is to demonstrate how Snap SPECS can make spatial computing useful in everyday life.

---

**RE:ROOM — See the beauty your space could become.**