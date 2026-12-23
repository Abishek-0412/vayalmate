import { range, smooth } from '@/lib/math'

export interface ChapterState {
  /** 0 = below the frame, 1 = in place. */
  enter: number
  /** 0 = whole crop, 1 = fully apart. */
  explode: number
  /** 0 = in place, 1 = gone. */
  exit: number
  copy: number
  callouts: number
  backdrop: number
}

/** Position inside one chapter: 0 at its start, 1 at its end. */
export const chapterPosition = (progress: number, index: number, count: number) => progress * count - index

/** Everything one chapter shows at a given scroll progress (0..1 over the whole stage). */
export function chapterState(progress: number, index: number, count: number): ChapterState {
  const p = chapterPosition(progress, index, count)
  const isFirst = index === 0
  const isLast = index === count - 1
  const arrive = isFirst ? 1 : smooth(range(p, -0.12, 0.06))
  const leave = isLast ? 0 : smooth(range(p, 0.84, 1))
  return {
    enter: arrive,
    explode: smooth(range(p, 0.16, 0.56)),
    exit: leave,
    copy: (isFirst ? 1 : range(p, 0, 0.07)) * (1 - range(p, 0.19, 0.3)),
    callouts: range(p, 0.46, 0.58) * (isLast ? 1 : 1 - range(p, 0.8, 0.86)),
    backdrop: isFirst ? 1 : smooth(range(p, -0.14, -0.01)),
  }
}

/** The same chapter without travel: whole, then apart. Used for reduced motion. */
export function steppedChapterState(progress: number, index: number, count: number): ChapterState {
  const p = chapterPosition(progress, index, count)
  const isHere = (p >= 0 || index === 0) && (p < 1 || index === count - 1)
  const isApart = p >= 0.4
  const on = isHere ? 1 : 0
  return {
    enter: on,
    explode: isApart ? 1 : 0,
    exit: isHere ? 0 : 1,
    copy: isApart ? 0 : on,
    callouts: isApart ? on : 0,
    backdrop: p >= 0 || index === 0 ? 1 : 0,
  }
}
