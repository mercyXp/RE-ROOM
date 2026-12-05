/**
 * Pinch menu for RE:ROOM, built with UI Kit 4.0 Button.
 *
 * The package is UIKit.lspkg. RectangleButton / CapsuleButton / RoundButton
 * and the old SpectaclesUIKit name are deprecated and are not used.
 *
 * Docs:
 *   https://docs.lensstudio.com/develop/frameworks/ui-kit/get-started
 *   https://docs.lensstudio.com/develop/frameworks/ui-kit/Button
 *
 * Buttons call the same methods as the keyboard, so Preview still works
 * if this component is removed. This file will not compile until UI Kit
 * (and its Interaction Kit, Icons, and Motion dependencies) are imported.
 *
 * It has not been run in Lens Studio.
 */

import { Button } from "UIKit.lspkg/Scripts/Components/Button/Button"
import { ReRoomExperience } from "./ReRoomExperience"

type ButtonStyle = "Primary" | "Secondary" | "Ghost"

interface MenuAction {
  label: string
  style: ButtonStyle
  onPress: () => void
}

@component
export class ReRoomUiMenu extends BaseScriptComponent {
  @input
  @allowUndefined
  @hint("The ReRoomExperience on the RE:ROOM object.")
  experience: ReRoomExperience

  @input
  @allowUndefined
  @hint("Scene camera. The menu is parented here so it stays in view in Preview.")
  camera: Camera

  @input
  @allowUndefined
  @hint("Optional font for button labels. Assign one if the labels are invisible.")
  font: Font

  @input
  @hint("Distance from the camera to the menu, in centimeters. Keep it near the instruction card (70).")
  menuDistanceCm: number = 70

  @input
  @hint("Vertical position of the menu relative to the camera, in centimeters. Negative is lower. The instruction card sits near +8.")
  menuVerticalCm: number = -28

  @input
  @hint("Print setup problems to the Logger.")
  enableLogs: boolean = true

  onAwake(): void {
    // UI Kit buttons need Interaction Kit to be alive. OnStart is the safe point.
    this.createEvent("OnStartEvent").bind(() => {
      this.buildMenu()
    })
  }

  private buildMenu(): void {
    if (!this.experience) {
      this.log("Assign Experience on ReRoomUiMenu.")
      return
    }
    if (!this.camera) {
      this.log("Assign Camera on ReRoomUiMenu.")
      return
    }

    const experience = this.experience
    const actions: MenuAction[] = [
      { label: "Refresh", style: "Primary", onPress: () => experience.selectMode("refresh") },
      { label: "Reimagine", style: "Primary", onPress: () => experience.selectMode("reimagine") },
      { label: "Elevate", style: "Primary", onPress: () => experience.selectMode("elevate") },
      { label: "Next", style: "Secondary", onPress: () => experience.selectNext() },
      { label: "Place", style: "Secondary", onPress: () => experience.placeSelectedInFront() },
      { label: "Aim", style: "Secondary", onPress: () => experience.armSurfacePlacement() },
      { label: "Wall", style: "Ghost", onPress: () => experience.cycleWallFinish() },
      { label: "Light", style: "Ghost", onPress: () => experience.cycleLighting() },
      { label: "Compare", style: "Ghost", onPress: () => experience.toggleBeforeAfter() },
      { label: "Summary", style: "Ghost", onPress: () => experience.toggleSummary() },
    ]

    const menu = global.scene.createSceneObject("RR_Menu")
    menu.setParent(this.camera.getSceneObject())
    // Sit below the instruction card, which is centered a little above the view.
    menu.getTransform().setLocalPosition(new vec3(0, this.menuVerticalCm, -this.menuDistanceCm))
    menu.getTransform().setLocalRotation(quat.quatIdentity())

    const columns = 3
    const buttonSize = new vec3(12, 3.2, 1)
    const gapX = 1
    const gapY = 0.8
    const gridWidth = columns * buttonSize.x + (columns - 1) * gapX
    const startX = -gridWidth * 0.5 + buttonSize.x * 0.5

    for (let i = 0; i < actions.length; i++) {
      const column = i % columns
      const row = Math.floor(i / columns)
      const action = actions[i]
      const x = startX + column * (buttonSize.x + gapX)
      const y = -row * (buttonSize.y + gapY)
      this.createButton(menu, action, new vec3(x, y, 0), buttonSize)
    }
    this.log("Menu ready. Pinch a button, or use the keyboard in Preview.")
  }

  private createButton(parent: SceneObject, action: MenuAction, localPosition: vec3, size: vec3): void {
    const object = global.scene.createSceneObject("RR_Button_" + action.label)
    object.setParent(parent)
    object.getTransform().setLocalPosition(localPosition)
    object.getTransform().setLocalRotation(quat.quatIdentity())

    const button = object.createComponent(Button.getTypeName()) as Button
    // Variant must be set before initialize(), or the button keeps the default look.
    button.setVariant({ theme: "System3", shape: "Rectangle", style: action.style })
    button.size = size
    button.initialize()
    button.onTriggerUp.add(() => {
      action.onPress()
    })

    const labelObject = global.scene.createSceneObject("RR_ButtonLabel")
    labelObject.setParent(object)
    labelObject.getTransform().setLocalPosition(new vec3(0, 0, 0.2))
    const text = labelObject.createComponent("Component.Text") as Text
    text.text = action.label
    text.size = 18
    text.layoutRect = Rect.create(-size.x * 0.5 + 0.4, size.x * 0.5 - 0.4, -size.y * 0.5, size.y * 0.5)
    text.horizontalAlignment = HorizontalAlignment.Center
    text.verticalAlignment = VerticalAlignment.Center
    text.horizontalOverflow = HorizontalOverflow.Shrink
    text.textFill.color = new vec4(0.96, 0.93, 0.86, 1)
    text.renderOrder = 10
    if (this.font) {
      text.font = this.font
    }
  }

  private log(message: string): void {
    if (this.enableLogs) {
      print("RE:ROOM: " + message)
    }
  }
}
