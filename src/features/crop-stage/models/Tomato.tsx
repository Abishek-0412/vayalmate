import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { range, seededRandom, smooth } from '@/lib/math'
import { blade } from './geometry'
import { fibreTexture, tomatoSliceTexture } from './textures'
import type { CropModelProps } from './types'
import { useInstances } from './useInstances'

const RADIUS = 1.42
const SQUASH = 0.82
const LOBES = 6

/** Outline of the fruit at a latitude, from -1 (base) to 1 (stalk). */
function surface(lat: number, angle: number) {
  const a = (lat * Math.PI) / 2
  const dip = lat > 0.55 ? ((lat - 0.55) / 0.45) ** 2 * 0.3 : 0
  const lobe = 1 + Math.cos(angle * LOBES) * 0.028 * (0.4 + Math.abs(lat))
  const r = Math.cos(a) ** 0.86 * RADIUS * lobe
  return { r, y: Math.sin(a) * RADIUS * SQUASH - dip }
}

/** A band of the fruit between two latitudes, closed by flat cut faces. */
function slab(from: number, to: number) {
  const seg = 96
  const rows = 14
  const position: number[] = []
  const index: number[] = []
  for (let i = 0; i <= rows; i++) {
    const lat = from + ((to - from) * i) / rows
    for (let j = 0; j <= seg; j++) {
      const angle = (j / seg) * Math.PI * 2
      const { r, y } = surface(lat, angle)
      position.push(Math.cos(angle) * r, y, Math.sin(angle) * r)
    }
  }
  const w = seg + 1
  for (let i = 0; i < rows; i++)
    for (let j = 0; j < seg; j++) {
      const a = i * w + j
      index.push(a, a + w, a + 1, a + 1, a + w, a + w + 1)
    }
  const skin = new THREE.BufferGeometry()
  skin.setAttribute('position', new THREE.Float32BufferAttribute(position, 3))
  skin.setIndex(index)
  skin.computeVertexNormals()

  const face = (lat: number, isUp: boolean) => {
    const p: number[] = [0, surface(lat, 0).y, 0]
    const uv: number[] = [0.5, 0.5]
    const n: number[] = [0, isUp ? 1 : -1, 0]
    const idx: number[] = []
    for (let j = 0; j <= seg; j++) {
      const angle = (j / seg) * Math.PI * 2
      const { r, y } = surface(lat, angle)
      p.push(Math.cos(angle) * r, y, Math.sin(angle) * r)
      uv.push(0.5 + Math.cos(angle) * 0.495, 0.5 + Math.sin(angle) * 0.495)
      n.push(0, isUp ? 1 : -1, 0)
      if (j < seg) idx.push(0, ...(isUp ? [j + 2, j + 1] : [j + 1, j + 2]))
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3))
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
    g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3))
    g.setIndex(idx)
    return g
  }
  return { skin, top: to < 0.98 ? face(to, true) : null, base: from > -0.98 ? face(from, false) : null }
}

const SLICES = [
  { from: 0.34, to: 1, y: 1.12, tilt: 0.2, x: 0.06 },
  { from: 0.06, to: 0.34, y: 0.48, tilt: 0.28, x: -0.12 },
  { from: -0.24, to: 0.06, y: -0.22, tilt: 0.24, x: 0.1 },
  { from: -1, to: -0.24, y: -0.86, tilt: 0.14, x: 0 },
]

