# RE:ROOM — AR Design Documentation

> **See the beauty your space could become.**

## 1. Introduction

This document describes the augmented reality design principles, spatial interactions and user experience decisions behind RE:ROOM.

RE:ROOM is designed as an interior design experience for Snap SPECS. It uses augmented reality to help people visualise potential home transformations within their actual surroundings.

Unlike traditional interior design applications that rely on photographs, flat screens or 2D layouts, RE:ROOM aims to make design exploration spatial and contextual.

The experience should feel as though users are experimenting with their actual living spaces rather than interacting with a conventional application displayed in front of their eyes.

The central AR design principle is:

**Bring the design into the room, not the room into a screen.**

---

## 2. AR Design Vision

The vision is to create an immersive, practical and visually engaging interior design experience that allows users to see how their surroundings could look with different design choices.

RE:ROOM should demonstrate the unique capabilities of AR glasses through three principles:

1. Shared view of the physical environment.
2. Virtual content placed meaningfully in the real world.
3. Natural interaction that keeps the user's eyes up and hands available where possible.

The physical room should remain the centre of the experience.

---

## 3. Core Spatial Computing Principles

### 3.1 Shared View

**The camera sees what the user sees.**

RE:ROOM uses the user's surroundings as the context for exploring interior design possibilities.

The experience should respond to the physical environment rather than presenting an unrelated virtual scene.

Design considerations:

- Keep the real room visible.
- Introduce virtual design elements in relevant areas.
- Avoid unnecessary full-screen overlays.
- Ensure virtual objects complement rather than obscure important parts of the environment.

Example:

A user looks towards a living-room wall and explores a virtual wall decoration or finish in that area.

### 3.2 Content in the World

**Virtual design elements should belong in the room.**

Furniture, decorations and wall treatments should appear in meaningful spatial positions.

Design considerations:

- Furniture should appear at believable real-world scale.
- Virtual objects should be positioned in relation to the surrounding environment.
- Wall treatments should align with the intended wall area.
- Decorative objects should appear in appropriate positions.
- Spatial placement should remain visually understandable.

Example:

A virtual coffee table appears in front of a sofa rather than floating in the middle of the user's view.

### 3.3 Hands-Free and Eyes-Up Interaction

**Keep the user's attention on the room.**

RE:ROOM is designed for AR glasses, so interaction should avoid requiring users to constantly look at or operate a traditional screen.

Design considerations:

- Use concise visual instructions.
- Avoid large persistent interface panels.
- Keep navigation simple.
- Prefer supported natural interaction methods.
- Use voice or hand interaction only where it can be reliably implemented and tested.

Example:

A user selects a furniture item and focuses on where it should appear in the room instead of navigating through multiple conventional application screens.

---

## 4. Spatial Experience Concept

RE:ROOM uses the user's existing living room as the primary design environment.

The experience should combine the physical environment with virtual interior design elements.

### Physical Environment

The physical room provides the context for the transformation.

It may contain:

- Walls.
- Floors.
- Doors.
- Windows.
- Existing furniture.
- Other household objects.

### Virtual Environment

The virtual layer introduces design possibilities such as:

- Furniture.
- Wall finishes.
- Decorations.
- Artwork.
- Lighting concepts.
- Interior styling elements.

### Combined Experience

The physical room remains visible while selected virtual elements appear within it.

The purpose is to help users imagine how specific changes could improve their existing spaces.

---

## 5. Spatial Layout Strategy

RE:ROOM should use different spatial placement approaches depending on the type of virtual content.

| Content Type | Intended Placement |
|---|---|
| Furniture | Floor-level placement |
| Coffee tables | In front of or beside seating |
| Chairs | Appropriate floor-level positions |
| Wall artwork | Vertical wall surfaces |
| Wall treatments | Selected wall areas |
| Decorative objects | Furniture surfaces or appropriate room positions |
| Lighting fixtures | Appropriate room positions |
| Interface elements | Small, readable and unobtrusive positions |

### Placement Principles

- Objects should maintain believable proportions.
- Furniture should not appear suspended above the floor.
- Wall decorations should be visually aligned with walls.
- Objects should not unnecessarily obstruct the user's view.
- Placement should be easy to understand and correct.

Where automatic surface detection is unavailable or unreliable, the experience may use supported manual placement methods.

---

## 6. Room Transformation Experience

The room transformation experience is organised around three modes.

### 6.1 Refresh — Subtle Transformation

The Refresh mode should introduce smaller design changes.

