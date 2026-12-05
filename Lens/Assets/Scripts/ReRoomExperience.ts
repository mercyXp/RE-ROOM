/**
 * RE:ROOM experience controller.
 *
 * One component runs the living-room journey:
 *   welcome card, Refresh / Reimagine / Elevate, wall swatches,
 *   virtual lighting moods, before/after, and a makeover summary.
 *
 * This file does not import Interaction Kit or UI Kit, so it still
 * compiles if those packages are added a moment later. Hand placement
 * and pinch buttons live in ReRoomSurfacePlacement and ReRoomUiMenu.
 *
 * Keyboard map (click the Preview panel first so it receives keys):
 *   1 2 3     Refresh, Reimagine, Elevate
 *   Left/Right  select a piece
 *   Up/Down   move the piece forward / back
 *   A D       move the piece left / right
 *   I K       raise / lower the piece
 *   Q E       rotate    Z X  scale
 *   Space     place the selected piece in front of the camera
 *   P         arm the next pinch for surface placement
 *   G         gather the set in front of the camera again
 *   N         duplicate    Backspace  remove the last duplicate
 *   W         next wall swatch    L  next lighting mood
 *   B         before / after    M  summary    R  reset the layout
 *
 * Spectacles world units are centimeters.
 * Nothing in this file has been run inside Lens Studio.
 */

import {
  DesignModeId,
  ModeDefinition,
  PieceKind,
  PieceShape,
  PieceSpec,
  Rgb,
  SwatchSpec,
  kindFromName,
  modeById,
} from "./ReRoomPalette"
import { createColoredBox, findComponent, tintVisual } from "./ReRoomMeshFactory"

interface PieceRuntime {
  object: SceneObject
  label: string
  kind: PieceKind | "wall"
  mode: DesignModeId | "shared"
  /** Full collider size. Null asks Interaction Kit setup to fit the mesh. */
  size: vec3 | null
  duplicate: boolean
  initialLocalPos: vec3
  initialLocalRot: quat
  initialLocalScale: vec3
}

interface LightEntry {
  light: LightSource
  /** Mesh tinted with the mood so the idea is visible on an Unlit material. */
  bulb: RenderMeshVisual | null
  bulbBase: Rgb
}

interface Mood {
  name: string
  intensity: number
  color: Rgb
}

const MOODS: Mood[] = [
  { name: "Off", intensity: 0, color: { r: 0.25, g: 0.23, b: 0.21 } },
  { name: "Warm", intensity: 1.6, color: { r: 1, g: 0.72, b: 0.42 } },
  { name: "Soft", intensity: 0.85, color: { r: 0.96, g: 0.9, b: 0.8 } },
  { name: "Accent", intensity: 2.2, color: { r: 0.74, g: 0.56, b: 0.28 } },
]

type PieceListener = (object: SceneObject, size: vec3 | null) => void

@component
export class ReRoomExperience extends BaseScriptComponent {
  @input
  @allowUndefined
  @hint("Main camera. Used to place the set, the instruction card, and the Space-bar fallback.")
  camera: Camera

  @input
  @allowUndefined
  @hint("Unlit material. Each placeholder clones it and sets baseColor. Required for the boxes to show.")
  placeholderMaterial: Material

  @input
  @hint("Build colored boxes when a mode object has no children. Turn off once your own models are parented there.")
  buildPlaceholders: boolean = true

  @input
  @hint("Centimeters below the camera used as the floor when no surface hit exists. 140 is about standing eye height.")
  floorDropCm: number = 140

  @input
  @hint("How far in front of the camera a mode set is gathered, in centimeters.")
  placeDistanceCm: number = 180

  @input
  @hint("How far in front of the camera the instruction card sits, in centimeters.")
  menuDistanceCm: number = 70

  @input
  @hint("Keyboard nudge step, in centimeters.")
  nudgeCm: number = 10

  @input
  @allowUndefined
  @hint("Optional font for the instruction card. Assign one if the text is invisible.")
  font: Font

  @input
  @allowUndefined
  @hint("Optional Text for the instruction card. Created at runtime when empty.")
  statusText: Text

  @input
  @allowUndefined
  @hint("Parent of every virtual piece. Before/After hides this object. Created when empty.")
  virtualContentRoot: SceneObject

  @input
  @allowUndefined
  @hint("Refresh pieces. If this object has children, those children are used instead of boxes.")
  refreshRoot: SceneObject

  @input
  @allowUndefined
  @hint("Reimagine pieces. If this object has children, those children are used instead of boxes.")
  reimagineRoot: SceneObject

  @input
  @allowUndefined
  @hint("Elevate pieces. If this object has children, those children are used instead of boxes.")
  elevateRoot: SceneObject

  @input
  @allowUndefined
  @hint("Optional wall object. Created as a colored panel when empty.")
  wallRoot: SceneObject

  @input
  @hint("Print mode changes and placement to the Logger. Hit tests are never printed every frame.")
  enableLogs: boolean = true

