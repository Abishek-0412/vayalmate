import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import type { CropId } from '@/domain/types'
import { easeOutCubic, lerp, range } from '@/lib/math'
import { castShadows } from './castShadows'
import { cropModels } from './models/registry'
import type { ChapterClock } from './useChapterValue'
import type { StageFit } from './useStageFit'

/** On load the first crop opens a little and closes again, to show what scrolling will do. */
const INTRO = { delay: 0.3, seconds: 2.2, opening: 0.5 }

interface CropActorProps {
  cropId: CropId
  clock: ChapterClock
  fit: StageFit
  isStill: boolean
}

/** Moves one crop through its chapter: in from below, across to the centre, apart, and away. */
export function CropActor({ cropId, clock, fit, isStill }: CropActorProps) {
  const { Model, scale } = cropModels[cropId]
  const { progress, stateAt, index, count } = clock
  const actor = useRef<Group>(null)
  const explode = useRef(0)
  const started = useRef<number | null>(null)
  const hasIntro = index === 0 && !isStill
  const model = useMemo(() => <Model explode={explode} />, [Model])

  useFrame(({ clock: time, pointer }, delta) => {
    const g = actor.current
    if (!g) return
    const s = stateAt(progress.get(), index, count)
    g.visible = s.enter > 0.001 && s.exit < 0.999
    if (!g.visible) return

    started.current ??= time.elapsedTime
    const intro = hasIntro ? Math.sin(Math.PI * easeOutCubic(range(time.elapsedTime - started.current, INTRO.delay, INTRO.delay + INTRO.seconds))) * INTRO.opening : 0
    explode.current = Math.max(s.explode, intro)

    const [restX, restY] = fit.rest
    const t = time.elapsedTime
    const sway = isStill ? 0 : 1
    g.position.set(
      lerp(restX, 0, s.explode),
      lerp(restY, fit.lift, s.explode) + lerp(-6.5, 0, s.enter) + s.exit * 6.5 + Math.sin(t * 0.9) * 0.05 * sway * (1 - s.explode),
      0,
    )
    g.scale.setScalar(lerp(scale.whole, scale.apart, explode.current) * fit.scale)

    // The pointer leans the crop a little; the scroll gives it one slow turn.
    const ease = 1 - Math.exp(-delta * 4)
    const turn = (1 - s.enter) * -2.2 + s.explode * 0.5 + s.exit * 1.6 + intro * -0.8
    g.rotation.y = lerp(g.rotation.y, turn + (pointer.x * 0.28 + Math.sin(t * 0.35) * 0.1) * sway, isStill ? 1 : ease)
    g.rotation.x = lerp(g.rotation.x, -pointer.y * 0.12 * sway, isStill ? 1 : ease)
  })

  return (
    <group
      ref={(node) => {
        actor.current = node
        castShadows(node)
      }}
    >
      {model}
    </group>
  )
}
