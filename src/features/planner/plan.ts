import type { CropAgronomy } from '@/domain/types'

const SQUARE_METRES_PER_ACRE = 4047
/** One millimetre of water over a square metre is one litre. */
const LITRES_PER_MM_ACRE = SQUARE_METRES_PER_ACRE
/** A 2 inch petrol pump. */
export const PUMP_LITRES_PER_HOUR = 30000

export interface FieldPlan {
  plants: number
  seed: number
  packs: number
  seedCost: number
  waterLitres: number
  pumpHours: number
}

/** What a field needs, from its crop, its size and the price of one pack of seed. */
export function planField(crop: CropAgronomy, acres: number, packPrice: number): FieldPlan {
  const [row, plant] = crop.spacing
  const seed = Math.ceil(crop.seed.perAcre * acres)
  const packs = Math.ceil((crop.seed.perAcre * acres) / crop.seed.packSize)
  const waterLitres = crop.waterMm * LITRES_PER_MM_ACRE * acres
  return {
    plants: Math.floor((SQUARE_METRES_PER_ACRE * acres) / (row * plant)),
    seed,
    packs,
    seedCost: packs * packPrice,
    waterLitres,
    pumpHours: Math.ceil(waterLitres / PUMP_LITRES_PER_HOUR),
  }
}