  private ready: boolean = false
  private lastLine: string = ""
  private mode: DesignModeId | null = null
  private swatchIndex: number = 0
  private moodIndex: number = 0
  private showingBefore: boolean = false
  private showingSummary: boolean = false
  private surfaceArmed: boolean = false
  private armReadyAt: number = 0
  private selectionIndex: number = 0

  private pieces: PieceRuntime[] = []
  private selectable: PieceRuntime[] = []
  private lights: LightEntry[] = []
  private pieceListener: PieceListener | null = null

  private wallBody: RenderMeshVisual | null = null
  private wallStripes: { object: SceneObject; visual: RenderMeshVisual }[] = []
  private marker: SceneObject | null = null
  private statusCard: SceneObject | null = null

  onAwake(): void {
    // Keys are bound even if visual setup fails, so the Logger can still help.
    this.createEvent("KeyPressEvent").bind((eventData: KeyPressEvent) => {
      this.onKey(eventData.key)
    })
    this.setupScene()
  }

  // --- Public API used by the hand-placement and UI Kit scripts ---

  /** Called by ReRoomSurfacePlacement once Interaction Kit is up. */
  setPieceCreatedListener(listener: PieceListener): void {
    this.pieceListener = listener
    for (let i = 0; i < this.pieces.length; i++) {
      listener(this.pieces[i].object, this.pieces[i].size)
    }
  }

  getCameraTransform(): Transform | null {
    if (!this.camera) {
      return null
    }
    return this.camera.getSceneObject().getTransform()
  }

  selectMode(mode: DesignModeId): void {
    if (!this.ready) {
      return
    }
    const changed = this.mode !== mode
    this.mode = mode
    this.swatchIndex = 0
    this.showingBefore = false
    this.showingSummary = false
    this.destroyDuplicates()
    this.restoreInitialTransforms()
    this.applyModeVisibility()
    this.applySwatch()
    this.applyMood()
    if (changed) {
      this.gatherInFront()
    }
    this.rebuildSelectable()
    this.selectionIndex = 0
    this.say(modeById(mode).title + " — " + modeById(mode).line)
  }

  selectNext(): void {
    this.shiftSelection(1)
  }

  selectPrevious(): void {
    this.shiftSelection(-1)
  }

  cycleWallFinish(): void {
    if (!this.mode) {
      this.say("Choose a mode first (1, 2, or 3), then press W for a wall finish.")
      return
    }
    const swatches = modeById(this.mode).swatches
    this.swatchIndex = (this.swatchIndex + 1) % swatches.length
    this.applySwatch()
    this.say("Wall: " + swatches[this.swatchIndex].name)
  }

  cycleLighting(): void {
    this.moodIndex = (this.moodIndex + 1) % MOODS.length
    this.applyMood()
    this.say("Light: " + MOODS[this.moodIndex].name + " (virtual only)")
  }

  toggleBeforeAfter(): void {
    if (!this.mode) {
      this.say("Choose a mode first, then press B to compare before and after.")
      return
    }
    this.showingBefore = !this.showingBefore
    this.showingSummary = false
    this.applyModeVisibility()
    this.say(this.showingBefore ? "Before — virtual pieces hidden" : "After — makeover visible")
  }

  toggleSummary(): void {
    if (!this.mode) {
      this.say("Choose a mode first, then press M for the summary.")
      return
    }
    this.showingSummary = !this.showingSummary
    this.refreshStatus()
  }

  /**
   * Moves the selected piece onto the floor in front of the camera.
   * This is the path that works when World Query has no surface yet.
   */
  placeSelectedInFront(): void {
    const piece = this.getSelected()
    if (!piece) {
      this.say("Choose a mode, then select a piece to place.")
      return
    }
    const spot = this.pointInFront(this.placeDistanceCm * 0.55)
    if (!spot) {
      return
    }
    this.putPieceOnFloor(piece, spot.position, spot.forward)
    this.say("Placed " + piece.label + " in front of you")
  }

  /**
   * Called on pinch after surface placement is armed.
   * A mostly-up normal is treated as floor. A sideways normal moves the wall panel.
   * Classification (Ground / Wall) is experimental, so this uses the hit normal.
   */
  placeSelectedOnSurface(position: vec3, normal: vec3): void {
    if (!this.ready || this.showingBefore) {
      this.say("Switch to After (B) before placing.")
      return
    }
    const n = normal.normalize()
    const upDot = Math.abs(n.dot(vec3.up()))
    if (upDot < 0.45) {
      this.moveWallTo(position, n)
      this.disarmSurface()
      this.say("Wall panel moved to the surface")
      return
    }
    const piece = this.getSelected()
    if (!piece || piece.kind === "wall") {
      this.disarmSurface()
      this.say("That hit looks like the floor. Select a furniture piece, or point at a wall to move the panel.")
      return
    }
    const cam = this.getCameraTransform()
    const forward = cam ? horizontalForward(cam.forward) : new vec3(0, 0, 1)
    this.putPieceOnFloor(piece, position, forward)
    this.disarmSurface()
    this.say("Placed " + piece.label + " on the surface")
  }

