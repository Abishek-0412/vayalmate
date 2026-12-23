import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import { Link } from 'react-router-dom'
import coconut from '@/assets/crops/coconut.webp'
import maize from '@/assets/crops/maize.webp'
import sunflower from '@/assets/crops/sunflower.webp'
import tomato from '@/assets/crops/tomato.webp'
import { farmPages, shopPages } from '@/data/navigation'
import { site } from '@/data/site'
import { Logo } from './Logo'

const harvest = [
  { image: sunflower, rise: 60, turn: -14 },
  { image: maize, rise: 95, turn: 9 },
  { image: tomato, rise: 75, turn: -10 },
  { image: coconut, rise: 110, turn: 16 },
]

const linkClass = 'inline-flex min-h-8 items-center decoration-2 underline-offset-4 hover:underline'

function LinkList({ title, links }: { title: string; links: readonly { to: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="pb-2 font-bold">{title}</h2>
      <ul className="grid gap-1">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className={linkClass}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function RisingCrop({ crop, progress }: { crop: (typeof harvest)[number]; progress: MotionValue<number> }) {
  const isStill = useReducedMotion()
  const y = useTransform(progress, [0, 1], isStill ? ['46%', '46%'] : [`${crop.rise + 40}%`, '46%'])
  const rotate = useTransform(progress, [0, 1], isStill ? [0, 0] : [crop.turn * 2, crop.turn * 0.4])
  return <motion.img src={crop.image} alt="" loading="lazy" width={1000} height={1000} style={{ y, rotate }} className="h-auto w-1/4 max-w-24 md:max-w-36" />
}

export function Footer() {
  const root = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: root, offset: ['start end', 'end end'] })
  return (
    <footer ref={root} className="relative overflow-clip bg-pink">
      <div className="shell grid grid-cols-2 gap-x-6 gap-y-10 pt-16 pb-10 md:gap-x-10 md:pt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,2fr)_minmax(0,2fr)_minmax(0,3fr)]">
        <div className="col-span-2 grid content-start gap-3 lg:col-span-1">
          <p className="text-3xl"><Logo /></p>
          <p className="max-w-[30ch] text-lead">{site.promise}</p>
        </div>
        <LinkList title="For farmers" links={farmPages} />
        <LinkList title="Shop and plan" links={shopPages} />
        <address className="col-span-2 not-italic lg:col-span-1">
          <h2 className="pb-2 font-bold">Contact</h2>
          <a href={`mailto:${site.email}`} className={linkClass}>{site.email}</a>
          <span className="block max-w-[24ch] py-1">{site.address}</span>
          <span className="block py-1">{site.hours}</span>
        </address>
      </div>
      <div aria-hidden="true" className="shell flex h-24 items-end justify-between overflow-clip md:h-32">
        {harvest.map((crop) => (
          <RisingCrop key={crop.image} crop={crop} progress={scrollYProgress} />
        ))}
      </div>
      <p className="relative bg-ink px-4 py-4 text-center text-paper">Demo site. Prices, dealers and contact details are samples.</p>
    </footer>
  )
}
