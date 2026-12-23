import * as THREE from 'three'

/** A sphere pushed toward a box: the shape of a maize kernel. */
export function roundedPip(squareness = 0.62) {
  const g = new THREE.SphereGeometry(1, 14, 12)
  const pos = g.attributes.position as THREE.BufferAttribute
  const v = new THREE.Vector3()
  const soft = (n: number) => Math.sign(n) * Math.abs(n) ** squareness
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    pos.setXYZ(i, soft(v.x), soft(v.y), soft(v.z))
  }
  g.computeVertexNormals()
  return g
}

export interface BladeShape {
  length: number
  width: number
  /** Curl around the long axis, in radians across the half width. */
  cup: number
  /** Backward bend toward the tip. */
  bend: number
  /** Where along the length the blade is widest, 0..1. */
  belly?: number
  ripple?: number
}

/** A leaf or petal growing from the origin along +Y, facing +Z. */
export function blade({ length, width, cup, bend, belly = 0.42, ripple = 0 }: BladeShape) {
  const cols = 12
  const rows = 28
  const g = new THREE.PlaneGeometry(1, 1, cols, rows)
  const pos = g.attributes.position as THREE.BufferAttribute
  const k = Math.log(0.5) / Math.log(belly)
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) * 2
    const t = pos.getY(i) + 0.5
    const half = (width / 2) * Math.max(0.02, Math.sin(Math.PI * Math.min(0.995, (t * 0.94 + 0.06) ** k)) ** 0.8)
    const angle = u * cup
    const radius = cup > 0.01 ? half / Math.sin(Math.min(cup, Math.PI / 2)) : 0
    const x = radius ? Math.sin(angle) * radius : u * half
    const sag = radius ? (Math.cos(angle) - 1) * radius : 0
    const wave = ripple * Math.sin(t * 9 + u * 2) * Math.abs(u) * t
    pos.setXYZ(i, x, t * length - bend * t ** 3 * length * 0.25, sag - bend * t * t * length + wave)
  }
  g.computeVertexNormals()
  return g
}

/** The lower half of an egg-shaped skin, open at the rim. */
export function dome(radius: number, stretch = 1, segments = 72) {
  const pts = Array.from({ length: 33 }, (_, i) => {
    const a = -Math.PI / 2 + (i / 32) * (Math.PI / 2)
    return new THREE.Vector2(Math.max(0.0001, Math.cos(a) * radius), Math.sin(a) * radius * stretch)
  })
  const g = new THREE.LatheGeometry(pts, segments)
  // Exact normals, so two halves meet without a visible seam.
  const pos = g.attributes.position as THREE.BufferAttribute
  const n = new THREE.Vector3()
  for (let i = 0; i < pos.count; i++) {
    n.set(pos.getX(i), pos.getY(i) / stretch ** 2, pos.getZ(i)).normalize()
    g.attributes.normal.setXYZ(i, n.x, n.y, n.z)
  }
  return g
}

/** One half of a hollow rind, turned on a lathe, with a visible cut edge. */
export function bowl(outer: number, inner: number, stretch = 1, segments = 72) {
  const pts: THREE.Vector2[] = []
  const steps = 28
  for (let i = 0; i <= steps; i++) {
    const a = -Math.PI / 2 + (i / steps) * (Math.PI / 2)
    pts.push(new THREE.Vector2(Math.max(0.0001, Math.cos(a) * outer), Math.sin(a) * outer * stretch))
  }
  const lip = (outer - inner) * 0.18
  pts.push(new THREE.Vector2(outer - lip, lip * 0.6))
  pts.push(new THREE.Vector2(inner + lip, lip * 0.6))
  for (let i = steps; i >= 0; i--) {
    const a = -Math.PI / 2 + (i / steps) * (Math.PI / 2)
    pts.push(new THREE.Vector2(Math.max(0.0001, Math.cos(a) * inner), Math.sin(a) * inner * stretch))
  }
  return new THREE.LatheGeometry(pts, segments)
}
