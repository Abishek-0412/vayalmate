import { describe, expect, it } from 'vitest'
import { agronomy } from '@/data/agronomy'
import { planField } from './plan'

const crop = (id: string) => agronomy.find((a) => a.cropId === id)!

describe('planField', () => {
  it('works out an acre of maize', () => {
    expect(planField(crop('maize'), 1, 1480)).toEqual({
      plants: 26980, seed: 8, packs: 2, seedCost: 2960, waterLitres: 2023500, pumpHours: 68,
    })
  })
  it('rounds seed up to whole packs', () => {
    expect(planField(crop('sunflower'), 1.5, 940).packs).toBe(2)
  })
  it('plants 71 palms to the acre', () => {
    const plan = planField(crop('coconut'), 1, 180)
    expect(plan.plants).toBe(71)
    expect(plan.packs).toBe(71)
  })
})
