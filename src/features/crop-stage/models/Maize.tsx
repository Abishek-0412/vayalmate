import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { easeOutCubic, range, seededRandom, smooth } from '@/lib/math'
import { blade, roundedPip } from './geometry'
import { fibreTexture, grainTexture } from './textures'
import type { CropModelProps } from './types'
import { useInstances } from './useInstances'

const ROWS = 16
const PER_ROW = 26
/** The husk hides the foot of the cob, so kernels start above it. */
const FOOT = 0.19
const LENGTH = 3.15

/** Cob radius at a height from 0 (base) to 1 (tip). */
const profile = (h: number) => 0.56 * Math.min(1, 0.5 + h * 4) * (1 - 0.62 * Math.max(0, (h - 0.5) / 0.5) ** 2.4)

interface Kernel {
  color: THREE.Color
  angle: number
  h: number
  radius: number
  size: THREE.Vector3
  reach: number
  lift: number
  spin: THREE.Vector3
  delay: number
}

function makeKernels(): Kernel[] {
  const rnd = seededRandom(11)
  const palette = ['#ffc21a', '#ffb200', '#ffd048', '#f9a800', '#ffdb6b'].map((c) => new THREE.Color(c))
  const kernels: Kernel[] = []
  for (let r = 0; r < ROWS; r++) {
    for (let k = 0; k < PER_ROW; k++) {
      const h = FOOT + ((k + (r % 2) * 0.5) / PER_ROW) * (1 - FOOT)
      const radius = profile(h)
      const tangential = (Math.PI * radius) / ROWS
      kernels.push({
        color: palette[Math.floor(rnd() * palette.length)].clone().multiplyScalar(0.94 + rnd() * 0.1),
        angle: (r / ROWS) * Math.PI * 2 + (rnd() - 0.5) * 0.02,
        h,
        radius,
        size: new THREE.Vector3(tangential * 1.02, ((LENGTH * (1 - FOOT)) / PER_ROW) * 0.53, 0.13),
        reach: 0.62 + Math.sin(h * Math.PI) * 0.5 + rnd() * 0.5,
        lift: (rnd() - 0.5) * 0.4,
        spin: new THREE.Vector3((rnd() - 0.5) * 5, (rnd() - 0.5) * 5, (rnd() - 0.5) * 5),
        delay: (1 - h) * 0.34 + rnd() * 0.1,
      })
    }
  }
  return kernels
}

function Kernels({ explode }: CropModelProps) {
  const kernels = useMemo(() => makeKernels(), [])
  const geometry = useMemo(() => roundedPip(), [])
  const mesh = useInstances(kernels, explode, (k, o, e, time) => {
    const t = easeOutCubic(range(e, k.delay, k.delay + 0.56))
    const drift = t * Math.sin(time * 0.7 + k.angle * 3 + k.h * 9) * 0.05
    const angle = k.angle + t * (0.7 + k.h * 0.9) + t * time * 0.05
    const r = k.radius + t * k.reach
    o.position.set(Math.sin(angle) * r, (k.h - 0.5) * LENGTH * (1 - t * 0.12) + t * k.lift + drift, Math.cos(angle) * r)
    o.rotation.set(k.spin.x * t, angle + k.spin.y * t, k.spin.z * t)
    o.scale.copy(k.size).multiplyScalar(1 + t * 0.12)
  })
  return (
    <instancedMesh ref={mesh} args={[geometry, undefined, kernels.length]} frustumCulled={false}>
      <meshPhysicalMaterial roughness={0.34} clearcoat={0.55} clearcoatRoughness={0.28} />
    </instancedMesh>
  )
}

function Cob() {
  const [geometry, bump] = useMemo(() => {
    const pts = Array.from({ length: 40 }, (_, i) => {
      const h = i / 39
      const cap = Math.min(1, Math.sqrt(Math.min(h, 1 - h) * 18))
      return new THREE.Vector2(Math.max(0.001, profile(h) * 0.72 * cap), (h - 0.5) * LENGTH)
    })
    const grain = grainTexture(8)
    grain.repeat.set(5, 9)
    return [new THREE.LatheGeometry(pts, 48), grain]
  }, [])
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color="#f3dfa4" roughness={0.85} bumpMap={bump} bumpScale={3} />
    </mesh>
  )
}

