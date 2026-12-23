import { Plus } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { sources } from '@/data/sources'
import { plantImage } from '@/data/plants'
import type { Guide, GuideGroup } from '@/domain/types'
import { toneSurface } from '@/lib/tone'

function GuideItem({ guide, group, isOpen }: { guide: Guide; group: string; isOpen: boolean }) {
  return (
    <details name={group} open={isOpen} className="group border-b-2 border-ink">
      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
        <h3 className="display text-2xl md:text-3xl">{guide.title}</h3>
        <Plus aria-hidden="true" size={30} strokeWidth={2.5} className="shrink-0 transition-transform duration-300 group-open:rotate-45" />
      </summary>
      <div className="grid gap-4 pb-7">
        <ol className="grid max-w-[58ch] list-decimal gap-2 pl-6 text-lead marker:font-bold">
          {guide.steps.map((s) => (
            <li key={s} className="pl-1">{s}</li>
          ))}
        </ol>
        {guide.source && (
          <a href={sources[guide.source].url} target="_blank" rel="noreferrer" className="justify-self-start underline decoration-1 underline-offset-4 hover:decoration-2">
            {sources[guide.source].name}
          </a>
        )}
      </div>
    </details>
  )
}

export function GuideGroupSection({ group }: { group: GuideGroup }) {
  const isStill = useReducedMotion()
  return (
    <section id={group.id} className={`overflow-clip ${toneSurface[group.tone]}`}>
      <div className="shell grid gap-x-16 gap-y-8 py-20 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:py-28">
        <div className="relative">
          <h2 className="display text-section">{group.name}</h2>
          <motion.img
            src={plantImage(group.image)}
            alt=""
            width={800}
            height={800}
            loading="lazy"
            className="w-44 md:mt-4 md:w-full md:max-w-sm max-md:absolute max-md:-top-10 max-md:right-0"
            initial={isStill ? false : { y: 90, rotate: -24 }}
            whileInView={{ y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', duration: 1.2, bounce: 0.3 }}
          />
        </div>
        <div className="self-start border-t-2 border-ink">
          {group.guides.map((g, i) => (
            <GuideItem key={g.title} guide={g} group={group.id} isOpen={i === 0} />
          ))}
        </div>
      </div>
    </section>
  )
}
