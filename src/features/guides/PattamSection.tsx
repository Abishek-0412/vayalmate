import { useState } from 'react'
import { PlantLinks } from '@/components/ui/PlantLinks'
import { pattams } from '@/data/guides'
import { plants } from '@/data/plants'
import { MONTHS } from '@/features/calendar/season'
import { isPlantedIn } from '@/features/library/months'
import { nextPattam } from './pattam'

/** The sowing seasons by their Tamil names, with what goes in the ground. */
export function PattamSection() {
  const [pattam, setPattam] = useState(nextPattam)
  const { from, to } = pattam.window
  const crops = plants.filter((p) => isPlantedIn(p, from) && isPlantedIn(p, to))
  return (
    <section className="shell grid gap-10 py-24 md:py-32">
      <h2 className="display max-w-[14ch] text-section">Which pattam is it?</h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-8">
        {pattams.map((p) => (
          <li key={p.name}>
            <button
              type="button"
              aria-pressed={p === pattam}
              onClick={() => setPattam(p)}
              className="grid h-full w-full cursor-pointer content-between gap-5 rounded-card bg-paper-2 p-4 text-left transition-colors hover:bg-rule active:bg-rule aria-pressed:bg-marigold"
            >
              <span>
                <strong className="display block text-xl">{p.name}</strong>
                <span lang="ta" className="font-tamil">{p.tamil}</span>
              </span>
              <span>{MONTHS[p.window.from - 1].slice(0, 3)} to {MONTHS[p.window.to - 1].slice(0, 3)}</span>
            </button>
          </li>
        ))}
      </ul>
      <div aria-live="polite" className="grid gap-6">
        <p className="text-title font-semibold">{pattam.name}pattam, {MONTHS[from - 1]} to {MONTHS[to - 1]}. Good for planting:</p>
        <PlantLinks ids={crops.map((c) => c.id)} />
      </div>
    </section>
  )
}
