import * as THREE from 'three'
import { Body, Leaf, Seeds, Stem } from './parts'
import { heap, mix, round, scatter } from './shapes'
import type { Point, Seed } from './shapes'

const curveOf = (path: Point[]) => new THREE.CatmullRomCurve3(path.map((p) => new THREE.Vector3(...p)))
const along = (path: Point[], from: number, count: number, seed: number, place: (p: THREE.Vector3, dir: THREE.Vector3, t: number, i: number, rnd: () => number) => Seed) => {
  const curve = curveOf(path)
  return scatter(count, seed, (i, rnd) => {
    const t = from + ((1 - from) * i) / count
    return place(curve.getPointAt(t), curve.getTangentAt(t), (t - from) / (1 - from), i, rnd)
  })
}
const turnTo = (dir: THREE.Vector3): Point => {
  const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()))
  return [e.x, e.y, e.z]
}

export function Rice() {
  const stalks: Point[][] = [
    [[-0.1, -2.3, 0], [-0.15, 0.3, 0], [0.25, 1.75, 0.1], [1.15, 1.75, 0.2], [1.75, 0.45, 0.3]],
    [[-0.2, -2.3, 0], [-0.4, 0.2, 0.1], [-0.75, 1.5, 0.2], [-1.4, 1.45, 0.3], [-1.85, 0.2, 0.3]],
    [[-0.15, -2.3, 0.1], [-0.15, 0.4, 0.2], [0.0, 1.9, 0.4], [0.35, 1.7, 0.7], [0.6, 0.2, 0.8]],
  ]
  return (
    <group>
      {stalks.map((path, k) => (
        <group key={k}>
          <Stem path={path} from={0.06} to={0.02} a="#8c9a35" b="#c2b552" />
          <Seeds
            rough={0.6}
            items={along(path, 0.5, 190, 11 + k, (p, dir, t, i, rnd) => {
              const w = i * 2.4
              const off = 0.05 + rnd() * 0.24 * Math.sin(Math.PI * Math.min(1, t * 0.8 + 0.2))
              const d = dir.clone().add(new THREE.Vector3(Math.cos(w) * 0.45, -0.35, Math.sin(w) * 0.45))
              return { at: [p.x + Math.cos(w) * off, p.y - off * 0.5, p.z + Math.sin(w) * off], scale: [0.058, 0.145, 0.05], turn: turnTo(d), color: mix('#d99a26', '#f4d06c', rnd()) }
            })}
          />
        </group>
      ))}
      <Leaf length={3.3} width={0.24} bend={0.22} at={[-0.1, -2.2, -0.1]} turn={[0, 2.6, 0.18]} />
      <Leaf length={3.0} width={0.22} bend={0.3} at={[-0.1, -2.2, -0.1]} turn={[0, -2.2, -0.3]} />
      <Leaf length={2.4} width={0.2} bend={0.3} at={[-0.1, -2.2, 0.1]} turn={[0, 0.6, -0.42]} />
    </group>
  )
}

export function Wheat() {
  const stalks: Point[][] = [
    [[0, -2.3, 0], [0.05, -0.4, 0], [0.1, 1.9, 0]],
    [[-0.1, -2.3, 0], [-0.45, -0.5, 0.1], [-1.15, 1.45, 0.1]],
    [[0.1, -2.3, 0], [0.5, -0.5, 0.1], [1.2, 1.35, 0.1]],
  ]
  return (
    <group>
      {stalks.map((path, k) => (
        <group key={k}>
          <Stem path={path} from={0.055} to={0.03} a="#c99a35" b="#e4c264" />
          <Seeds
            rough={0.6}
            items={along(path, 0.56, 64, 30 + k, (p, dir, t, i, rnd) => {
              const w = (i % 4) * (Math.PI / 2) + 0.4
              const off = 0.17 * (1 - t * 0.55)
              return { at: [p.x + Math.cos(w) * off, p.y, p.z + Math.sin(w) * off], scale: [0.1, 0.2, 0.09], turn: turnTo(dir.clone().add(new THREE.Vector3(Math.cos(w) * 0.4, 0, Math.sin(w) * 0.4))), color: mix('#cf8f2a', '#f0c566', rnd()) }
            })}
          />
          <Seeds
            rough={0.7}
            geometry={new THREE.CylinderGeometry(0.4, 1, 1, 6)}
            items={along(path, 0.6, 56, 40 + k, (p, dir, _t, i, rnd) => {
              const w = i * 2.4
              const d = dir.clone().add(new THREE.Vector3(Math.cos(w) * 0.32, 0, Math.sin(w) * 0.32)).normalize()
              return { at: [p.x + d.x * 0.5, p.y + d.y * 0.5, p.z + d.z * 0.5], scale: [0.009, 0.95, 0.009], turn: turnTo(d), color: mix('#dcae4c', '#f3d98c', rnd()) }
            })}
          />
        </group>
      ))}
    </group>
  )
}

