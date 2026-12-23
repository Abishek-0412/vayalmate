import { AnimatePresence, motion } from 'motion/react'
import { useSearchParams } from 'react-router-dom'
import { ChoicePills } from '@/components/ui/ChoicePills'
import type { Choice } from '@/components/ui/ChoicePills'
import { dealers } from '@/data/dealers'
import type { Dealer } from '@/domain/types'
import { usePageTitle } from '@/hooks/usePageTitle'

type Offer = Dealer['offers'][number]
const OFFERS: Offer[] = ['Sales', 'Service', 'Spares']
const choices: Choice<Offer | 'any'>[] = [{ value: 'any', label: 'Any' }, ...OFFERS.map((o) => ({ value: o, label: o }))]
const list = new Intl.ListFormat('en-GB')

export default function DealersPage() {
  usePageTitle('Find a dealer')
  const [params, setParams] = useSearchParams()
  const offer = OFFERS.find((o) => o === params.get('offer'))
  const shown = offer ? dealers.filter((d) => d.offers.includes(offer)) : dealers
  return (
    <>
      <header className="bg-pink pt-36 pb-14 md:pt-44 md:pb-20">
        <div className="shell">
          <h1 className="display max-w-[15ch] text-hero">Find a dealer near your field.</h1>
        </div>
      </header>
      <section aria-label="Dealers" className="shell pt-10 pb-32">
        <ChoicePills label="What you need" choices={choices} value={offer ?? 'any'} onChange={(v) => setParams(v === 'any' ? {} : { offer: v }, { replace: true, preventScrollReset: true })} />
        <ul className="mt-10 border-t border-rule">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((d) => (
              <motion.li
                key={d.name}
                layout="position"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="grid gap-x-8 gap-y-1 border-b border-rule py-6 md:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,3fr)] md:items-baseline md:py-8"
              >
                <h2 className="display text-3xl md:text-5xl">{d.town}</h2>
                <p className="text-lead">
                  <strong className="block font-bold">{d.name}</strong>
                  {d.state}
                </p>
                <p className="text-lead text-ink-2 first-letter:uppercase">{list.format(d.offers.map((o) => o.toLowerCase()))}</p>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </section>
    </>
  )
}
