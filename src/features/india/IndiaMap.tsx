import { useLayoutEffect, useRef, useState } from 'react'
import india from '@svg-maps/india'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { plantImage } from '@/data/plants'
import { findState } from '@/data/states'
import { rankFill } from './rank'
import { wholeMap, zoomTo } from './zoom'
import type { Zoom } from './zoom'

const [mapX, mapY, mapWidth, mapHeight] = india.viewBox.split(' ').map(Number)
const box = { x: mapX, y: mapY, width: mapWidth, height: mapHeight }

/** Places around the chosen state, in percent of the frame. */
const ring = [
  [50, 15],
  [84, 37],
  [73, 80],
  [27, 80],
  [16, 37],
]

interface IndiaMapProps {
  /** The chosen state. The map moves to it. */
  selected?: string
  /** States to light up, strongest first. */
  ranked?: string[]
  onSelect: (id: string) => void
}

export function IndiaMap({ selected, ranked = [], onSelect }: IndiaMapProps) {
  const paths = useRef(new Map<string, SVGPathElement>())
  const [zoom, setZoom] = useState<Zoom>(wholeMap)
  const isStill = useReducedMotion()

  useLayoutEffect(() => {
    const path = selected && paths.current.get(selected)
    setZoom(path ? zoomTo(path.getBBox(), box) : wholeMap)
  }, [selected])

  const fill = (id: string) => {
    if (id === selected) return 'fill-marigold'
    const rank = ranked.indexOf(id)
    if (rank >= 0) return rankFill[rank].land
    return 'fill-paper hover:fill-lime'
  }

  return (
    <div className="relative size-full">
      <motion.div className="absolute inset-0" animate={{ x: `${zoom.x}%`, y: `${zoom.y}%`, scale: zoom.scale }} transition={isStill ? { duration: 0 } : { duration: 1.1, ease: [0.16, 1, 0.3, 1] }}>
        <svg viewBox={india.viewBox} className="size-full" role="group" aria-label="Map of India">
          {india.locations.map(({ id, path }) => (
            <path
              key={id}
              ref={(node) => {
                if (node) paths.current.set(id, node)
              }}
              d={path}
              role="button"
              tabIndex={0}
              aria-label={findState(id)?.name}
              aria-pressed={id === selected}
              onClick={() => onSelect(id)}
              onKeyDown={(e) => {
                if (e.key !== 'Enter' && e.key !== ' ') return
                e.preventDefault()
                onSelect(id)
              }}
              strokeWidth={0.7}
              className={`cursor-pointer stroke-field outline-none transition-colors duration-300 focus-visible:stroke-ink focus-visible:stroke-2 ${fill(id)}`}
            >
              <title>{findState(id)?.name}</title>
            </path>
          ))}
        </svg>
      </motion.div>
      <AnimatePresence>
        {selected && (
          <motion.div key={selected} aria-hidden="true" className="pointer-events-none absolute inset-0" exit={{ opacity: 0, transition: { duration: 0.15 } }}>
            {findState(selected)?.crops.map((crop, i) => (
              <div key={crop} className="absolute w-[27%] -translate-1/2" style={{ left: `${ring[i][0]}%`, top: `${ring[i][1]}%` }}>
                <motion.img
                  src={plantImage(crop)}
                  alt=""
                  width={800}
                  height={800}
                  className="w-full"
                  initial={isStill ? false : { scale: 0, x: `${(50 - ring[i][0]) * 3}%`, y: `${(50 - ring[i][1]) * 3}%`, rotate: -40 }}
                  animate={{ scale: 1, x: 0, y: 0, rotate: 0 }}
                  transition={{ type: 'spring', duration: 1, bounce: 0.32, delay: 0.35 + i * 0.08 }}
                />
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
