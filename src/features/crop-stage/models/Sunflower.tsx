import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { easeOutCubic, lerp, range, seededRandom, smooth } from '@/lib/math'
import { blade } from './geometry'
import { fibreTexture, grainTexture } from './textures'
import type { CropModelProps } from './types'
import { useInstances } from './useInstances'

const SEEDS = 987
const GOLDEN = Math.PI * (3 - Math.sqrt(5))
const DISC = 0.92

interface Seed {
  color: THREE.Color
  x: number
  z: number
  angle: number
  edge: number
  lift: number
  spin: number
}

function makeSeeds(): Seed[] {
  const rnd = seededRandom(41)
  const dark = new THREE.Color('#2a160c')
  const mid = new THREE.Color('#6b3a14')
  const gold = new THREE.Color('#e8a020')
  return Array.from({ length: SEEDS }, (_, i) => {
    const edge = Math.sqrt((i + 0.5) / SEEDS)
    const angle = i * GOLDEN
    const color = edge < 0.42 ? mid.clone().lerp(dark, edge / 0.42) : dark.clone().lerp(gold, range(edge, 0.7, 1))
    return {
      color: color.multiplyScalar(0.85 + rnd() * 0.3),
      x: Math.cos(angle) * edge * DISC,
      z: Math.sin(angle) * edge * DISC,
      angle,
      edge,
      lift: rnd(),
      spin: (rnd() - 0.5) * 7,
    }
  })
}

function Seeds({ explode }: CropModelProps) {
  const seeds = useMemo(() => makeSeeds(), [])
  const mesh = useInstances(seeds, explode, (s, o, e, time) => {
    const t = easeOutCubic(range(e, (1 - s.edge) * 0.25, (1 - s.edge) * 0.25 + 0.7))
    const a = t * (0.5 + time * 0.04)
    const spread = 1 + t * 0.42
    const x = s.x * Math.cos(a) - s.z * Math.sin(a)
    const z = s.x * Math.sin(a) + s.z * Math.cos(a)
    const dome = 0.2 * (1 - s.edge ** 2) - (s.edge < 0.3 ? (0.3 - s.edge) * 0.25 : 0)
    o.position.set(x * spread, 0.12 + dome + t * (0.95 + s.lift * 0.75) + t * Math.sin(time + s.lift * 9) * 0.03, z * spread)
    o.rotation.set(s.spin * t * 0.5, -s.angle, s.spin * t * 0.35 + s.edge * 0.25)
    const size = 0.026 + s.edge * 0.012
    o.scale.set(size * 0.8, size * 2.7, size * 1.25)
  })
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, SEEDS]} frustumCulled={false}>
      <sphereGeometry args={[1, 9, 8]} />
      <meshStandardMaterial roughness={0.55} />
    </instancedMesh>
  )
}

interface Ring {
  count: number
  radius: number
  tilt: number
  offset: number
  scale: number
  y: number
}

interface BladeRingProps extends CropModelProps {
  rings: Ring[]
  geometry: THREE.BufferGeometry
  map: THREE.Texture
  /** Travel along the stem once apart. */
  travel: number
  /** Extra distance from the centre once apart. */
  reach: number
  /** Change in tilt once apart. */
  droop: number
}

