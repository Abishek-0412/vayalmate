import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { farmPages } from '@/data/navigation'
import { CropsPicture, FieldPicture, IndiaPicture, PattamPicture, SoilPicture } from './plots'

type Path = (typeof farmPages)[number]['to']

/** How each page's plot looks, and where it lies on the farm. */
const plots: Record<Path, { picture: ReactNode; className: string; isTextOnTop?: boolean }> = {
  '/crops': { picture: <CropsPicture />, className: 'bg-sky h-104 md:h-[27rem] md:col-span-2 lg:col-span-7' },
  '/india': { picture: <IndiaPicture />, className: 'on-dark bg-field text-paper h-[34rem] lg:h-auto lg:col-span-5 lg:row-span-2', isTextOnTop: true },
  '/grow-together': { picture: <FieldPicture />, className: 'bg-lime h-96 md:col-span-2 lg:h-96 lg:col-span-7', isTextOnTop: true },
  '/soil': { picture: <SoilPicture />, className: 'bg-marigold h-96 md:h-[34rem] lg:h-96 lg:col-span-7' },
  '/guides': { picture: <PattamPicture />, className: 'bg-pink h-72 md:col-span-2 lg:h-96 lg:col-span-5' },
}
const order: Path[] = ['/crops', '/india', '/soil', '/grow-together', '/guides']

function Plot({ to }: { to: Path }) {
  const page = farmPages.find((p) => p.to === to)
  const { picture, className, isTextOnTop } = plots[to]
  const isStill = useReducedMotion()
  if (!page) return null
  return (
    <motion.li className={`relative ${className}`} initial={isStill ? false : 'out'} whileInView="in" viewport={{ once: true, amount: 0.3 }}>
      <Link to={to} viewTransition className="group absolute inset-0 flex overflow-clip p-6 -outline-offset-6 md:p-8">
        <span aria-hidden="true" className="contents">{picture}</span>
        <span className={`relative grid max-w-[13rem] gap-1 ${isTextOnTop ? 'max-w-none self-start' : 'self-end'}`}>
          <strong className="display text-3xl whitespace-nowrap decoration-4 underline-offset-6 group-hover:underline md:text-4xl">{page.label}</strong>
          <span className="text-lead">{page.line}</span>
        </span>
      </Link>
    </motion.li>
  )
}

/** The farmer's pages as one farm, split into plots. Each plot shows what grows on its page. */
export function ExploreSection() {
  return (
    <section className="shell pb-28 md:pb-40">
      <h2 className="display max-w-[16ch] pb-10 text-section md:pb-14">Plan the whole season here</h2>
      <ul className="grid overflow-clip rounded-card md:grid-cols-2 lg:grid-cols-12">
        {order.map((to) => (
          <Plot key={to} to={to} />
        ))}
      </ul>
    </section>
  )
}
