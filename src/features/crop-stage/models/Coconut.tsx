import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { clamp01, range, seededRandom, smooth } from '@/lib/math'
import { blade, bowl, dome } from './geometry'
import { grainTexture, mottledTexture } from './textures'
import type { CropModelProps } from './types'
import { useInstances } from './useInstances'

const STRETCH = 1.12
const HUSK = 1.42

/** Turns an egg into a husk: three soft ridges, longer, and narrower below. The hollow inside stays round. */
function toHusk(v: THREE.Vector3, isTop: boolean) {
  const r = Math.hypot(v.x, v.y / STRETCH, v.z)
  const k = clamp01((r - 1.02) / 0.38)
  const s = Math.abs(v.y) / (r * STRETCH)
  const wide = 1 + k * (0.055 * Math.cos(3 * Math.atan2(v.z, v.x) + (isTop ? -0.6 : 0.6)) * (1 - s ** 4) - (isTop ? 0.02 : 0.16) * s * s)
  return v.set(v.x * wide, v.y * (1 + k * (isTop ? 0.12 : 0.24)), v.z * wide)
}

function husk(g: THREE.BufferGeometry, isTop: boolean, isSmooth: boolean) {
  const pos = g.attributes.position as THREE.BufferAttribute
  const [p, q, s, n, a, b] = Array.from({ length: 6 }, () => new THREE.Vector3())
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i)
    if (isSmooth) {
      // Bend the exact normals too, so the two halves still meet without a seam.
      n.fromBufferAttribute(g.attributes.normal, i)
      a.set(-n.z, 0, n.x)
      if (a.lengthSq() < 1e-6) a.set(1, 0, 0)
      a.normalize()
      b.crossVectors(n, a)
      const step = (d: THREE.Vector3) => toHusk(q.copy(p).addScaledVector(d, 0.004), isTop).sub(toHusk(s.copy(p).addScaledVector(d, -0.004), isTop)).clone()
      const normal = step(a).cross(step(b))
      if (normal.dot(n) < 0) normal.negate()
      normal.normalize()
      g.attributes.normal.setXYZ(i, normal.x, normal.y, normal.z)
    }
    toHusk(p, isTop)
    pos.setXYZ(i, p.x, p.y, p.z)
  }
  if (!isSmooth) g.computeVertexNormals()
  return g
}

/** How far each half travels up or down once the coconut is open. */
const TRAVEL = { huskTop: 1.9, shellTop: 1.44, meatTop: 0.9, meatLow: -0.6, shellLow: -1.2, huskLow: -1.74 }

function useSkins() {
  return useMemo(() => {
    const fibre = grainTexture(4, 9)
    fibre.repeat.set(7, 2)
    const shell = grainTexture(6, 3)
    shell.repeat.set(4, 3)
    return {
      skin: mottledTexture('#7fae2e', ['#a5c94a', '#5d8d1f', '#c2cf62', '#b39a3e'], 9),
      fibre,
      shell,
    }
  }, [])
}

interface Loose {
  color: THREE.Color
  from: THREE.Vector3
  to: THREE.Vector3
  size: number
  long: number
  spin: number
}

function scatter(seed: number, count: number, colors: string[], spread: number, size: number, long: number): Loose[] {
  const rnd = seededRandom(seed)
  return Array.from({ length: count }, () => {
    const a = rnd() * Math.PI * 2
    const r = 0.95 + rnd() * spread
    return {
      color: new THREE.Color(colors[Math.floor(rnd() * colors.length)]),
      from: new THREE.Vector3(Math.cos(a) * 0.4, (rnd() - 0.5) * 0.3, Math.sin(a) * 0.4),
      to: new THREE.Vector3(Math.cos(a) * r, (rnd() - 0.5) * 4.6, Math.sin(a) * r),
      size: size * (0.35 + rnd()),
      long,
      spin: rnd() * 6,
    }
  })
}

function placeLoose(d: Loose, o: THREE.Object3D, e: number, time: number) {
  const t = smooth(range(e, 0.2, 0.95))
  o.position.lerpVectors(d.from, d.to, t)
  o.position.y += Math.sin(time * 0.8 + d.spin) * 0.05 * t
  o.rotation.set(d.spin + t * 2, d.spin * 2, d.spin * 3 + time * 0.1)
  const s = d.size * smooth(range(e, 0.16, 0.4))
  o.scale.set(s, s * d.long, s)
}

function Drops({ explode }: CropModelProps) {
  const drops = useMemo(() => scatter(17, 60, ['#ffffff', '#eaf7ff'], 0.75, 0.055, 1), [])
  const mesh = useInstances(drops, explode, placeLoose)
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, drops.length]} frustumCulled={false}>
      <sphereGeometry args={[1, 16, 12]} />
      <meshPhysicalMaterial roughness={0.04} clearcoat={1} transparent opacity={0.75} />
    </instancedMesh>
  )
}

function CoirFibres({ explode }: CropModelProps) {
  const fibres = useMemo(() => scatter(23, 90, ['#b9803a', '#8a5a24', '#d6a45c'], 0.9, 0.012, 20), [])
  const mesh = useInstances(fibres, explode, placeLoose)
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, fibres.length]} frustumCulled={false}>
      <capsuleGeometry args={[0.7, 1, 3, 6]} />
      <meshStandardMaterial roughness={0.9} />
    </instancedMesh>
  )
}

