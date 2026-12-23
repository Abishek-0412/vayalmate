import type { Plant } from '@/domain/types'
import { isInWindow } from '@/features/calendar/season'

export const isPlantedIn = (plant: Plant, month: number) => plant.planting.some((w) => isInWindow(month, w))
