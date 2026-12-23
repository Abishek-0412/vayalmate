import { PlantLinks } from '@/components/ui/PlantLinks'
import { leaders, states } from '@/data/states'
import { plantName } from '@/data/plants'
import type { StateCrops } from '@/domain/types'

const byName = [...states].sort((a, b) => a.name.localeCompare(b.name))
const PLACES = ['Largest', 'Second largest', 'Third largest']

function Places({ state }: { state: StateCrops }) {
  const places = leaders.flatMap(({ plant, top }) => {
    const i = top.findIndex((t) => t.state === state.id)
    return i < 0 ? [] : [{ plant, place: PLACES[i], share: top[i].share }]
  })
  if (!places.length) return null
  return (
    <ul className="border-t border-field-2">
      {places.map((p) => (
        <li key={p.plant} className="flex justify-between gap-4 border-b border-field-2 py-3">
          <span>{p.place} {plantName(p.plant).toLowerCase()} harvest</span>
          <strong className="tabular-nums">{Math.round(p.share)}%</strong>
        </li>
      ))}
    </ul>
  )
}

export function StatePanel({ state, onSelect }: { state?: StateCrops; onSelect: (id: string) => void }) {
  return (
    <div className="grid gap-7">
      <label className="grid max-w-sm gap-2 font-semibold">
        State or territory
        <select
          value={state?.id ?? ''}
          onChange={(e) => onSelect(e.target.value)}
          className="h-12 cursor-pointer rounded-full border-r-16 border-transparent bg-paper px-5 text-ink outline-offset-3 focus-visible:outline-3 focus-visible:outline-paper"
        >
          <option value="">All of India</option>
          {byName.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </label>
      <div aria-live="polite" className="grid gap-7">
        {state ? (
          <>
            <div className="grid gap-4">
              <h2 className="display text-figure text-paper">{state.name}</h2>
              <p className="max-w-[44ch] text-lead">{state.note}</p>
            </div>
            <PlantLinks ids={state.crops} />
            <Places state={state} />
          </>
        ) : (
          <p className="max-w-[36ch] text-title">Pick a state on the map to see what its fields are known for.</p>
        )}
      </div>
    </div>
  )
}
