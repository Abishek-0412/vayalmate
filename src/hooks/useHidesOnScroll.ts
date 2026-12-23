import { useState } from 'react'
import { useMotionValueEvent, useScroll } from 'motion/react'

/** True while the reader scrolls down, false near the top and as soon as they scroll up. */
export function useHidesOnScroll(threshold = 120) {
  const { scrollY } = useScroll()
  const [isHidden, setHidden] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => {
    const moved = y - (scrollY.getPrevious() ?? 0)
    if (y < threshold) setHidden(false)
    else if (Math.abs(moved) > 2) setHidden(moved > 0)
  })
  return isHidden
}
