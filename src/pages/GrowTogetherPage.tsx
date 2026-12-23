import { useSearchParams } from 'react-router-dom'
import { ChoicePills } from '@/components/ui/ChoicePills'
import { SourceNote } from '@/components/ui/SourceNote'
import { ActionButton } from '@/components/ui/ActionButton'
import { findPairing, pairings } from '@/data/pairings'
import { plantImage, plantName } from '@/data/plants'
import type { Partner } from '@/domain/types'
import { FieldView } from '@/features/grow-together/FieldView'
import { usePageTitle } from '@/hooks/usePageTitle'

const rowsOf = (count: number, id: string) => `${count} ${count === 1 ? 'row' : 'rows'} of ${plantName(id).toLowerCase()}`

function RatioLine({ main, partner }: { main: string; partner: Partner }) {
  if (!partner.rows) return <p className="display text-3xl">{plantName(partner.plant)} between the {plantName(main).toLowerCase()}</p>
  return (
    <div className="grid gap-2">
      <p className="display text-3xl">{rowsOf(partner.rows[0], main)}, {rowsOf(partner.rows[1], partner.plant)}</p>
      {partner.isExampleRatio && <p className="text-ink-2">TNAU recommends this pair without a fixed ratio. These rows are an example.</p>}
    </div>
  )
}

export default function GrowTogetherPage() {
  usePageTitle('Crops that grow together')
  const [params, setParams] = useSearchParams()
  const pairing = findPairing(params.get('crop') ?? '') ?? pairings[0]
  const stage = pairing.stages.find((s) => s.label === params.get('stage')) ?? pairing.stages[0]
  const partner = stage.partners.find((p) => p.plant === params.get('with')) ?? stage.partners.at(0)
  const go = (next: Record<string, string>) => setParams({ crop: pairing.main, ...next }, { replace: true, preventScrollReset: true })

  return (
    <>
      <section className="relative overflow-clip bg-sky">
        <div className="shell grid gap-6 pt-28 pb-2 md:pt-32">
          <h1 className="display max-w-[16ch] text-section">One field, two harvests.</h1>
          <ul aria-label="Main crop" className="-mx-4 flex overflow-x-auto px-4 pt-3 pb-3" data-lenis-prevent-horizontal>
            {pairings.map((p) => (
              <li key={p.main} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={p === pairing}
                  onClick={() => setParams({ crop: p.main }, { replace: true, preventScrollReset: true })}
                  className="group grid w-24 cursor-pointer justify-items-center gap-1 rounded-card p-2 pb-3 font-semibold transition-colors hover:bg-paper/40 active:bg-paper/70 aria-pressed:bg-paper"
                >
                  <img src={plantImage(p.main)} alt="" width={800} height={800} className="w-full transition-transform duration-500 ease-out-expo group-hover:-translate-y-1.5" />
                  {plantName(p.main)}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative md:h-[max(43rem,80svh)]">
          <div className="relative h-[60svh] md:absolute md:inset-0 md:h-auto">
            <FieldView main={pairing.main} partner={partner} />
          </div>
          <div className="shell relative z-10 max-md:-mt-10 max-md:pb-10 md:flex md:h-full md:items-end md:pb-10">
            <div aria-live="polite" className="grid w-full gap-6 rounded-card bg-paper p-6 md:max-w-[29rem] md:p-8">
              {pairing.stages.length > 1 && (
                <ChoicePills label={`Age of the ${plantName(pairing.main).toLowerCase()}`} choices={pairing.stages.map((s) => ({ value: s.label, label: s.label }))} value={stage.label} onChange={(v) => go({ stage: v })} />
              )}
              <p className="text-lead">{stage.note}</p>
              {partner && (
                <>
                  <ChoicePills label="Partner" choices={stage.partners.map((p) => ({ value: p.plant, label: plantName(p.plant) }))} value={partner.plant} onChange={(v) => go({ stage: stage.label, with: v })} />
                  <div className="grid gap-3 border-t border-rule pt-6">
                    <RatioLine main={pairing.main} partner={partner} />
                    <p className="text-lead text-ink-2">{partner.why}</p>
                  </div>
                  <ActionButton label={`How to grow ${plantName(partner.plant).toLowerCase()}`} look="outline" to={`/crops/${partner.plant}`} className="justify-self-start" />
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="shell grid gap-10 py-24 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:py-32">
        <h2 className="display text-section">Before you mix</h2>
        <div className="grid gap-8">
          <ol className="border-t border-rule text-title">
            {['Check that both crops like the same soil and water.', 'Pick a partner that is harvested at a different time.', 'Feed each crop its own dose. Sharing one leaves both short.', 'Find a buyer for the second crop before you sow it.'].map((tip) => (
              <li key={tip} className="border-b border-rule py-5 font-semibold">{tip}</li>
            ))}
          </ol>
          <SourceNote ids={['fields', 'gardens', 'palms']}>Pairs and row ratios are TNAU recommendations.</SourceNote>
        </div>
      </section>
    </>
  )
}
