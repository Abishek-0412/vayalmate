import { describe, expect, it } from 'vitest'
import { chapterState, steppedChapterState } from './timeline'

const COUNT = 4
const at = (chapter: number, local: number) => (chapter + local) / COUNT

describe('chapterState', () => {
  it('opens on the first crop, whole, with its copy showing', () => {
    expect(chapterState(0, 0, COUNT)).toEqual({ enter: 1, explode: 0, exit: 0, copy: 1, callouts: 0, backdrop: 1 })
  })
  it('shows labels only once the crop is apart', () => {
    const s = chapterState(at(1, 0.7), 1, COUNT)
    expect(s.explode).toBe(1)
    expect(s.callouts).toBe(1)
    expect(s.copy).toBe(0)
  })
  it('clears one crop as the next arrives', () => {
    expect(chapterState(at(1, 0.1), 0, COUNT).exit).toBe(1)
    expect(chapterState(at(1, 0.1), 1, COUNT).enter).toBe(1)
  })
  it('keeps the last crop on screen to the end', () => {
    expect(chapterState(1, 3, COUNT)).toMatchObject({ explode: 1, exit: 0, callouts: 1 })
  })
})

describe('steppedChapterState', () => {
  it('shows exactly one crop at any scroll position', () => {
    for (let p = 0; p <= 1; p += 0.05) {
      const shown = [0, 1, 2, 3].filter((i) => steppedChapterState(p, i, COUNT).enter === 1)
      expect(shown).toHaveLength(1)
    }
  })
})
