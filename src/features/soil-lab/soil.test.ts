import { describe, expect, it } from 'vitest'
import { bandOf, readings, textureOf, toPercent } from './soil'

describe('textureOf', () => {
  it.each([
    [92, 5, 3, 'Sand'], [82, 12, 6, 'Loamy sand'], [65, 25, 10, 'Sandy loam'], [40, 40, 20, 'Loam'], [20, 65, 15, 'Silt loam'], [5, 88, 7, 'Silt'],
    [60, 13, 27, 'Sandy clay loam'], [33, 33, 34, 'Clay loam'], [10, 56, 34, 'Silty clay loam'], [52, 6, 42, 'Sandy clay'], [6, 47, 47, 'Silty clay'], [20, 20, 60, 'Clay'],
  ])('%i sand, %i silt, %i clay is %s', (sand, silt, clay, expected) => {
    expect(textureOf({ sand, silt, clay })).toBe(expected)
  })
})

it('turns jar heights into percentages', () => {
  expect(toPercent({ sand: 30, silt: 15, clay: 15 })).toEqual({ sand: 50, silt: 25, clay: 25 })
})

it('rates readings by the TNAU chart', () => {
  const band = (id: string, v: number) => bandOf(readings.find((r) => r.id === id)!, v).name
  expect([band('nitrogen', 239), band('nitrogen', 240), band('nitrogen', 480)]).toEqual(['Low', 'Medium', 'High'])
  expect([band('potassium', 109), band('potassium', 280)]).toEqual(['Low', 'High'])
  expect([band('ph', 5.9), band('ph', 7), band('ph', 9.2)]).toEqual(['Acid', 'Normal', 'Alkaline'])
})
