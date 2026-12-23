import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { RefObject } from 'react'

export type PlaceInstance<T> = (item: T, target: THREE.Object3D, explode: number, time: number) => void

/** Drives an InstancedMesh from a list: colours once, positions while the crop is moving. */
export function useInstances<T extends { color: THREE.Color }>(
  items: T[],
  explode: RefObject<number>,
  place: PlaceInstance<T>,
) {
  const mesh = useRef<THREE.InstancedMesh>(null)
  const target = useMemo(() => new THREE.Object3D(), [])
  const last = useRef(-1)

  useLayoutEffect(() => {
    items.forEach((item, i) => mesh.current?.setColorAt(i, item.color))
    if (mesh.current?.instanceColor) mesh.current.instanceColor.needsUpdate = true
    last.current = -1
  }, [items])

  useFrame(({ clock }) => {
    const m = mesh.current
    const e = explode.current
    // A whole crop does not move, so its instances stay as they are.
    if (!m || (e === 0 && last.current === 0)) return
    last.current = e
    items.forEach((item, i) => {
      place(item, target, e, clock.elapsedTime)
      target.updateMatrix()
      m.setMatrixAt(i, target.matrix)
    })
    m.instanceMatrix.needsUpdate = true
  })

  return mesh
}
