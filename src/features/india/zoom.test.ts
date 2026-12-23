import { expect, it } from 'vitest'
import { zoomTo } from './zoom'

const map = { x: 0, y: 0, width: 600, height: 700 }

it('does not move for a state already in the middle', () => {
  const { x, y } = zoomTo({ x: 250, y: 300, width: 100, height: 100 }, map)
  expect([x, y].map(Math.abs)).toEqual([0, 0])
})

it('moves right for a state on the left, and caps the zoom', () => {
  const { x, scale } = zoomTo({ x: 0, y: 345, width: 4, height: 10 }, map)
  expect(x).toBeGreaterThan(0)
  expect(scale).toBe(4.2)
})
