import * as THREE from 'three'
import { bowl } from '@/features/crop-stage/models/geometry'
import { Body, Seeds } from './parts'
import { mix, noise, onEgg, round } from './shapes'
import type { Point, Seed } from './shapes'

const EGG: Point = [1.36, 1.52, 1.36]
const strand = new THREE.CapsuleGeometry(1, 1, 3, 6)
const UP = new THREE.Vector3(0, 1, 0)

/** Coir left on the shell: fine strands combed from the eyes to the tip. */
function hair(count: number, egg: Point, keep: (y: number) => boolean): Seed[] {
  return onEgg(count, egg)
    .filter(({ at }) => keep(at[1] / egg[1]))
    .map(({ at, normal }, i) => {
      const n = noise(i * 0.37, i * 0.11, 2)
      const down = UP.clone().addScaledVector(normal, -normal.y)
      const along = down.applyAxisAngle(normal, (n - 0.5) * 1.1).addScaledVector(normal, (noise(i * 0.7, 3, 1) - 0.4) * 0.16).normalize()
      const turn = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, along))
      const thin = 0.005 + noise(i, 1, 5) * 0.005
      return { at, scale: [thin, 0.12 + n * 0.22, thin], turn: [turn.x, turn.y, turn.z], color: mix('#4d2c12', '#c08f55', noise(i * 0.9, 7, 4) * 1.1) }
    })
}

function Nut() {
  const eyes = [0.5, 2.6, 4.7].map((w) => [Math.cos(w) * 0.36, Math.sin(w) * 0.36])
  return (
    <group position={[-0.78, 0.62, -0.5]} rotation={[0.98, 0, 0.3]}>
      <Body path={[[0, -EGG[1], 0], [0, 0, 0], [0, EGG[1], 0]]} grain={5} radius={(t) => EGG[0] * round(Math.acos(1 - 2 * t) / Math.PI, 1)} relief={(t, w) => 0.965 + 0.05 * noise(Math.cos(w) * 9 + 9, t * 5, Math.sin(w) * 9 + 9)} rough={0.95} paint={(_, __, n) => mix('#4a2a12', '#8d5c2e', n)} />
      <Seeds items={hair(7000, EGG, (y) => y < 0.89)} geometry={strand} rough={0.95} gloss={0} />
      <Seeds
        items={eyes.map(([x, z]) => ({ at: [x, EGG[1] * 0.952, z], scale: [0.165, 0.05, 0.165], turn: [z * 0.75, 0, -x * 0.75], color: mix('#1d0e05', '#2b1608', 0.5) }))}
        rough={0.9}
        gloss={0}
      />
    </group>
  )
}

function Half() {
  const [R, stretch] = [1.3, 1.05]
  return (
    <group position={[0.92, -0.95, 0.75]} rotation={[0.92, 0, -0.2]}>
      <mesh geometry={bowl(R, R - 0.09, stretch, 120)}>
        <meshStandardMaterial color="#5b3417" roughness={0.85} />
      </mesh>
      <mesh geometry={bowl(R - 0.085, R - 0.37, stretch, 120)} position-y={0.012}>
        <meshPhysicalMaterial color="#fffdf6" roughness={0.42} clearcoat={0.3} clearcoatRoughness={0.4} />
      </mesh>
      <Seeds items={hair(7000, [R, R * stretch, R], (y) => y < -0.04)} geometry={strand} rough={0.95} gloss={0} />
    </group>
  )
}

/** A husked coconut with its three eyes, and an open half. */
export function Coconut() {
  return (
    <group>
      <Nut />
      <Half />
    </group>
  )
}
