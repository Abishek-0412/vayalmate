import { useSearchParams } from 'react-router-dom'
import { ChoicePills } from '@/components/ui/ChoicePills'
import type { Choice } from '@/components/ui/ChoicePills'
import { SourceNote } from '@/components/ui/SourceNote'
import { plantKinds, plants } from '@/data/plants'
import type { PlantKind, Tone } from '@/domain/types'
import { MONTHS } from '@/features/calendar/season'
import { PlantWall } from '@/features/library/PlantWall'
import { isPlantedIn } from '@/features/library/months'
import { usePageTitle } from '@/hooks/usePageTitle'
import { toneSurface } from '@/lib/tone'

type Filter = PlantKind | 'all' | 'now'

const month = new Date().getMonth() + 1
const choices: Choice<Filter>[] = [
  { value: 'all', label: 'All' },
  { value: 'now', label: `Plant in ${MONTHS[month - 1]}` },
  ...(Object.keys(plantKinds) as PlantKind[]).map((k) => ({ value: k, label: plantKinds[k].label })),
]

export default function CropsPage() {
  usePageTitle('Crops of South India')
  const [params, setParams] = useSearchParams()
  const filter = choices.find((c) => c.value === params.get('show'))?.value ?? 'all'
  const shown = plants.filter((p) => filter === 'all' || (filter === 'now' ? isPlantedIn(p, month) : p.kind === filter))
  const tone: Tone = filter === 'all' || filter === 'now' ? 'sky' : plantKinds[filter].tone
  return (
    <div className={`transition-colors duration-700 ${toneSurface[tone]}`}>
      <div className="shell grid gap-10 pt-32 pb-28 md:pt-40">
        <h1 className="display max-w-[14ch] text-hero">What grows in the south.</h1>
        <ChoicePills label="Show" choices={choices} value={filter} onChange={(v) => setParams(v === 'all' ? {} : { show: v }, { replace: true, preventScrollReset: true })} />
        <PlantWall plants={shown} />
        <SourceNote ids={['fields', 'gardens']}>Seasons are usual windows for Tamil Nadu.</SourceNote>
      </div>
    </div>
  )
}
