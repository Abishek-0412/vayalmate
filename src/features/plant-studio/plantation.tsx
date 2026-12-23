import { Body, Leaf, Seeds, Stem } from './parts'
import { mix, noise, round, scatter } from './shapes'
import type { Point } from './shapes'

const dark = { base: '#1f5a1c', tip: '#3f862c', strands: ['#184a14', '#6bab48', '#80bd58'] }

export function Cotton() {
  const lobes: [Point, number][] = [[[-0.72, 0.55, 0.15], 0.92], [[0.72, 0.6, 0.1], 0.92], [[0, 1.05, -0.25], 0.95], [[0, 0.0, 0.62], 0.95], [[0.05, 0.6, 0.5], 0.7]]
  return (
    <group position={[0, 0.1, 0]}>
      {lobes.map(([at, r], i) => (
        <Body key={i} at={at} path={[[0, -r, 0], [0, 0, 0], [0, r, 0]]} grain={4.2} radius={(t) => r * round(t, 0.5)} relief={(t, w) => 0.9 + 0.16 * noise(Math.cos(w) * 3 + i * 5, t * 7, Math.sin(w) * 3 + 7) + 0.05 * noise(Math.cos(w) * 11, t * 24, Math.sin(w) * 11 + 3)} rough={1} paint={(_, __, n) => mix('#f1ede2', '#ffffff', n * 1.4)} />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <group key={i} position={[0, -0.75, 0.1]} rotation-y={(i / 5) * Math.PI * 2 + 0.3}>
          <Leaf turn={[1.35, 0, 0]} length={2.3} width={1.15} cup={0.6} bend={0.2} belly={0.4} colors={{ base: '#6a4420', tip: '#a5743c', strands: ['#4f3216', '#c39556', '#8a5e2e'] }} />
        </group>
      ))}
      <Stem path={[[0, -0.5, 0], [0.05, -1.4, 0], [-0.1, -2.4, 0]]} from={0.13} to={0.1} a="#6b4a28" b="#8f683c" />
      <Leaf at={[0, -1.5, 0]} turn={[0.2, 0.3, -1.25]} length={1.7} width={1.15} />
    </group>
  )
}

export function Sugarcane() {
  const cane = (x: number, z: number, lean: number, a: string, b: string, h: number) => (
    <group key={x} position={[x, -2.35, z]} rotation-z={lean}>
      <Body path={[[0, 0, 0], [0, h / 2, 0], [0, h, 0]]} steps={220} radius={(t) => 0.33 * (t > 0.997 ? 0 : 1)} relief={(t) => 1 + 0.13 * Math.exp(-((((t * 5.2) % 1) - 0.5) ** 2) * 260) - 0.05 * Math.cos((t * 5.2 - 0.5) * Math.PI * 2)} gloss={0.35} rough={0.45} paint={(t, _, n) => (t > 0.994 ? mix('#e9e2a8', '#f7f2c8', n) : mix(a, b, n).lerp(mix('#efe6b0', '#efe6b0', 0), Math.exp(-((((t * 5.2) % 1) - 0.56) ** 2) * 320) * 0.75))} />
    </group>
  )
  return (
    <group>
      {cane(-0.75, 0, 0.12, '#6f2f4a', '#9c4a5e', 4.1)}
      {cane(0.05, 0.35, 0, '#8f9a2e', '#c9c04c', 4.5)}
      {cane(0.85, 0, -0.13, '#6f2f4a', '#a3505f', 3.9)}
      <Leaf at={[-1.2, 0.6, -0.1]} turn={[0, 1.0, 0.75]} length={2.2} width={0.34} bend={0.35} />
      <Leaf at={[1.25, 0.5, -0.1]} turn={[0, -1.0, -0.75]} length={2.2} width={0.34} bend={0.35} />
      <Leaf at={[0.05, 1.2, -0.3]} turn={[0, 1.2, -0.5]} length={1.9} width={0.32} bend={0.3} />
    </group>
  )
}

