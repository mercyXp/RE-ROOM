# Assets and Credits

## 1. Introduction

This document records the digital assets and external resources used in **RE:ROOM**, an augmented reality interior design experience developed for Snap SPECS.

RE:ROOM uses virtual furniture, decorative objects, materials and visual elements to help users preview interior design ideas in their surroundings.

This document provides transparency about where project assets come from, how they are used and whether their licences permit inclusion in the project.

All third-party assets must be credited appropriately, and their licence conditions must be followed.

**Important:** Only list assets that have actually been obtained or used in the project. Do not invent creators, sources, licences or attribution details.

---

## 2. Asset Management Principles

All project assets should follow these principles:

- Use assets that are suitable for real-time AR.
- Prioritise lightweight and optimised 3D models.
- Maintain consistent visual quality.
- Use assets that support the RE:ROOM design direction.
- Verify the licence before using third-party resources.
- Credit original creators where required.
- Keep asset files organised.
- Avoid unlicensed or copyrighted resources.
- Record modifications made to downloaded assets.

---

## 3. Asset Categories

RE:ROOM may use the following asset categories.

### 3.1 Furniture Models

Furniture models represent the main objects users can preview in their living spaces.

Potential assets include:

| Asset | Purpose | Priority |
|---|---|---|
| Sofa | Main living-room furniture | High |
| Coffee table | Central living-room furniture | High |
| Accent chair | Additional seating | High |
| Side table | Supporting furniture | Medium |
| Television stand | Living-room furniture | Medium |
| Bookshelf | Storage and decoration | Low |

### 3.2 Decorative Models

Decorative models help demonstrate how small design changes can improve a room.

Potential assets include:

- Wall art.
- Decorative objects.
- Cushions.
- Tabletop accessories.
- Decorative lamps.
- Other suitable interior accessories.

### 3.3 Materials and Textures

Materials and textures are used to represent different interior finishes.

Potential examples include:

- Neutral wall colours.
- Warm earthy tones.
- Wood finishes.
- Fabric materials.
- Stone-inspired finishes.
- Modern African-inspired patterns.
- Metallic accents.

### 3.4 Lighting Assets

Lighting-related resources may include:

- Virtual lamp models.
- Light fixtures.
- Supported virtual light sources.
- Lighting-related materials and visual effects.

These assets represent lighting concepts and should not be described as changing real-world illumination unless that behaviour is verified.

### 3.5 User Interface Assets

Interface resources may include:

- Icons.
- Buttons.
- Logos.
- Typography.
- Interface backgrounds.
- Visual indicators.

### 3.6 Audio Assets

If audio is included, record:

- Background music.
- Interaction sounds.
- Notification sounds.
- Voice recordings.
- Other sound effects.

Audio is optional and should not be included unless it contributes to the experience.

---

## 4. Asset Sources

The following are possible sources for obtaining assets. Listing a source here does not mean that any asset from it has already been downloaded or used.

| Source | Potential use | Website |
|---|---|---|
| Sketchfab | 3D furniture and decorative models | https://sketchfab.com |
| Poly Haven | Textures, materials and HDRIs | https://polyhaven.com |
| ambientCG | Materials and textures | https://ambientcg.com |
| Kenney | Game-ready and interface assets | https://kenney.nl |
| Blender | Creating and editing 3D models | https://www.blender.org |
| Lens Studio Asset Library | Supported Lens Studio assets and resources | https://developers.snap.com/lens-studio |

Always verify the specific licence attached to an asset. Licences may differ between assets on the same platform.

---

## 5. Asset Register

No external asset files are in the repository as of 5 December 2026. No Asset Library item, Sketchfab model, texture, font, or audio file has been downloaded for RE:ROOM.

The first Preview uses boxes generated at runtime by `Lens/Assets/Scripts/ReRoomMeshFactory.ts`. Those boxes are code, not imported meshes. They are recorded as original work in section 8.

When a real model or texture is added, replace this note with one row per file. Do not leave example rows in the table.

| Asset Name | Category | Creator | Source URL | Licence | Usage |
|---|---|---|---|---|---|
| — | — | — | — | — | No external assets included yet |

---

## 6. 3D Asset Preparation

3D models should be prepared before integration into Lens Studio.

### 6.1 Model Requirements

Each model should:

- Have appropriate dimensions.
- Use a sensible origin and orientation.
- Avoid unnecessary geometry.
- Use optimised textures.
- Have suitable materials.
- Be visually clear at the intended viewing distance.
- Be compatible with the supported Lens Studio import workflow.

### 6.2 Model Optimisation

Where necessary:

- Reduce unnecessary polygons.
- Simplify complex geometry.
- Compress textures.
- Remove unused materials.
- Reduce excessive texture resolution.
- Avoid unnecessary transparency.
- Test the model in Lens Studio after import.

### 6.3 Model Naming Convention

Use consistent names for project assets.

Examples:

```text
Furniture_Sofa
Furniture_CoffeeTable
Furniture_AccentChair
Decoration_WallArt
Decoration_TableAccessory
Lighting_FloorLamp
Material_Wall_Neutral
Material_Wall_EarthTone
```

---

## 7. Materials and Texture Management

Materials should support the three RE:ROOM design modes.