  private disarmSurface(): void {
    this.surfaceArmed = false
    this.setPlacementMarker(null)
  }

  /** P, or the Aim button. The same pinch that pressed Aim is ignored for 0.4s. */
  armSurfacePlacement(): void {
    this.surfaceArmed = !this.surfaceArmed
    this.armReadyAt = getTime() + 0.4
    if (this.surfaceArmed) {
      this.say("Surface place armed. Point at the room, then pinch. P cancels.")
    } else {
      this.disarmSurface()
      this.say("Surface place cancelled")
    }
  }

  isSurfacePlaceArmed(): boolean {
    return this.surfaceArmed && !this.showingBefore
  }

  getArmCooldownUntil(): number {
    return this.armReadyAt
  }

  setPlacementMarker(position: vec3 | null): void {
    if (!this.marker) {
      return
    }
    if (!position || !this.surfaceArmed) {
      this.marker.enabled = false
      return
    }
    this.marker.enabled = true
    this.marker.getTransform().setWorldPosition(new vec3(position.x, position.y + 1, position.z))
  }

  gatherInFront(): void {
    if (!this.virtualContentRoot || !this.camera) {
      return
    }
    const spot = this.pointInFront(this.placeDistanceCm)
    if (!spot) {
      return
    }
    const transform = this.virtualContentRoot.getTransform()
    transform.setWorldPosition(spot.position)
    // +Z of the set points back at the camera, so the coffee table (local +Z) sits nearer.
    const towardCamera = new vec3(-spot.forward.x, 0, -spot.forward.z)
    transform.setWorldRotation(quat.lookAt(towardCamera, vec3.up()))
    this.say("Gathered the set in front of you")
  }

  // --- Setup ---

  private setupScene(): void {
    if (!this.camera) {
      print("RE:ROOM: assign the scene Camera on ReRoomExperience.")
      this.writeStatus("RE:ROOM\nAssign the Camera input.\nSee docs/LENS_STUDIO_SETUP.md")
      return
    }
    if (!this.placeholderMaterial) {
      print("RE:ROOM: assign an Unlit material to Placeholder Material or the boxes will be invisible.")
    }

    const host = this.sceneObject
    this.virtualContentRoot = this.ensureObject(this.virtualContentRoot, "RR_VirtualContent", host)
    this.refreshRoot = this.ensureObject(this.refreshRoot, "RR_Refresh", this.virtualContentRoot)
    this.reimagineRoot = this.ensureObject(this.reimagineRoot, "RR_Reimagine", this.virtualContentRoot)
    this.elevateRoot = this.ensureObject(this.elevateRoot, "RR_Elevate", this.virtualContentRoot)
    // Before/After hides virtualContentRoot, so every mode object has to live under it.
    this.adopt(this.refreshRoot, this.virtualContentRoot)
    this.adopt(this.reimagineRoot, this.virtualContentRoot)
    this.adopt(this.elevateRoot, this.virtualContentRoot)
    if (this.wallRoot) {
      this.adopt(this.wallRoot, this.virtualContentRoot)
    }

    this.ensureModeContent("refresh", this.refreshRoot)
    this.ensureModeContent("reimagine", this.reimagineRoot)
    this.ensureModeContent("elevate", this.elevateRoot)
    this.ensureWall()
    this.ensureMoodLight()
    this.ensureMarker()
    this.ensureStatusCard()
    this.collectLampLights()

    this.virtualContentRoot.enabled = false
    this.refreshRoot.enabled = false
    this.reimagineRoot.enabled = false
    this.elevateRoot.enabled = false
    this.applyMood()

    this.ready = true
    this.say("Ready. Press 1 Refresh, 2 Reimagine, or 3 Elevate.")
  }

  private ensureModeContent(mode: DesignModeId, root: SceneObject): void {
    if (root.getChildrenCount() === 0) {
      if (!this.buildPlaceholders) {
        print("RE:ROOM: " + mode + " is empty. Turn on Build Placeholders or parent your models under it.")
        return
      }
      if (!this.placeholderMaterial) {
        return
      }
      const specs = modeById(mode).pieces
      for (let i = 0; i < specs.length; i++) {
        this.buildGeneratedPiece(mode, root, specs[i])
      }
      return
    }
    this.registerAuthoredChildren(mode, root)
  }

  private buildGeneratedPiece(mode: DesignModeId, root: SceneObject, spec: PieceSpec): void {
    const object = global.scene.createSceneObject("RR_Piece_" + spec.label)
    object.setParent(root)
    object.getTransform().setLocalPosition(new vec3(spec.localPosition[0], spec.localPosition[1], spec.localPosition[2]))
    object.getTransform().setLocalRotation(quat.quatIdentity())
    object.getTransform().setLocalScale(new vec3(1, 1, 1))
    this.addShapeParts(object, spec)
    const size = new vec3(spec.size[0], spec.size[1], spec.size[2])
    this.registerPiece(object, spec.label, spec.kind, mode, size, false)
  }