export function Pepper() {
  const spike = (x: number, y: number, len: number, ripe: number, seed: number) => (
    <group key={x}>
      <Stem path={[[x * 0.4, y + 0.5, 0], [x, y, 0.2], [x * 1.05, y - len, 0.25]]} from={0.05} to={0.04} />
      <Seeds
        gloss={0.5}
        items={scatter(Math.round(len * 34), seed, (i, rnd) => {
          const w = i * 2.4
          return { at: [x + Math.cos(w) * 0.2, y - 0.1 - (i / (len * 34)) * len, 0.22 + Math.sin(w) * 0.2], scale: [0.15, 0.15, 0.15], color: rnd() < ripe ? mix('#c92a18', '#e6552b', rnd()) : mix('#3c7a22', '#79ad3c', rnd()) }
        })}
      />
    </group>
  )
  return (
    <group position={[0, 0.05, 0]} scale={0.95}>
      <Stem path={[[-2.0, 1.5, -0.2], [0, 1.75, -0.1], [2.0, 1.45, -0.2]]} from={0.09} to={0.07} />
      <Leaf colors={dark} at={[-1.3, 1.6, -0.3]} turn={[0.1, 0.2, 2.6]} length={2.2} width={1.45} belly={0.28} />
      <Leaf colors={dark} at={[1.35, 1.6, -0.3]} turn={[0.1, -0.2, -2.6]} length={2.2} width={1.45} belly={0.28} />
      <Leaf colors={dark} at={[0.3, 1.6, -0.4]} turn={[-0.1, 0, 0.25]} length={1.1} width={0.85} belly={0.28} />
      {spike(-0.6, 1.45, 3.0, 0.12, 1)}
      {spike(0.15, 1.5, 3.7, 0.35, 2)}
      {spike(0.9, 1.45, 2.7, 0.05, 3)}
    </group>
  )
}

export function Coffee() {
  const nodes: Point[] = [[-1.35, 0.5, 0.1], [-0.1, 0.05, 0.2], [1.2, -0.5, 0.1]]
  return (
    <group>
      <Stem path={[[-2.3, 0.85, -0.1], [0, 0.0, 0], [2.3, -1.05, 0]]} from={0.09} to={0.06} a="#6b5a34" b="#8a7a4a" />
      {nodes.map(([x, y, z], k) => (
        <group key={k}>
          <Leaf colors={dark} at={[x, y, z - 0.25]} turn={[-0.2, 0, -0.35]} length={1.95} width={0.95} ripple={0.03} />
          <Leaf colors={dark} at={[x, y, z - 0.25]} turn={[0.2, 0, 2.75]} length={1.75} width={0.9} ripple={0.03} />
          <Seeds
            gloss={0.8}
            rough={0.3}
            items={scatter(11, 20 + k, (i, rnd) => {
              const w = i * 2.4
              return { at: [x + Math.cos(w) * 0.42, y + Math.sin(w) * 0.32, z + 0.15 + rnd() * 0.4], scale: [0.25, 0.28, 0.25], color: rnd() < 0.2 ? mix('#d99a1f', '#8fa82e', rnd()) : mix('#a80f16', '#dd2a20', rnd()) }
            })}
          />
        </group>
      ))}
    </group>
  )
}

export function Tea() {
  const fresh = { base: '#5c9c2c', tip: '#a3d058', strands: ['#4a8522', '#bfe27c', '#d1ec94'] }
  return (
    <group position={[0, -0.2, 0]}>
      <Stem path={[[0.1, -2.2, 0], [0, -0.8, 0], [0, 0.4, 0]]} from={0.09} to={0.06} />
      <Leaf colors={fresh} at={[0, 0.2, 0.05]} turn={[0, 0.3, 0.02]} length={2.3} width={0.42} cup={1.2} bend={0.06} />
      <Leaf colors={fresh} at={[0, -0.1, 0]} turn={[0.1, 0.25, 0.75]} length={2.35} width={0.9} cup={0.5} bend={0.15} ripple={0.02} />
      <Leaf colors={fresh} at={[0, -0.3, 0]} turn={[0.1, -0.25, -0.8]} length={2.45} width={0.98} cup={0.5} bend={0.15} ripple={0.02} />
      <Leaf colors={dark} at={[0, -1.1, 0]} turn={[0.2, 0.1, 1.45]} length={2.2} width={1.05} ripple={0.02} />
      <Leaf colors={dark} at={[0, -1.3, 0]} turn={[0.2, -0.1, -1.5]} length={2.2} width={1.05} ripple={0.02} />
    </group>
  )
}

