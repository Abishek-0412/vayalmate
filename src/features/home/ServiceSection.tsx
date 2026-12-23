import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import field from '@/assets/photos/field-sunrise.webp'
import { ActionButton } from '@/components/ui/ActionButton'

/** The photograph opens from a window to a wide view as it scrolls in. */
export function ServiceSection() {
  const root = useRef<HTMLDivElement>(null)
  const isStill = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: root, offset: ['start end', 'center center'] })
  const inset = useTransform(scrollYProgress, [0.1, 1], isStill ? [0, 0] : [24, 0])
  const clipPath = useTransform(inset, (v) => `inset(${v * 0.6}% ${v}% ${v * 0.6}% ${v}% round 1.75rem)`)
  const scale = useTransform(scrollYProgress, [0, 1], isStill ? [1, 1] : [1.22, 1])
  return (
    <section className="shell grid items-center gap-10 pb-28 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-16 md:pb-40">
      <motion.div ref={root} style={{ clipPath }} className="h-[70vw] max-h-[44rem] overflow-hidden">
        <motion.img
          src={field}
          alt="Farmer walking a power weeder between crop rows at sunrise"
          width={1024}
          height={1024}
          loading="lazy"
          style={{ scale }}
          className="size-full object-cover object-[50%_65%]"
        />
      </motion.div>
      <div className="grid justify-items-start gap-6">
        <h2 className="display text-section">Bought here, mended here.</h2>
        <p className="max-w-[40ch] text-lead text-ink-2">
          Every service dealer keeps blades, belts, plugs and nozzles for the machines we sell. Bring yours in before sowing starts.
        </p>
        <ActionButton label="Find a service dealer" to="/dealers?offer=Service" />
      </div>
    </section>
  )
}
