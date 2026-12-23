import { expect, it } from 'vitest'
import { isPartnerRow, layField } from './field'

it.each([[[6, 1]], [[4, 1]], [[1, 2]], [[6, 2]], [[2, 2]]] as [[number, number]][])('keeps a ratio of %j', (rows) => {
  const period = rows[0] + rows[1]
  const partners = Array.from({ length: period * 4 }, (_, i) => isPartnerRow(i - period * 2, rows)).filter(Boolean)
  expect(partners).toHaveLength(rows[1] * 4)
  expect(isPartnerRow(0, rows)).toBe(true)
})

it('draws far plants first and keeps the page light', () => {
  const field = layField([4, 1])
  expect(field[0].depth).toBeGreaterThan(field[field.length - 1].depth)
  expect(field.length).toBeLessThan(150)
})
