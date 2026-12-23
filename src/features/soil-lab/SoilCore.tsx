import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import type { Group } from 'three'
import type { SoilLayer } from '@/domain/types'
import { StudioLight } from '@/features/crop-stage/Studio'
import { castShadows } from '@/features/crop-stage/castShadows'
import { Leaf } from '@/features/plant-studio/parts'
import { noise } from '@/features/plant-studio/shapes'
import { soilTexture } from '@/features/crop-stage/models/textures'
import { easeOutCubic, range } from '@/lib/math'

const HEIGHT = 0.72
/** Space between the middles of two layers once the core is open. Matches the label rows beside it. */
const GAP = 1.16

const RADIUS = 1.36

/** A disc with a rough, crumbly edge. */
function clod(index: number) {
  const g = new THREE.CylinderGeometry(RADIUS, RADIUS, HEIGHT, 160, 18)
  const pos = g.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < pos.count; i++) {
    const [x, y, z] = [pos.getX(i), pos.getY(i), pos.getZ(i)]
    if (Math.hypot(x, z) < RADIUS * 0.99) continue
    const rough = 0.94 + noise(x * 3 + 9, y * 4 + index * 7, z * 3 + 9) * 0.06 + noise(x * 11 + 9, y * 12 + index * 7, z * 11 + 9) * 0.035
    pos.setXYZ(i, x * rough, y, z * rough)
  }
  g.computeVertexNormals()
  return g
}

function Layer({ layer, index }: { layer: SoilLayer; index: number }) {
  const geometry = useMemo(() => clod(index), [index])
  const side = useMemo(() => soilTexture(layer.colors, index + 1, 5), [layer, index])
  const face = useMemo(() => soilTexture(layer.colors, index + 9, 1.4), [layer, index])
  return (
    <mesh geometry={geometry} rotation-y={index}>
      <meshStandardMaterial attach="material-0" map={side} bumpMap={side} bumpScale={2.5} roughness={0.95} />
      <meshStandardMaterial attach="material-1" map={face} bumpMap={face} bumpScale={2.5} roughness={0.95} />
      <meshStandardMaterial attach="material-2" map={face} roughness={0.95} />
    </mesh>
  )
}

function Grass() {
  return (
    <group position-y={HEIGHT / 2 - 0.03}>
      {Array.from({ length: 38 }, (_, i) => {
        const r = Math.sqrt((i + 0.5) / 38) * 1.18
        const w = i * 2.4
        return <Leaf key={i} at={[Math.cos(w) * r, 0, Math.sin(w) * r]} turn={[0.15, w * 3, Math.cos(w * 5) * 0.3]} length={0.42 + (i % 5) * 0.08} width={0.12} bend={0.3} />
      })}
    </group>
  )
}

function Core({ layers, isStill }: { layers: SoilLayer[]; isStill: boolean }) {
  const root = useRef<Group>(null)
  const start = useRef(-1)
  // Slimmer on a phone. The height stays, so the layers keep meeting their labels.
  const slim = useThree(({ viewport }) => Math.min(1, viewport.width / (RADIUS * 2.2)))
  useFrame(({ clock }) => {
    if (!root.current) return
    if (start.current < 0) start.current = clock.elapsedTime
    const t = isStill ? 1 : easeOutCubic(range(clock.elapsedTime - start.current, 0.25, 1.6))
    const middle = (layers.length - 1) / 2
    root.current.rotation.y = isStill ? 0.4 : 0.4 + (1 - t) * 1.6 + clock.elapsedTime * 0.08
    root.current.children.forEach((node, i) => node.position.setY((middle - i) * THREE.MathUtils.lerp(HEIGHT * 0.98, GAP, t)))
  })
  return (
    <group ref={root} scale={[slim, 1, slim]}>
      {layers.map((layer, i) => (
        <group key={layer.name} ref={castShadows}>
          <Layer layer={layer} index={i} />
          {i === 0 && <Grass />}
        </group>
      ))}
    </group>
  )
}

/** A column of soil that pulls apart into its layers. Give it a new key to play it again. */
export default function SoilCore({ layers, isStill }: { layers: SoilLayer[]; isStill: boolean }) {
  return (
    <Canvas dpr={[1, 1.75]} shadows={{ type: THREE.PCFShadowMap }} camera={{ fov: 24, position: [0, 1.5, 13] }} onCreated={({ camera }) => camera.lookAt(0, 0.1, 0)} gl={{ alpha: true, toneMapping: THREE.NeutralToneMapping }}>
      <StudioLight />
      <Core key={layers[0].fact} layers={layers} isStill={isStill} />
    </Canvas>
  )
}
