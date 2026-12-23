import type { Crop } from '@/domain/types'

/** The four crops on the stage, in scroll order. `at` and `reach` are in the scene's units. */
export const crops: Crop[] = [
  {
    id: 'maize',
    name: 'Maize',
    tamil: 'மக்காச்சோளம்',
    tone: 'sky',
    headline: 'Every crop is built in layers.',
    line: 'VayalMate supplies the seed, water and machines behind each one.',
    productSlug: 'maize-seed',
    layers: [
      { name: 'Silk', fact: 'One strand for every kernel', at: [0.7, 1.85], reach: 1.2, side: 'right' },
      { name: 'Kernels', fact: 'Always an even number of rows', at: [-1.7, 0.7], reach: 0.55, side: 'left' },
      { name: 'Cob', fact: 'Carries sugar to the grain', at: [0.15, 0.1], reach: 2.1, side: 'right' },
      { name: 'Husk', fact: 'Keeps the grain moist until harvest', at: [-1.5, -1.45], reach: 0.8, side: 'left' },
    ],
  },
  {
    id: 'coconut',
    name: 'Coconut',
    tamil: 'தேங்காய்',
    tone: 'marigold',
    headline: 'A coconut stores its own water.',
    line: 'Keep the palm watered through summer and every layer fills out.',
    productSlug: 'coconut-sapling',
    layers: [
      { name: 'Husk', fact: 'Its fibre is spun into coir', at: [0.95, 1.7], reach: 0.8, side: 'right' },
      { name: 'Shell', fact: 'Burns down to clean charcoal', at: [-0.4, 1.06], reach: 1.32, side: 'left' },
      { name: 'Water', fact: 'Sterile until the nut is opened', at: [0.5, 0.1], reach: 1.25, side: 'right' },
      { name: 'Meat', fact: 'Dried as copra, then pressed for oil', at: [-0.6, -0.55], reach: 1.12, side: 'left' },
    ],
  },
  {
    id: 'sunflower',
    name: 'Sunflower',
    tamil: 'சூரியகாந்தி',
    tone: 'pink',
    headline: 'One sunflower is a thousand flowers.',
    line: 'Each seed starts as a floret, so full heads need steady feeding.',
    productSlug: 'sunflower-seed',
    layers: [
      { name: 'Seeds', fact: 'Packed in spirals of 34 and 55', at: [1.3, 1.5], reach: 0.75, side: 'right' },
      { name: 'Petals', fact: 'A bright ring that brings the bees', at: [-2.05, 0.35], reach: 0.3, side: 'left' },
      { name: 'Head', fact: 'Holds every floret in place', at: [0.9, -0.45], reach: 1.2, side: 'right' },
      { name: 'Bracts', fact: 'Wrapped the bud before it opened', at: [-1.45, -1.0], reach: 0.9, side: 'left' },
    ],
  },
  {
    id: 'tomato',
    name: 'Tomato',
    tamil: 'தக்காளி',
    tone: 'lime',
    headline: 'A tomato is mostly water.',
    line: 'About 94 percent of it, which is why drip lines pay back.',
    productSlug: 'tomato-seed',
    layers: [
      { name: 'Stalk', fact: 'Still green means freshly picked', at: [0.7, 1.92], reach: 1.1, side: 'right' },
      { name: 'Skin', fact: 'Turns red as lycopene builds up', at: [-1.0, 1.05], reach: 1.05, side: 'left' },
      { name: 'Seeds', fact: 'Each one sits in its own gel', at: [1.55, 0.3], reach: 0.5, side: 'right' },
      { name: 'Flesh', fact: 'Stores the water you gave it', at: [-1.05, -0.55], reach: 1.0, side: 'left' },
    ],
  },
]

export const cropById = Object.fromEntries(crops.map((c) => [c.id, c])) as Record<Crop['id'], Crop>