function Slices({ explode }: CropModelProps) {
  const slices = useMemo(() => SLICES.map((s, i) => ({ ...s, ...slab(s.from, s.to), map: tomatoSliceTexture(70 + i, LOBES) })), [])
  const group = useRef<THREE.Group>(null)
  useFrame(() => {
    const t = smooth(range(explode.current, 0, 0.85))
    group.current?.children.forEach((node, i) => {
      const s = SLICES[i]
      node.position.set(s.x * t, s.y * t, 0)
      node.rotation.set(s.tilt * t, (i - 1.5) * 0.35 * t, s.x * t * 0.8)
    })
  })
  return (
    <group ref={group}>
      {slices.map((s) => (
        <group key={s.from}>
          <mesh geometry={s.skin}>
            <meshPhysicalMaterial color="#e3200f" roughness={0.2} clearcoat={1} clearcoatRoughness={0.08} side={THREE.DoubleSide} />
          </mesh>
          {[s.top, s.base].map((face, i) =>
            face ? (
              <mesh key={i} geometry={face}>
                <meshPhysicalMaterial map={s.map} roughness={0.26} clearcoat={0.8} clearcoatRoughness={0.2} />
              </mesh>
            ) : null,
          )}
        </group>
      ))}
    </group>
  )
}

function Calyx({ explode }: CropModelProps) {
  const group = useRef<THREE.Group>(null)
  const [leaf, map, stalk] = useMemo(
    () => [
      blade({ length: 0.92, width: 0.22, cup: 0.5, bend: -0.16, belly: 0.3, ripple: 0.06 }),
      fibreTexture({ base: '#3f7f22', tip: '#6db33a', strands: ['#9ed468', '#2d6015'] }, 81, 40),
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.02, 0.22, 0), new THREE.Vector3(0.14, 0.46, 0.04)]),
        16, 0.06, 12,
      ),
    ],
    [],
  )
  const rest = surface(1, 0).y + 0.05
  useFrame(() => {
    const t = smooth(range(explode.current, 0, 0.8))
    group.current?.position.set(0, rest + t * 1.72, 0)
    if (group.current) group.current.rotation.y = t * 1.1
  })
  return (
    <group ref={group}>
      {Array.from({ length: 6 }, (_, i) => (
        <group key={i} rotation-y={(i / 6) * Math.PI * 2 + (i % 2) * 0.16}>
          <mesh geometry={leaf} rotation-x={1.16} scale={i % 2 ? 0.88 : 1}>
            <meshStandardMaterial map={map} side={THREE.DoubleSide} roughness={0.6} />
          </mesh>
        </group>
      ))}
      <mesh geometry={stalk}>
        <meshStandardMaterial color="#5c9630" roughness={0.7} />
      </mesh>
    </group>
  )
}

function SeedsAndJuice({ explode }: CropModelProps) {
  const bits = useMemo(() => {
    const rnd = seededRandom(91)
    return Array.from({ length: 120 }, (_, i) => {
      const a = rnd() * Math.PI * 2
      const isSeed = i % 3 !== 0
      return {
        color: new THREE.Color(isSeed ? '#f8dc9a' : '#e8391f'),
        angle: a,
        y: (rnd() - 0.5) * 2.7,
        reach: 1.35 + rnd() * 0.85,
        size: isSeed ? 0.04 : 0.02 + rnd() * 0.05,
        flat: isSeed ? 0.45 : 1,
        spin: rnd() * 7,
      }
    })
  }, [])
  const mesh = useInstances(bits, explode, (b, o, e, time) => {
    const t = smooth(range(e, 0.12, 0.9))
    const a = b.angle + t * 0.4 + time * 0.03 * t
    const r = 0.4 + (b.reach - 0.4) * t
    o.position.set(Math.cos(a) * r, b.y * (0.3 + t * 0.75) + Math.sin(time * 0.9 + b.spin) * 0.04 * t, Math.sin(a) * r)
    o.rotation.set(b.spin + t * 2, b.spin, b.spin * 2)
    const s = b.size * smooth(range(e, 0.1, 0.35))
    o.scale.set(s, s * b.flat, s * (b.flat < 1 ? 1.35 : 1))
  })
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, bits.length]} frustumCulled={false}>
      <sphereGeometry args={[1, 14, 10]} />
      <meshPhysicalMaterial roughness={0.16} clearcoat={1} />
    </instancedMesh>
  )
}

export default function Tomato(props: CropModelProps) {
  return (
    <group rotation-x={0.3} rotation-z={-0.12}>
      <Slices {...props} />
      <Calyx {...props} />
      <SeedsAndJuice {...props} />
    </group>
  )
}
