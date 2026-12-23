import * as THREE from 'three'
import { Body, Leaf, Seeds, Stem } from './parts'
import { mix, noise, onEgg, round, scatter } from './shapes'
import type { Point } from './shapes'

const upright = (h: number): Point[] => [[0, -h, 0], [0, 0, 0], [0, h, 0]]
const dark = { base: '#255c1c', tip: '#4d8f2f', strands: ['#1c4a15', '#7ab552', '#8cc562'] }

export function Banana() {
  const fruit = (i: number, row: number) => {
    const s = i - 2.5
    const x = s * 0.42
    return (
      <Body
        key={`${row}${i}`}
        path={[[x * 0.35, 1.75, -row * 0.35], [x * 0.95, 1.0, 0.45 - row * 0.4], [x * 1.55, -0.35, 0.75 - row * 0.5], [x * 1.75, -1.75 + Math.abs(s) * 0.12, 0.35 - row * 0.5]]}
        radius={(t) => 0.33 * (t < 0.14 ? 0.35 + t * 4.4 : 1) * (t > 0.86 ? Math.max(0.22, 1 - ((t - 0.86) / 0.14) ** 1.6 * 0.8) : 1)}
        relief={(_, w) => 1 + 0.045 * Math.cos(w * 5)}
        paint={(t, _, n) => (t > 0.975 ? mix('#3a2a18', '#54401f', n) : mix('#f6c21c', '#ffdf4f', n).lerp(mix('#8fae2e', '#a9c23c', n), Math.max(0, 1 - t * 5.5) + Math.max(0, t * 6 - 5.2) * 0.6))}
        rough={0.45}
        gloss={0.25}
      />
    )
  }
  return (
    <group>
      <Stem path={[[0, 2.4, -0.3], [0, 1.95, -0.2], [0, 1.6, -0.1]]} from={0.2} to={0.42} a="#7d8f34" b="#a7b04a" />
      {[0, 1, 2, 3, 4, 5].map((i) => fruit(i, 1))}
      {[0.5, 1.5, 2.5, 3.5, 4.5].map((i) => fruit(i, 0))}
    </group>
  )
}

export function Mango() {
  return (
    <group scale={0.95}>
      <Body path={[[0.25, -2.0, 0], [-0.1, -0.9, 0], [0, 0.4, 0], [0.2, 1.45, 0]]} radius={(t) => 1.42 * round(t * 0.97 + 0.015, 0.52) * (0.86 + 0.16 * t)} gloss={0.45} rough={0.4} paint={(t, w, n) => mix('#f59d13', '#ffc93b', n).lerp(mix('#d8402a', '#ee6a33', n), Math.max(0, Math.sin(w + 0.8)) * 0.55 * t).lerp(mix('#7fa52c', '#9cba3c', n), Math.max(0, t - 0.8) * 2.4)} />
      <Stem path={[[0.2, 1.3, 0], [0.25, 1.8, 0], [0.45, 2.25, 0]]} from={0.09} to={0.07} a="#6b4b25" b="#8a6636" />
      <Leaf colors={dark} at={[0.35, 1.9, 0]} turn={[0.1, 0.3, -1.25]} length={2.1} width={0.6} />
      <Leaf colors={dark} at={[0.3, 1.85, -0.05]} turn={[0.1, -0.2, 1.1]} length={1.9} width={0.55} />
    </group>
  )
}

export function Jackfruit() {
  const spikes = onEgg(1500, [1.42, 1.95, 1.42])
  return (
    <group rotation-z={0.16} position={[0, -0.3, 0]} scale={0.88}>
      <Body path={upright(1.95)} radius={(t) => 1.4 * round(t, 0.5)} paint={(_, __, n) => mix('#7d8a2c', '#a8a83e', n)} />
      <Seeds
        rough={0.75}
        geometry={new THREE.ConeGeometry(1, 1.7, 6)}
        items={spikes.map(({ at, normal }) => {
          const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal))
          const n = noise(at[0] * 1.6 + 5, at[1] * 1.6 + 5, at[2] * 1.6 + 5)
          return { at, scale: [0.075, 0.075, 0.075] as Point, turn: [e.x, e.y, e.z] as Point, color: mix('#88a02f', '#d4b64a', n) }
        })}
      />
      <Stem path={[[0, 1.8, 0], [0, 2.3, 0], [0.1, 2.75, 0]]} from={0.15} to={0.12} a="#6b5a2a" b="#8c7a3c" />
      <Leaf colors={dark} at={[0.05, 2.35, 0]} turn={[0.2, 0.2, -1.1]} length={1.35} width={0.75} />
    </group>
  )
}

