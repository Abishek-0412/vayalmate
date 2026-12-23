import { motion, useTransform } from 'motion/react'
import type { Crop } from '@/domain/types'
import { useChapterValue } from './useChapterValue'
import type { ChapterClock } from './useChapterValue'

const letters = (word: string) => [...new Intl.Segmenter('ta', { granularity: 'grapheme' }).segment(word)].length

/** The crop's Tamil name, set across the whole stage behind the opened crop. */
export function TamilName({ crop, clock }: { crop: Crop; clock: ChapterClock }) {
  const opacity = useChapterValue(clock, 'callouts')
  const scale = useTransform(opacity, [0, 1], [0.86, 1])
  return (
    <motion.p
      lang="ta"
      style={{ opacity, scale, fontSize: `min(${72 / letters(crop.tamil)}vw, 46svh)` }}
      className="absolute inset-0 max-md:bottom-[23svh] flex items-center justify-center font-tamil leading-none font-extrabold whitespace-nowrap text-ink/12 select-none"
    >
      {crop.tamil}
    </motion.p>
  )
}
