import india from '@svg-maps/india'
import { describe, expect, it } from 'vitest'
import { farmPages } from './navigation'
import { guideGroups } from './guides'
import { pairings } from './pairings'
import { findPlant, plantImage, plants } from './plants'
import { leaders, states } from './states'

describe('crop data', () => {
  it('has a picture for every crop that is named anywhere', () => {
    const named = [...plants.map((p) => p.id), ...states.flatMap((s) => s.crops), ...leaders.map((l) => l.plant), ...pairings.flatMap((p) => [p.main, ...p.stages.flatMap((s) => s.partners.map((x) => x.plant))]), ...farmPages.map((p) => p.image), ...guideGroups.map((g) => g.image)]
    expect(named.filter((id) => !plantImage(id))).toEqual([])
  })
  it('describes every region on the map once', () => {
    expect(states.map((s) => s.id).sort()).toEqual(india.locations.map((l) => l.id).sort())
  })
  it('links every main crop to a library page', () => {
    expect(pairings.filter((p) => !findPlant(p.main))).toEqual([])
  })
  it('counts the library correctly on the menu', () => {
    expect(farmPages[0].line).toContain(String(plants.length))
  })
  it('ranks leaders from the largest share down', () => {
    for (const { top } of leaders) expect([...top].sort((a, b) => b.share - a.share)).toEqual(top)
  })
})
