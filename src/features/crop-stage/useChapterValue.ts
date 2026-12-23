import { useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import type { ChapterState } from './timeline'

export type ChapterStateAt = (progress: number, index: number, count: number) => ChapterState

/** What every layer of a chapter needs to follow the scroll. */
export interface ChapterClock {
  progress: MotionValue<number>
  stateAt: ChapterStateAt
  index: number
  count: number
}

/** One number of a chapter's state, as a motion value. */
export const useChapterValue = ({ progress, stateAt, index, count }: ChapterClock, key: keyof ChapterState) =>
  useTransform(progress, (p) => stateAt(p, index, count)[key])

/** Takes a faded-out layer out of reach of the pointer, the keyboard and screen readers. */
export const useShown = (opacity: MotionValue<number>) => useTransform(opacity, (o) => (o > 0.02 ? 'visible' : 'hidden'))
