import { clamp01 } from '@/lib/math'

export interface Mix {
  sand: number
  silt: number
  clay: number
}

/** Layer heights in the jar as percentages. */
export function toPercent({ sand, silt, clay }: Mix): Mix {
  const total = sand + silt + clay || 1
  return { sand: (sand / total) * 100, silt: (silt / total) * 100, clay: (clay / total) * 100 }
}

export type Texture = 'Sand' | 'Loamy sand' | 'Sandy loam' | 'Loam' | 'Silt loam' | 'Silt' | 'Sandy clay loam' | 'Clay loam' | 'Silty clay loam' | 'Sandy clay' | 'Silty clay' | 'Clay'

/** The USDA texture triangle. Takes percentages. */
export function textureOf({ sand, silt, clay }: Mix): Texture {
  if (silt + 1.5 * clay < 15) return 'Sand'
  if (silt + 2 * clay < 30) return 'Loamy sand'
  if ((clay >= 7 && clay < 20 && sand > 52) || (clay < 7 && silt < 50)) return 'Sandy loam'
  if (clay >= 7 && clay < 27 && silt >= 28 && silt < 50) return 'Loam'
  if (silt >= 80 && clay < 12) return 'Silt'
  if (silt >= 50 && clay < 27) return 'Silt loam'
  if (clay >= 20 && clay < 35 && silt < 28 && sand > 45) return 'Sandy clay loam'
  if (clay >= 27 && clay < 40 && sand > 20) return 'Clay loam'
  if (clay >= 27 && clay < 40) return 'Silty clay loam'
  if (clay >= 35 && sand > 45) return 'Sandy clay'
  if (clay >= 40 && silt >= 40) return 'Silty clay'
  return 'Clay'
}

type Feel = 'light' | 'middle' | 'heavy'
const feelOf: Record<Texture, Feel> = {
  Sand: 'light', 'Loamy sand': 'light', 'Sandy loam': 'light',
  Loam: 'middle', 'Silt loam': 'middle', Silt: 'middle', 'Sandy clay loam': 'middle',
  'Clay loam': 'heavy', 'Silty clay loam': 'heavy', 'Sandy clay': 'heavy', 'Silty clay': 'heavy', Clay: 'heavy',
}
const advice: Record<Feel, { line: string; crops: string[] }> = {
  light: { line: 'Drains fast. Water little and often, and split the fertiliser into small doses.', crops: ['groundnut', 'cashew', 'cowpea', 'moringa'] },
  middle: { line: 'The easy one. It holds water and still drains, so most crops will do well.', crops: ['banana', 'tomato', 'maize', 'turmeric'] },
  heavy: { line: 'Holds water for a long time. Keep the drains open and stay off it when wet.', crops: ['rice', 'cotton', 'sorghum', 'sugarcane'] },
}
export const adviceFor = (texture: Texture) => advice[feelOf[texture]]

export interface Reading {
  id: 'ph' | 'salt' | 'carbon' | 'nitrogen' | 'phosphorus' | 'potassium'
  label: string
  unit: string
  min: number
  max: number
  step: number
  start: number
  /** Upper edge of every band but the last, from the TNAU rating chart. */
  bands: { below: number; name: string; advice: string; isGood?: boolean }[]
}

export const readings: Reading[] = [
  { id: 'ph', label: 'pH', unit: '', min: 4, max: 10, step: 0.1, start: 7.2, bands: [
    { below: 6, name: 'Acid', advice: 'Ask the lab for a lime dose.' },
    { below: 8.5, name: 'Normal', advice: 'Fine for most crops.', isGood: true },
    { below: Infinity, name: 'Alkaline', advice: 'Ask the lab for a gypsum dose.' },
  ] },
  { id: 'salt', label: 'Salt (EC)', unit: 'dS/m', min: 0, max: 6, step: 0.1, start: 0.4, bands: [
    { below: 1, name: 'Normal', advice: 'Safe to sow.', isGood: true },
    { below: 2, name: 'Watch', advice: 'May slow germination.' },
    { below: 4, name: 'High', advice: 'Hurts sensitive crops. Improve drainage.' },
    { below: Infinity, name: 'Harmful', advice: 'Harms most crops. Get local advice first.' },
  ] },
  { id: 'carbon', label: 'Organic carbon', unit: '%', min: 0, max: 1.5, step: 0.05, start: 0.4, bands: [
    { below: 0.5, name: 'Low', advice: 'Add manure or grow a green manure crop.' },
    { below: 0.75, name: 'Medium', advice: 'Keep adding compost each year.' },
    { below: Infinity, name: 'High', advice: 'Good. Keep residues on the field.', isGood: true },
  ] },
  { id: 'nitrogen', label: 'Nitrogen (N)', unit: 'kg/ha', min: 0, max: 700, step: 10, start: 210, bands: [
    { below: 240, name: 'Low', advice: 'Do not skip a split dose. A pulse in rotation helps.' },
    { below: 480, name: 'Medium', advice: 'The usual dose fits.', isGood: true },
    { below: Infinity, name: 'High', advice: 'You may be able to use less. Ask the lab.', isGood: true },
  ] },
  { id: 'phosphorus', label: 'Phosphorus (P)', unit: 'kg/ha', min: 0, max: 50, step: 1, start: 16, bands: [
    { below: 11, name: 'Low', advice: 'Place phosphorus near the roots at sowing.' },
    { below: 22, name: 'Medium', advice: 'The usual dose fits.', isGood: true },
    { below: Infinity, name: 'High', advice: 'You may be able to use less. Ask the lab.', isGood: true },
  ] },
  { id: 'potassium', label: 'Potassium (K)', unit: 'kg/ha', min: 0, max: 500, step: 10, start: 300, bands: [
    { below: 110, name: 'Low', advice: 'Banana, tapioca and coconut will feel it first.' },
    { below: 280, name: 'Medium', advice: 'The usual dose fits.', isGood: true },
    { below: Infinity, name: 'High', advice: 'You may be able to use less. Ask the lab.', isGood: true },
  ] },
]

export const bandOf = (reading: Reading, value: number) => reading.bands.find((b) => value < b.below) ?? reading.bands[reading.bands.length - 1]
export const positionOf = (reading: Reading, value: number) => clamp01((value - reading.min) / (reading.max - reading.min))
