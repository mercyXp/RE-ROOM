/**
 * RE:ROOM design data.
 *
 * Colors, copy, placeholder sizes, and wall swatches live here so the
 * scene scripts stay focused on behaviour. Units for sizes and positions
 * are centimeters, which is the Spectacles world unit.
 *
 * These are original placeholder descriptions. They are not 3D models,
 * not textures, and not prices.
 */

export type DesignModeId = "refresh" | "reimagine" | "elevate"

export type PieceKind = "furniture" | "decor" | "lamp"

/** box = one block, sofa/chair/table/lamp = a few blocks so the shape reads. */
export type PieceShape = "box" | "sofa" | "chair" | "table" | "lamp"

export interface Rgb {
  r: number
  g: number
  b: number
}

export interface PieceSpec {
  id: string
  label: string
  kind: PieceKind
  shape: PieceShape
  /** Width, height, depth in centimeters. */
  size: [number, number, number]
  color: Rgb
  /** Center of the piece, in centimeters, relative to the mode root. */
  localPosition: [number, number, number]
}

export interface SwatchSpec {
  name: string
  color: Rgb
  /** Horizontal bands. A simple original stripe layout, not a copied pattern. */
  banded: boolean
  bandColors: Rgb[]
}

export interface ModeDefinition {
  id: DesignModeId
  title: string
  /** Short line shown in the instruction card. */
  line: string
  /** Relative spend across the three modes. Not a price. */
  affordability: string
  /** What that relative spend is about. Not a quote. */
  spendNote: string
  pieces: PieceSpec[]
  swatches: SwatchSpec[]
}

/** Warm ivory, charcoal, soft sage, and earthy tones from the design brief. */
export const Palette = {
  ivory: { r: 0.95, g: 0.91, b: 0.84 },
  ivoryDeep: { r: 0.84, g: 0.78, b: 0.68 },
  charcoal: { r: 0.2, g: 0.18, b: 0.17 },
  charcoalSoft: { r: 0.32, g: 0.29, b: 0.27 },
  sage: { r: 0.55, g: 0.64, b: 0.56 },
  sageDeep: { r: 0.38, g: 0.46, b: 0.4 },
  clay: { r: 0.64, g: 0.42, b: 0.3 },
  terracotta: { r: 0.7, g: 0.38, b: 0.26 },
  wood: { r: 0.52, g: 0.36, b: 0.22 },
  indigo: { r: 0.16, g: 0.22, b: 0.36 },
  brass: { r: 0.71, g: 0.56, b: 0.3 },
}

const ivoryBand = Palette.ivory
const clayBand = Palette.clay
const indigoBand = Palette.indigo
const brassBand = Palette.brass
const charcoalBand = Palette.charcoal