  private addShapeParts(parent: SceneObject, spec: PieceSpec): void {
    const material = this.placeholderMaterial
    const w = spec.size[0]
    const h = spec.size[1]
    const d = spec.size[2]
    const color = spec.color
    const shape: PieceShape = spec.shape

    if (shape === "sofa" || shape === "chair") {
      const seatH = h * 0.55
      const backD = Math.max(8, d * 0.22)
      createColoredBox(parent, "RR_Visual_seat", [w, seatH, d], [0, (seatH - h) * 0.5, 0], material, color)
      const backColor = darken(color, 0.82)
      createColoredBox(
        parent,
        "RR_Visual_back",
        [w, h * 0.72, backD],
        [0, h * 0.1, -d * 0.5 + backD * 0.5],
        material,
        backColor
      )
      return
    }

    if (shape === "table") {
      const topH = Math.min(8, h * 0.22)
      createColoredBox(parent, "RR_Visual_top", [w, topH, d], [0, h * 0.5 - topH * 0.5, 0], material, color)
      const leg = Math.min(7, w * 0.12)
      const legH = h - topH
      const insetX = w * 0.5 - leg
      const insetZ = d * 0.5 - leg
      const legY = -h * 0.5 + legH * 0.5
      const legColor = darken(color, 0.75)
      const corners: [number, number][] = [
        [-insetX, -insetZ],
        [insetX, -insetZ],
        [-insetX, insetZ],
        [insetX, insetZ],
      ]
      for (let i = 0; i < corners.length; i++) {
        createColoredBox(
          parent,
          "RR_Visual_leg" + i,
          [leg, legH, leg],
          [corners[i][0], legY, corners[i][1]],
          material,
          legColor
        )
      }
      return
    }

    if (shape === "lamp") {
      const standW = Math.max(4, w * 0.22)
      createColoredBox(
        parent,
        "RR_Visual_stand",
        [standW, h * 0.78, standW],
        [0, -h * 0.11, 0],
        material,
        darken(color, 0.7)
      )
      createColoredBox(parent, "RR_Visual_shade", [w, h * 0.2, d], [0, h * 0.38, 0], material, color)
      return
    }

    createColoredBox(parent, "RR_Visual_body", [w, h, d], [0, 0, 0], material, color)
  }

  private registerAuthoredChildren(mode: DesignModeId, root: SceneObject): void {
    const count = root.getChildrenCount()
    for (let i = 0; i < count; i++) {
      const child = root.getChild(i)
      const kind = kindFromName(child.name)
      // Imported models: size null means "fit the collider to the mesh".
      this.registerPiece(child, child.name, kind, mode, null, false)
    }
  }

  private registerPiece(
    object: SceneObject,
    label: string,
    kind: PieceKind | "wall",
    mode: DesignModeId | "shared",
    size: vec3 | null,
    duplicate: boolean
  ): PieceRuntime {
    const transform = object.getTransform()
    const position = transform.getLocalPosition()
    const rotation = transform.getLocalRotation()
    const scale = transform.getLocalScale()
    const piece: PieceRuntime = {
      object: object,
      label: label,
      kind: kind,
      mode: mode,
      size: size,
      duplicate: duplicate,
      // Copy the numbers. Some transform getters hand back a live vector.
      initialLocalPos: new vec3(position.x, position.y, position.z),
      initialLocalRot: new quat(rotation.w, rotation.x, rotation.y, rotation.z),
      initialLocalScale: new vec3(scale.x, scale.y, scale.z),
    }
    this.pieces.push(piece)
    if (this.pieceListener) {
      this.pieceListener(object, size)
    }
    return piece
  }

  private ensureWall(): void {
    if (this.wallRoot) {
      this.registerPiece(this.wallRoot, "Wall", "wall", "shared", null, false)
      this.wallBody = findComponent<RenderMeshVisual>(this.wallRoot, "Component.RenderMeshVisual")
      return
    }
    if (!this.placeholderMaterial) {
      return
    }
    const wall = global.scene.createSceneObject("RR_WallPanel")
    wall.setParent(this.virtualContentRoot)
    wall.getTransform().setLocalPosition(new vec3(0, 105, -100))
    wall.getTransform().setLocalRotation(quat.quatIdentity())
    wall.getTransform().setLocalScale(new vec3(1, 1, 1))
    this.wallRoot = wall

    const body = createColoredBox(
      wall,
      "RR_Visual_wall",
      [160, 130, 3],
      [0, 0, 0],
      this.placeholderMaterial,
      { r: 0.95, g: 0.91, b: 0.84 }
    )
    this.wallBody = body

    const stripeY = [-32, 0, 32]
    for (let i = 0; i < stripeY.length; i++) {
      const visual = createColoredBox(
        wall,
        "RR_Stripe_" + i,
        [136, 10, 1],
        [0, stripeY[i], 2],
        this.placeholderMaterial,
        { r: 0.64, g: 0.42, b: 0.3 }
      )
      const stripeObject = visual.getSceneObject()
      stripeObject.enabled = false
      this.wallStripes.push({ object: stripeObject, visual: visual })
    }

    this.registerPiece(wall, "Wall panel", "wall", "shared", new vec3(160, 130, 3), false)
  }

