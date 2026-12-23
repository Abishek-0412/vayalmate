import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { ReactLenis, useLenis } from 'lenis/react'
import { useReducedMotion } from 'motion/react'
import { useLocation } from 'react-router-dom'

/** New page: start at the top, or right at the linked section. Same page: glide to the section. */
function RouteScroll() {
  const { pathname, hash } = useLocation()
  const lenis = useLenis()
  const shownPath = useRef<string | null>(null)
  useEffect(() => {
    const isNewPage = shownPath.current !== pathname
    shownPath.current = pathname
    // The page may have just changed height; without this, Lenis stops at the old end.
    lenis?.resize()
    if (hash) {
      const target = document.querySelector<HTMLElement>(hash)
      if (!target) return
      if (lenis) lenis.scrollTo(target, isNewPage ? { immediate: true, force: true } : { duration: 1.4 })
      else target.scrollIntoView()
      return
    }
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
  }, [pathname, hash, lenis])
  return null
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const isStill = useReducedMotion()
  return (
    <>
      {!isStill && <ReactLenis root options={{ lerp: 0.1, wheelMultiplier: 0.95 }} />}
      <RouteScroll />
      {children}
    </>
  )
}
