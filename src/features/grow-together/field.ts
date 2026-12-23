export interface Sprite {
  key: string
  isPartner: boolean
  /** Percent of the field's width and height. */
  x: number
  y: number
  size: number
  /** 1 is closest. Larger is further away. */
  depth: number
}

const HORIZON = 14
const DEPTHS = [1, 1.2, 1.46, 1.8, 2.25, 2.9, 3.9, 5.6]
const GAP = 17
const REACH = 22

const wrap = (n: number, size: number) => ((n % size) + size) % size

/** Which rows, counted from the middle, belong to the partner. A partner row always runs down the middle. */
export function isPartnerRow(column: number, [main, partner]: [number, number]) {
  return wrap(column + Math.floor(partner / 2), main + partner) < partner
}

/** Plants seen from the end of the field, in rows that meet at the horizon. Without a ratio, the partner fills the gaps between trees. */
export function layField(rows?: [number, number]): Sprite[] {
  const sprites: Sprite[] = []
  DEPTHS.forEach((depth, row) => {
    for (let column = -REACH; column <= REACH; column++) {
      const x = 50 + (column * GAP) / depth
      if (x < -8 || x > 108) continue
      const isTree = !rows && column % 2 !== 0 && row % 2 === 0
      const isPartner = rows ? isPartnerRow(column, rows) : !isTree
      if (!rows && column % 2 !== 0 && !isTree) continue
      const size = (rows ? (isPartner ? 19 : 17) : isTree ? 31 : 13) / depth
      sprites.push({ key: `${row}:${column}`, isPartner, x, y: HORIZON + 82 / depth, size, depth })
    }
  })
  return sprites.sort((a, b) => b.depth - a.depth)
}

/** Bottom edges of the soil ridges, as points for an SVG drawn on a 100 by 100 grid. */
export const ridges = Array.from({ length: 25 }, (_, i) => {
  const middle = 50 + (i - 12) * GAP * 1.06
  return `50,${HORIZON} ${middle - 4.6},100 ${middle + 4.6},100`
})
export const horizon = HORIZON
