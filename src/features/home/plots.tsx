import { motion } from 'motion/react'
import type { Variants } from 'motion/react'
import indiaMap from '@/assets/home/india.webp'
import blackSoil from '@/assets/home/soil-black.webp'
import lateriteSoil from '@/assets/home/soil-laterite.webp'
import redSoil from '@/assets/home/soil-red.webp'
import { pairings } from '@/data/pairings'
import { plantImage } from '@/data/plants'
import { MONTHS } from '@/features/calendar/season'
import { FieldView } from '@/features/grow-together/FieldView'
import { nextPattam } from '@/features/guides/pattam'

/** Each picture shows what its page does. All are decoration: the plot's link carries the words. */

interface Spot {
  plant: string
  /** Middle of the picture and its width, in percent of the plot. */
  x: number
  y: number
  size: number
  turn?: number
}

const pop: Variants = {
  out: { scale: 0, rotate: -50 },
  in: (i: number) => ({ scale: 1, rotate: 0, transition: { type: 'spring', duration: 1.1, bounce: 0.35, delay: 0.1 + i * 0.05 } }),
}

function Spots({ spots }: { spots: Spot[] }) {
  return spots.map(({ plant, x, y, size, turn = 0 }, i) => (
    <div key={plant} className="absolute -translate-1/2" style={{ left: `${x}%`, top: `${y}%`, width: `${size}%` }}>
      <motion.div variants={pop} custom={i}>
        <img
          src={plantImage(plant)}
          alt=""
          width={800}
          height={800}
          loading="lazy"
          style={{ rotate: `${turn}deg` }}
          className="h-auto w-full transition-transform duration-700 ease-out-expo group-hover:scale-112 motion-reduce:transition-none"
        />
      </motion.div>
    </div>
  ))
}

const harvest: Spot[] = [
  { plant: 'jackfruit', x: 66, y: 24, size: 25 },
  { plant: 'banana', x: 86, y: 28, size: 27, turn: 8 },
  { plant: 'mango', x: 48, y: 33, size: 21, turn: -10 },
  { plant: 'brinjal', x: 60, y: 60, size: 21, turn: 12 },
  { plant: 'turmeric', x: 90, y: 68, size: 24 },
  { plant: 'coconut', x: 75, y: 72, size: 28 },
  { plant: 'chilli', x: 47, y: 74, size: 17, turn: -8 },
]
export function CropsPicture() {
  return (
    <div className="absolute inset-0 max-md:right-[-4%] max-md:bottom-22 max-md:left-[-66%]">
      <Spots spots={harvest} />
    </div>
  )
}

const famous: Spot[] = [
  { plant: 'wheat', x: 26, y: 24, size: 24 },
  { plant: 'cotton', x: 12, y: 47, size: 24 },
  { plant: 'tea', x: 84, y: 30, size: 25 },
  { plant: 'coconut', x: 28, y: 88, size: 26 },
]
export function IndiaPicture() {
  return (
    <div className="absolute inset-x-[4%] bottom-[4%] aspect-[612/696] max-lg:inset-x-[14%]">
      <img src={indiaMap} alt="" loading="lazy" className="size-full object-contain" />
      <Spots spots={famous} />
    </div>
  )
}

const pair = pairings.find((p) => p.main === 'maize') ?? pairings[0]
export function FieldPicture() {
  return (
    <div className="absolute inset-x-0 top-24 bottom-0">
      <FieldView main={pair.main} partner={pair.stages[0].partners[0]} />
    </div>
  )
}

const soils = [redSoil, blackSoil, lateriteSoil]
export function SoilPicture() {
  return (
    <div className="absolute inset-x-[6%] top-[7%] flex h-[62%] justify-center gap-[5%] md:h-[72%] lg:right-[5%] lg:left-auto lg:h-[86%] lg:w-[53%] xl:w-[60%]">
      {soils.map((src, i) => (
        <motion.img
          key={src}
          src={src}
          alt=""
          loading="lazy"
          variants={{ out: { y: '130%' }, in: { y: 0, transition: { type: 'spring', duration: 1.2, bounce: 0.2, delay: i * 0.1 } } }}
          className="h-full w-auto min-w-0 object-contain lg:object-top xl:object-center"
        />
      ))}
    </div>
  )
}

export function PattamPicture() {
  const { tamil, name, window } = nextPattam()
  return (
    <div className="absolute inset-x-0 top-[13%] text-center">
      <p lang="ta" className="font-tamil text-[clamp(2.5rem,4.6vw,4.5rem)] leading-tight font-extrabold">{tamil}</p>
      <p className="text-lead font-semibold">{name} season, {MONTHS[window.from - 1]} to {MONTHS[window.to - 1]}</p>
    </div>
  )
}
