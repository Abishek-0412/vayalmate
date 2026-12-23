import type { Tone } from '@/domain/types'

/** Tailwind classes for each crop colour. Written out so Tailwind can see them. */
export const toneSurface: Record<Tone, string> = {
  sky: 'bg-sky',
  marigold: 'bg-marigold',
  pink: 'bg-pink',
  lime: 'bg-lime',
}
