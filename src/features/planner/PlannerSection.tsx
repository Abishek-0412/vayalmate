import { useState } from 'react'
import { Slider } from '@astryxdesign/core/Slider'
import { AnimatePresence, motion } from 'motion/react'
import { ActionButton } from '@/components/ui/ActionButton'
import { ChoicePills } from '@/components/ui/ChoicePills'
import { RollingNumber } from '@/components/ui/RollingNumber'
import { agronomy } from '@/data/agronomy'
import { cropById } from '@/data/crops'
import { findProduct } from '@/data/products'
import { useEnquiry } from '@/features/enquiry/useEnquiry'
import { formatLitres, formatNumber, formatRupees } from '@/lib/format'
import { PlanFigure } from './PlanFigure'
import { planField } from './plan'

const cropChoices = agronomy.map((a) => ({ value: a.cropId, label: cropById[a.cropId].name }))
const formatAcres = (acres: number) => (acres === 1 ? '1 acre' : `${acres} acres`)
const formatHours = (hours: number) => `${formatNumber(hours)} h`

export function PlannerSection() {
  const { add } = useEnquiry()
  const [cropId, setCropId] = useState(agronomy[0].cropId)
  const [acres, setAcres] = useState(2)

  const agro = agronomy.find((a) => a.cropId === cropId) ?? agronomy[0]
  const seed = findProduct(cropById[agro.cropId].productSlug)
  if (!seed) return null
  const plan = planField(agro, acres, seed.price)
  const isPalm = agro.cropId === 'coconut'
  const packs = `${formatNumber(plan.packs)} ${isPalm ? 'sapling' : 'pack'}${plan.packs === 1 ? '' : 's'}`

  return (
    <section id="planner" className="on-dark scroll-mt-0 overflow-clip bg-field text-paper">
      <div className="shell grid gap-14 py-28 md:py-36 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="grid content-start gap-10">
          <h2 className="display text-section text-paper">How big is your field?</h2>
          <div className="grid gap-8 rounded-card bg-paper p-6 text-ink sm:p-8">
            <ChoicePills label="Crop" choices={cropChoices} value={agro.cropId} onChange={setCropId} />
            <p className="display text-figure" aria-hidden="true">{formatAcres(acres)}</p>
            <Slider label="Field size" min={0.5} max={20} step={0.5} value={acres} onChange={(v: number) => setAcres(v)} formatValue={formatAcres} valueDisplay="none" />
            <ActionButton label={`Add ${packs} to enquiry`} onClick={() => add(seed.slug, plan.packs)} className="justify-self-start" />
          </div>
        </div>

        <div className="relative grid content-between gap-10">
          <div aria-hidden="true" className="pointer-events-none absolute -top-10 -right-[12%] w-[62%] max-lg:hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img
                key={seed.slug}
                src={seed.image}
                alt=""
                width={1000}
                height={1000}
                initial={{ opacity: 0, y: 120, rotate: 24 }}
                animate={{ opacity: 1, y: 0, rotate: 6 }}
                exit={{ opacity: 0, y: -120, rotate: -14 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
            </AnimatePresence>
          </div>
          <dl className="relative grid content-start gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-1">
            <PlanFigure label={isPalm ? 'palms, 7.5 m apart' : 'plants in rows'}>
              <RollingNumber value={plan.plants} format={formatNumber} />
            </PlanFigure>
            <PlanFigure label={isPalm ? `for ${packs}` : `for ${packs} of seed, ${agro.seed.packSize} ${agro.seed.unit} each`}>
              <RollingNumber value={plan.seedCost} format={formatRupees} />
            </PlanFigure>
            <PlanFigure label={isPalm ? 'of water a year' : 'of water to harvest'}>
              <RollingNumber value={plan.waterLitres} format={formatLitres} />
            </PlanFigure>
            <PlanFigure label="on a 2 inch pump">
              <RollingNumber value={plan.pumpHours} format={formatHours} />
            </PlanFigure>
          </dl>
          <p className="max-w-[52ch] text-paper">Typical figures for irrigated fields in Tamil Nadu. Rain, soil and variety will move them.</p>
        </div>
      </div>
    </section>
  )
}
