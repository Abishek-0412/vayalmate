import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { blade } from '@/features/crop-stage/models/geometry'
import type { BladeShape } from '@/features/crop-stage/models/geometry'
import { fibreTexture } from '@/features/crop-stage/models/textures'
import { body, mix } from './shapes'
import type { BodyShape, Point, Seed } from './shapes'

interface Placed {
  at?: Point
  turn?: Point
  scale?: number
}

interface BodyProps extends Placed, BodyShape {
  gloss?: number
  rough?: number
}

export function Body({ at, turn, scale, gloss = 0, rough = 0.55, ...shape }: BodyProps) {
  const geometry = body(shape)
  return (
    <mesh geometry={geometry} position={at} rotation={turn} scale={scale}>
      <meshPhysicalMaterial vertexColors roughness={rough} clearcoat={gloss} clearcoatRoughness={0.15} />
    </mesh>
  )
}

const GREEN = { base: '#3f7a1f', tip: '#6fae35', strands: ['#2f6416', '#8cc552', '#a5d56a'] }

interface LeafProps extends Placed, Partial<BladeShape> {
  colors?: typeof GREEN
}

export function Leaf({ at, turn, scale, colors = GREEN, length = 1.6, width = 0.7, cup = 0.35, bend = 0.2, belly = 0.4, ripple = 0 }: LeafProps) {
  const geometry = blade({ length, width, cup, bend, belly, ripple })
  const map = fibreTexture(colors, Math.round(length * 90 + width * 17), 60)
  return (
    <group position={at} rotation={turn} scale={scale}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial map={map} roughness={0.5} clearcoat={0.25} clearcoatRoughness={0.4} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

/** Stems and stalks. */
export function Stem({ path, from = 0.07, to = 0.05, a = '#5f8f2c', b = '#7fae45' }: { path: Point[]; from?: number; to?: number; a?: string; b?: string }) {
  return <Body path={path} radius={(t) => from + (to - from) * t} paint={(_, __, n) => mix(a, b, n)} rough={0.7} steps={60} />
}

interface SeedsProps {
  items: Seed[]
  geometry?: THREE.BufferGeometry
  rough?: number
  gloss?: number
}

const ball = new THREE.SphereGeometry(1, 20, 16)

export function Seeds({ items, geometry = ball, rough = 0.45, gloss = 0.2 }: SeedsProps) {
  const mesh = useRef<THREE.InstancedMesh>(null)
  const target = useMemo(() => new THREE.Object3D(), [])
  useLayoutEffect(() => {
    items.forEach((s, i) => {
      target.position.set(...s.at)
      target.rotation.set(...(s.turn ?? [0, 0, 0]))
      target.scale.set(...s.scale)
      target.updateMatrix()
      mesh.current?.setMatrixAt(i, target.matrix)
      mesh.current?.setColorAt(i, s.color)
    })
  }, [items, target])
  return (
    <instancedMesh ref={mesh} args={[geometry, undefined, items.length]} frustumCulled={false}>
      <meshPhysicalMaterial roughness={rough} clearcoat={gloss} clearcoatRoughness={0.25} />
    </instancedMesh>
  )
}
