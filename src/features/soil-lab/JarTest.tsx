import { useState } from 'react'
import { Slider } from '@astryxdesign/core/Slider'
import { PlantLinks } from '@/components/ui/PlantLinks'
import { adviceFor, textureOf, toPercent } from './soil'
import type { Mix } from './soil'

const parts: { id: keyof Mix; label: string; className: string }[] = [
  { id: 'clay', label: 'Clay, the top layer', className: 'bg-soil-2' },
  { id: 'silt', label: 'Silt, the middle layer', className: 'bg-soil' },
  { id: 'sand', label: 'Sand, the bottom layer', className: 'bg-marigold' },
]
const steps = ['Fill a third of a straight jar with dry, crushed soil.', 'Add water and a pinch of washing powder, then shake for three minutes.', 'Leave it still for a day. Sand settles first, clay last.', 'Measure each layer in millimetres and set the sliders.']
const millimetres = (v: number) => `${v} mm`

/** Layers are full height and slide down, so only transforms move. */
function Jar({ mix }: { mix: Mix }) {
  const top = { clay: 100 - mix.sand - mix.silt - mix.clay, silt: 100 - mix.sand - mix.silt, sand: 100 - mix.sand }
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-64">
      <div className="mx-auto h-7 w-[82%] rounded-t-xl bg-ink" />
      <div className="relative aspect-[3/4.4] overflow-clip rounded-[2.5rem] border-6 border-ink bg-sky">
        <div className="absolute inset-x-0 top-[24%] bottom-0">
          {parts.map((p) => (
            <div key={p.id} className={`absolute inset-0 transition-transform duration-500 ease-out-expo ${p.className}`} style={{ transform: `translateY(${top[p.id]}%)` }} />
          ))}
        </div>
      </div>
    </div>
  )
}

export function JarTest() {
  const [heights, setHeights] = useState<Mix>({ sand: 40, silt: 40, clay: 20 })
  const mix = toPercent(heights)
  const texture = textureOf(mix)
  const { line, crops } = adviceFor(texture)
  return (
    <section className="shell grid gap-12 py-24 md:py-32 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,4fr)] lg:gap-16">
      <div className="grid content-start gap-8">
        <h2 className="display text-section">Test it in a jar</h2>
        <ol className="list-decimal border-t border-rule pl-6 text-lead marker:font-bold">
          {steps.map((s) => (
            <li key={s} className="border-b border-rule py-4 pl-2">{s}</li>
          ))}
        </ol>
      </div>
      <Jar mix={mix} />
      <div className="grid content-start gap-7">
        {parts.map((p) => (
          <Slider key={p.id} label={p.label} min={0} max={100} step={1} value={heights[p.id]} onChange={(v: number) => setHeights((h) => ({ ...h, [p.id]: v }))} formatValue={millimetres} valueDisplay="text" />
        ))}
        <div aria-live="polite" className="grid gap-3 border-t border-rule pt-6">
          <p className="display text-figure">{texture}</p>
          <p className="text-lead">{line}</p>
        </div>
        <PlantLinks ids={crops} />
      </div>
    </section>
  )
}