  private ensureMoodLight(): void {
    const lightObject = global.scene.createSceneObject("RR_MoodLight")
    lightObject.setParent(this.virtualContentRoot)
    lightObject.getTransform().setLocalPosition(new vec3(0, 160, 40))
    const light = lightObject.createComponent("Component.LightSource") as LightSource
    light.lightType = LightType.Point
    light.falloffRange = 450
    light.intensity = 0
    this.lights.push({ light: light, bulb: null, bulbBase: { r: 1, g: 1, b: 1 } })
  }

  private collectLampLights(): void {
    for (let i = 0; i < this.pieces.length; i++) {
      const piece = this.pieces[i]
      if (piece.kind !== "lamp") {
        continue
      }
      let light = findComponent<LightSource>(piece.object, "Component.LightSource")
      if (!light) {
        const lightObject = global.scene.createSceneObject("RR_LampLight")
        lightObject.setParent(piece.object)
        const height = piece.size ? piece.size.y * 0.35 : 30
        lightObject.getTransform().setLocalPosition(new vec3(0, height, 0))
        light = lightObject.createComponent("Component.LightSource") as LightSource
        light.lightType = LightType.Point
        light.falloffRange = 280
      }
      const bulb = findNamedVisual(piece.object, "shade")
      this.lights.push({
        light: light,
        bulb: bulb,
        bulbBase: { r: 0.71, g: 0.56, b: 0.3 },
      })
    }
  }

  private ensureMarker(): void {
    if (!this.placeholderMaterial) {
      return
    }
    const marker = global.scene.createSceneObject("RR_Marker")
    marker.setParent(this.sceneObject)
    createColoredBox(
      marker,
      "RR_Visual_marker",
      [16, 1.2, 16],
      [0, 0, 0],
      this.placeholderMaterial,
      { r: 0.55, g: 0.64, b: 0.56 }
    )
    marker.enabled = false
    this.marker = marker
  }

  private ensureStatusCard(): void {
    const cameraObject = this.camera.getSceneObject()
    let textObject: SceneObject
    if (this.statusText) {
      textObject = this.statusText.getSceneObject()
    } else {
      textObject = global.scene.createSceneObject("RR_Status")
      textObject.setParent(cameraObject)
      this.statusText = textObject.createComponent("Component.Text") as Text
    }
    textObject.setParent(cameraObject)
    textObject.getTransform().setLocalPosition(new vec3(0, 8, -this.menuDistanceCm))
    textObject.getTransform().setLocalRotation(quat.quatIdentity())

    const text = this.statusText
    text.size = 22
    text.layoutRect = Rect.create(-24, 24, -18, 18)
    text.horizontalAlignment = HorizontalAlignment.Center
    text.verticalAlignment = VerticalAlignment.Center
    text.horizontalOverflow = HorizontalOverflow.Wrap
    text.verticalOverflow = VerticalOverflow.Overflow
    text.textFill.color = new vec4(0.96, 0.93, 0.86, 1)
    if (this.font) {
      text.font = this.font
    }

    if (this.placeholderMaterial) {
      const card = global.scene.createSceneObject("RR_StatusCard")
      card.setParent(cameraObject)
      card.getTransform().setLocalPosition(new vec3(0, 8, -this.menuDistanceCm - 1.5))
      card.getTransform().setLocalRotation(quat.quatIdentity())
      createColoredBox(
        card,
        "RR_Visual_card",
        [52, 38, 0.4],
        [0, 0, 0],
        this.placeholderMaterial,
        { r: 0.2, g: 0.18, b: 0.17 }
      )
      this.statusCard = card
    }
  }

  private adopt(object: SceneObject, parent: SceneObject): void {
    if (object.getParent() !== parent) {
      object.setParentPreserveWorldTransform(parent)
    }
  }

  private ensureObject(existing: SceneObject, name: string, parent: SceneObject): SceneObject {
    if (existing) {
      return existing
    }
    const created = global.scene.createSceneObject(name)
    created.setParent(parent)
    created.getTransform().setLocalPosition(new vec3(0, 0, 0))
    created.getTransform().setLocalRotation(quat.quatIdentity())
    created.getTransform().setLocalScale(new vec3(1, 1, 1))
    return created
  }

  // --- Mode, wall, light, summary ---

  private applyModeVisibility(): void {
    const show = this.mode !== null && !this.showingBefore
    if (this.virtualContentRoot) {
      this.virtualContentRoot.enabled = show
    }
    if (this.refreshRoot) {
      this.refreshRoot.enabled = show && this.mode === "refresh"
    }
    if (this.reimagineRoot) {
      this.reimagineRoot.enabled = show && this.mode === "reimagine"
    }
    if (this.elevateRoot) {
      this.elevateRoot.enabled = show && this.mode === "elevate"
    }
    if (!show && this.marker) {
      this.marker.enabled = false
    }
  }

