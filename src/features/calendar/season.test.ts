import { describe, expect, it } from 'vitest'
import { seasons } from '@/data/agronomy'
import { isInWindow, sowingIn, toSpans } from './season'

describe('season windows', () => {
  it('handles a window that runs past December', () => {
    const w = { from: 12, to: 1 }
    expect([11, 12, 1, 2].map((m) => isInWindow(m, w))).toEqual([false, true, true, false])
    expect(toSpans(w)).toEqual([{ from: 12, to: 12 }, { from: 1, to: 1 }])
  })
  it('lists what to sow in a month', () => {
    expect(sowingIn(10, seasons).map((s) => s.cropId)).toEqual(['maize', 'sunflower'])
    expect(sowingIn(4, seasons)).toEqual([])
  })
})