| Design Mode | Suggested visual direction |
|---|---|
| Refresh | Affordable, warm and simple finishes |
| Reimagine | Modern African and minimalist finishes |
| Elevate | Sophisticated, refined and luxury-inspired finishes |

Texture files should be:

- Properly named.
- Organised by category.
- Optimised for performance.
- Used only where necessary.
- Credited where required.

If a texture is created specifically for RE:ROOM, identify it as original project work.

---

## 8. Original Project Assets

Record any assets created specifically for RE:ROOM.

Examples may include:

- RE:ROOM logo.
- Custom interface icons.
- Original wall patterns.
- Custom materials.
- Original 3D furniture models.
- Custom decorative objects.
- Original visual effects.

Use the following register:

| Asset | Creator | Creation Tool | Description |
|---|---|---|---|
| Placeholder furniture, wall panel, stripes, placement marker, and instruction-card backing | RE:ROOM project | `ReRoomMeshFactory.ts` in Lens Studio TypeScript | Colored boxes in centimeters. Warm ivory, charcoal, soft sage, clay, terracotta, wood, indigo, and brass. The wall bands are original geometry, not a copied pattern. Generated when Preview starts if a mode object has no children |
| RE:ROOM Logo | — | — | Not created yet |

Only identify an asset as original when it was created specifically for this project. The logo row is a placeholder reminder, not a claim that a logo file exists.

---

## 9. Asset Licensing and Attribution

All third-party assets must be used according to their applicable licence.

Before integrating an asset:

1. Identify the original creator.
2. Record the asset's source URL.
3. Read the licence terms.
4. Confirm whether commercial use is permitted.
5. Confirm whether modification is permitted.
6. Check whether attribution is required.
7. Follow any redistribution restrictions.
8. Record the licence information in this document.

### Attribution Format

Use the following format where appropriate:

**Asset:** [Asset name]  
**Creator:** [Creator name]  
**Source:** [Original asset URL]  
**Licence:** [Licence name and URL]  
**Modifications:** [Describe modifications or state none]

Do not assume that an asset is free to use simply because it can be downloaded without payment.

---

## 10. AI-Generated Assets

If AI tools are used to create project assets, document them separately.

Examples include:

- AI-generated design references.
- AI-generated textures.
- AI-assisted visual concepts.
- AI-generated 3D models, where applicable.

Record:

| Asset | Tool | Purpose | Modifications |
|---|---|---|---|
| [Asset name] | [AI tool] | [Purpose] | [Changes made] |

AI-generated content should still be reviewed for quality, suitability and any applicable usage restrictions.

---

## 11. Asset Folder Organisation

Keep project assets organised and easy to maintain.

A suggested structure is:

```text
Assets/
│
├── Models/
│   ├── Furniture/
│   ├── Decorations/
│   └── Lighting/
│
├── Materials/
│   ├── Walls/
│   ├── Furniture/
│   └── Decorations/
│
├── Textures/
│
├── Prefabs/
│
├── UI/
│
└── Audio/
```

The final folder arrangement should follow Lens Studio's project conventions and should not interfere with generated project files.

---

## 12. Asset Performance Checklist

Before using an asset, verify the following:

- [ ] Asset loads successfully in Lens Studio.
- [ ] Model scale is appropriate.
- [ ] Model orientation is correct.
- [ ] Materials display correctly.
- [ ] Textures load correctly.
- [ ] Geometry is reasonably optimised.
- [ ] Asset does not create unnecessary performance problems.
- [ ] Asset is suitable for the intended design mode.
- [ ] Licence has been checked.
- [ ] Attribution has been recorded where required.

---

## 13. Asset Credits

This section should contain the final acknowledgements for all third-party resources used in the submitted project.

### Third-Party Resources

No third-party models, textures, fonts, or audio are included in this drop. Do not add a credit until the file is actually in the project and its licence has been read.

The setup guide suggests searching the Lens Studio Asset Library for simple furniture later. A suggestion is not a credit. Record the item here after it is imported.

### Development Tools and Resources

The project is being developed using the following tools and resources:

- **Snap Lens Studio:** AR development environment — https://developers.snap.com/lens-studio
- **Snap SPECS:** Target AR platform — https://www.spectacles.com
- **CLAD:** Development workflow integration — https://developers.specs.com/docs/clad
- **Devpost Learn skill pack:** Hackathon planning workflow — https://github.com/challengepost/learn-specs

Add other tools and contributors where appropriate, based on actual use.

---

## 14. Final Asset Audit

Before submission, verify that:

- [ ] All external assets are listed.
- [ ] All creators are credited where required.
- [ ] All source URLs are correct.
- [ ] Licences have been checked.
- [ ] Required attribution is included.
- [ ] Original assets are identified accurately.
- [ ] AI-generated assets are documented where applicable.
- [ ] Unused assets have been removed where practical.
- [ ] Asset files are organised.
- [ ] Assets load correctly in Lens Studio.

---

## 15. Conclusion

The RE:ROOM asset library supports the visual quality and functionality of the interior design experience.

Proper asset management helps maintain project organisation, performance, transparency and respect for the work of original creators.

All assets included in the final submission should be traceable to their original source or clearly identified as original project work.

**RE:ROOM — See the beauty your space could become.**