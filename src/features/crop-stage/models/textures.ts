import * as THREE from 'three'
import { seededRandom } from '@/lib/math'

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number, rnd: () => number) => void

function canvasTexture(w: number, h: number, seed: number, draw: Draw, isColor = true) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  draw(c.getContext('2d')!, w, h, seededRandom(seed))
  const t = new THREE.CanvasTexture(c)
  t.anisotropy = 8
  if (isColor) t.colorSpace = THREE.SRGBColorSpace
  return t
}

export interface FibreColors {
  base: string
  tip: string
  strands: string[]
}

/** Long veins from base to tip: husks, petals, leaves. */
export const fibreTexture = ({ base, tip, strands }: FibreColors, seed = 1, count = 90) =>
  canvasTexture(256, 512, seed, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, h, 0, 0)
    g.addColorStop(0, base)
    g.addColorStop(1, tip)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < count; i++) {
      const x = rnd() * w
      ctx.globalAlpha = 0.12 + rnd() * 0.3
      ctx.strokeStyle = strands[Math.floor(rnd() * strands.length)]
      ctx.lineWidth = 0.6 + rnd() * 2.2
      ctx.beginPath()
      ctx.moveTo(x, h)
      ctx.bezierCurveTo(x + (rnd() - 0.5) * 10, h * 0.6, x + (rnd() - 0.5) * 14, h * 0.3, x + (rnd() - 0.5) * 20, 0)
      ctx.stroke()
    }
  })

/** Grey noise for bump and roughness. */
export const grainTexture = (seed = 3, streak = 1) => {
  const t = canvasTexture(256, 256, seed, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#808080'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 5200; i++) {
      const v = Math.floor(70 + rnd() * 130)
      ctx.fillStyle = `rgba(${v},${v},${v},0.35)`
      ctx.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, (1 + rnd() * 2) * streak)
    }
  }, false)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  return t
}

/** Mottled skin: a base colour with soft patches. */
export const mottledTexture = (base: string, patches: string[], seed = 5) => {
  const t = canvasTexture(512, 256, seed, (ctx, w, h, rnd) => {
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 240; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const r = 6 + rnd() * 46
      const g = ctx.createRadialGradient(x, y, 0, x, y, r)
      const c = patches[Math.floor(rnd() * patches.length)]
      g.addColorStop(0, c)
      g.addColorStop(1, 'transparent')
      ctx.globalAlpha = 0.22
      ctx.fillStyle = g
      ctx.fillRect(x - r, y - r, r * 2, r * 2)
    }
    // Plain toward the rim and the side seam, where two pieces of skin meet.
    ctx.globalAlpha = 1
    const fade = (x1: number, y1: number, x2: number, y2: number) => {
      const g = ctx.createLinearGradient(x1, y1, x2, y2)
      g.addColorStop(0, base)
      g.addColorStop(1, `${base}00`)
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
    }
    fade(0, 0, 0, h * 0.3)
    fade(0, 0, w * 0.08, 0)
    fade(w, 0, w * 0.92, 0)
  })
  t.wrapS = THREE.RepeatWrapping
  return t
}

/** Crumbs and small stones between two colours. Repeats without a seam in the crumbs' size. */
export const soilTexture = ([dark, light]: [string, string], seed: number, repeat: number) => {
  const t = canvasTexture(512, 512, seed, (ctx, w, h, rnd) => {
    ctx.fillStyle = dark
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 5200; i++) {
      const isStone = i > 5120
      const r = isStone ? 5 + rnd() * 9 : 1 + rnd() * 4.5
      ctx.globalAlpha = isStone ? 0.85 : 0.2 + rnd() * 0.5
      ctx.fillStyle = rnd() < 0.62 || isStone ? light : dark
      ellipse(ctx, rnd() * w, rnd() * h, r, r * (0.6 + rnd() * 0.4), rnd() * 3)
    }
  })
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(repeat, repeat > 2 ? 1 : repeat)
  return t
}

/** The cut face of a tomato: wall, chambers, gel and core. */
export const tomatoSliceTexture = (seed: number, chambers = 6) =>
  canvasTexture(1024, 1024, seed, (ctx, w, _h, rnd) => {
    const c = w / 2
    ctx.fillStyle = '#c91f12'
    ctx.fillRect(0, 0, w, w)
    const wall = ctx.createRadialGradient(c, c, c * 0.3, c, c, c)
    wall.addColorStop(0, '#f2705a')
    wall.addColorStop(0.75, '#ee4a33')
    wall.addColorStop(0.95, '#dc2a18')
    wall.addColorStop(1, '#b3140b')
    ctx.fillStyle = wall
    ctx.beginPath()
    ctx.arc(c, c, c, 0, Math.PI * 2)
    ctx.fill()
    const spin = rnd() * Math.PI
    for (let i = 0; i < chambers; i++) {
      const a = spin + (i / chambers) * Math.PI * 2
      const half = (Math.PI / chambers) * (0.74 + rnd() * 0.12)
      const r0 = c * (0.24 + rnd() * 0.05)
      const r1 = c * (0.79 + rnd() * 0.05)
      ctx.save()
      ctx.beginPath()
      ctx.moveTo(c + Math.cos(a) * r0, c + Math.sin(a) * r0)
      ctx.bezierCurveTo(
        c + Math.cos(a - half) * r1 * 0.6, c + Math.sin(a - half) * r1 * 0.6,
        c + Math.cos(a - half) * r1 * 1.05, c + Math.sin(a - half) * r1 * 1.05,
        c + Math.cos(a) * r1, c + Math.sin(a) * r1,
      )
      ctx.bezierCurveTo(
        c + Math.cos(a + half) * r1 * 1.05, c + Math.sin(a + half) * r1 * 1.05,
        c + Math.cos(a + half) * r1 * 0.6, c + Math.sin(a + half) * r1 * 0.6,
        c + Math.cos(a) * r0, c + Math.sin(a) * r0,
      )
      ctx.clip()
      const gel = ctx.createRadialGradient(c, c, r0, c, c, r1)
      gel.addColorStop(0, '#e2571f')
      gel.addColorStop(0.6, '#d23a14')
      gel.addColorStop(1, '#a81c0c')
      ctx.fillStyle = gel
      ctx.fillRect(0, 0, w, w)
      for (let s = 0; s < 13; s++) {
        const sa = a + (rnd() - 0.5) * half * 1.5
        const sr = lerpRadius(r0, r1, 0.25 + rnd() * 0.65)
        const x = c + Math.cos(sa) * sr
        const y = c + Math.sin(sa) * sr
        ctx.fillStyle = 'rgba(255,170,90,0.35)'
        ellipse(ctx, x, y, 27, 20, sa)
        ctx.fillStyle = '#f6d58e'
        ellipse(ctx, x, y, 17, 10, sa)
        ctx.fillStyle = 'rgba(190,120,50,0.5)'
        ellipse(ctx, x + 2, y + 2, 9, 4, sa)
      }
      ctx.restore()
    }
    const core = ctx.createRadialGradient(c, c, 0, c, c, c * 0.24)
    core.addColorStop(0, '#fbd9b8')
    core.addColorStop(1, 'rgba(246,140,110,0)')
    ctx.fillStyle = core
    ctx.beginPath()
    ctx.arc(c, c, c * 0.24, 0, Math.PI * 2)
    ctx.fill()
  })

const lerpRadius = (a: number, b: number, t: number) => a + (b - a) * t

function ellipse(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, rot: number) {
  ctx.beginPath()
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2)
  ctx.fill()
}
