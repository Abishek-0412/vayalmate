import type { CropId } from '@/domain/types'
import Coconut from './Coconut'
import Maize from './Maize'
import Sunflower from './Sunflower'
import Tomato from './Tomato'
import type { CropModel } from './types'

interface CropModelEntry {
  Model: CropModel
  /** Scale while whole and while apart, so both fill the same frame. */
  scale: { whole: number; apart: number }
}

/** To add a crop: write its model, list it here, and describe it in data/crops.ts. */
export const cropModels: Record<CropId, CropModelEntry> = {
  maize: { Model: Maize, scale: { whole: 0.94, apart: 0.84 } },
  coconut: { Model: Coconut, scale: { whole: 1.02, apart: 0.64 } },
  sunflower: { Model: Sunflower, scale: { whole: 1.12, apart: 0.96 } },
  tomato: { Model: Tomato, scale: { whole: 1.16, apart: 0.74 } },
}
