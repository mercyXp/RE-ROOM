/**
 * Builds the colored boxes RE:ROOM uses until real furniture is imported.
 *
 * Lens Studio does not show a mesh without a material. Pass an Unlit
 * material and this file clones it per piece so each color is independent.
 * The Base Color parameter on that material must stay named baseColor.
 *
 * MeshBuilder API:
 * https://docs.lensstudio.com/api/lens-scripting/MeshBuilder
 */

import { Rgb } from "./ReRoomPalette"

interface MeshLayout {
  name: string
  components: number
}

const liveBuilders: MeshBuilder[] = []
const meshCache: { [key: string]: RenderMesh } = {}

/**
 * Box centered on the object's origin. Width, height, and depth are centimeters.
 * The mesh is cached by size so identical parts share one RenderMesh.
 */
export function getBoxMesh(width: number, height: number, depth: number): RenderMesh {
  const key = width.toFixed(2) + "x" + height.toFixed(2) + "x" + depth.toFixed(2)
  const cached = meshCache[key]
  if (cached) {
    return cached
  }

  const builder = new MeshBuilder([
    { name: "position", components: 3 },
    { name: "normal", components: 3 },
    { name: "texture0", components: 2 },
  ] as MeshLayout[])
  builder.topology = MeshTopology.Triangles
  builder.indexType = MeshIndexType.UInt16

  const hx = width * 0.5
  const hy = height * 0.5
  const hz = depth * 0.5

  // Each face has its own four vertices so the lighting normal stays flat.
  const faces: { normal: number[]; verts: number[][] }[] = [
    {
      normal: [0, 0, 1],
      verts: [
        [-hx, -hy, hz],
        [hx, -hy, hz],
        [hx, hy, hz],
        [-hx, hy, hz],
      ],
    },
    {
      normal: [0, 0, -1],
      verts: [
        [hx, -hy, -hz],
        [-hx, -hy, -hz],
        [-hx, hy, -hz],
        [hx, hy, -hz],
      ],
    },
    {
      normal: [1, 0, 0],
      verts: [
        [hx, -hy, hz],
        [hx, -hy, -hz],
        [hx, hy, -hz],
        [hx, hy, hz],
      ],
    },
    {
      normal: [-1, 0, 0],
      verts: [
        [-hx, -hy, -hz],
        [-hx, -hy, hz],
        [-hx, hy, hz],
        [-hx, hy, -hz],
      ],
    },
    {
      normal: [0, 1, 0],
      verts: [
        [-hx, hy, hz],
        [hx, hy, hz],
        [hx, hy, -hz],
        [-hx, hy, -hz],
      ],
    },
    {
      normal: [0, -1, 0],
      verts: [
        [-hx, -hy, -hz],
        [hx, -hy, -hz],
        [hx, -hy, hz],
        [-hx, -hy, hz],
      ],
    },
  ]

  const interleaved: number[] = []
  const indices: number[] = []
  let vertex = 0
  for (let faceIndex = 0; faceIndex < faces.length; faceIndex++) {
    const face = faces[faceIndex]
    const uvs = [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ]
    for (let corner = 0; corner < 4; corner++) {
      const point = face.verts[corner]
      interleaved.push(
        point[0],
        point[1],
        point[2],
        face.normal[0],
        face.normal[1],
        face.normal[2],
        uvs[corner][0],
        uvs[corner][1]
      )
    }
    indices.push(vertex, vertex + 1, vertex + 2, vertex, vertex + 2, vertex + 3)
    vertex += 4
  }

  builder.appendVerticesInterleaved(interleaved)
  builder.appendIndices(indices)
  if (!builder.isValid()) {
    print("RE:ROOM: box mesh data is invalid for " + key)
  }

  const mesh = builder.getMesh()
  builder.updateMesh()
  // Keep the builder alive. The RenderMesh stays linked to it.
  liveBuilders.push(builder)
  meshCache[key] = mesh
  return mesh
}

/**
 * Creates a child box and tints a clone of the shared material.
 * Returns the visual so callers can recolor it later (wall swatches).
 */
export function createColoredBox(
  parent: SceneObject,
  name: string,
  size: [number, number, number],
  localPosition: [number, number, number],
  material: Material,
  color: Rgb
): RenderMeshVisual {
  const object = global.scene.createSceneObject(name)
  object.setParent(parent)
  const transform = object.getTransform()
  transform.setLocalPosition(new vec3(localPosition[0], localPosition[1], localPosition[2]))
  transform.setLocalRotation(quat.quatIdentity())
  transform.setLocalScale(new vec3(1, 1, 1))

  const visual = object.createComponent("Component.RenderMeshVisual") as RenderMeshVisual
  visual.mesh = getBoxMesh(size[0], size[1], size[2])
  tintVisual(visual, material, color)
  return visual
}

/** Clones the material so this visual's color does not change the others. */
export function tintVisual(visual: RenderMeshVisual, material: Material, color: Rgb): void {
  const clone = material.clone()
  visual.mainMaterial = clone
  if (!clone.mainPass) {
    print("RE:ROOM: material has no main pass. Use an Unlit material.")
    return
  }
  clone.mainPass.baseColor = new vec4(color.r, color.g, color.b, 1)
}

export function findComponent<T extends Component>(root: SceneObject, typeName: string): T | null {
  const onRoot = root.getComponent(typeName) as T
  if (onRoot) {
    return onRoot
  }
  const count = root.getChildrenCount()
  for (let i = 0; i < count; i++) {
    const found = findComponent<T>(root.getChild(i), typeName)
    if (found) {
      return found
    }
  }
  return null
}
