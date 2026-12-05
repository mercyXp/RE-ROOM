# Testing Documentation

## 1. Introduction

This document describes the testing strategy for **RE:ROOM**, an augmented reality interior design experience developed for Snap SPECS using Lens Studio.

Testing will help verify that the experience works as intended, that its features are reliable, and that it can be demonstrated successfully through Lens Studio Preview.

Because physical SPECS glasses are not available for development testing, the primary testing environment will be Lens Studio Preview on a Windows 11 computer.

The project will only claim features that have been implemented and successfully tested.

---

## 2. Testing Objectives

The testing process aims to:

- Verify that RE:ROOM opens and runs successfully in Lens Studio.
- Confirm that the main user journey works.
- Test the three design modes: Refresh, Reimagine and Elevate.
- Verify that furniture assets load correctly.
- Test object placement and manipulation.
- Evaluate wall transformation previews.
- Verify before-and-after comparison.
- Check that the makeover summary displays the correct selections.
- Identify interaction problems and visual defects.
- Evaluate performance and responsiveness.
- Prepare a reliable demonstration for the hackathon submission.

---

## 3. Testing Environment

### 3.1 Primary Environment

| Component | Testing environment |
|---|---|
| Operating system | Windows 11 |
| Development software | Lens Studio |
| Project template | SPECS Base Template |
| Testing environment | Lens Studio Preview |
| Development workflow | AI coding agent with CLAD and Lens Studio MCP |
| Source control | Git and GitHub |

The exact Lens Studio version should be recorded in the development log.

### 3.2 Testing Without Physical SPECS Glasses

Since physical SPECS glasses are unavailable, Lens Studio Preview will be used to test the experience.

Preview testing should focus on:

- Scene loading.
- Visual presentation.
- Interface navigation.
- Design mode selection.
- Asset loading.
- Object placement using available preview controls.
- Before-and-after state changes.
- Application stability.

Some hardware-specific interactions may not be fully reproducible in Preview. These should be documented rather than assumed to work.

---

## 4. Testing Strategy

Testing will take place throughout development rather than only after all features are complete.

### 4.1 Functional Testing

Functional testing verifies that each feature performs its intended task.

Examples:

- Selecting Refresh activates the correct design mode.
- Selecting a sofa displays the correct furniture asset.
- Selecting Before hides the virtual transformation elements.
- Selecting After displays the transformed design.

### 4.2 Visual Testing

Visual testing checks the appearance of the experience.

Areas to evaluate include:

- Interface readability.
- Furniture proportions.
- Object positioning.
- Material appearance.
- Wall-preview alignment.
- Visual consistency across design modes.
- Clipping and unwanted overlaps.

### 4.3 Interaction Testing

Interaction testing verifies that users can navigate and manipulate the experience using the supported input methods.

This includes testing:

- Buttons and selections.
- Object selection.
- Object placement.
- Object repositioning.
- Reset actions.
- Navigation between application states.

### 4.4 Performance Testing

Performance testing evaluates whether the experience remains responsive.

Areas to monitor include:

- Scene loading.
- Asset loading.
- Rendering performance.
- Interaction responsiveness.
- Memory and resource usage where profiling tools are available.

### 4.5 Compatibility Testing

Compatibility testing checks the project against the selected Lens Studio version and its supported SPECS development environment.

The project should be tested in the actual target configuration rather than relying only on assumptions about platform compatibility.

---

## 5. Feature Test Cases

The following test cases define what should be verified.

### 5.1 Welcome Experience

| Test ID | Test | Expected result |
|---|---|---|
| TC-001 | Open the project in Lens Studio | Project loads without critical errors |
| TC-002 | Start the experience | Welcome screen appears |
| TC-003 | Select Start | User moves to room selection |
| TC-004 | Review the welcome interface | Text and controls are readable |

### 5.2 Room Selection

| Test ID | Test | Expected result |
|---|---|---|
| TC-005 | Open room selection | Available room option appears |
| TC-006 | Select Living Room | Living-room experience loads |
| TC-007 | Continue to design selection | Design-mode interface appears |

