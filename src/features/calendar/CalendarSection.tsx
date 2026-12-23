import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Reveal } from '@/components/ui/Reveal'
import { seasons } from '@/data/agronomy'
import { cropById } from '@/data/crops'
import type { CropSeason } from '@/domain/types'
import { SeasonChart } from './SeasonChart'
import { MONTHS, harvestingIn, sowingIn } from './season'

const names = (list: CropSeason[]) => new Intl.ListFormat('en-GB').format(list.map((s) => cropById[s.cropId].name.toLowerCase()))

function describeMonth(month: number) {
  const sow = sowingIn(month, seasons)
  const harvest = harvestingIn(month, seasons)
  if (sow.length) return { headline: `In ${MONTHS[month - 1]}, plant ${names(sow)}.`, notes: sow.map((s) => s.note) }
  if (harvest.length) return { headline: `In ${MONTHS[month - 1]}, harvest ${names(harvest)}.`, notes: ['Nothing to plant. Clean and service your machines.'] }
  return { headline: `In ${MONTHS[month - 1]}, rest the soil.`, notes: ['Plough once and let the sun work on it.'] }
}

export function CalendarSection() {
  const [month, setMonth] = useState(() => new Date().getMonth() + 1)
  const { headline, notes } = describeMonth(month)
  return (
    <section id="calendar" className="shell scroll-mt-24 py-28 md:py-40">
      <div className="mb-12 min-h-[12rem] md:min-h-[15rem]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={month}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16, transition: { duration: 0.12 } }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="display max-w-[20ch] text-section">{headline}</h2>
            <p className="mt-5 max-w-[60ch] text-lead text-ink-2">{notes.join(' ')}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <Reveal>
        <SeasonChart month={month} onPick={setMonth} />
      </Reveal>
    </section>
  )
}