  private applySwatch(): void {
    if (!this.mode || !this.placeholderMaterial || !this.wallBody) {
      return
    }
    const swatch = this.currentSwatch()
    if (!swatch) {
      return
    }
    tintVisual(this.wallBody, this.placeholderMaterial, swatch.color)
    for (let i = 0; i < this.wallStripes.length; i++) {
      const stripe = this.wallStripes[i]
      stripe.object.enabled = swatch.banded
      if (swatch.banded && i < swatch.bandColors.length) {
        tintVisual(stripe.visual, this.placeholderMaterial, swatch.bandColors[i])
      }
    }
  }

  private currentSwatch(): SwatchSpec | null {
    if (!this.mode) {
      return null
    }
    const swatches = modeById(this.mode).swatches
    if (swatches.length === 0) {
      return null
    }
    return swatches[this.swatchIndex % swatches.length]
  }

  private applyMood(): void {
    const mood = MOODS[this.moodIndex]
    for (let i = 0; i < this.lights.length; i++) {
      const entry = this.lights[i]
      entry.light.enabled = mood.intensity > 0
      entry.light.intensity = mood.intensity
      entry.light.color = new vec3(mood.color.r, mood.color.g, mood.color.b)
      if (entry.bulb && this.placeholderMaterial) {
        const tint = mood.intensity > 0 ? mood.color : entry.bulbBase
        tintVisual(entry.bulb, this.placeholderMaterial, tint)
      }
    }
  }

  private rebuildSelectable(): void {
    this.selectable = []
    for (let i = 0; i < this.pieces.length; i++) {
      const piece = this.pieces[i]
      if (piece.mode === "shared" || piece.mode === this.mode) {
        this.selectable.push(piece)
      }
    }
    if (this.selectionIndex >= this.selectable.length) {
      this.selectionIndex = 0
    }
  }

  private getSelected(): PieceRuntime | null {
    if (this.selectable.length === 0) {
      return null
    }
    return this.selectable[this.selectionIndex % this.selectable.length]
  }

  private shiftSelection(delta: number): void {
    if (this.selectable.length === 0) {
      this.say("Choose a mode first.")
      return
    }
    const count = this.selectable.length
    this.selectionIndex = (this.selectionIndex + delta + count) % count
    const selected = this.getSelected()
    this.say("Selected: " + (selected ? selected.label : ""))
  }

  private putPieceOnFloor(piece: PieceRuntime, floorPoint: vec3, forward: vec3): void {
    const height = piece.size ? piece.size.y : 40
    const transform = piece.object.getTransform()
    transform.setWorldPosition(new vec3(floorPoint.x, floorPoint.y + height * 0.5, floorPoint.z))
    const facing = new vec3(-forward.x, 0, -forward.z)
    if (facing.length > 0.001) {
      transform.setWorldRotation(quat.lookAt(facing.normalize(), vec3.up()))
    }
  }

  private moveWallTo(position: vec3, normal: vec3): void {
    if (!this.wallRoot) {
      this.say("No wall panel to move.")
      return
    }
    const n = normal.normalize()
    const offset = new vec3(n.x * 3, n.y * 3, n.z * 3)
    const transform = this.wallRoot.getTransform()
    transform.setWorldPosition(new vec3(position.x + offset.x, position.y + offset.y, position.z + offset.z))
    const upDot = Math.abs(n.dot(vec3.up()))
    if (upDot < 0.85) {
      const rotation = quat.lookAt(n, vec3.up())
      if (!isNaN(rotation.x)) {
        transform.setWorldRotation(rotation)
      }
    }
  }

  private pointInFront(distance: number): { position: vec3; forward: vec3 } | null {
    const cam = this.getCameraTransform()
    if (!cam) {
      return null
    }
    const eye = cam.getWorldPosition()
    const forward = horizontalForward(cam.forward)
    return {
      position: new vec3(eye.x + forward.x * distance, eye.y - this.floorDropCm, eye.z + forward.z * distance),
      forward: forward,
    }
  }

  private moveSelected(delta: vec3): void {
    const piece = this.getSelected()
    if (!piece) {
      this.say("Choose a mode and a piece first.")
      return
    }
    if (this.showingBefore) {
      this.say("Press B to show the makeover before moving a piece.")
      return
    }
    const transform = piece.object.getTransform()
    const position = transform.getWorldPosition()
    transform.setWorldPosition(new vec3(position.x + delta.x, position.y + delta.y, position.z + delta.z))
  }

  private rotateSelected(degrees: number): void {
    const piece = this.getSelected()
    if (!piece || this.showingBefore) {
      return
    }
    const transform = piece.object.getTransform()
    const spin = quat.angleAxis((degrees * Math.PI) / 180, vec3.up())
    transform.setWorldRotation(spin.multiply(transform.getWorldRotation()))
  }

  private scaleSelected(factor: number): void {
    const piece = this.getSelected()
    if (!piece || this.showingBefore) {
      return
    }
    const transform = piece.object.getTransform()
    const current = transform.getLocalScale().x * factor
    const clamped = Math.max(0.4, Math.min(2.5, current))
    transform.setLocalScale(new vec3(clamped, clamped, clamped))
  }