const HUSKS = Array.from({ length: 9 }, (_, i) => ({
  angle: (i / 9) * Math.PI * 2 + (i % 2) * 0.24,
  open: i % 2 ? 0.52 : 0.74,
  scale: i % 2 ? 0.86 : 1,
}))

function Husk({ explode }: CropModelProps) {
  const group = useRef<THREE.Group>(null)
  const [geometry, map] = useMemo(
    () => [
      blade({ length: 2.5, width: 1.02, cup: 0.95, bend: 0.13, belly: 0.4, ripple: 0.05 }),
      fibreTexture({ base: '#d3e67a', tip: '#3f8f1e', strands: ['#e6f2a6', '#2f7a14', '#83c43c'] }, 21, 130),
    ],
    [],
  )
  useFrame(() => {
    const t = smooth(range(explode.current, 0, 0.8))
    if (!group.current) return
    group.current.position.y = -LENGTH / 2 - 0.24 - t * 0.62
    group.current.rotation.y = t * 0.9
    const leaves = group.current.children
    HUSKS.forEach((husk, i) => {
      const leaf = leaves[i]
      leaf.children[0].rotation.x = husk.open + t * (0.5 + (i % 3) * 0.12)
      leaf.children[0].position.z = 0.17 + t * 0.2
    })
  })
  return (
    <group ref={group}>
      {HUSKS.map((h) => (
        <group key={h.angle} rotation-y={h.angle} scale={h.scale}>
          <mesh geometry={geometry} position-z={0.26}>
            <meshPhysicalMaterial map={map} side={THREE.DoubleSide} roughness={0.55} />
          </mesh>
        </group>
      ))}
      <mesh position-y={-0.18}>
        <cylinderGeometry args={[0.24, 0.17, 0.6, 24]} />
        <meshStandardMaterial color="#8dbb4d" roughness={0.7} />
      </mesh>
    </group>
  )
}

function Silk({ explode }: CropModelProps) {
  const group = useRef<THREE.Group>(null)
  const strands = useMemo(() => {
    const rnd = seededRandom(31)
    return Array.from({ length: 64 }, () => {
      const a = rnd() * Math.PI * 2
      const spread = 0.12 + rnd() * 0.5
      const height = 0.45 + rnd() * 0.5
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(Math.cos(a) * 0.06, -0.15, Math.sin(a) * 0.06),
        new THREE.Vector3(Math.cos(a) * 0.1, height * 0.5, Math.sin(a) * 0.1),
        new THREE.Vector3(Math.cos(a + 0.4) * spread * 0.7, height, Math.sin(a + 0.4) * spread * 0.7),
        new THREE.Vector3(Math.cos(a + 0.8) * spread, height * (0.55 + rnd() * 0.4), Math.sin(a + 0.8) * spread),
      ])
      return { geometry: new THREE.TubeGeometry(curve, 18, 0.0075, 5), color: rnd() > 0.45 ? '#e9b45a' : '#a8521f' }
    })
  }, [])
  useFrame(() => {
    const t = smooth(range(explode.current, 0, 0.7))
    group.current?.position.set(0, LENGTH / 2 - 0.02 + t * 0.52, 0)
    group.current?.scale.set(1 + t * 0.5, 1, 1 + t * 0.5)
  })
  return (
    <group ref={group}>
      {strands.map((s, i) => (
        <mesh key={i} geometry={s.geometry}>
          <meshStandardMaterial color={s.color} roughness={0.5} />
        </mesh>
      ))}
    </group>
  )
}

export default function Maize(props: CropModelProps) {
  return (
    <group rotation-z={-0.2}>
      <Kernels {...props} />
      <Cob />
      <Husk {...props} />
      <Silk {...props} />
    </group>
  )
}
