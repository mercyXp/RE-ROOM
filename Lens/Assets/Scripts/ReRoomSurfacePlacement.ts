/**
 * Surface placement and pinch / drag / rotate / scale.
 *
 * Uses the current Interaction Kit 4.0 package (InteractionKit.lspkg) and
 * the built-in World Query module. The older SpectaclesInteractionKit / SIK
 * import paths are not used.
 *
 * Docs checked for these names:
 *   https://docs.lensstudio.com/develop/frameworks/interaction-kit/get-started
 *   https://docs.lensstudio.com/develop/capabilities/ar/world/world-query
 *   https://docs.lensstudio.com/develop/frameworks/interaction-kit/interactionsystem
 *
 * World Query hits real surfaces from a ray. Depth updates slowly (about 5 Hz),
 * so it is meant for a still room, not a fast swing. Floor versus wall is decided
 * from the hit normal. Surface classification (Ground, Wall, Table) is experimental
 * and is not required here.
 *
 * Pinch placement is armed with P or the Aim button, so a pinch on a menu
 * button does not also drop furniture. The arm ignores the first 0.4 seconds,
 * which is the pinch that pressed Aim.
 *
 * Drag / rotate / scale use InteractableManipulation:
 *   one hand or the Preview mouse moves a piece (Enable Instant Drag is on),
 *   two hands rotate and scale on device.
 *   In Preview, Q/E and Z/X on ReRoomExperience cover rotate and scale.
 *
 * This file will not compile until Interaction Kit is imported.
 * It has not been run in Lens Studio.
 */

import { InteractorInputType } from "InteractionKit.lspkg/Core/Interactor/Interactor"
import { IK } from "InteractionKit.lspkg/IK"
import { Interactable } from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable"
import { InteractableManipulation } from "InteractionKit.lspkg/Components/Interaction/InteractableManipulation/InteractableManipulation"
import { ReRoomExperience } from "./ReRoomExperience"

const worldQuery = require("LensStudio:WorldQueryModule") as WorldQueryModule

interface HandLike {
  isActive(): boolean
  isTargeting(): boolean
  startPoint: vec3
  endPoint: vec3
  onTriggerEnd: { add(callback: () => void): void }
}

@component
export class ReRoomSurfacePlacement extends BaseScriptComponent {
  @input
  @allowUndefined
  @hint("The ReRoomExperience on the RE:ROOM object.")
  experience: ReRoomExperience

  @input
  @hint("Smooth World Query hits. Ignored if you later turn on highAccuracy.")
  filterEnabled: boolean = true

  @input
  @hint("Print setup problems to the Logger.")
  enableLogs: boolean = true

  private hitTestSession: HitTestSession | null = null
  private sessionRunning: boolean = false
  private primaryHand: HandLike | null = null
  private lastHit: { position: vec3; normal: vec3 } | null = null
  private handsReady: boolean = false

  onAwake(): void {
    this.createEvent("OnStartEvent").bind(() => {
      this.onStart()
    })
    this.createEvent("UpdateEvent").bind(() => {
      this.onUpdate()
    })
    this.createEvent("OnDestroyEvent").bind(() => {
      this.stopSession()
    })
  }

  private onStart(): void {
    if (!this.experience) {
      this.log("Assign Experience on ReRoomSurfacePlacement.")
      return
    }

    const options = HitTestSessionOptions.create()
    options.filter = this.filterEnabled
    this.hitTestSession = worldQuery.createHitTestSessionWithOptions(options)

    // Interaction Kit interactors exist by OnStart, not during onAwake.
    try {
      const hands = IK.InteractionManager.getInteractorsByType(InteractorInputType.All) as HandLike[]
      for (let i = 0; i < hands.length; i++) {
        const hand = hands[i]
        hand.onTriggerEnd.add(() => {
          this.onPinchEnd(hand)
        })
      }
      this.handsReady = true
      this.log("Surface placement ready. Press P, point at the room, then pinch.")
    } catch (error) {
      this.log("Interaction Kit is not ready. Add the InteractionKit prefab, set Preview to SPECS, and put Device Tracking (World) on the camera. " + error)
    }

    this.experience.setPieceCreatedListener((object: SceneObject, size: vec3 | null) => {
      this.makeManipulable(object, size)
    })
  }

