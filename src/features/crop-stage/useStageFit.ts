import { useEffect, useState } from 'react'

export interface StageFit {
  /** Scale of the crop and of its label positions. */
  scale: number
  /** Where a whole crop rests while its headline shows, in scene units. */
  rest: [x: number, y: number]
  /** How far an opened crop lifts to leave room for the label list under it. */
  lift: number
}

/** World units visible from top to bottom of the stage (camera at 10, 30 degree lens). */
export const STAGE_HEIGHT = 2 * 10 * Math.tan((15 * Math.PI) / 180)

function fitFor(width: number, height: number): StageFit {
  const visibleWidth = STAGE_HEIGHT * (width / height)
  if (visibleWidth < 5) return { scale: Math.max(0.5, visibleWidth / 4.7), rest: [0, -0.85], lift: 0.62 }
  return { scale: Math.min(1, visibleWidth / 6.4), rest: [Math.min(2.05, visibleWidth * 0.235), -0.22], lift: 0 }
}

/** Keeps the 3D scene and the labels over it in step at every window size. */
export function useStageFit() {
  const [fit, setFit] = useState(() => fitFor(window.innerWidth, window.innerHeight))
  useEffect(() => {
    const update = () => setFit(fitFor(window.innerWidth, window.innerHeight))
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  return fit
}
