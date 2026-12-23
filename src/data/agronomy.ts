import type { CropAgronomy, CropSeason } from '@/domain/types'

/** Typical figures for irrigated fields in Tamil Nadu. A guide, not advice for one field. */
export const agronomy: CropAgronomy[] = [
  { cropId: 'maize', spacing: [0.6, 0.25], seed: { perAcre: 8, unit: 'kg', packSize: 4 }, waterMm: 500, daysToHarvest: 105 },
  { cropId: 'sunflower', spacing: [0.6, 0.3], seed: { perAcre: 2, unit: 'kg', packSize: 2 }, waterMm: 450, daysToHarvest: 90 },
  { cropId: 'tomato', spacing: [0.6, 0.45], seed: { perAcre: 40, unit: 'g', packSize: 10 }, waterMm: 600, daysToHarvest: 75 },
  { cropId: 'coconut', spacing: [7.5, 7.5], seed: { perAcre: 71, unit: 'saplings', packSize: 1 }, waterMm: 650, daysToHarvest: 1640 },
]

export const seasons: CropSeason[] = [
  { cropId: 'maize', sow: [{ from: 6, to: 7 }, { from: 10, to: 11 }], harvest: [{ from: 9, to: 9 }, { from: 1, to: 2 }], note: 'Sow with the first good rain.' },
  { cropId: 'sunflower', sow: [{ from: 6, to: 7 }, { from: 10, to: 11 }], harvest: [{ from: 9, to: 9 }, { from: 1, to: 2 }], note: 'Avoid flowering in heavy rain.' },
  { cropId: 'tomato', sow: [{ from: 6, to: 7 }, { from: 11, to: 12 }], harvest: [{ from: 9, to: 10 }, { from: 2, to: 4 }], note: 'Raise seedlings in trays first.' },
  { cropId: 'coconut', sow: [{ from: 6, to: 7 }, { from: 12, to: 1 }], harvest: [{ from: 2, to: 5 }, { from: 8, to: 11 }], note: 'Dig pits a month before planting.' },
]
