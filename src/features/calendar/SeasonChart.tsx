import { Fragment } from 'react'
import { motion } from 'motion/react'
import { seasons } from '@/data/agronomy'
import { cropById } from '@/data/crops'
import type { CropSeason, MonthWindow } from '@/domain/types'
import { toneSurface } from '@/lib/tone'
import { MONTHS, toSpans } from './season'

interface SeasonChartProps {
  month: number
  onPick: (month: number) => void
}

const describe = (windows: MonthWindow[]) => windows.map((w) => `${MONTHS[w.from - 1]} to ${MONTHS[w.to - 1]}`).join(', ')

function Bars({ season }: { season: CropSeason }) {
  const { tone, name } = cropById[season.cropId]
  const spans = [
    ...season.sow.flatMap(toSpans).map((s) => ({ ...s, kind: 'Plant' })),
    ...season.harvest.flatMap(toSpans).map((s) => ({ ...s, kind: 'Harvest' })),
  ]
  return (
    <div className="relative grid h-16 grid-cols-12 items-center gap-1 md:h-20">
      <p className="sr-only">
        {name}: plant {describe(season.sow)}. Harvest {describe(season.harvest)}.
      </p>
      {spans.map((s, i) => (
        <motion.span
          key={`${s.kind}-${s.from}`}
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          style={{ gridColumn: `${s.from} / ${s.to + 1}`, gridRow: 1 }}
          className={`flex h-11 origin-left items-center overflow-hidden rounded-full px-2 font-semibold md:h-14 md:px-5 ${s.kind === 'Plant' ? toneSurface[tone] : 'border-2 border-ink'}`}
        >
          <span className="max-md:hidden">{s.kind}</span>
        </motion.span>
      ))}
    </div>
  )
}

/** Twelve months across, one crop per row. Filled bars are planting, outlined bars are harvest. */
export function SeasonChart({ month, onPick }: SeasonChartProps) {
  return (
    <div className="grid grid-cols-[4.75rem_minmax(0,1fr)] gap-x-3 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-x-6">
      <span />
      <div className="grid grid-cols-12 gap-1" role="group" aria-label="Pick a month">
        {MONTHS.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={month === i + 1}
            aria-label={name}
            onClick={() => onPick(i + 1)}
            className="h-12 cursor-pointer rounded-full font-semibold transition-colors hover:bg-paper-2 active:bg-rule aria-pressed:bg-ink aria-pressed:text-paper"
          >
            <span className="md:hidden">{name[0]}</span>
            <span className="max-md:hidden">{name.slice(0, 3)}</span>
          </button>
        ))}
      </div>
      {seasons.map((season) => (
        <Fragment key={season.cropId}>
          <p className="flex items-center border-t border-rule font-bold max-md:text-[0.9375rem] md:text-title">{cropById[season.cropId].name}</p>
          <div className="border-t border-rule">
            <Bars season={season} />
          </div>
        </Fragment>
      ))}
      <span />
      <p className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-rule pt-5 text-ink-2">
        <span className="flex items-center gap-2"><span aria-hidden="true" className="h-4 w-9 rounded-full bg-marigold" />Planting</span>
        <span className="flex items-center gap-2"><span aria-hidden="true" className="h-4 w-9 rounded-full border-2 border-ink" />Harvest</span>
        <span>Usual windows in Tamil Nadu</span>
      </p>
    </div>
  )
}
