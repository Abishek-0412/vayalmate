import { MONTHS } from '@/features/calendar/season'
import type { Plant } from '@/domain/types'
import { isPlantedIn } from './months'

/** Twelve months, with the planting months filled in. */
export function MonthStrip({ plant }: { plant: Plant }) {
  const planted = MONTHS.filter((_, i) => isPlantedIn(plant, i + 1))
  return (
    <div>
      <p className="sr-only">Plant in {new Intl.ListFormat('en-GB').format(planted)}.</p>
      <ol aria-hidden="true" className="grid grid-cols-6 gap-1.5 sm:grid-cols-12">
        {MONTHS.map((month, i) => (
          <li key={month} className={`grid h-14 place-items-center rounded-full font-semibold ${isPlantedIn(plant, i + 1) ? 'bg-ink text-paper' : 'border-2 border-rule text-ink-2'}`}>
            {month.slice(0, 3)}
          </li>
        ))}
      </ol>
    </div>
  )
}
