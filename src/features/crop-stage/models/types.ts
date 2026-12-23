import type { ComponentType, RefObject } from 'react'

export interface CropModelProps {
  /** 0 = whole, 1 = fully apart. Read every frame, so it is a ref and not state. */
  explode: RefObject<number>
}

export type CropModel = ComponentType<CropModelProps>