export function Papaya() {
  const shape = (t: number) => 1.12 * round(t * 0.98 + 0.01, 0.55) * (1.12 - 0.36 * t)
  return (
    <group rotation-z={-0.08}>
      <group position={[-0.95, 0.15, -0.9]} rotation-z={0.14}>
        <Body path={upright(2.1)} radius={shape} gloss={0.3} rough={0.45} paint={(t, w, n) => mix('#f4a21d', '#ffc247', n).lerp(mix('#4f8a26', '#79a837', n), Math.min(1, 0.25 + t * 0.9 + Math.sin(w * 2) * 0.2))} />
        <Stem path={[[0, 2, 0], [0, 2.25, 0], [0.05, 2.4, 0]]} from={0.14} to={0.12} />
      </group>
      <group position={[0.75, -0.15, 0.7]} rotation={[-0.1, -0.12, -0.12]}>
        <Body
          isCut
          path={upright(2.05)}
          radius={shape}
          rough={0.4}
          gloss={0.3}
          paint={(t, w, n) => {
            if (Math.sin(w) > 0.02) return mix('#5f962c', '#f0a92a', n)
            const across = Math.abs(Math.cos(w))
            return across > 0.95 ? mix('#e9b13a', '#f3c95a', n) : mix('#f7802a', '#ff9d4a', n).lerp(mix('#c94f12', '#d9601c', n), across < 0.44 && t > 0.2 && t < 0.8 ? 0.75 : 0)
          }}
        />
        <Seeds
          gloss={0.9}
          rough={0.25}
          items={scatter(120, 4, (_, rnd) => {
            const y = (rnd() - 0.5) * 2
            const x = (rnd() - 0.5) * 2 * Math.sqrt(1 - y * y)
            return { at: [x * 0.42, y * 1.15 - 0.1, 0.02 + rnd() * 0.09], scale: [0.085, 0.1, 0.085], color: mix('#15161a', '#3a3a35', rnd()) }
          })}
        />
      </group>
    </group>
  )
}

export function Brinjal() {
  return (
    <group rotation-z={0.22}>
      <Body path={[[0.25, -2.1, 0], [0.05, -1.0, 0], [0, 0.2, 0], [-0.1, 1.45, 0]]} radius={(t) => 1.18 * round(t * 0.93 + 0.01, 0.5) * (1.12 - 0.42 * t)} gloss={1} rough={0.2} paint={(_, __, n) => mix('#35103f', '#55206a', n * 0.7)} />
      <Stem path={[[-0.1, 1.2, 0], [-0.12, 1.75, 0], [-0.35, 2.3, 0]]} from={0.16} to={0.12} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <group key={i} position={[-0.1, 1.55, 0]} rotation-y={(i / 6) * Math.PI * 2}>
          <Leaf turn={[2.35, 0, 0]} length={1.0} width={0.55} cup={0.6} bend={-0.35} belly={0.25} />
        </group>
      ))}
    </group>
  )
}

export function Cashew() {
  return (
    <group rotation-z={-0.12} scale={0.92}>
      <Body path={[[0, -0.95, 0], [0.05, 0.2, 0], [0, 1.65, 0]]} radius={(t) => 1.12 * round(t * 0.96 + 0.02, 0.42) * (0.8 + 0.3 * t)} gloss={0.6} rough={0.35} paint={(t, w, n) => mix('#e0301d', '#f4572c', n).lerp(mix('#ffb627', '#ffcf4d', n), Math.max(0, 0.75 - t * 1.3) + Math.max(0, Math.sin(w * 2)) * 0.15)} />
      <Body path={[[-0.75, -1.35, 0.1], [-0.35, -1.95, 0.15], [0.4, -1.85, 0.15], [0.62, -1.15, 0.1]]} radius={(t) => 0.47 * round(t, 0.4) * (0.85 + 0.25 * t)} gloss={0.3} paint={(_, __, n) => mix('#6f7350', '#a5a478', n)} />
      <Stem path={[[0, 1.45, 0], [0.05, 1.9, 0], [0.2, 2.35, 0]]} from={0.1} to={0.08} />
      <Leaf colors={dark} at={[0.1, 2.0, -0.1]} turn={[0.2, 0.2, -1.2]} length={1.75} width={0.95} belly={0.6} />
      <Leaf colors={dark} at={[0.05, 2.0, -0.1]} turn={[0.2, -0.2, 1.2]} length={1.6} width={0.9} belly={0.6} />
    </group>
  )
}

