import { Body, Leaf, Seeds, Stem } from './parts'
import { heap, mix, round } from './shapes'
import type { Point } from './shapes'

export function Bhendi() {
  const pod = (path: Point[], key: number) => (
    <group key={key}>
      <Body path={path} rough={0.6} radius={(t) => 0.36 * Math.min(1, 0.62 + t * 2.4) * (t > 0.25 ? 1 - ((t - 0.25) / 0.75) ** 1.35 * 0.97 : 1)} relief={(_, w) => 1 + 0.1 * Math.abs(Math.cos(w * 2.5))} paint={(_, w, n) => mix('#4f8f28', '#86bb48', n * 0.6 + 0.4 * Math.abs(Math.cos(w * 2.5)))} />
      <Body path={[path[0], [path[0][0] * 1.02 - 0.03, path[0][1] + 0.22, path[0][2]], [path[0][0] - 0.05, path[0][1] + 0.6, path[0][2]]]} radius={(t) => (t < 0.22 ? 0.3 - t * 0.7 : 0.13)} paint={(_, __, n) => mix('#6f9c38', '#9cc25c', n)} />
    </group>
  )
  return (
    <group>
      <Leaf at={[0, 0.9, -0.7]} turn={[-0.2, 0, 0.7]} length={1.7} width={1.3} />
      <Leaf at={[0, 0.9, -0.7]} turn={[-0.2, 0, -0.7]} length={1.7} width={1.3} />
      {pod([[-1.15, 1.5, 0], [-1.05, 0.1, 0.1], [-1.35, -1.85, 0]], 0)}
      {pod([[0, 1.7, 0.4], [0.1, 0.1, 0.5], [-0.1, -2.1, 0.4]], 1)}
      {pod([[1.1, 1.45, 0], [1.05, 0.1, 0.1], [1.45, -1.75, 0]], 2)}
    </group>
  )
}

export function Chilli() {
  const fruit = (path: Point[], a: string, b: string, key: number) => (
    <group key={key}>
      <Body path={path} gloss={0.9} rough={0.25} radius={(t) => 0.3 * Math.min(1, 0.7 + t * 3) * (1 - t ** 2.2 * 0.97)} relief={(t, w) => 1 + 0.05 * Math.sin(w * 3 + t * 5)} paint={(_, __, n) => mix(a, b, n)} />
      <Body path={[path[0], [path[0][0], path[0][1] + 0.16, path[0][2]], [path[0][0] + 0.12, path[0][1] + 0.75, path[0][2]]]} radius={(t) => (t < 0.2 ? 0.26 - t * 0.8 : 0.075)} paint={(_, __, n) => mix('#4f8a26', '#7fb044', n)} />
    </group>
  )
  return (
    <group>
      <Leaf at={[0.1, 1.2, -0.6]} turn={[0, 0, 1.25]} length={1.7} width={0.75} />
      <Leaf at={[0.1, 1.2, -0.6]} turn={[0, 0, -1.2]} length={1.8} width={0.75} />
      {fruit([[-0.95, 1.2, 0], [-1.25, -0.2, 0.1], [-0.75, -1.9, 0.1]], '#c50f12', '#ea2f1c', 0)}
      {fruit([[-0.1, 1.35, 0.4], [-0.2, -0.2, 0.5], [0.3, -2.0, 0.5]], '#cf1412', '#ef3a20', 1)}
      {fruit([[0.75, 1.2, 0.1], [0.75, -0.1, 0.2], [1.4, -1.6, 0.2]], '#c50f12', '#ea2f1c', 2)}
      {fruit([[1.4, 1.25, -0.4], [1.6, 0.2, -0.3], [2.05, -0.95, -0.3]], '#3c7d1f', '#6aa738', 3)}
    </group>
  )
}

