import { motion, useTransform } from 'motion/react'
import { ActionButton } from '@/components/ui/ActionButton'
import type { Crop } from '@/domain/types'
import { useChapterValue, useShown } from './useChapterValue'
import type { ChapterClock } from './useChapterValue'

export function ChapterCopy({ crop, clock }: { crop: Crop; clock: ChapterClock }) {
  const isHero = clock.index === 0
  const Heading = isHero ? 'h1' : 'h2'
  const opacity = useChapterValue(clock, 'copy')
  const visibility = useShown(opacity)
  const y = useTransform(opacity, [0, 1], [-36, 0])
  return (
    <motion.div style={{ opacity, visibility, y }} className="shell absolute inset-0 flex items-start pt-24 md:items-center md:pt-0">
      <div className="grid max-w-[34rem] gap-4 md:max-w-[46%] md:gap-7">
        <Heading className="display text-hero">{crop.headline}</Heading>
        <p className="max-w-[34ch] text-lead font-medium">{crop.line}</p>
        {isHero && (
          <div className="flex flex-wrap gap-3">
            <ActionButton label="Shop the range" to="/shop" />
            <ActionButton label="Plan a field" look="outline" to="/#planner" />
          </div>
        )}
      </div>
    </motion.div>
  )
}