export function Sorghum() {
  return (
    <group>
      <Stem path={[[0, -2.4, 0], [0.05, -1, 0], [0, 0.4, 0]]} from={0.13} to={0.09} />
      <Seeds
        items={scatter(760, 7, (i, rnd) => {
          const t = i / 760
          const w = i * 2.399963
          const r = 0.72 * round(t * 0.94 + 0.05, 0.62) * (0.86 + rnd() * 0.2)
          return { at: [Math.cos(w) * r, -0.35 + t * 2.6, Math.sin(w) * r], scale: [0.092, 0.1, 0.092], color: mix('#a8431c', '#eab274', rnd() ** 1.3) }
        })}
      />
      <Leaf length={2.5} width={0.42} bend={0.42} at={[0.05, -1.9, 0.05]} turn={[0.1, 1.5, -0.35]} />
      <Leaf length={2.5} width={0.42} bend={0.42} at={[-0.05, -1.6, 0.05]} turn={[0.1, -1.5, 0.35]} />
    </group>
  )
}

export function Ragi() {
  const fingers = Array.from({ length: 7 }, (_, i) => {
    const w = (i / 7) * Math.PI * 2 + 0.3
    const [x, z] = [Math.cos(w), Math.sin(w)]
    return [[0, 0.1, 0], [x * 0.75, 0.7, z * 0.75], [x * 1.05, 1.55, z * 1.0], [x * 0.55, 2.15, z * 0.55]] as Point[]
  })
  return (
    <group position={[0, -0.1, 0]}>
      <Stem path={[[0, -2.3, 0], [0.04, -1, 0], [0, 0.2, 0]]} from={0.1} to={0.09} />
      {fingers.map((path, k) => (
        <group key={k}>
          <Stem path={path} from={0.12} to={0.05} a="#7a4a22" b="#8f5a2a" />
          <Seeds
            items={along(path, 0.12, 230, 60 + k, (p, _dir, t, i, rnd) => {
              const w = i * 2.4
              const r = 0.2 * (1 - t * 0.35)
              return { at: [p.x + Math.cos(w) * r, p.y + (rnd() - 0.5) * 0.05, p.z + Math.sin(w) * r], scale: [0.068, 0.068, 0.068], color: mix('#6e2c14', '#c4682f', rnd()) }
            })}
          />
        </group>
      ))}
      <Leaf length={2.3} width={0.3} bend={0.35} at={[0, -1.9, 0]} turn={[0, 1.4, -0.4]} />
      <Leaf length={2.1} width={0.3} bend={0.35} at={[0, -1.7, 0]} turn={[0, -1.4, 0.45]} />
    </group>
  )
}

interface PodProps {
  path: Point[]
  r: number
  beads: number
  a: string
  b: string
  streak?: string
  rough?: number
}

/** A seed pod: narrow at both ends, swelling over each seed. */
function Pod({ path, r, beads, a, b, streak = b, rough = 0.55 }: PodProps) {
  return (
    <Body
      path={path}
      rough={rough}
      gloss={0.2}
      radius={(t) => r * round(t, 0.42)}
      relief={(t, w) => (1 + 0.13 * Math.cos(t * beads * Math.PI * 2 + Math.PI)) * (1 - 0.24 * Math.abs(Math.sin(w)))}
      paint={(t, w, n) => mix(a, b, n).lerp(mix(streak, streak, 0), Math.max(0, Math.sin(t * beads * Math.PI * 2 + w * 2)) * 0.45)}
    />
  )
}

const trefoil = (at: Point, scale: number, width = 0.75) =>
  [0, 1.15, -1.15].map((z) => <Leaf key={z} at={at} turn={[-0.2, 0, z]} scale={scale} width={width} length={1.5} bend={0.15} />)

export function Redgram() {
  return (
    <group>
      {trefoil([-0.2, 0.75, -0.5], 0.95, 0.5)}
      <Pod path={[[-1.9, -0.5, 0], [-0.7, 0.45, 0.2], [0.9, 0.75, 0.1]]} r={0.27} beads={5} a="#6f9a34" b="#9cc04e" streak="#7a2b3a" />
      <Pod path={[[-0.9, -0.95, 0.4], [0.4, -0.1, 0.6], [1.9, 0.0, 0.3]]} r={0.27} beads={5} a="#7da23a" b="#a9c95c" streak="#7a2b3a" />
      <Seeds gloss={0.6} items={heap(120, 5, [0, -1.95, 0.5], [1.7, 0.75, 0.6], [0.17, 0.16, 0.15], '#a8431f', '#d98a4a')} />
    </group>
  )
}

export function Blackgram() {
  return (
    <group>
      {trefoil([0, 0.4, -0.5], 1.15)}
      {([-0.9, -0.25, 0.45, 1.1] as const).map((x, i) => (
        <Pod key={x} path={[[x * 0.35, 0.75, 0.2], [x, 0.1, 0.35], [x * 1.45, -1.05 + (i % 2) * 0.2, 0.3]]} r={0.17} beads={6} a="#2f2a22" b="#5a5038" />
      ))}
      <Seeds gloss={0.5} items={heap(210, 6, [0, -2.05, 0.5], [1.7, 0.7, 0.6], [0.14, 0.11, 0.11], '#17171a', '#3b3a3c')} />
    </group>
  )
}