  private duplicateSelected(): void {
    const selected = this.getSelected()
    if (!selected || selected.kind === "wall" || selected.mode === "shared") {
      this.say("Select a furniture piece, then press N to duplicate it.")
      return
    }
    const parent = selected.object.getParent()
    if (!parent) {
      return
    }
    const copy = parent.copyWholeHierarchy(selected.object)
    copy.name = selected.object.name + "_copy"
    const position = selected.object.getTransform().getLocalPosition()
    copy.getTransform().setLocalPosition(new vec3(position.x + 28, position.y, position.z))
    const piece = this.registerPiece(copy, selected.label + " copy", selected.kind, selected.mode, selected.size, true)
    if (selected.kind === "lamp") {
      const copiedLight = findComponent<LightSource>(copy, "Component.LightSource")
      if (copiedLight) {
        this.lights.push({
          light: copiedLight,
          bulb: findNamedVisual(copy, "shade"),
          bulbBase: { r: 0.71, g: 0.56, b: 0.3 },
        })
      }
    }
    this.rebuildSelectable()
    this.selectionIndex = this.selectable.indexOf(piece)
    if (this.selectionIndex < 0) {
      this.selectionIndex = 0
    }
    this.say("Duplicated " + selected.label)
  }

  private undoDuplicate(): void {
    for (let i = this.pieces.length - 1; i >= 0; i--) {
      if (!this.pieces[i].duplicate) {
        continue
      }
      const removed = this.pieces[i]
      this.forgetLightsOn(removed.object)
      removed.object.destroy()
      this.pieces.splice(i, 1)
      this.rebuildSelectable()
      this.say("Removed " + removed.label)
      return
    }
    this.say("No duplicate to remove.")
  }

  private forgetLightsOn(root: SceneObject): void {
    const kept: LightEntry[] = []
    for (let i = 0; i < this.lights.length; i++) {
      const owner = this.lights[i].light.getSceneObject()
      if (!this.isUnder(owner, root)) {
        kept.push(this.lights[i])
      }
    }
    this.lights = kept
  }

  private isUnder(object: SceneObject, ancestor: SceneObject): boolean {
    let current: SceneObject | null = object
    while (current) {
      if (current === ancestor) {
        return true
      }
      current = current.getParent()
    }
    return false
  }

  private destroyDuplicates(): void {
    const kept: PieceRuntime[] = []
    for (let i = 0; i < this.pieces.length; i++) {
      if (this.pieces[i].duplicate) {
        this.forgetLightsOn(this.pieces[i].object)
        this.pieces[i].object.destroy()
      } else {
        kept.push(this.pieces[i])
      }
    }
    this.pieces = kept
  }

  private restoreInitialTransforms(): void {
    for (let i = 0; i < this.pieces.length; i++) {
      const piece = this.pieces[i]
      if (piece.duplicate) {
        continue
      }
      const transform = piece.object.getTransform()
      transform.setLocalPosition(piece.initialLocalPos)
      transform.setLocalRotation(piece.initialLocalRot)
      transform.setLocalScale(piece.initialLocalScale)
    }
  }

  private resetLayout(): void {
    this.destroyDuplicates()
    this.restoreInitialTransforms()
    this.showingBefore = false
    this.disarmSurface()
    this.applyModeVisibility()
    this.rebuildSelectable()
    if (this.mode) {
      this.gatherInFront()
    }
    this.say("Layout reset")
  }

  // --- Input and status ---

  private onKey(key: Keys): void {
    if (!this.ready) {
      print("RE:ROOM is not ready. Check the Camera input and the Logger.")
      return
    }
    if (key === Keys.One) {
      this.selectMode("refresh")
      return
    }
    if (key === Keys.Two) {
      this.selectMode("reimagine")
      return
    }
    if (key === Keys.Three) {
      this.selectMode("elevate")
      return
    }
    if (key === Keys.Left) {
      this.selectPrevious()
      return
    }
    if (key === Keys.Right) {
      this.selectNext()
      return
    }
    if (key === Keys.W) {
      this.cycleWallFinish()
      return
    }
    if (key === Keys.L) {
      this.cycleLighting()
      return
    }
    if (key === Keys.B) {
      this.toggleBeforeAfter()
      return
    }
    if (key === Keys.M) {
      this.toggleSummary()
      return
    }
    if (key === Keys.Space) {
      this.placeSelectedInFront()
      return
    }
    if (key === Keys.P) {
      this.armSurfacePlacement()
      return
    }
    if (key === Keys.G) {
      this.gatherInFront()
      return
    }
    if (key === Keys.N) {
      this.duplicateSelected()
      return
    }
    if (key === Keys.Backspace) {
      this.undoDuplicate()
      return
    }
    if (key === Keys.R) {
      this.resetLayout()
      return
    }
    if (key === Keys.Q) {
      this.rotateSelected(-15)
      return
    }
    if (key === Keys.E) {
      this.rotateSelected(15)
      return
    }
    if (key === Keys.Z) {
      this.scaleSelected(1 / 1.1)
      return
    }
    if (key === Keys.X) {
      this.scaleSelected(1.1)
      return
    }

    const step = this.cameraStep()
    if (!step) {
      return
    }
    if (key === Keys.Up) {
      this.moveSelected(new vec3(step.forward.x * this.nudgeCm, 0, step.forward.z * this.nudgeCm))
      return
    }
    if (key === Keys.Down) {
      this.moveSelected(new vec3(-step.forward.x * this.nudgeCm, 0, -step.forward.z * this.nudgeCm))
      return
    }
    if (key === Keys.A) {
      this.moveSelected(new vec3(-step.right.x * this.nudgeCm, 0, -step.right.z * this.nudgeCm))
      return
    }
    if (key === Keys.D) {
      this.moveSelected(new vec3(step.right.x * this.nudgeCm, 0, step.right.z * this.nudgeCm))
      return
    }
    if (key === Keys.I) {
      this.moveSelected(new vec3(0, this.nudgeCm, 0))
      return
    }
    if (key === Keys.K) {
      this.moveSelected(new vec3(0, -this.nudgeCm, 0))
    }
  }