function Water({ explode }: CropModelProps) {
  const mesh = useRef<THREE.Mesh>(null)
  const rest = useMemo(() => new THREE.IcosahedronGeometry(0.62, 24), [])
  const live = useMemo(() => rest.clone(), [rest])
  useFrame(({ clock }) => {
    const e = explode.current
    if (!mesh.current) return
    mesh.current.visible = e > 0.02
    if (e <= 0.02) return
    const t = clock.elapsedTime
    const from = rest.attributes.position
    const surface = mesh.current.geometry
    const to = surface.attributes.position
    for (let i = 0; i < from.count; i++) {
      const x = from.getX(i)
      const y = from.getY(i)
      const z = from.getZ(i)
      const w = 1 + 0.07 * Math.sin(x * 5 + t * 1.6) + 0.06 * Math.sin(y * 6 - t * 1.3) + 0.05 * Math.sin(z * 7 + t)
      to.setXYZ(i, x * w, y * w * 0.86, z * w)
    }
    to.needsUpdate = true
    surface.computeVertexNormals()
    mesh.current.scale.setScalar(0.8 + 0.25 * smooth(range(e, 0.2, 0.9)))
    mesh.current.position.y = 0.16 * smooth(range(e, 0.2, 0.9))
  })
  return (
    <mesh ref={mesh} geometry={live}>
      <meshPhysicalMaterial color="#9adcf2" roughness={0.02} metalness={0.05} clearcoat={1} clearcoatRoughness={0.02} transparent opacity={0.88} />
    </mesh>
  )
}

export default function Coconut(props: CropModelProps) {
  const { explode } = props
  const { skin, fibre, shell } = useSkins()
  const parts = useRef<Record<string, THREE.Group | null>>({})
  const g = useMemo(
    () => ({
      top: { skin: husk(dome(HUSK, STRETCH), true, true), coir: husk(bowl(HUSK - 0.008, 1.0, STRETCH), true, false) },
      low: { skin: husk(dome(HUSK, STRETCH), false, true), coir: husk(bowl(HUSK - 0.008, 1.0, STRETCH), false, false) },
      cap: blade({ length: 0.74, width: 0.84, cup: 0.45, bend: 0.4, belly: 0.4 }),
      shell: bowl(0.985, 0.9, STRETCH),
      meat: bowl(0.895, 0.7, STRETCH),
    }),
    [],
  )

  useFrame(() => {
    const e = explode.current
    const move = (name: keyof typeof TRAVEL, from: number, tilt: number) => {
      const part = parts.current[name]
      if (!part) return
      const t = smooth(range(e, from, from + 0.72))
      part.position.y = TRAVEL[name] * t
      part.rotation.x = tilt * t
      part.rotation.z = tilt * 0.5 * t
    }
    move('huskTop', 0, 0.34)
    move('shellTop', 0.1, 0.26)
    move('meatTop', 0.2, 0.2)
    move('meatLow', 0.2, 0.2)
    move('shellLow', 0.1, 0.16)
    move('huskLow', 0, 0.12)
  })

  const half = (name: keyof typeof TRAVEL, isTop: boolean, children: React.ReactNode) => (
    <group ref={(node) => void (parts.current[name] = node)}>
      <group rotation-x={isTop ? Math.PI : 0}>{children}</group>
    </group>
  )
  const huskHalf = (side: 'top' | 'low') => (
    <>
      <mesh geometry={g[side].skin}>
        <meshPhysicalMaterial map={skin} roughness={0.6} clearcoat={0.18} clearcoatRoughness={0.5} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={g[side].coir}>
        <meshStandardMaterial color="#d9ae6b" roughness={0.95} bumpMap={fibre} bumpScale={6} side={THREE.DoubleSide} />
      </mesh>
    </>
  )
  const shellHalf = (
    <mesh geometry={g.shell}>
      <meshStandardMaterial color="#5b3417" roughness={0.6} bumpMap={shell} bumpScale={4} side={THREE.DoubleSide} />
    </mesh>
  )
  const meatHalf = (
    <mesh geometry={g.meat}>
      <meshPhysicalMaterial color="#fffdf5" roughness={0.34} clearcoat={0.5} side={THREE.DoubleSide} />
    </mesh>
  )

  return (
    <group rotation-z={-0.1} rotation-x={0.16}>
      {half('huskTop', true, (
        <>
          {huskHalf('top')}
          <group position-y={-HUSK * STRETCH * 1.12} rotation-x={Math.PI}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <group key={i} rotation-y={(i / 6) * Math.PI * 2} position-y={i % 2 ? 0.05 : 0.08}>
                <mesh geometry={g.cap} rotation-x={-1.6}>
                  <meshStandardMaterial color={i % 2 ? '#a98343' : '#c29a55'} roughness={0.85} side={THREE.DoubleSide} />
                </mesh>
              </group>
            ))}
            <mesh position-y={0.1}>
              <cylinderGeometry args={[0.09, 0.14, 0.22, 20]} />
              <meshStandardMaterial color="#8a6a34" roughness={0.9} />
            </mesh>
          </group>
        </>
      ))}
      {half('shellTop', true, shellHalf)}
      {half('meatTop', true, meatHalf)}
      <Water {...props} />
      {half('meatLow', false, meatHalf)}
      {half('shellLow', false, shellHalf)}
      {half('huskLow', false, huskHalf('low'))}
      <Drops {...props} />
      <CoirFibres {...props} />
    </group>
  )
}
