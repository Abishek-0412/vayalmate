import { motion } from 'motion/react'
import { ChoicePills } from '@/components/ui/ChoicePills'
import { plantName } from '@/data/plants'
import { findState, leaders } from '@/data/states'
import { rankFill } from './rank'
import type { CropLeaders } from '@/domain/types'

const choices = leaders.map((l) => ({ value: l.plant, label: plantName(l.plant) }))

export function LeaderPanel({ crop, onSelect }: { crop: CropLeaders; onSelect: (plant: string) => void }) {
  const most = crop.top[0].share
  return (
    <div className="grid gap-8">
      <ChoicePills isOnDark label="Crop" choices={choices} value={crop.plant} onChange={onSelect} />
      <div aria-live="polite" className="grid gap-6">
        <h2 className="display text-3xl text-paper">Who grows the most {plantName(crop.plant).toLowerCase()}</h2>
        <ol className="grid gap-5">
          {crop.top.map(({ state, share }, i) => (
            <li key={`${crop.plant}-${state}`} className="grid gap-2">
              <p className="flex justify-between gap-4 text-title font-semibold">
                {findState(state)?.name}
                <span className="tabular-nums">{share.toFixed(1)}%</span>
              </p>
              <div aria-hidden="true" className="h-3 overflow-clip rounded-full bg-field-2">
                <motion.div className={`h-full origin-left rounded-full ${rankFill[i].bar}`} initial={{ scaleX: 0 }} animate={{ scaleX: share / most }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} />
              </div>
            </li>
          ))}
        </ol>
        <p>Share of India’s harvest in 2023-24.</p>
      </div>
    </div>
  )
}