export function Cowpea() {
  return (
    <group>
      {trefoil([-0.2, 0.7, -0.5], 1.05)}
      <Pod path={[[-0.9, 1.6, 0], [-1.35, 0.1, 0.2], [-0.75, -1.75, 0.3]]} r={0.18} beads={11} a="#6fa03a" b="#a7cc62" />
      <Pod path={[[-0.5, 1.7, 0.1], [-0.2, 0.0, 0.35], [0.45, -1.6, 0.4]]} r={0.18} beads={11} a="#78a840" b="#b2d46c" />
      <Pod path={[[-0.1, 1.7, 0], [0.95, 0.4, 0.2], [1.55, -1.3, 0.2]]} r={0.18} beads={11} a="#6fa03a" b="#a7cc62" />
      <Seeds gloss={0.5} items={heap(90, 8, [0.1, -2.1, 0.6], [1.6, 0.5, 0.6], [0.2, 0.15, 0.14], '#d8b27c', '#f3dfb6')} />
    </group>
  )
}

export function Soybean() {
  return (
    <group>
      {trefoil([0, 0.6, -0.5], 1.1)}
      <Pod path={[[-1.6, 0.5, 0.1], [-0.9, -0.3, 0.3], [-0.5, -1.2, 0.3]]} r={0.31} beads={3} a="#7d9b35" b="#b4c765" rough={0.8} />
      <Pod path={[[-0.3, 0.8, 0.2], [0.1, -0.1, 0.45], [0.2, -1.05, 0.5]]} r={0.31} beads={3} a="#86a43c" b="#bccf70" rough={0.8} />
      <Pod path={[[0.9, 0.7, 0.1], [1.3, -0.2, 0.3], [1.35, -1.2, 0.3]]} r={0.31} beads={3} a="#7d9b35" b="#b4c765" rough={0.8} />
      <Seeds gloss={0.4} items={heap(100, 9, [0, -2.0, 0.5], [1.6, 0.65, 0.6], [0.19, 0.18, 0.18], '#d9b25a', '#f5e0a0')} />
    </group>
  )
}

export function Sesame() {
  return (
    <group>
      <Stem path={[[0, -1.9, 0], [0.05, 0, 0], [0, 2.1, 0]]} from={0.08} to={0.05} />
      {Array.from({ length: 8 }, (_, i) => {
        const side = i % 2 ? 1 : -1
        const y = -0.9 + i * 0.36
        return (
          <group key={i}>
            <Body path={[[side * 0.08, y, 0.1], [side * 0.35, y + 0.4, 0.2], [side * 0.42, y + 0.95, 0.2]]} radius={(t) => 0.17 * round(t, 0.4)} relief={(_, w) => 1 + 0.16 * Math.cos(w * 4)} paint={(t, _, n) => mix('#7a9a3a', '#b5c766', n * 0.6 + t * 0.4)} />
            {i % 3 === 0 && <Leaf at={[side * 0.05, y, -0.1]} turn={[0, 0, side * -1.35]} length={1.6} width={0.42} bend={0.2} />}
          </group>
        )
      })}
      <Seeds items={heap(420, 10, [0, -2.15, 0.4], [1.7, 0.6, 0.7], [0.065, 0.11, 0.04], '#e4cfa0', '#fbf3dd')} />
    </group>
  )
}

export function Groundnut() {
  const shell = (path: Point[], key: number) => (
    <Body
      key={key}
      path={path}
      rough={0.85}
      grain={5}
      radius={(t) => 0.52 * round(t, 0.4) * (1 - 0.24 * Math.exp(-(((t - 0.5) / 0.13) ** 2)))}
      relief={(t, w, n) => 1 + 0.035 * Math.abs(Math.sin(w * 5)) + 0.03 * Math.abs(Math.sin(t * 24)) + n * 0.04}
      paint={(t, w, n) => mix('#b98543', '#ecca8c', 0.25 + n * 0.5 + 0.35 * Math.abs(Math.sin(w * 5)) * Math.abs(Math.sin(t * 24)))}
    />
  )
  return (
    <group>
      {trefoil([-0.1, 0.9, -0.6], 0.95, 0.8)}
      {shell([[-1.75, 0.35, 0], [-0.8, 0.55, 0.1], [0.3, 0.95, 0]], 0)}
      {shell([[-0.5, -0.75, 0.4], [0.5, -0.25, 0.5], [1.65, 0.15, 0.3]], 1)}
      {shell([[-1.95, -1.25, 0.5], [-1.0, -1.1, 0.7], [0.1, -1.3, 0.8]], 2)}
      <Seeds gloss={0.4} items={heap(26, 12, [0.75, -1.8, 0.8], [1.15, 0.5, 0.5], [0.2, 0.29, 0.2], '#9c3423', '#cf6a4c')} />
    </group>
  )
}