### 5.3 Design Modes

| Test ID | Test | Expected result |
|---|---|---|
| TC-008 | Select Refresh | Refresh content becomes active |
| TC-009 | Select Reimagine | Reimagine content becomes active |
| TC-010 | Select Elevate | Elevate content becomes active |
| TC-011 | Switch between modes | Content updates correctly |
| TC-012 | Return to mode selection | User can choose another mode |

### 5.4 Furniture Assets

| Test ID | Test | Expected result |
|---|---|---|
| TC-013 | Open furniture selection | Available furniture appears |
| TC-014 | Select sofa | Sofa model loads |
| TC-015 | Select coffee table | Coffee table model loads |
| TC-016 | Select accent chair | Accent chair model loads |
| TC-017 | Inspect furniture models | Models have suitable scale and orientation |

### 5.5 Object Placement

| Test ID | Test | Expected result |
|---|---|---|
| TC-018 | Select a furniture item | Item becomes available for placement |
| TC-019 | Place the furniture | Object appears at the selected position |
| TC-020 | Reposition an object | Object moves to the new position |
| TC-021 | Rotate an object, if supported | Object rotates correctly |
| TC-022 | Remove an object, if supported | Object disappears from the scene |
| TC-023 | Place multiple objects | Objects remain visible and manageable |

### 5.6 Wall Transformation

| Test ID | Test | Expected result |
|---|---|---|
| TC-024 | Open wall transformation | Wall-preview options appear |
| TC-025 | Select a wall finish | Selected finish is displayed |
| TC-026 | Switch between finishes | Preview updates correctly |
| TC-027 | Reset wall preview | Original preview state is restored |
| TC-028 | Inspect wall alignment | Preview is positioned as intended |

### 5.7 Decorations and Lighting

| Test ID | Test | Expected result |
|---|---|---|
| TC-029 | Open decoration selection | Available decorations appear |
| TC-030 | Select a decoration | Selected decoration appears |
| TC-031 | Reposition a decoration, if supported | Decoration moves correctly |
| TC-032 | Select a lighting concept | Selected lighting representation appears |
| TC-033 | Switch lighting concepts | Visual representation updates |

### 5.8 Before-and-After Comparison

| Test ID | Test | Expected result |
|---|---|---|
| TC-034 | Select Before | Virtual makeover elements are hidden |
| TC-035 | Select After | Selected makeover elements appear |
| TC-036 | Switch repeatedly | Comparison remains consistent |
| TC-037 | Inspect the real environment | Original surroundings remain visible |

### 5.9 Makeover Summary

| Test ID | Test | Expected result |
|---|---|---|
| TC-038 | Open makeover summary | Summary interface appears |
| TC-039 | Review selected mode | Correct design mode is displayed |
| TC-040 | Review selected furniture | Selected items are displayed correctly |
| TC-041 | Return to design experience | User can continue editing |

---

## 6. User Journey Testing

The complete user journey should be tested from beginning to end.

### Test Scenario: Complete Living Room Makeover

**Objective:** Verify that a user can complete a basic interior design experience.

**Steps:**

1. Launch RE:ROOM in Lens Studio Preview.
2. Review the welcome screen.
3. Select Start.
4. Choose Living Room.
5. Select Refresh.
6. Choose a furniture item.
7. Place the furniture in the AR scene.
8. Select a wall finish.
9. Add a decorative object.
10. Open the Before-and-After comparison.
11. Switch between the original and transformed views.
12. Open the makeover summary.

**Expected result:**

The user should be able to complete the main journey and see a visual representation of the selected living-room makeover.

Any unavailable or unsupported interaction should be recorded as a limitation.

---

## 7. Spatial and Placement Testing

Spatial behaviour requires particular attention because the experience is intended to place virtual content within the user's real surroundings.

### Areas to Test

