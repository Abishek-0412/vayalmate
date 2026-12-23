import type { Object3D } from 'three'
import { Mesh } from 'three'

/** Ref callback: every mesh under the node casts and receives shadows. */
export function castShadows(node: Object3D | null) {
  node?.traverse((child) => {
    if (child instanceof Mesh) child.castShadow = child.receiveShadow = true
  })
}