export function Arecanut() {
  const lean = (w: number) => Math.cos(w) * 0.35
  const nuts = scatter(46, 14, (i, rnd) => {
    const w = i * 2.4
    const t = i / 46
    const r = 1.35 * round(t * 0.8 + 0.15, 0.7)
    return { at: [Math.cos(w) * r, 1.15 - t * 3.1, Math.sin(w) * r * 0.75], scale: [0.29, 0.4, 0.29], turn: [0, 0, lean(w)], color: mix('#e0600f', '#ffae2e', rnd()) }
  })
  return (
    <group>
      {nuts.map((n, i) => (
        <Stem key={i} path={[[0, 2.2, 0], [n.at[0] * 0.55, (n.at[1] + 2) / 2 + 0.2, n.at[2] * 0.55], [n.at[0], n.at[1] + 0.3, n.at[2]]]} from={0.05} to={0.03} a="#8a9a3a" b="#b3bd5a" />
      ))}
      <Seeds gloss={0.6} rough={0.35} items={nuts} />
      <Seeds items={nuts.map((n, i) => ({ at: [n.at[0] - lean(i * 2.4) * 0.3, n.at[1] + 0.34, n.at[2]] as Point, scale: [0.17, 0.1, 0.17] as Point, color: mix('#7d9a34', '#a9b850', 0.5) }))} />
    </group>
  )
}

export function Jasmine() {
  const petal = { base: '#f3f3dc', tip: '#ffffff', strands: ['#e9ecd2', '#ffffff', '#f6f7ea'] }
  const flower = (at: Point, s: number, turn: Point, key: number) => (
    <group key={key} position={at} scale={s} rotation={turn}>
      {Array.from({ length: 14 }, (_, i) => (
        <group key={i} rotation-z={(i / 7) * Math.PI * 2 + (i > 6 ? 0.45 : 0)}>
          <Leaf colors={petal} at={[0, 0.05, i > 6 ? 0.1 : 0]} turn={[i > 6 ? 0.65 : 0.25, 0, 0]} length={i > 6 ? 0.85 : 1.15} width={0.6} cup={0.5} bend={0.12} belly={0.55} />
        </group>
      ))}
      <Seeds items={[{ at: [0, 0, 0.16], scale: [0.13, 0.13, 0.1], color: mix('#e9d36a', '#f5e79a', 0.5) }]} />
    </group>
  )
  const bud = (path: Point[], key: number) => <Body key={key} path={path} rough={0.6} radius={(t) => 0.07 + 0.2 * round(Math.max(0, t * 1.6 - 0.6), 0.6) * (t > 0.375 ? 1 : 0)} paint={(t, _, n) => mix('#dfe6bd', '#ffffff', t * 1.4 + n * 0.3)} />
  return (
    <group>
      <Leaf colors={dark} at={[0, -0.2, -0.5]} turn={[0, 0, 0.95]} length={2.4} width={1.35} />
      <Leaf colors={dark} at={[0, -0.2, -0.5]} turn={[0, 0, -0.95]} length={2.4} width={1.35} />
      <Leaf colors={dark} at={[0, -0.4, -0.5]} turn={[0, 0, 2.6]} length={2.0} width={1.2} />
      <Leaf colors={dark} at={[0, -0.4, -0.5]} turn={[0, 0, -2.5]} length={2.0} width={1.2} />
      {flower([-0.75, 0.55, 0.2], 1.0, [0, -0.2, 0.2], 0)}
      {flower([0.95, -0.1, 0.4], 1.05, [0.1, 0.2, 0], 1)}
      {flower([-0.5, -1.15, 0.5], 0.8, [0.25, -0.1, 0.4], 2)}
      {bud([[0.3, 0.4, 0], [0.55, 1.1, 0.1], [0.75, 2.05, 0.2]], 3)}
      {bud([[0.3, 0.4, 0], [0.1, 1.2, 0.1], [0.05, 2.2, 0.2]], 4)}
      {bud([[0.5, 0.3, 0], [1.1, 0.95, 0.1], [1.6, 1.55, 0.2]], 5)}
    </group>
  )
}
