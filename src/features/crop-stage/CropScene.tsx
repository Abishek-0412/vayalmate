import { Canvas } from '@react-three/fiber'
import type { MotionValue } from 'motion/react'
import { NeutralToneMapping, PCFShadowMap } from 'three'
import type { Crop } from '@/domain/types'
import { CropActor } from './CropActor'
import { StudioLight } from './Studio'
import type { ChapterStateAt } from './useChapterValue'
import type { StageFit } from './useStageFit'

export interface CropSceneProps {
  crops: Crop[]
  progress: MotionValue<number>
  stateAt: ChapterStateAt
  fit: StageFit
  isStill: boolean
  /** Stops rendering while the stage is off screen. */
  isActive: boolean
}

export default function CropScene({ crops, progress, stateAt, fit, isStill, isActive }: CropSceneProps) {
  return (
    <Canvas
      aria-hidden="true"
      shadows={{ type: PCFShadowMap }}
      dpr={[1, 1.75]}
      frameloop={isActive ? 'always' : 'never'}
      camera={{ fov: 30, position: [0, 0, 10] }}
      gl={{ alpha: true, antialias: true, toneMapping: NeutralToneMapping, powerPreference: 'high-performance' }}
      eventSource={document.documentElement}
      eventPrefix="client"
      className="pointer-events-none!"
    >
      <StudioLight />
      {crops.map((crop, index) => (
        <CropActor key={crop.id} cropId={crop.id} fit={fit} isStill={isStill} clock={{ progress, stateAt, index, count: crops.length }} />
      ))}
    </Canvas>
  )
}
