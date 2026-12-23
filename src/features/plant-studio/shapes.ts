import * as THREE from 'three'
import { seededRandom } from '@/lib/math'

export type Point = [x: number, y: number, z: number]

const hash = (x: number, y: number, z: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453
  return s - Math.floor(s)
}

/** Smooth value noise, 0 to 1. */
export function noise(x: number, y: number, z: number) {
  const [ix, iy, iz] = [Math.floor(x), Math.floor(y), Math.floor(z)]
  const f = (t: number) => t * t * (3 - 2 * t)
  const [u, v, w] = [f(x - ix), f(y - iy), f(z - iz)]
  let sum = 0
  for (let a = 0; a < 2; a++)
    for (let b = 0; b < 2; b++)
      for (let c = 0; c < 2; c++)
        sum += hash(ix + a, iy + b, iz + c) * (a ? u : 1 - u) * (b ? v : 1 - v) * (c ? w : 1 - w)
  return sum
}

const cache = new Map<string, THREE.Color>()
const color = (hex: string) => {
  if (!cache.has(hex)) cache.set(hex, new THREE.Color(hex))
  return cache.get(hex)!
}
/** Blend of two hex colours. */
export const mix = (a: string, b: string, t: number) => color(a).clone().lerp(color(b), Math.min(1, Math.max(0, t)))

export interface BodyShape {
  /** Points the shape grows along. */
  path: Point[]
  /** Half thickness along the path, t from 0 to 1. */
  radius: (t: number) => number
  /** Colour at a place on the skin. `n` is noise, 0 to 1. */
  paint: (t: number, angle: number, n: number) => THREE.Color
  /** Multiplies the radius: ridges, knots, bumps. */
  relief?: (t: number, angle: number, n: number) => number
  /** Size of the noise. */
  grain?: number
  /** Slice the front away, leaving a flat face. The path must run straight up. */
  isCut?: boolean
  steps?: number
}

/** Fruits, pods, roots and stems: a ring of varying size swept along a curve. */
export function body({ path, radius, paint, relief, grain = 3, isCut = false, steps = 150 }: BodyShape) {
  const around = 64
  const curve = new THREE.CatmullRomCurve3(path.map((p) => new THREE.Vector3(...p)))
  const frames = curve.computeFrenetFrames(steps)
  const position: number[] = []
  const colors: number[] = []
  const index: number[] = []
  const p = new THREE.Vector3()
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const c = curve.getPointAt(t)
    const N = isCut ? new THREE.Vector3(1, 0, 0) : frames.normals[i]
    const B = isCut ? new THREE.Vector3(0, 0, -1) : frames.binormals[i]
    for (let j = 0; j < around; j++) {
      const a = (j / around) * Math.PI * 2
      const n = noise(c.x * grain + Math.cos(a) * grain * 0.6 + 9, c.y * grain + 9, c.z * grain + Math.sin(a) * grain * 0.6 + 9)
      const r = Math.max(0.001, radius(t) * (relief?.(t, a, n) ?? 1))
      p.copy(c).addScaledVector(N, Math.cos(a) * r).addScaledVector(B, Math.sin(a) * r)
      if (isCut) p.z = Math.min(p.z, 0)
      position.push(p.x, p.y, p.z)
      const k = paint(t, a, n)
      colors.push(k.r, k.g, k.b)
      if (i < steps) {
        const [q, s] = [i * around + j, i * around + ((j + 1) % around)]
        index.push(q, s, q + around, s, s + around, q + around)
      }
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3))
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}

/** Rounded ends: 0 at both tips, 1 in the middle. Lower `blunt` is blunter. */
export const round = (t: number, blunt = 0.5) => Math.sin(Math.PI * Math.min(1, Math.max(0, t))) ** blunt

export interface Seed {
  at: Point
  scale: Point
  turn?: Point
  color: THREE.Color
}

/** `count` items from a rule, with repeatable random numbers. */
export function scatter(count: number, seed: number, make: (i: number, rnd: () => number) => Seed): Seed[] {
  const rnd = seededRandom(seed)
  return Array.from({ length: count }, (_, i) => make(i, rnd))
}

/** A loose heap of seeds along the ground. */
export const heap = (count: number, seed: number, [x, y, z]: Point, spread: Point, size: Point, a: string, b: string) =>
  scatter(count, seed, (_, rnd) => {
    const r = Math.sqrt(rnd())
    const w = rnd() * Math.PI * 2
    return {
      at: [x + Math.cos(w) * r * spread[0], y + rnd() * (1 - r) * spread[1], z + Math.sin(w) * r * spread[2]],
      scale: size,
      turn: [rnd() * 6, rnd() * 6, rnd() * 6],
      color: mix(a, b, rnd()),
    }
  })

/** Even spread over an egg shape. */
export function onEgg(count: number, [rx, ry, rz]: Point) {
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / count
    const r = Math.sqrt(1 - y * y)
    const w = i * 2.399963
    const n = new THREE.Vector3(Math.cos(w) * r, y, Math.sin(w) * r)
    return { at: [n.x * rx, n.y * ry, n.z * rz] as Point, normal: new THREE.Vector3(n.x / rx, n.y / ry, n.z / rz).normalize() }
  })
}