AR presentation:

- Preview decorative objects.
- Introduce wall decoration concepts.
- Display selected accessories.
- Explore alternative finishing touches.

The goal is to show how small changes can improve the appearance of an existing room.

### 6.2 Reimagine — Creative Transformation

The Reimagine mode should present a more noticeable change in the room's appearance.

AR presentation:

- Introduce alternative furniture arrangements.
- Preview different furniture styles.
- Explore wall treatments.
- Combine multiple virtual interior elements.

The goal is to let users experiment with a different room identity.

### 6.3 Elevate — Refined Transformation

The Elevate mode should demonstrate a sophisticated interior design direction.

AR presentation:

- Introduce elegant furniture concepts.
- Preview refined decorative elements.
- Explore premium-looking wall finishes.
- Present coordinated design combinations.
- Explore lighting concepts.

The goal is to demonstrate how a room could feel more polished and sophisticated.

---

## 7. User Interaction Design

RE:ROOM should use an interaction approach appropriate for AR glasses.

### 7.1 Primary Interaction Goals

Users should be able to:

1. Start the experience.
2. Select a transformation mode.
3. Explore available design elements.
4. Select a virtual object.
5. Place the object in the room.
6. Reposition an object where supported.
7. Compare different design states.
8. Return to the main experience.

### 7.2 Interaction Methods

Potential interaction methods include:

**Hand Interaction**

Where supported, users may use hand gestures to select and manipulate virtual objects.

**Gaze or Focus**

Where supported, gaze or focus-based selection may help users identify and interact with virtual elements.

**Voice Interaction**

Voice commands may provide an alternative way to navigate the experience, provided the relevant functionality is supported and tested.

**Preview Controls**

During development on a computer, mouse and keyboard controls may be used to test interaction flows where physical glasses input is unavailable.

The final interaction methods must be based on capabilities verified in the actual Lens Studio environment.

---

## 8. Interface Design for AR Glasses

The interface should support the spatial experience rather than dominate it.

### Design Requirements

- Minimal visual clutter.
- Clear and readable typography.
- Short instructions.
- Consistent visual hierarchy.
- Simple navigation.
- Appropriate contrast.
- Unobtrusive interface positioning.
- Clear feedback when an interaction occurs.

### Proposed Interface Elements

| Interface Element | Purpose |
|---|---|
| Welcome Prompt | Introduces RE:ROOM |
| Mode Selector | Allows selection of Refresh, Reimagine or Elevate |
| Object Selector | Displays available furniture and decorations |
| Placement Guidance | Helps users understand where an object can be placed |
| Selection Feedback | Indicates which object is selected |
| Comparison Control | Switches between original and transformed states |
| Exit Control | Allows users to leave the experience |

### Visual Style

The interface should follow RE:ROOM's design identity:

- Warm ivory.
- Charcoal.
- Soft sage.
- Earthy neutral colours.
- Modern typography.
- Subtle visual treatments.

The interface should feel elegant and premium while remaining easy to understand.

---

## 9. World-Anchored Content

A major design goal is to make virtual objects appear connected to the physical room.

### Intended Behaviour

When a user places furniture or decorations, the virtual objects should appear at meaningful positions in the environment.

### Design Requirements

- Use appropriate spatial positioning.
- Maintain object scale.
- Avoid unnecessary screen-relative placement.
- Provide understandable placement feedback.
- Allow users to correct placement where supported.

### Technical Considerations

World anchoring and spatial persistence depend on the capabilities available in the Lens Studio environment.

The initial implementation should use supported placement and anchoring mechanisms that can be verified in Lens Studio Preview.

Persistent placement across sessions should not be assumed unless implemented and tested.

---

## 10. Wall Interaction Design

Wall transformations are an important part of RE:ROOM.

### Intended Experience

The user looks towards a wall and explores alternative visual treatments.

Possible wall design concepts include:

- Different colours.
- Decorative finishes.
- Modern African-inspired patterns.
- Minimalist wall treatments.
- Virtual artwork.

### Placement Approach

Wall elements may be implemented using:

- Supported vertical surface detection.
- Manually positioned virtual panels.
- Appropriate material and texture changes on virtual surfaces.

### Important Limitation

The project should not claim automatic understanding or complete reconstruction of every physical wall.

Accurate wall detection, segmentation and surface alignment must be validated before being presented as implemented functionality.

---

## 11. Furniture Interaction Design

Furniture is central to the spatial interior design experience.

### Design Requirements

Virtual furniture should:

