import { Suspense, lazy, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ChoicePills } from '@/components/ui/ChoicePills'
import { PlantLinks } from '@/components/ui/PlantLinks'
import { plants } from '@/data/plants'
import { soils } from '@/data/soils'
import type { SoilId, SoilLayer } from '@/domain/types'
import { hasWebGL } from '@/features/crop-stage/webgl'

const SoilCore = lazy(() => import('./SoilCore'))
const choices = soils.map((s) => ({ value: s.id, label: s.name }))

/** The core without WebGL: the same layers as flat bands. */
function FlatCore({ layers }: { layers: SoilLayer[] }) {
  return (
    <div className="mx-auto grid h-full w-3/5 content-center gap-6">
      {layers.map((l) => (
        <div key={l.name} className="h-20 rounded-2xl" style={{ background: l.colors[1] }} />
      ))}
    </div>
  )
}

export function SoilExplorer() {
  const [soilId, setSoilId] = useState<SoilId>('red')
  const [canRender3D] = useState(hasWebGL)
  const isStill = Boolean(useReducedMotion())
  const soil = soils.find((s) => s.id === soilId) ?? soils[0]
  const crops = plants.filter((p) => p.soils.includes(soil.id)).slice(0, 8)

  return (
    <section className="overflow-clip bg-marigold">
      <div className="shell grid gap-x-10 gap-y-10 pt-32 pb-20 md:pt-36 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
        <div className="grid content-start gap-8">
          <h1 className="display text-hero">Six soils, opened up.</h1>
          <ChoicePills label="Soil" choices={choices} value={soil.id} onChange={setSoilId} />
          <div aria-live="polite" className="grid gap-5">
            <p className="max-w-[34ch] text-title font-semibold">{soil.line}</p>
            <p className="max-w-[52ch] text-lead">{soil.care}</p>
            <p className="max-w-[52ch] text-lead">Found in {soil.where.replace(/^(The|Most)/, (w) => w.toLowerCase())}.</p>
          </div>
        </div>
        <div className="relative h-[34rem] md:h-[42rem] lg:row-span-2">
          <div aria-hidden="true" className="absolute inset-y-0 left-0 w-[58%] md:w-[62%]">
            {canRender3D ? (
              <Suspense fallback={null}>
                <SoilCore layers={soil.layers} isStill={isStill} />
              </Suspense>
            ) : (
              <FlatCore layers={soil.layers} />
            )}
          </div>
          <ol key={soil.id} aria-label={`Layers of ${soil.name.toLowerCase()}, from the top`} className="absolute inset-y-[9%] right-0 grid w-[40%] grid-rows-4">
            {soil.layers.map((layer, i) => (
              <motion.li
                key={layer.name}
                initial={isStill ? false : { opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.6 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="self-center border-t-3 border-ink pt-2"
              >
                <strong className="display block text-lg min-[23rem]:text-2xl md:text-3xl">{layer.name}</strong>
                <span className="font-medium">{layer.fact}</span>
              </motion.li>
            ))}
          </ol>
        </div>
        <div className="grid content-start gap-5">
          <h2 className="display text-3xl">Good for</h2>
          <PlantLinks ids={crops.map((c) => c.id)} />
        </div>
      </div>
    </section>
  )
}
