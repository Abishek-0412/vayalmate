/** Development page (studio.html): shows one crop alone, for scripts/render-crops.mjs. Not part of the build. */
import { createRoot } from 'react-dom/client'
import { Canvas } from '@react-three/fiber'
import { NeutralToneMapping } from 'three'
import { lerp } from '@/lib/math'
import { castShadows } from './castShadows'
import type { CropId } from '@/domain/types'
import { cropModels } from './models/registry'
import { plantModels } from '@/features/plant-studio/registry'
import { StudioLight } from './Studio'
import SoilCore from '@/features/soil-lab/SoilCore'
import { soils } from '@/data/soils'

const query = new URLSearchParams(location.search)
const plant = plantModels[query.get('plant') ?? '']
const { Model, scale } = plant ? { Model: plant, scale: { whole: 1, apart: 1 } } : cropModels[(query.get('crop') ?? 'maize') as CropId]
// The render script reads the list of plants from here.
Object.assign(window, { plantNames: Object.keys(plantModels) })
const explode = { current: Number(query.get('explode') ?? 0) }
const turn = Number(query.get('turn') ?? 0)

document.body.style.background = query.get('bg') ?? 'transparent'
const soil = soils.find((s) => s.id === query.get('soil'))
createRoot(document.getElementById('root')!).render(soil ? <SoilCore layers={soil.layers} isStill /> : (
  <Canvas dpr={1} shadows camera={{ fov: 30, position: [0, 0, 10] }} gl={{ alpha: true, toneMapping: NeutralToneMapping, preserveDrawingBuffer: true }}>
    <StudioLight />
    <group rotation-y={turn} scale={lerp(scale.whole, scale.apart, explode.current) * Number(query.get('scale') ?? 1)} ref={castShadows}>
      <Model explode={explode} />
    </group>
  </Canvas>
))