- Have believable dimensions.
- Appear at realistic scale.
- Be positioned appropriately relative to the floor.
- Maintain consistent visual quality.
- Fit the selected design direction.

### Placement Experience

The intended interaction flow is:

1. User opens the furniture collection.
2. User selects an object.
3. The experience provides placement guidance.
4. User chooses a position in the room.
5. The object appears in the selected position.
6. User adjusts the position where supported.

### Object Manipulation

Repositioning and other manipulation methods should use the interaction capabilities supported by the chosen SPECS development environment.

---

## 12. Before-and-After Spatial Comparison

The before-and-after feature helps users understand the impact of their design decisions.

### Original State

The physical room is shown without the selected virtual transformation elements.

### Transformed State

Selected virtual furniture, decorations and wall treatments are displayed.

### Comparison Behaviour

Users should be able to switch between the original and transformed states.

The initial implementation may use scene visibility controls or alternative scene states.

The experience should not imply that it has automatically reconstructed the entire physical room.

---

## 13. Comfort and Usability

AR glasses require careful attention to comfort and visual usability.

RE:ROOM should follow these principles:

### Visual Comfort

- Avoid unnecessary visual clutter.
- Avoid excessive movement of interface elements.
- Keep text concise.
- Use clear visual contrast.
- Avoid making users focus on too many objects at once.

### Spatial Comfort

- Keep virtual furniture at believable scales.
- Avoid unnecessary visual obstruction.
- Ensure virtual elements have clear placement relationships.
- Avoid placing important interface elements where they interfere with the real environment.

### Interaction Comfort

- Minimise unnecessary interaction steps.
- Provide clear feedback.
- Avoid requiring prolonged attention to interface elements.
- Make navigation predictable.

---

## 14. Performance Considerations

The experience should remain responsive and visually stable.

Considerations include:

- Optimising 3D model complexity.
- Using appropriate texture sizes.
- Avoiding unnecessary simultaneous virtual objects.
- Keeping scripts efficient.
- Managing scene complexity.
- Testing performance in Lens Studio Preview.

Visual quality should be balanced against performance.

---

## 15. Lens Studio Preview Considerations

RE:ROOM is designed to be developed and demonstrated using Lens Studio Preview without physical SPECS glasses.

The preview environment is important for testing:

- Scene composition.
- Virtual furniture placement.
- Object scale.
- Visual appearance.
- Navigation.
- Design mode transitions.
- Before-and-after comparisons.

Some physical glasses capabilities may behave differently or be unavailable in the desktop preview.

Hand interactions, gaze input, voice interaction, spatial tracking and persistent anchors must be tested individually in the supported environment.

Mouse and keyboard input may be used as development substitutes where necessary.

The final demo should clearly show what actually works in Lens Studio Preview.

---

## 16. AR Design Constraints and Limitations

The following limitations must be considered during development.

| Area | Consideration |
|---|---|
| Room Understanding | Complete automatic room reconstruction is not assumed |
| Wall Detection | Accurate wall segmentation must be verified |
| Furniture Placement | Placement depends on supported spatial capabilities |
| Object Persistence | Cross-session persistence is not assumed |
| Lighting | Virtual lights may not change actual physical room illumination |
| Hand Interaction | Depends on supported input capabilities |
| Voice Interaction | Depends on supported voice recognition capabilities |
| Preview Environment | May not reproduce every physical glasses interaction |

These constraints help keep the design realistic and prevent the project from promising capabilities that have not been implemented.

---

## 17. AR Design Success Criteria

The AR experience will be considered successful when:

- The physical room remains an important part of the experience.
- Virtual furniture appears at believable scale.
- Virtual objects can be placed meaningfully within the environment.
- Users can explore the three transformation modes.
- The interface remains visually clear.
- The experience avoids feeling like a conventional floating website.
- The main interaction flow works in Lens Studio Preview.
- The before-and-after experience clearly demonstrates the transformation.

---

## 18. Summary

RE:ROOM is designed around the idea that augmented reality should make interior design more spatial, contextual and accessible.

Its design approach prioritises:

- Shared view of the physical environment.
- Virtual content placed meaningfully in the world.
- Eyes-up and hands-free interaction where supported.
- Believable furniture scale and placement.
- Minimal and readable interface design.
- Comfortable and intuitive interaction.

By following these principles, RE:ROOM aims to demonstrate how AR glasses can help people explore and reimagine their homes in practical and meaningful ways.

---

**RE:ROOM — See the beauty your space could become.**