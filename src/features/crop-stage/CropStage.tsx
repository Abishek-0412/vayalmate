import { Suspense, lazy, useRef, useState } from 'react'
import { useLenis } from 'lenis/react'
import { useInView, useReducedMotion, useScroll } from 'motion/react'
import type { Crop } from '@/domain/types'
import { Backdrop } from './Backdrop'
import { ChapterCopy } from './ChapterCopy'
import { ChapterNav } from './ChapterNav'
import { ChapterOffer } from './ChapterOffer'
import { CropStills } from './CropStills'
import { LayerLabels } from './LayerLabels'
import { TamilName } from './TamilName'
import { chapterState, steppedChapterState } from './timeline'
import type { ChapterClock } from './useChapterValue'
import { useStageFit } from './useStageFit'
import { hasWebGL } from './webgl'

const CropScene = lazy(() => import('./CropScene'))

/** Screens of scrolling given to each crop. */
const SCREENS_PER_CROP = 2.8

/** The opening: one pinned screen where scrolling takes each crop apart. */
export function CropStage({ crops }: { crops: Crop[] }) {
  const root = useRef<HTMLElement>(null)
  const { scrollYProgress: progress } = useScroll({ target: root, offset: ['start start', 'end end'] })
  const isActive = useInView(root)
  const isStill = useReducedMotion() ?? false
  const fit = useStageFit()
  const lenis = useLenis()
  const [canRender3D] = useState(hasWebGL)

  const stateAt = isStill ? steppedChapterState : chapterState
  const clockFor = (index: number): ChapterClock => ({ progress, stateAt, index, count: crops.length })

  // Shown while the 3D scene loads, and for good where WebGL is missing.
  const stills = <CropStills crops={crops} progress={progress} stateAt={stateAt} fit={fit} />

  const goTo = (index: number) => {
    const node = root.current
    if (!node) return
    const travel = node.offsetHeight - window.innerHeight
    const top = node.offsetTop + travel * ((index + 0.08) / crops.length)
    if (lenis) lenis.scrollTo(index === 0 ? 0 : top, { duration: 1.6 })
    else window.scrollTo({ top })
  }

  return (
    <section ref={root} aria-label="Crops, taken apart" style={{ height: `${crops.length * SCREENS_PER_CROP * 100}svh` }}>
      <div className="sticky top-0 h-svh overflow-clip">
        {crops.map((crop, i) => (
          <Backdrop key={crop.id} crop={crop} clock={clockFor(i)} />
        ))}
        {crops.map((crop, i) => (
          <TamilName key={crop.id} crop={crop} clock={clockFor(i)} />
        ))}
        <div className="absolute inset-0">
          <Suspense fallback={stills}>
            {canRender3D ? <CropScene crops={crops} progress={progress} stateAt={stateAt} fit={fit} isStill={isStill} isActive={isActive} /> : stills}
          </Suspense>
        </div>
        {crops.map((crop, i) => (
          <div key={crop.id} className="contents">
            <ChapterCopy crop={crop} clock={clockFor(i)} />
            <LayerLabels crop={crop} clock={clockFor(i)} scale={fit.scale} />
            <ChapterOffer crop={crop} clock={clockFor(i)} />
          </div>
        ))}
        <ChapterNav crops={crops} progress={progress} onPick={goTo} />
      </div>
    </section>
  )
}
