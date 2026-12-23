import { useEffect, useRef } from 'react'
import { animate, useReducedMotion } from 'motion/react'

interface RollingNumberProps {
  value: number
  format: (value: number) => string
}

/** Counts from the old value to the new one. Screen readers only get the result. */
export function RollingNumber({ value, format }: RollingNumberProps) {
  const node = useRef<HTMLSpanElement>(null)
  const shown = useRef(value)
  const isStill = useReducedMotion()

  useEffect(() => {
    const write = (v: number) => {
      shown.current = v
      if (node.current) node.current.textContent = format(v)
    }
    if (isStill) return write(value)
    const run = animate(shown.current, value, { duration: 0.6, ease: [0.16, 1, 0.3, 1], onUpdate: write })
    return () => run.stop()
  }, [value, format, isStill])

  return (
    <>
      <span ref={node} aria-hidden="true" className="tabular-nums" />
      <span className="sr-only">{format(value)}</span>
    </>
  )
}