export function Onion() {
  const bulb = (at: Point, s: number, tilt: number, key: number) => (
    <group key={key} position={at} scale={s} rotation-z={tilt}>
      <Body path={[[0, -0.95, 0], [0, 0, 0], [0, 0.95, 0], [0.12, 1.75, 0]]} gloss={0.45} rough={0.4} radius={(t) => (t < 0.66 ? 0.98 * round(t / 0.72, 0.5) + 0.02 : Math.max(0.05, 0.6 * (1 - (t - 0.62) / 0.24)))} paint={(t, w, n) => mix('#a8285a', '#cf5b86', n * 0.6 + 0.4 * Math.abs(Math.sin(w * 11))).lerp(mix('#dba868', '#ecc78e', n), Math.max(0, t - 0.55) * 2.2)} />
      {Array.from({ length: 12 }, (_, i) => (
        <Stem key={i} from={0.022} to={0.008} a="#d8b98a" b="#efdcb8" path={[[Math.cos(i * 2.4) * 0.12, -0.9, Math.sin(i * 2.4) * 0.12], [Math.cos(i * 2.4) * 0.2, -1.1, Math.sin(i * 2.4) * 0.2], [Math.cos(i * 2.4) * 0.34, -1.25, Math.sin(i * 2.4) * 0.3]]} />
      ))}
    </group>
  )
  return <group>{[bulb([-0.95, 0.35, -0.2], 1, 0.2, 0), bulb([0.95, 0.4, -0.3], 0.95, -0.2, 1), bulb([0.05, -0.85, 0.7], 1.02, 0.05, 2), bulb([-1.6, -1.35, 0.4], 0.62, 0.35, 3), bulb([1.6, -1.25, 0.5], 0.66, -0.4, 4)]}</group>
}

export function Moringa() {
  return (
    <group>
      {[-1.2, -0.55, 0.1, 0.75, 1.35].map((x, i) => (
        <Body key={x} path={[[x * 0.3, 2.35, i * 0.08], [x * 0.8, 0.8, 0.2 + i * 0.05], [x, -0.7, 0.2], [x * 1.25, -2.3 + Math.abs(x) * 0.25, 0.1]]} radius={(t) => 0.17 * round(t, 0.28)} relief={(t, w) => (1 + 0.13 * Math.cos(w * 3)) * (1 + 0.07 * Math.cos(t * 26 * Math.PI))} paint={(_, w, n) => mix('#4c8128', '#8fbd55', n * 0.5 + 0.5 * Math.abs(Math.cos(w * 1.5)))} rough={0.65} />
      ))}
      {Array.from({ length: 26 }, (_, i) => {
        const side = i % 2 ? 1 : -1
        const k = Math.floor(i / 2)
        return <Leaf key={i} at={[side * 0.15 + (k - 6) * 0.29, 1.35 - Math.abs(k - 6) * 0.12 + side * 0.1, -0.5]} turn={[0, 0, side > 0 ? -0.3 : 2.8]} length={0.5} width={0.32} />
      })}
    </group>
  )
}

export function Tapioca() {
  const roots: Point[][] = [
    [[0, 0.7, 0], [-0.8, 0.2, 0.2], [-1.35, -0.9, 0.2], [-1.6, -2.0, 0.1]],
    [[0, 0.7, 0], [-0.25, -0.1, 0.6], [-0.45, -1.2, 0.7], [-0.4, -2.3, 0.5]],
    [[0, 0.7, 0], [0.4, 0.0, 0.5], [0.65, -1.1, 0.6], [0.8, -2.2, 0.4]],
    [[0, 0.7, 0], [0.9, 0.3, 0.1], [1.6, -0.6, 0.1], [2.0, -1.6, 0]],
  ]
  return (
    <group>
      <Stem path={[[0, 0.4, 0], [0, 1.2, 0], [0.1, 2.0, 0]]} from={0.2} to={0.14} a="#7a5a34" b="#a08050" />
      {roots.map((path, i) => (
        <Body key={i} path={path} rough={0.9} grain={6} radius={(t) => 0.46 * round(t * 0.93 + 0.05, 0.65)} relief={(t, _, n) => 1 + 0.05 * Math.sin(t * 60) * n + n * 0.06} paint={(t, _, n) => mix('#5a3620', '#a8754a', n * 0.8 + 0.2 * Math.abs(Math.sin(t * 40)))} />
      ))}
      {[-1.5, -1, -0.5, 0, 0.5, 1, 1.5].map((z) => (
        <Leaf key={z} at={[0.1, 1.5, -0.3]} turn={[-0.15, 0, z]} length={1.35} width={0.36} />
      ))}
    </group>
  )
}

interface RhizomeProps {
  skin: [string, string]
  flesh: [string, string]
  fingers: Point[][]
  cuts: { at: Point; turn: Point; r: number }[]
}

