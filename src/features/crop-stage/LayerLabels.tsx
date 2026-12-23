import { motion, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import type { CSSProperties } from 'react'
import type { Crop, CropLayer } from '@/domain/types'
import { range, smooth } from '@/lib/math'
import { useChapterValue, useShown } from './useChapterValue'
import type { ChapterClock } from './useChapterValue'
import { STAGE_HEIGHT } from './useStageFit'

interface LayerLabelProps {
  layer: CropLayer
  order: number
  shown: MotionValue<number>
  scale: number
}

function LayerLabel({ layer, order, shown, scale }: LayerLabelProps) {
  const own = useTransform(shown, (v) => smooth(range(v, order * 0.16, order * 0.16 + 0.5)))
  const textX = useTransform(own, [0, 1], [layer.side === 'right' ? -20 : 20, 0])
  // Scene units to stage height, so a label stays on its part at any size.
  const unit = (n: number) => `${((n * scale) / STAGE_HEIGHT) * 100}svh`
  const [x, y] = layer.at
  const isRight = layer.side === 'right'
  const place: CSSProperties = {
    top: `calc(50% - ${unit(y)})`,
    ...(isRight ? { left: `calc(50% + ${unit(x)})` } : { right: `calc(50% - ${unit(x)})` }),
  }
  return (
    <li className={`absolute flex -translate-y-1/2 items-center gap-3 ${isRight ? '' : 'flex-row-reverse text-right'}`} style={place}>
      <motion.span
        aria-hidden="true"
        style={{ scaleX: own, width: unit(layer.reach) }}
        className={`h-[3px] shrink-0 rounded-full bg-ink ${isRight ? 'origin-left' : 'origin-right'}`}
      />
      <motion.span style={{ opacity: own, x: textX }} className="grid w-52">
        <strong className="display text-3xl">{layer.name}</strong>
        <span className="leading-snug font-medium">{layer.fact}</span>
      </motion.span>
    </li>
  )
}

/** Beside each part on wide screens; in a small list under the crop on narrow ones. */
export function LayerLabels({ crop, clock, scale }: { crop: Crop; clock: ChapterClock; scale: number }) {
  const shown = useChapterValue(clock, 'callouts')
  const visibility = useShown(shown)
  const label = `Parts of a ${crop.name.toLowerCase()}`
  return (
    <>
      <motion.ul aria-label={label} style={{ visibility }} className="absolute inset-0 max-md:hidden">
        {crop.layers.map((layer, i) => (
          <LayerLabel key={layer.name} layer={layer} order={i} shown={shown} scale={scale} />
        ))}
      </motion.ul>
      <motion.ul aria-label={label} style={{ visibility, opacity: shown }} className="absolute inset-x-4 bottom-26 grid grid-cols-2 gap-x-5 gap-y-4 md:hidden">
        {crop.layers.map((layer) => (
          <li key={layer.name}>
            <strong className="display block text-xl">{layer.name}</strong>
            <span className="block text-[0.9375rem] leading-snug font-medium">{layer.fact}</span>
          </li>
        ))}
      </motion.ul>
    </>
  )
}
