import { useSearchParams } from 'react-router-dom'
import { ChoicePills } from '@/components/ui/ChoicePills'
import { SourceNote } from '@/components/ui/SourceNote'
import { findState, leaders } from '@/data/states'
import { IndiaMap } from '@/features/india/IndiaMap'
import { LeaderPanel } from '@/features/india/LeaderPanel'
import { StatePanel } from '@/features/india/StatePanel'
import { usePageTitle } from '@/hooks/usePageTitle'

type View = 'state' | 'crop'
const views = [
  { value: 'state' as View, label: 'By state' },
  { value: 'crop' as View, label: 'By crop' },
]

export default function IndiaPage() {
  usePageTitle('Best crops of every state')
  const [params, setParams] = useSearchParams()
  const go = (next: Record<string, string>) => setParams(next, { replace: true, preventScrollReset: true })
  const crop = leaders.find((l) => l.plant === params.get('crop'))
  const state = crop ? undefined : findState(params.get('state'))
  const openState = (id: string) => go(id && id !== state?.id ? { state: id } : {})

  return (
    <div className="on-dark overflow-clip bg-field text-paper">
      <div className="shell grid gap-x-12 gap-y-8 pt-32 pb-24 md:pt-36 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="grid content-start gap-8">
          <h1 className="display max-w-[12ch] text-section text-paper">Every state has its harvest.</h1>
          <ChoicePills isOnDark label="Explore" choices={views} value={crop ? 'crop' : 'state'} onChange={(v) => go(v === 'crop' ? { crop: leaders[0].plant } : {})} />
        </div>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="mx-auto aspect-[612/696] w-full max-w-[calc((100svh-9rem)*0.88)] rounded-card [clip-path:inset(0_round_1.75rem)] lg:sticky lg:top-28 lg:[clip-path:inset(-20rem_-60rem_-60rem_0)]">
            <IndiaMap selected={state?.id} ranked={crop?.top.map((t) => t.state)} onSelect={openState} />
          </div>
        </div>
        <div className="relative grid content-start gap-12 lg:min-h-[36rem]">
          {crop ? <LeaderPanel key={crop.plant} crop={crop} onSelect={(plant) => go({ crop: plant })} /> : <StatePanel state={state} onSelect={openState} />}
          <div className="grid gap-2">
            <SourceNote ids={['survey']}>State lists show well-known crops, not a ranking.</SourceNote>
            <p className="text-current/80">
              Map by Victor Cazanave,{' '}
              <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer" className="underline decoration-1 underline-offset-4 hover:decoration-2">CC BY 4.0</a>. Borders are approximate.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