  private cameraStep(): { forward: vec3; right: vec3 } | null {
    const cam = this.getCameraTransform()
    if (!cam) {
      return null
    }
    const forward = horizontalForward(cam.forward)
    // Right-handed: camera right is cross(forward, up). For a flat forward this is (-z, 0, x).
    const right = new vec3(-forward.z, 0, forward.x)
    return { forward: forward, right: right.normalize() }
  }

  private say(line: string): void {
    this.lastLine = line
    if (this.enableLogs) {
      print("RE:ROOM: " + line)
    }
    this.refreshStatus()
  }

  private refreshStatus(): void {
    if (this.showingSummary && this.mode) {
      this.writeStatus(this.summaryText())
      return
    }
    if (!this.mode) {
      this.writeStatus(this.welcomeText())
      return
    }
    const definition = modeById(this.mode)
    const selected = this.getSelected()
    const swatch = this.currentSwatch()
    const lines = [
      "RE:ROOM  ·  " + definition.title,
      definition.line,
      this.showingBefore ? "Showing the original room" : "Showing the makeover",
      "Selected: " + (selected ? selected.label : "none"),
      "Wall: " + (swatch ? swatch.name : "none") + "   Light: " + MOODS[this.moodIndex].name,
      this.surfaceArmed ? "Pinch to place on a surface" : "Space place   P aim pinch   B compare   M summary",
      this.lastLine,
    ]
    this.writeStatus(lines.join("\n"))
  }

  private welcomeText(): string {
    return [
      "RE:ROOM",
      "See the beauty your space could become.",
      "",
      "Living room. Click the Preview, then:",
      "1 Refresh    2 Reimagine    3 Elevate",
      "Left/Right select    Space place in front",
      "P arm a surface pinch    G gather",
      "W wall    L light    B before/after",
      "M summary    Q/E rotate    Z/X scale",
      this.lastLine,
    ].join("\n")
  }

  private summaryText(): string {
    const definition: ModeDefinition = modeById(this.mode as DesignModeId)
    const names: string[] = []
    for (let i = 0; i < this.pieces.length; i++) {
      const piece = this.pieces[i]
      if (piece.mode === this.mode) {
        names.push(piece.label)
      }
    }
    const swatch = this.currentSwatch()
    return [
      "RE:ROOM summary — living room",
      definition.title + " — " + definition.line,
      "Pieces: " + (names.length > 0 ? names.join(", ") : "none"),
      "Wall: " + (swatch ? swatch.name : "none"),
      "Light: " + MOODS[this.moodIndex].name + " (virtual — it does not light the real room)",
      "Affordability: " + definition.affordability + ".",
      definition.spendNote,
      "Press M to close.",
    ].join("\n")
  }

  private writeStatus(value: string): void {
    if (this.statusText) {
      this.statusText.text = value
    }
  }
}

function horizontalForward(forward: vec3): vec3 {
  const flat = new vec3(forward.x, 0, forward.z)
  if (flat.length < 0.001) {
    return new vec3(0, 0, -1)
  }
  return flat.normalize()
}

function darken(color: Rgb, scale: number): Rgb {
  return { r: color.r * scale, g: color.g * scale, b: color.b * scale }
}

function findNamedVisual(root: SceneObject, namePart: string): RenderMeshVisual | null {
  const lower = root.name.toLowerCase()
  if (lower.indexOf(namePart) >= 0) {
    const visual = root.getComponent("Component.RenderMeshVisual") as RenderMeshVisual
    if (visual) {
      return visual
    }
  }
  const count = root.getChildrenCount()
  for (let i = 0; i < count; i++) {
    const found = findNamedVisual(root.getChild(i), namePart)
    if (found) {
      return found
    }
  }
  return null
}