- Whether supported surface detection works.
- Whether objects appear at the intended positions.
- Whether objects maintain appropriate proportions.
- Whether objects remain stable during the active session.
- Whether wall-preview panels can be aligned correctly.
- Whether objects overlap or intersect unexpectedly.
- Whether the experience remains usable in a small room.

### Important Limitations

World Query, depth-related functionality and Spatial Anchors should only be considered successful after testing them in the actual project configuration.

If a feature is unavailable or unreliable in Lens Studio Preview, document that limitation and test a practical alternative.

Do not report persistent placement or complete room understanding unless verified.

---

## 8. Visual Quality Checklist

Use this checklist when reviewing the experience.

- [ ] RE:ROOM branding is consistent.
- [ ] Interface text is readable.
- [ ] Buttons and controls are clearly identifiable.
- [ ] Furniture models load correctly.
- [ ] Furniture scale looks realistic.
- [ ] Furniture orientation is correct.
- [ ] Objects do not unnecessarily block the user's view.
- [ ] Wall previews are positioned appropriately.
- [ ] Decorations fit the selected design style.
- [ ] Refresh, Reimagine and Elevate look distinct.
- [ ] Before-and-after states are visually clear.
- [ ] No obvious missing textures or materials are visible.
- [ ] No unnecessary interface elements remain on screen.

---

## 9. Performance and Stability Checklist

- [ ] Project opens without critical errors.
- [ ] Main scene loads successfully.
- [ ] Assets load without obvious failures.
- [ ] Interface navigation remains responsive.
- [ ] Switching between design modes works.
- [ ] Object placement does not cause major instability.
- [ ] No unnecessary duplicate objects are created.
- [ ] Performance remains acceptable during the demonstration.
- [ ] No critical runtime errors remain unresolved.

Where available, record profiling measurements rather than relying only on visual impressions.

---

## 10. Bug Reporting

Every discovered issue should be recorded clearly.

### Bug Report Template

| Field | Description |
|---|---|
| Bug ID | Unique issue reference |
| Date | Date discovered |
| Feature | Affected feature |
| Description | What went wrong |
| Steps to reproduce | How to reproduce the issue |
| Expected result | What should have happened |
| Actual result | What happened |
| Severity | Critical, High, Medium or Low |
| Status | Open, In Progress, Fixed or Closed |

### Severity Definitions

| Severity | Meaning |
|---|---|
| Critical | Prevents the experience from running or completing |
| High | Breaks an important MVP feature |
| Medium | Affects usability or visual quality |
| Low | Minor visual or non-blocking issue |

### Bug Report Example

The following is an example of the reporting format, not a claim that this issue has occurred.

| Field | Example |
|---|---|
| Bug ID | BUG-001 |
| Feature | Furniture placement |
| Description | Furniture appears at an unintended position |
| Steps to reproduce | Select a sofa and attempt placement |
| Expected result | Sofa appears at the selected position |
| Actual result | Sofa appears at a different position |
| Severity | High |
| Status | Open |

---

## 11. Test Results Tracking

Test results should be recorded as implementation progresses.

Use the following status values:

- **Not Tested:** Test has not been performed.
- **Passed:** Expected result achieved.
- **Failed:** Expected result not achieved.
- **Blocked:** Test cannot be completed because of a dependency or limitation.
- **Needs Retesting:** A fix has been implemented and requires verification.

### Test Results Table

As of 5 December 2026 the scripts exist and have **not** been run. Every row stays **Not Tested**. The steps that correspond to these rows are in [LENS_STUDIO_SETUP.md](LENS_STUDIO_SETUP.md) section 14. Room selection (TC-005 to TC-007) is not in this drop: the only room is the living room, named on the welcome card.

