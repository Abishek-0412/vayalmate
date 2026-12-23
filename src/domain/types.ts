export type CropId = 'maize' | 'coconut' | 'sunflower' | 'tomato'
export type CategoryId = 'seed' | 'till' | 'spray' | 'water' | 'cut'
export type Tone = 'sky' | 'marigold' | 'pink' | 'lime'

/** A part of the opened crop: where its label starts and how long its line is. */
export interface CropLayer {
  name: string
  fact: string
  at: [x: number, y: number]
  reach: number
  side: 'left' | 'right'
}

export interface Crop {
  id: CropId
  name: string
  tamil: string
  tone: Tone
  headline: string
  line: string
  layers: CropLayer[]
  productSlug: string
}

export interface Product {
  slug: string
  name: string
  category: CategoryId
  /** Rupees. */
  price: number
  unit: string
  summary: string
  detail: string
  image: string
  imageAlt: string
  /** Cut-outs sit on a colour, photographs fill their frame. */
  imageKind: 'cutout' | 'photo'
  tone: Tone
  models?: string[]
  specs: [label: string, value: string][]
}

export interface Dealer {
  name: string
  town: string
  state: string
  offers: ('Sales' | 'Service' | 'Spares')[]
}

export interface MonthWindow {
  /** 1 to 12, inclusive. A window may run past December, such as 12 to 1. */
  from: number
  to: number
}

export interface CropSeason {
  cropId: CropId
  sow: MonthWindow[]
  harvest: MonthWindow[]
  note: string
}

export interface CropAgronomy {
  cropId: CropId
  /** Metres between rows and between plants. */
  spacing: [row: number, plant: number]
  seed: { perAcre: number; unit: 'kg' | 'g' | 'saplings'; packSize: number }
  /** Millimetres over one crop, or over one year for a palm. */
  waterMm: number
  daysToHarvest: number
}

export type PlantKind = 'grain' | 'pulse' | 'vegetable' | 'fruit' | 'spice' | 'estate'
export type SoilId = 'red' | 'black' | 'alluvial' | 'laterite' | 'sandy' | 'forest'

/** One entry of the crop library. `id` is also the name of its picture. */
export interface Plant {
  id: string
  name: string
  tamil: string
  kind: PlantKind
  line: string
  planting: MonthWindow[]
  spacing: string
  soils: SoilId[]
  soilNote: string
  /** The acidity it does best in, where the guide gives one. */
  ph?: [min: number, max: number]
  harvest: string
}

/** A crop grown beside the main one. */
export interface Partner {
  plant: string
  /** Rows of the main crop, then rows of this one. Without it, the partner fills the gaps between trees. */
  rows?: [main: number, partner: number]
  /** The pair is recommended, but the guide gives no ratio, so ours is only for the drawing. */
  isExampleRatio?: boolean
  why: string
}

/** The partners that suit one stage of the main crop, such as a palm's age. */
export interface PairingStage {
  label: string
  note: string
  partners: Partner[]
}

export interface Pairing {
  main: string
  stages: PairingStage[]
}

export interface StateCrops {
  /** Region id in the map. */
  id: string
  name: string
  crops: string[]
  note: string
}

export interface CropLeaders {
  plant: string
  top: { state: string; share: number }[]
}

export interface SoilLayer {
  name: string
  fact: string
  /** Light and dark grains of this layer. */
  colors: [string, string]
}

export interface Soil {
  id: SoilId
  name: string
  where: string
  line: string
  care: string
  layers: SoilLayer[]
}

export interface Guide {
  title: string
  steps: string[]
  source?: SourceId
}

export interface GuideGroup {
  id: string
  name: string
  tone: Tone
  image: string
  guides: Guide[]
}

export type SourceId = 'fields' | 'gardens' | 'palms' | 'soilChart' | 'survey'
