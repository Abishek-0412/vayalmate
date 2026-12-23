import { motion, useTransform } from 'motion/react'
import coconutApart from '@/assets/crops/coconut-apart.webp'
import coconut from '@/assets/crops/coconut-whole.webp'
import maizeApart from '@/assets/crops/maize-apart.webp'
import maize from '@/assets/crops/maize.webp'
import sunflowerApart from '@/assets/crops/sunflower-apart.webp'
import sunflower from '@/assets/crops/sunflower.webp'
import tomatoApart from '@/assets/crops/tomato-apart.webp'
import tomato from '@/assets/crops/tomato.webp'
import type { CropId } from '@/domain/types'
import type { CropSceneProps } from './CropScene'
import { useChapterValue } from './useChapterValue'
import type { ChapterClock } from './useChapterValue'
import { STAGE_HEIGHT } from './useStageFit'
import type { StageFit } from './useStageFit'

const stills: Record<CropId, { whole: string; apart: string }> = {
  maize: { whole: maize, apart: maizeApart },
  coconut: { whole: coconut, apart: coconutApart },
  sunflower: { whole: sunflower, apart: sunflowerApart },
  tomato: { whole: tomato, apart: tomatoApart },
}

function Still({ cropId, clock, fit }: { cropId: CropId; clock: ChapterClock; fit: StageFit }) {
  const explode = useChapterValue(clock, 'explode')
  const enter = useChapterValue(clock, 'enter')
  const exit = useChapterValue(clock, 'exit')
  const opacity = useTransform(() => enter.get() * (1 - exit.get()))
  const whole = useTransform(explode, [0.3, 0.6], [1, 0])
  const apart = useTransform(explode, [0.3, 0.6], [0, 1])
  const x = useTransform(explode, (e) => `${((fit.rest[0] * (1 - e)) / STAGE_HEIGHT) * 100}svh`)
  const y = useTransform(explode, (e) => `${((-fit.rest[1] * (1 - e) - fit.lift * e) / STAGE_HEIGHT) * 100}svh`)
  return (
    <motion.div style={{ opacity, x, y }} className="absolute inset-0 grid place-items-center">
      {([[stills[cropId].whole, whole], [stills[cropId].apart, apart]] as const).map(([src, shown]) => (
        <motion.img key={src} src={src} alt="" style={{ opacity: shown, scale: fit.scale }} className="col-start-1 row-start-1 h-svh w-auto max-w-none" />
      ))}
    </motion.div>
  )
}

/** The stage as pictures: the same crops, whole and apart. */
export function CropStills({ crops, progress, stateAt, fit }: Omit<CropSceneProps, 'isActive' | 'isStill'>) {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      {crops.map((crop, index) => (
        <Still key={crop.id} cropId={crop.id} fit={fit} clock={{ progress, stateAt, index, count: crops.length }} />
      ))}
    </div>
  )
}
