import { useState } from 'react'
import { Slider } from '@astryxdesign/core/Slider'
import { PlantLinks } from '@/components/ui/PlantLinks'
import { SourceNote } from '@/components/ui/SourceNote'
import { plants } from '@/data/plants'
import { bandOf, positionOf, readings } from './soil'
import type { Reading } from './soil'

const start = Object.fromEntries(readings.map((r) => [r.id, r.start])) as Record<Reading['id'], number>

function ReadingRow({ reading, value, onChange }: { reading: Reading; value: number; onChange: (v: number) => void }) {
  const band = bandOf(reading, value)
  const format = (v: number) => `${Number(v.toFixed(2))} ${reading.unit}`.trim()
  return (
    <li className="grid items-center gap-x-10 gap-y-4 border-b border-rule py-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <Slider label={reading.label} min={reading.min} max={reading.max} step={reading.step} value={value} onChange={onChange} formatValue={format} valueDisplay="text" />
      <div className="flex items-center gap-5">
        <strong className={`grid h-11 min-w-28 place-items-center rounded-full px-4 transition-colors duration-300 ${band.isGood ? 'bg-lime' : 'bg-pink'}`}>{band.name}</strong>
        <p className="text-lead">{band.advice}</p>
      </div>
    </li>
  )
}

export function ReportReader() {
  const [values, setValues] = useState(start)
  const suited = plants.filter((p) => p.ph && values.ph >= p.ph[0] && values.ph <= p.ph[1])
  const ph = readings[0]
  return (
    <section className="on-dark bg-field text-paper">
      <div className="shell grid gap-10 py-24 md:py-32">
        <div className="grid gap-5">
          <h2 className="display max-w-[14ch] text-section text-paper">Read your soil report</h2>
          <p className="max-w-[52ch] text-lead">Copy the six numbers from your Soil Health Card. You will see what each one means.</p>
        </div>
        <div className="grid gap-12 rounded-card bg-paper p-6 text-ink md:p-10">
          <ul className="border-t border-rule">
            {readings.map((r) => (
              <ReadingRow key={r.id} reading={r} value={values[r.id]} onChange={(v) => setValues((all) => ({ ...all, [r.id]: v }))} />
            ))}
          </ul>
          <div className="grid gap-6">
            <h3 className="display text-3xl">Who likes pH {values.ph.toFixed(1)}</h3>
            <div aria-hidden="true" className="relative h-4 rounded-full bg-gradient-to-r from-pink via-lime to-sky">
              <span className="absolute top-1/2 size-8 -translate-1/2 rounded-full border-4 border-paper bg-ink" style={{ left: `${positionOf(ph, values.ph) * 100}%` }} />
            </div>
            {suited.length ? <PlantLinks ids={suited.map((p) => p.id)} /> : <p className="text-lead text-ink-2">None of the crops here with a stated pH range suits this. Try between 4.5 and 8.</p>}
          </div>
        </div>
        <SourceNote ids={['soilChart', 'gardens']}>A guide to the bands, not a fertiliser dose. Your lab gives the dose.</SourceNote>
      </div>
    </section>
  )
}