| Test ID | Feature | Status | Notes |
|---|---|---|---|
| TC-001 | Project loading | Not Tested | No Lens Studio project file in the repo yet. Create one with the setup guide |
| TC-002 | Welcome experience | Not Tested | Script builds a world-space card. Not seen in Preview |
| TC-005 | Room selection | Not Tested | Not implemented as its own step. Living room only |
| TC-008 | Refresh mode | Not Tested | Scripted. Placeholder boxes, not a tested scene |
| TC-009 | Reimagine mode | Not Tested | Scripted. Placeholder boxes, not a tested scene |
| TC-010 | Elevate mode | Not Tested | Scripted. Placeholder boxes, not a tested scene |
| TC-014 | Sofa asset | Not Tested | The sofa is a generated box until a model is imported |
| TC-018 | Object placement | Not Tested | Space places in front of the camera. P arms a World Query pinch. Neither has been run |
| TC-024 | Wall transformation | Not Tested | Scripted swatches on a generated panel |
| TC-034 | Before-and-after | Not Tested | Script hides the virtual-content root. Not run |
| TC-038 | Makeover summary | Not Tested | Script shows mode, pieces, wall, light, and a non-quote affordability line |

Update this table with actual results. Do not mark a test as passed without performing it.

---

## 12. Testing Evidence

Evidence should be collected to demonstrate that the features work.

Useful evidence includes:

- Screenshots of the welcome experience.
- Screenshots of the three design modes.
- Screenshots showing furniture placement.
- Screenshots showing wall transformation.
- Screenshots of before-and-after comparison.
- Screenshots of the makeover summary.
- Screen recordings of the complete user journey.
- Relevant Lens Studio error or profiling information.

The final demonstration video should show the actual working experience in Lens Studio Preview.

Screenshots and recordings should represent the real project state rather than concept mockups.

---

## 13. Pre-Submission Testing Checklist

Before submitting RE:ROOM to the hackathon, verify the following.

### Project

- [ ] Project opens successfully in Lens Studio.
- [ ] SPECS Base Template is configured correctly.
- [ ] Required project files are included in the repository.
- [ ] Project runs in Lens Studio Preview.
- [ ] No critical errors remain.

### Features

- [ ] Welcome experience works.
- [ ] Living-room selection works.
- [ ] Refresh mode works.
- [ ] Reimagine mode works.
- [ ] Elevate mode works.
- [ ] At least three furniture objects are available.
- [ ] Furniture placement works.
- [ ] Wall transformation preview works.
- [ ] Before-and-after comparison works.
- [ ] Makeover summary works.

### Documentation

- [ ] README.md is updated.
- [ ] All documentation links work.
- [ ] `devpost/` contains the planning documents generated through the required skill workflow.
- [ ] Testing results are recorded.
- [ ] Known limitations are documented.
- [ ] Asset credits are included.

### Demo

- [ ] Public YouTube demo is available.
- [ ] Video is under three minutes.
- [ ] Screen recording shows Lens Studio Preview.
- [ ] Main user journey is demonstrated.
- [ ] The video explains what RE:ROOM does and who it is for.
- [ ] The video communicates what was learned.

---

## 14. Testing Limitations

The testing process has several limitations:

1. Physical SPECS hardware is not available for direct testing.
2. Preview input may differ from real-world hand or gaze interaction.
3. Spatial behaviour may vary between Preview and physical hardware.
4. Automatic wall and floor recognition may not be available or reliable.
5. Spatial anchor persistence requires separate verification.
6. Real-world performance cannot be fully established through laptop Preview alone.

These limitations should be acknowledged in the final submission.

---

## 15. Testing Completion Criteria

RE:ROOM will be considered ready for its hackathon demonstration when:

- The main user journey works from start to finish.
- All essential MVP features have been tested.
- Critical and high-severity bugs have been resolved or clearly documented.
- The project runs reliably in Lens Studio Preview.
- The visual experience is understandable and presentable.
- Test evidence has been collected.
- The final demonstration accurately represents the implemented features.

---

## 16. Conclusion

Testing is essential to ensuring that RE:ROOM delivers a reliable and understandable AR interior design experience.

By testing each feature independently and then evaluating the complete user journey, the project can identify issues early and prioritise the improvements that matter most.

The final objective is not simply to demonstrate an attractive concept, but to present a working AR experience with clearly verified functionality.

**RE:ROOM — See the beauty your space could become.**