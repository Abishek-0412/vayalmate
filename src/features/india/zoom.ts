export interface Box {
  x: number
  y: number
  width: number
  height: number
}

export interface Zoom {
  scale: number
  /** Percent of the map's own size. */
  x: number
  y: number
}

export const wholeMap: Zoom = { scale: 1, x: 0, y: 0 }

/** Scales the map and moves it so one state sits in the middle, about a third of the frame across. */
export function zoomTo(state: Box, map: Box, fill = 0.34, max = 4.2): Zoom {
  const scale = Math.min(max, Math.max(1.3, fill * Math.min(map.width / state.width, map.height / state.height)))
  const offset = (start: number, size: number, from: number, whole: number) => -((start + size / 2 - from) / whole - 0.5) * scale * 100
  return { scale, x: offset(state.x, state.width, map.x, map.width), y: offset(state.y, state.height, map.y, map.height) }
}