/** Rings of petals or bracts lying around the head. */
function BladeRing({ explode, rings, geometry, map, travel, reach, droop }: BladeRingProps) {
  const blades = useMemo(() => {
    const rnd = seededRandom(rings[0].count)
    return rings.flatMap((r) =>
      Array.from({ length: r.count }, (_, i) => ({
        ...r,
        angle: ((i + r.offset) / r.count) * Math.PI * 2 + (rnd() - 0.5) * 0.09,
        scale: r.scale * (0.9 + rnd() * 0.18),
        tilt: r.tilt + (rnd() - 0.5) * 0.14,
        far: 0.7 + rnd() * 0.6,
      })),
    )
  }, [rings])
  const group = useRef<THREE.Group>(null)
  useFrame(() => {
    const t = smooth(range(explode.current, 0.05, 0.85))
    if (!group.current) return
    group.current.position.y = travel * t
    group.current.rotation.y = -t * 0.5
    group.current.children.forEach((node, i) => {
      const b = blades[i]
      const inner = node.children[0]
      inner.position.z = b.radius + reach * b.far * t
      inner.rotation.x = Math.PI / 2 - b.tilt + droop * t
    })
  })
  return (
    <group ref={group}>
      {blades.map((b, i) => (
        <group key={i} rotation-y={b.angle} position-y={b.y}>
          <mesh geometry={geometry} scale={b.scale}>
            <meshPhysicalMaterial map={map} side={THREE.DoubleSide} roughness={0.55} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

const PETALS: Ring[] = [
  { count: 21, radius: 0.84, tilt: 0.3, offset: 0, scale: 1, y: 0.05 },
  { count: 21, radius: 0.86, tilt: 0.1, offset: 0.5, scale: 1.08, y: 0 },
]
const BRACTS: Ring[] = [{ count: 18, radius: 0.66, tilt: 0.05, offset: 0.2, scale: 1, y: -0.12 }]

function Receptacle({ explode }: CropModelProps) {
  const mesh = useRef<THREE.Mesh>(null)
  const [geometry, bump] = useMemo(() => {
    const pts = [[0.001, -0.3], [0.3, -0.29], [0.7, -0.18], [0.9, -0.02], [0.93, 0.08], [0.86, 0.14], [0.5, 0.2], [0.001, 0.22]]
    const grain = grainTexture(12)
    grain.repeat.set(8, 3)
    return [new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(48), 64), grain]
  }, [])
  useFrame(() => {
    if (mesh.current) mesh.current.position.y = -0.42 * smooth(range(explode.current, 0.05, 0.85))
  })
  return (
    <mesh ref={mesh} geometry={geometry}>
      <meshStandardMaterial color="#b9c65a" roughness={0.8} bumpMap={bump} bumpScale={3} side={THREE.DoubleSide} />
    </mesh>
  )
}

function Stem({ explode }: CropModelProps) {
  const mesh = useRef<THREE.Mesh>(null)
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.2, 0),
      new THREE.Vector3(0, -0.7, 0),
      new THREE.Vector3(0, -1.3, 0.28),
      new THREE.Vector3(0, -2.0, 0.95),
      new THREE.Vector3(0, -2.6, 2.2),
      new THREE.Vector3(0, -3.0, 4.6),
    ])
    return new THREE.TubeGeometry(curve, 40, 0.115, 16)
  }, [])
  useFrame(() => {
    const t = smooth(range(explode.current, 0.05, 0.85))
    mesh.current?.position.setY(-1.42 * t)
    mesh.current?.scale.set(1, 1 - 0.55 * t, 1 - 0.55 * t)
  })
  return (
    <mesh ref={mesh} geometry={geometry}>
      <meshStandardMaterial color="#6f9f35" roughness={0.75} />
    </mesh>
  )
}

export default function Sunflower(props: CropModelProps) {
  const tilt = useRef<THREE.Group>(null)
  const art = useMemo(
    () => ({
      petal: blade({ length: 1.02, width: 0.36, cup: 0.42, bend: 0.12, belly: 0.46, ripple: 0.03 }),
      petalMap: fibreTexture({ base: '#f07d00', tip: '#ffc800', strands: ['#ffab00', '#ffdc33', '#ee8500'] }, 51, 60),
      bract: blade({ length: 0.92, width: 0.36, cup: 0.35, bend: 0.2, belly: 0.34 }),
      bractMap: fibreTexture({ base: '#5e8f2c', tip: '#7fb241', strands: ['#a9d06b', '#44701d'] }, 61, 60),
    }),
    [],
  )
  // Faces the visitor when whole, then lies back so its layers stack up the screen.
  useFrame(() => {
    const t = smooth(range(props.explode.current, 0, 0.75))
    if (tilt.current) tilt.current.rotation.x = lerp(1.24, 0.34, t)
  })
  return (
    <group ref={tilt}>
      <Seeds {...props} />
      <BladeRing {...props} rings={PETALS} geometry={art.petal} map={art.petalMap} travel={0.32} reach={0.3} droop={0.06} />
      <Receptacle {...props} />
      <BladeRing {...props} rings={BRACTS} geometry={art.bract} map={art.bractMap} travel={-1.08} reach={0.12} droop={0.1} />
      <Stem {...props} />
    </group>
  )
}
