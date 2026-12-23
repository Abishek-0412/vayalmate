import { PageHeader } from '@/components/ui/PageHeader'
import { guideGroups, support } from '@/data/guides'
import { GuideGroupSection } from '@/features/guides/GuideGroupSection'
import { PattamSection } from '@/features/guides/PattamSection'
import { usePageTitle } from '@/hooks/usePageTitle'

export default function GuidesPage() {
  usePageTitle('Field guides')
  return (
    <>
      <PageHeader tone="lime" title="Good advice, kept short." line="Sowing seasons, pests, water and harvest, a few steps at a time." />
      <PattamSection />
      {guideGroups.map((g) => (
        <GuideGroupSection key={g.id} group={g} />
      ))}
      <section id="support" className="shell grid gap-10 py-24 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:py-32">
        <h2 className="display text-section">Where to get help</h2>
        <ul className="border-t border-rule">
          {support.map((s) => (
            <li key={s.name} className="border-b border-rule">
              <a href={s.url} target="_blank" rel="noreferrer" className="grid gap-x-8 py-5 decoration-2 underline-offset-4 hover:underline sm:grid-cols-2 sm:items-baseline">
                <strong className="text-title">{s.name}</strong>
                <span className="text-lead text-ink-2">{s.about}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