  private onUpdate(): void {
    if (!this.experience || !this.hitTestSession) {
      return
    }
    const armed = this.experience.isSurfacePlaceArmed()
    if (!armed) {
      this.stopSession()
      this.lastHit = null
      this.experience.setPlacementMarker(null)
      return
    }
    this.startSession()

    const ray = this.currentRay()
    if (!ray) {
      this.lastHit = null
      this.experience.setPlacementMarker(null)
      return
    }
    this.hitTestSession.hitTest(ray.start, ray.end, (result: WorldQueryHitTestResult) => {
      this.onHit(result)
    })
  }

  private onHit(result: WorldQueryHitTestResult): void {
    if (!this.experience || !this.experience.isSurfacePlaceArmed()) {
      return
    }
    if (result === null) {
      this.lastHit = null
      this.experience.setPlacementMarker(null)
      return
    }
    const position = new vec3(result.position.x, result.position.y, result.position.z)
    const normal = result.normal.normalize()
    this.lastHit = { position: position, normal: normal }
    this.experience.setPlacementMarker(position)
  }

  private onPinchEnd(hand: HandLike): void {
    if (!this.experience || !this.experience.isSurfacePlaceArmed()) {
      return
    }
    // Skip the pinch that armed placement from the Aim button.
    if (getTime() < this.experience.getArmCooldownUntil()) {
      return
    }
    if (this.primaryHand && hand !== this.primaryHand) {
      return
    }
    if (!this.lastHit) {
      this.log("No surface under the ray. Move closer to a floor or wall, or press Space to place in front of you.")
      return
    }
    this.experience.placeSelectedOnSurface(this.lastHit.position, this.lastHit.normal)
  }

  /**
   * Prefer the hand ray. If the mouse / hand is not targeting, aim from the camera
   * so Preview still shows the marker in the center of the view.
   */
  private currentRay(): { start: vec3; end: vec3 } | null {
    if (this.handsReady) {
      try {
        const targeting = IK.InteractionManager.getTargetingInteractors() as HandLike[]
        if (targeting.length > 0) {
          const hand = targeting[0]
          if (hand.isActive() && hand.isTargeting()) {
            this.primaryHand = hand
            return { start: hand.startPoint, end: hand.endPoint }
          }
        }
      } catch (error) {
        this.handsReady = false
        this.log("Interactors stopped responding. " + error)
      }
    }

    if (!this.experience) {
      return null
    }
    const camera = this.experience.getCameraTransform()
    if (!camera) {
      return null
    }
    const start = camera.getWorldPosition()
    const forward = camera.forward
    const end = new vec3(start.x + forward.x * 500, start.y + forward.y * 500, start.z + forward.z * 500)
    this.primaryHand = null
    return { start: start, end: end }
  }

  /**
   * Adds a static box collider plus Interactable and InteractableManipulation.
   * No physics body is added, so the piece is not asked to fall.
   * Size null means an imported model: Fit Visual sizes the box from the mesh.
   */
  private makeManipulable(object: SceneObject, size: vec3 | null): void {
    if (!object || object.getComponent(Interactable.getTypeName())) {
      return
    }
    try {
      const collider = object.createComponent("Physics.ColliderComponent") as ColliderComponent
      const shape = Shape.createBoxShape()
      if (size) {
        shape.size = size
        collider.fitVisual = false
      } else {
        shape.size = new vec3(50, 50, 50)
        collider.fitVisual = true
      }
      collider.shape = shape
      // Static collider, no body. Intangible stays off so targeting can hit it.
      collider.intangible = false

      const interactable = object.createComponent(Interactable.getTypeName()) as Interactable
      // 3 = Direct and Indirect: a close pinch or a far ray pinch. Not Poke.
      interactable.targetingMode = 3
      interactable.enableInstantDrag = true

      const manipulation = object.createComponent(
        InteractableManipulation.getTypeName()
      ) as InteractableManipulation
      manipulation.setCanTranslate(true)
      manipulation.setCanRotate(true)
      manipulation.setCanScale(true)
      manipulation.minimumScaleFactor = 0.4
      manipulation.maximumScaleFactor = 2.5
    } catch (error) {
      this.log("Could not make " + object.name + " manipulable. " + error)
    }
  }

  private startSession(): void {
    if (!this.hitTestSession || this.sessionRunning) {
      return
    }
    this.hitTestSession.start()
    this.sessionRunning = true
  }

  private stopSession(): void {
    if (!this.hitTestSession || !this.sessionRunning) {
      return
    }
    this.hitTestSession.stop()
    this.sessionRunning = false
  }

  private log(message: string): void {
    if (this.enableLogs) {
      print("RE:ROOM: " + message)
    }
  }
}