export const MODES: ModeDefinition[] = [
  {
    id: "refresh",
    title: "Refresh",
    line: "Small changes. A fresh feeling.",
    affordability: "Lowest of the three modes",
    spendNote:
      "Illustrative only, not a quote: cushions, a small lamp, and a wall finish.",
    swatches: [
      { name: "Warm ivory", color: Palette.ivory, banded: false, bandColors: [] },
      { name: "Soft sage", color: Palette.sage, banded: false, bandColors: [] },
      { name: "Terracotta", color: Palette.terracotta, banded: false, bandColors: [] },
    ],
    pieces: [
      {
        id: "rug",
        label: "Rug",
        kind: "decor",
        shape: "box",
        size: [130, 2, 90],
        color: Palette.ivoryDeep,
        localPosition: [0, 1, 10],
      },
      {
        id: "cushion",
        label: "Sage cushion",
        kind: "decor",
        shape: "box",
        size: [46, 16, 46],
        color: Palette.sage,
        localPosition: [-28, 18, 10],
      },
      {
        id: "throw",
        label: "Clay throw",
        kind: "decor",
        shape: "box",
        size: [54, 8, 36],
        color: Palette.terracotta,
        localPosition: [24, 14, 18],
      },
      {
        id: "lamp",
        label: "Floor lamp",
        kind: "lamp",
        shape: "lamp",
        size: [22, 112, 22],
        color: Palette.brass,
        localPosition: [78, 56, -8],
      },
    ],
  },
  {
    id: "reimagine",
    title: "Reimagine",
    line: "A different look. A new identity.",
    affordability: "Middle of the three modes",
    spendNote:
      "Illustrative only, not a quote: seating, a table, and a banded wall.",
    swatches: [
      {
        name: "Clay bands",
        color: Palette.clay,
        banded: true,
        bandColors: [clayBand, ivoryBand, indigoBand],
      },
      { name: "Deep sage", color: Palette.sageDeep, banded: false, bandColors: [] },
      { name: "Indigo", color: Palette.indigo, banded: false, bandColors: [] },
    ],
    pieces: [
      {
        id: "rug",
        label: "Rug",
        kind: "decor",
        shape: "box",
        size: [230, 2, 170],
        color: Palette.sageDeep,
        localPosition: [10, 1, 40],
      },
      {
        id: "sofa",
        label: "Sofa",
        kind: "furniture",
        shape: "sofa",
        size: [180, 74, 84],
        color: Palette.charcoal,
        localPosition: [0, 37, 0],
      },
      {
        id: "table",
        label: "Coffee table",
        kind: "furniture",
        shape: "table",
        size: [100, 40, 56],
        color: Palette.wood,
        localPosition: [0, 20, 100],
      },
      {
        id: "chair",
        label: "Accent chair",
        kind: "furniture",
        shape: "chair",
        size: [64, 86, 66],
        color: Palette.clay,
        localPosition: [132, 43, 24],
      },
      {
        id: "vessel",
        label: "Vessel",
        kind: "decor",
        shape: "box",
        size: [16, 26, 16],
        color: Palette.indigo,
        localPosition: [18, 53, 100],
      },
    ],
  },
  {
    id: "elevate",
    title: "Elevate",
    line: "Everyday spaces. A more refined experience.",
    affordability: "Highest of the three modes",
    spendNote:
      "Illustrative only, not a quote: coordinated seating, a finish, and layered light.",
    swatches: [
      { name: "Charcoal", color: Palette.charcoal, banded: false, bandColors: [] },
      { name: "Warm ivory", color: Palette.ivory, banded: false, bandColors: [] },
      {
        name: "Brass bands",
        color: Palette.charcoal,
        banded: true,
        bandColors: [charcoalBand, brassBand, ivoryBand],
      },
    ],
    pieces: [
      {
        id: "rug",
        label: "Rug",
        kind: "decor",
        shape: "box",
        size: [240, 2, 180],
        color: Palette.charcoalSoft,
        localPosition: [0, 1, 46],
      },
      {
        id: "sofa",
        label: "Sofa",
        kind: "furniture",
        shape: "sofa",
        size: [200, 70, 90],
        color: Palette.ivory,
        localPosition: [0, 35, 0],
      },
      {
        id: "table",
        label: "Coffee table",
        kind: "furniture",
        shape: "table",
        size: [110, 34, 60],
        color: Palette.charcoal,
        localPosition: [0, 17, 108],
      },
      {
        id: "side",
        label: "Side table",
        kind: "furniture",
        shape: "table",
        size: [42, 52, 42],
        color: Palette.wood,
        localPosition: [-140, 26, 16],
      },
      {
        id: "lamp",
        label: "Statement lamp",
        kind: "lamp",
        shape: "lamp",
        size: [26, 120, 26],
        color: Palette.brass,
        localPosition: [140, 60, -6],
      },
    ],
  },
]

export function modeById(id: DesignModeId): ModeDefinition {
  for (let i = 0; i < MODES.length; i++) {
    if (MODES[i].id === id) {
      return MODES[i]
    }
  }
  return MODES[0]
}

export function kindFromName(name: string): PieceKind {
  const lower = name.toLowerCase()
  if (lower.indexOf("lamp") >= 0 || lower.indexOf("light") >= 0) {
    return "lamp"
  }
  if (
    lower.indexOf("cushion") >= 0 ||
    lower.indexOf("rug") >= 0 ||
    lower.indexOf("vase") >= 0 ||
    lower.indexOf("vessel") >= 0 ||
    lower.indexOf("decor") >= 0 ||
    lower.indexOf("art") >= 0
  ) {
    return "decor"
  }
  return "furniture"
}
