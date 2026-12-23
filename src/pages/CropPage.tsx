import { useParams } from 'react-router-dom'
import { ActionButton } from '@/components/ui/ActionButton'
import { PlantLinks } from '@/components/ui/PlantLinks'
import { Reveal } from '@/components/ui/Reveal'
import { SourceNote } from '@/components/ui/SourceNote'
import { crops } from '@/data/crops'
import { findPairing, pairedWith } from '@/data/pairings'
import { findPlant, plantImage, plantKinds } from '@/data/plants'
import { soils } from '@/data/soils'
import { statesGrowing } from '@/data/states'
import type { Plant } from '@/domain/types'
import { MonthStrip } from '@/features/library/MonthStrip'
import { usePageTitle } from '@/hooks/usePageTitle'
import { toneSurface } from '@/lib/tone'
import NotFoundPage from './NotFoundPage'

const list = new Intl.ListFormat('en-GB')

function CropDetails({ plant }: { plant: Plant }) {
  usePageTitle(plant.name)
  const pairing = findPairing(plant.id)
  const partners = [...new Set([...(pairing?.stages.flatMap((s) => s.partners.map((p) => p.plant)) ?? []), ...pairedWith(plant.id)])]
  const product = crops.find((c) => c.id === plant.id)?.productSlug
  const states = statesGrowing(plant.id)
  const facts = [
    ['Spacing', plant.spacing],
    ['Soil', plant.soilNote],
    ['Suits', list.format(soils.filter((s) => plant.soils.includes(s.id)).map((s) => s.name.toLowerCase()))],
    ...(plant.ph ? [['Soil pH', `${plant.ph[0]} to ${plant.ph[1]}`]] : []),
    ['Harvest', plant.harvest],
  ]
  return (
    <>
      <header className={`relative overflow-clip ${toneSurface[plantKinds[plant.kind].tone]}`}>
        <p lang="ta" aria-hidden="true" className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-tamil text-[min(24vw,24rem)] leading-none font-bold whitespace-nowrap text-ink/12">
          {plant.tamil}
        </p>
        <div className="shell relative grid items-center gap-4 pt-28 pb-14 md:min-h-[92svh] md:grid-cols-2">
          <div className="grid justify-items-start gap-6">
            <h1 className="display text-hero">{plant.name}</h1>
            <p className="max-w-[30ch] text-title">{plant.line}</p>
            <div className="flex flex-wrap gap-3">
              {product && <ActionButton label="Buy to plant" to={`/shop/${product}`} />}
              {pairing && <ActionButton label="See its partners" look={product ? 'outline' : 'solid'} to={`/grow-together?crop=${plant.id}`} />}
            </div>
          </div>
          <img src={plantImage(plant.id)} alt={plant.name} width={800} height={800} fetchPriority="high" className="mx-auto w-full max-w-[42rem]" />
        </div>
      </header>
      <div className="shell grid gap-20 py-24 md:gap-28 md:py-32">
        <section className="grid gap-8">
          <h2 className="display text-section">When to plant</h2>
          <MonthStrip plant={plant} />
        </section>
        <section className="grid gap-8 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <h2 className="display text-section">How it grows</h2>
          <dl className="border-t border-rule">
            {facts.map(([label, value]) => (
              <div key={label} className="grid gap-x-6 border-b border-rule py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
                <dt className="text-ink-2">{label}</dt>
                <dd className="text-title font-semibold first-letter:uppercase">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        {partners.length > 0 && (
          <Reveal className="grid gap-8 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <h2 className="display text-section">Grows well with</h2>
            <PlantLinks ids={partners} />
          </Reveal>
        )}
        {states.length > 0 && (
          <Reveal className="grid items-start gap-8 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <h2 className="display text-section">Known for it</h2>
            <div className="grid justify-items-start gap-6">
              <p className="text-title">{list.format(states.map((s) => s.name))}</p>
              <ActionButton label="Open the map" look="outline" to={`/india?state=${states[0].id}`} />
            </div>
          </Reveal>
        )}
        <SourceNote ids={['fields', 'gardens']}>Usual figures for Tamil Nadu. Variety and district will move them.</SourceNote>
      </div>
    </>
  )
}

export default function CropPage() {
  const plant = findPlant(useParams().id)
  return plant ? <CropDetails key={plant.id} plant={plant} /> : <NotFoundPage />
}