function Rhizome({ skin, flesh, fingers, cuts }: RhizomeProps) {
  return (
    <group>
      {fingers.map((path, i) => (
        <Body key={i} path={path} rough={0.85} grain={5} radius={(t) => (i === 0 ? 0.6 : 0.42) * round(t * 0.94 + 0.03, 0.35)} relief={(t, _, n) => 1 + 0.05 * Math.sin(t * (i === 0 ? 62 : 44)) + n * 0.16} paint={(t, _, n) => mix(skin[0], skin[1], n * 0.7 + 0.3 * Math.abs(Math.sin(t * 24)))} />
      ))}
      {cuts.map((c, i) => (
        <group key={i} position={c.at} rotation={c.turn}>
          <Body path={[[0, 0, -0.12], [0, 0, 0], [0, 0, 0.12]]} radius={(t) => c.r * (t < 0.04 || t > 0.96 ? 0.0 : 1)} paint={(t, _, n) => (t > 0.08 && t < 0.9 ? mix(skin[0], skin[1], n) : mix(flesh[0], flesh[1], n))} steps={26} rough={0.5} />
        </group>
      ))}
    </group>
  )
}

export function Turmeric() {
  return (
    <group>
      <Rhizome
        skin={['#a8631a', '#dfa045']}
        flesh={['#f08a00', '#ffab1a']}
        fingers={[
          [[-1.7, 0.1, 0], [-0.4, 0.35, 0], [1.2, 0.25, 0]],
          [[-0.9, 0.3, 0.1], [-1.1, 1.1, 0.1], [-1.5, 1.95, 0]],
          [[0.2, 0.4, 0.1], [0.35, 1.2, 0.2], [0.2, 2.15, 0.1]],
          [[1.0, 0.2, 0.1], [1.6, 0.75, 0.1], [2.05, 1.5, 0]],
          [[-0.5, 0.1, 0.3], [-0.9, -0.6, 0.5], [-1.7, -1.1, 0.5]],
        ]}
        cuts={[{ at: [0.1, -1.15, 0.9], turn: [-0.35, 0.15, 0], r: 0.55 }, { at: [1.15, -0.95, 0.7], turn: [-0.3, -0.3, 0], r: 0.48 }, { at: [0.75, -1.85, 1.1], turn: [-0.6, 0, 0], r: 0.45 }]}
      />
    </group>
  )
}

export function Ginger() {
  return (
    <group>
      <Rhizome
        skin={['#b98a4c', '#ecd09a']}
        flesh={['#f2d675', '#fbeaa6']}
        fingers={[
          [[-1.8, -0.45, 0], [-0.3, -0.1, 0.1], [1.5, -0.35, 0]],
          [[-0.9, 0, 0.1], [-1.05, 0.75, 0.1], [-0.75, 1.5, 0]],
          [[0.15, 0, 0.1], [0.55, 0.85, 0.2], [0.35, 1.85, 0.1]],
          [[1.1, -0.2, 0.1], [1.75, 0.3, 0.1], [2.0, 1.05, 0]],
          [[-1.4, -0.3, 0.1], [-1.95, 0.05, 0.1], [-2.1, 0.65, 0]],
          [[0.3, -0.2, 0.3], [0.5, -0.95, 0.4], [0.2, -1.6, 0.4]],
        ]}
        cuts={[{ at: [-1.0, -1.35, 0.8], turn: [-0.35, 0.2, 0], r: 0.52 }, { at: [1.45, -1.35, 0.8], turn: [-0.35, -0.25, 0], r: 0.48 }]}
      />
    </group>
  )
}

export function Cardamom() {
  const pods: [Point, number, number][] = [[[-1.0, 0.75, 0], 0.5, 1], [[0.35, 1.0, 0], -0.25, 1.05], [[1.35, 0.1, 0.1], -0.9, 0.95], [[-0.25, -0.35, 0.6], 0.15, 1.1], [[-1.55, -0.85, 0.3], 1.0, 0.95], [[0.95, -1.15, 0.7], -0.55, 1]]
  return (
    <group>
      {pods.map(([at, tilt, s], i) => (
        <group key={i} position={at} rotation-z={tilt} scale={s}>
          <Body path={[[0, -0.95, 0], [0, 0, 0], [0, 0.85, 0], [0, 1.1, 0]]} radius={(t) => 0.52 * round(t * 0.98, 0.62)} relief={(_, w) => (1 + 0.07 * Math.cos(w * 3)) * (1 + 0.022 * Math.cos(w * 24))} rough={0.75} paint={(t, w, n) => mix('#7f9c45', '#bccf82', n * 0.5 + 0.5 * Math.abs(Math.cos(w * 12))).lerp(mix('#d9c58c', '#e8d8a6', n), Math.max(0, t - 0.85) * 5)} />
        </group>
      ))}
      <Seeds items={heap(70, 15, [-0.3, -1.95, 0.8], [0.95, 0.4, 0.4], [0.12, 0.1, 0.1], '#2d1f18', '#5b4030')} />
    </group>
  )
}