export function Cocoa() {
  const shape = (t: number) => 0.98 * round(t * 0.98 + 0.01, 0.55)
  const ridges = (_: number, w: number, n: number) => 1 + 0.05 * Math.cos(w * 10) + n * 0.03
  return (
    <group rotation-z={0.1}>
      <group position={[-0.85, 0.2, -0.7]} rotation-z={0.2}>
        <Body path={upright(2.05)} radius={shape} relief={ridges} gloss={0.3} paint={(t, w, n) => mix('#e28a1c', '#f7bd3f', n).lerp(mix('#a8361b', '#c9512a', n), 0.35 + 0.35 * Math.cos(w * 10) * (1 - t))} />
        <Stem path={[[0, 1.9, 0], [0, 2.25, 0], [0.1, 2.5, 0]]} from={0.13} to={0.12} a="#6b4b25" b="#8a6636" />
      </group>
      <group position={[0.85, -0.25, 0.6]} rotation={[-0.1, -0.1, -0.22]}>
        <Body isCut path={upright(1.95)} radius={shape} relief={ridges} paint={(_, w, n) => (Math.sin(w) > 0.02 ? mix('#d97f1d', '#f3b03a', n) : Math.abs(Math.cos(w)) > 0.82 ? mix('#e9b565', '#f3cf8c', n) : mix('#a8693a', '#c48955', n))} />
        <Seeds gloss={0.5} items={scatter(33, 3, (i, rnd) => {
          const row = Math.floor(i / 3)
          const y = (row - 5) * 0.29
          return { at: [((i % 3) - 1) * 0.36 * Math.sqrt(1 - (y / 1.75) ** 2), y, 0.08], scale: [0.19, 0.14, 0.14], turn: [0, 0, rnd() * 0.5], color: mix('#f3e6d4', '#fffaf0', rnd()) }
        })} />
      </group>
    </group>
  )
}

export function Apple() {
  return (
    <group>
      <Body path={upright(1.42)} radius={(t) => 1.68 * round(t, 0.4) * (0.86 + 0.2 * t)} relief={(t, w) => 1 + 0.02 * Math.cos(w * 5) * (1 - t)} gloss={0.7} rough={0.32} paint={(t, w, n) => mix('#b8141c', '#dc3029', n).lerp(mix('#f3b944', '#f8d878', n), Math.max(0, noise(w * 7, t * 1.5, 3) - 0.62) + Math.max(0, t - 0.86) * 3)} />
      <Stem path={[[0, 1.2, 0], [0.05, 1.75, 0], [0.25, 2.25, 0]]} from={0.06} to={0.08} a="#5a3b1c" b="#7a5730" />
      <Leaf colors={dark} at={[0.12, 1.85, 0]} turn={[0.1, 0.3, -1.1]} length={1.5} width={0.8} />
    </group>
  )
}

export function Orange() {
  return (
    <group>
      <Body path={upright(1.6)} radius={(t) => 1.72 * round(t * 0.94 + 0.03, 0.5)} gloss={0.35} rough={0.5} paint={(_, __, n) => mix('#f5850f', '#ff9a26', n)} />
      <Leaf colors={dark} at={[0, 1.5, 0]} turn={[0.1, 0.3, -1.0]} length={1.7} width={0.8} />
      <Leaf colors={dark} at={[0, 1.5, 0]} turn={[0.1, -0.3, 0.7]} length={1.4} width={0.7} />
    </group>
  )
}

export function Pineapple() {
  const eyes = onEgg(230, [1.08, 1.5, 1.08])
  return (
    <group position={[0, -0.75, 0]}>
      <Body path={upright(1.5)} radius={(t) => 1.05 * round(t, 0.45)} paint={(_, __, n) => mix('#b5721a', '#d99a2c', n)} />
      <Seeds rough={0.6} geometry={new THREE.ConeGeometry(1, 0.7, 6)} items={eyes.map(({ at, normal }) => {
        const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal))
        return { at, scale: [0.17, 0.17, 0.17] as Point, turn: [e.x, e.y, e.z] as Point, color: mix('#e6a52b', '#8e8a2c', (at[1] + 1.5) / 3 * 0.8) }
      })} />
      {Array.from({ length: 30 }, (_, i) => (
        <group key={i} position={[0, 1.35, 0]} rotation-y={i * 2.4}>
          <Leaf turn={[0.85 - i * 0.027, 0, 0]} length={1.3 + i * 0.022} width={0.27} cup={0.7} bend={-0.2} />
        </group>
      ))}
    </group>
  )
}
