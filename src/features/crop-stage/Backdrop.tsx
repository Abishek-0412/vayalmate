import { motion, useTransform } from 'motion/react'
import type { Crop } from '@/domain/types'
import { toneSurface } from '@/lib/tone'
import { useChapterValue } from './useChapterValue'
import type { ChapterClock } from './useChapterValue'

/** A flat field of colour that rises over the last one behind a curved horizon. */
export function Backdrop({ crop, clock }: { crop: Crop; clock: ChapterClock }) {
  const backdrop = useChapterValue(clock, 'backdrop')
  const y = useTransform(backdrop, (b) => `${(1 - b) * 100}%`)
  return (
    <motion.div
      aria-hidden="true"
      style={{ y }}
      className={`absolute inset-x-[-12%] top-[-22svh] h-[124svh] rounded-t-[50%_18%] ${toneSurface[crop.tone]}`}
    />
  )
}
