import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
}

/** The page's one entrance: rise once when it comes into view. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const isStill = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={isStill ? false : { opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
